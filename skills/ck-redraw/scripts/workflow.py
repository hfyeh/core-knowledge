"""Select one book, inventory links, and verify completion without browser side effects."""
import argparse
from collections import Counter
import hashlib
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import subprocess
import sys
from urllib.parse import unquote, urlsplit
import uuid

REGISTRY = 'docs/redraw/registry.json'
# Shared book state ledger lives in the repository's scripts/ (skills/ck-redraw/scripts -> repo root).
sys.path.insert(0, str(Path(__file__).resolve().parents[3] / 'scripts'))
import books as ledger_lib  # noqa: E402
IMAGE_SUFFIXES = {'.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg', '.avif', '.bmp', '.tif', '.tiff', '.ico'}


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def local(root, value):
    path = (root / value).resolve()
    if not path.is_relative_to(root):
        raise ValueError('Path escapes repository: ' + value)
    return path


def dump(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    temporary = path.with_name(path.name + '.tmp')
    temporary.write_text(json.dumps(value, ensure_ascii=False, indent=2) + '\n')
    temporary.replace(path)


def git(root, *args):
    return subprocess.check_output(['git', '-C', str(root), *args], stderr=subprocess.PIPE).decode()


def catalog(root):
    entries, seen, grade = [], set(), None
    index = root / 'INDEX.md'
    if not index.is_file():
        index = root / 'History & Geography/INDEX.md'
    for line in index.read_text().splitlines():
        if line.startswith('## Kindergarten'):
            grade = 0
        match = re.match(r'## Grade (\d+)\b', line)
        if match:
            grade = int(match[1])
        for match in re.finditer(r'\[學生讀本[^\]]*\]\((?:<([^>]+)>|([^)]+))\)', line):
            target = unquote(match[1] or match[2])
            if urlsplit(target).scheme or urlsplit(target).netloc:
                continue
            resolved = (index.parent / target).resolve()
            if not resolved.is_relative_to(root):
                continue
            book = resolved.relative_to(root).as_posix()
            if not book.startswith('History & Geography/') or book in seen:
                continue
            if grade is None:
                raise ValueError('Reader outside a grade section: ' + book)
            seen.add(book)
            entries.append({'book': book, 'grade': grade, 'row': len(entries)})
    if not entries:
        raise ValueError('INDEX.md contains no eligible History & Geography readers')
    return sorted(entries, key=lambda e: (e['grade'], e['row']))


class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.items = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        url = attrs.get('src') if tag == 'img' else attrs.get('href') if tag == 'a' else None
        if not url:
            return
        if tag == 'a' and Path(unquote(urlsplit(url).path)).suffix.lower() not in IMAGE_SUFFIXES:
            return
        if url.startswith('data:'):
            raise ValueError('Embedded image payload: use a targeted text-history scrub; do not archive the payload')
        logical_url = urlsplit(url)._replace(path=unquote(urlsplit(url).path)).geturl()
        self.items.append({'kind': 'image' if tag == 'img' else 'image_link', 'old_url': logical_url, 'rendered_url': url, 'alt': attrs.get('alt', '')})


def inventory(root, book):
    from markdown_it import MarkdownIt
    source = local(root, book)
    parser = Links()
    parser.feed(MarkdownIt('commonmark', {'html': True}).render(source.read_text()))
    for number, item in enumerate(parser.items, 1):
        item['slot_id'] = f'image-{number:04d}'
        item['new_url'] = None
        parts = urlsplit(item['old_url'])
        if not parts.scheme and not parts.netloc:
            path = local(root, str(Path(book).parent / unquote(parts.path)))
            item['old_local_path'] = path.relative_to(root).as_posix()
    return {'schema': 1, 'book': book, 'source_markdown_sha256': digest(source), 'items': parser.items}


def committed(root, book, entry):
    log = git(root, 'log', '--all', '--format=%H%x00%B%x00').split('\0')
    # A renamed book keeps its earlier paths in `renamed_from`; old commits carry those in their trailers.
    names = {f'Redraw-Book: {name}' for name in [book, *entry.get('renamed_from', [])]}
    for at in range(0, len(log) - 1, 2):
        body = log[at + 1].splitlines()
        if entry.get('legacy_commit_subject') and body and body[0] == entry['legacy_commit_subject']:
            return log[at].strip()
        if f"Redraw-Run: {entry.get('run_id')}" in body and names.intersection(body):
            return log[at].strip()
    return None


def committed_content_matches(root, commit, book, entry):
    """Trailers identify a run; the commit tree must also contain its deliverables."""
    def read(path):
        return subprocess.check_output(['git', '-C', str(root), 'show', f'{commit}:{path}'], stderr=subprocess.PIPE)
    try:
        if hashlib.sha256(read(book)).hexdigest() != entry.get('book_sha256'):
            return False
        raw = read(entry['manifest'])
        if hashlib.sha256(raw).hexdigest() != entry.get('manifest_sha256'):
            return False
        manifest = json.loads(raw)
        for item in manifest['items']:
            path = local(root, str(Path(book).parent / unquote(urlsplit(item['new_url']).path))).relative_to(root).as_posix()
            if hashlib.sha256(read(path)).hexdigest() != item['sha256']:
                return False
        if not entry.get('legacy_commit_subject'):
            if json.loads(read(REGISTRY))['books'].get(book) != entry:
                return False
        return True
    except (ValueError, OSError, KeyError, subprocess.CalledProcessError):
        return False


def completion_valid(root, book, entry):
    try:
        if digest(local(root, book)) != entry.get('book_sha256'):
            return False
        manifest_path = local(root, entry.get('manifest', 'missing-manifest'))
        if not manifest_path.is_file() or digest(manifest_path) != entry.get('manifest_sha256'):
            return False
        manifest = json.loads(manifest_path.read_text())
        if manifest.get('status') != entry.get('status'):
            return False
        verify(root, manifest)
        browser_proof(manifest)
    except (ValueError, OSError, KeyError):
        return False
    return True


def browser_proof(manifest):
    proof = manifest.get('verification', {}).get('browser', {})
    count = len(manifest['items'])
    inline_count = sum(i.get('kind', 'image') == 'image' for i in manifest['items'])
    if (proof.get('images') != inline_count or proof.get('gallery_cards') != count
            or proof.get('unloaded') != 0 or proof.get('brokenAnchors') != []):
        raise ValueError('Missing or failed browser QA evidence for this book')



def select(root, registry):
    entries = catalog(root)
    records = registry.get('books', {})
    
    # Shared state ledger: only History & Geography readers in state `translated` start a new redraw.
    states = ledger_lib.load(root)['books']

    pending = []
    skipped_untranslated = []
    for entry in entries:
        book = entry['book']
        record = records.get(book)
        # `no_images` was an old skip marker; text-only books are now planned from scratch.
        if not record or record.get('status') == 'no_images':
            continue
        if record.get('status') in ('complete', 'history_deferred'):
            commit = committed(root, entry['book'], record)
            # The trailer commit proves the run happened; the current content may be committed later
            # (manual text edits re-baseline the hashes), so HEAD containing it also counts.
            if not commit or not (committed_content_matches(root, 'HEAD', entry['book'], record)
                                  or committed_content_matches(root, commit, entry['book'], record)):
                pending.append(dict(entry, reason='resume_commit', record=record))
            elif not completion_valid(root, entry['book'], record):
                pending.append(dict(entry, reason='repair_completion', record=record))
        else:
            pending.append(dict(entry, reason='resume', record=record))
    if pending:
        return pending[0]
    for entry in entries:
        book = entry['book']
        record = records.get(book, {})
        if record.get('status') in ('complete', 'history_deferred'):
            continue
        if states.get(book, {}).get('state') != 'translated':
            skipped_untranslated.append(book)
            continue
        source = local(root, book)
        if not source.is_file():
            raise ValueError('Indexed book is missing: ' + book)
        # Books without any image (text-only translations with `<!-- figure -->` markers) are
        # redrawn too: the agent plans every picture from the text.
        return dict(entry, reason='unstarted', existing_images=len(inventory(root, book)['items']),
                    figure_placeholders=placeholders(root, book), skipped_untranslated=skipped_untranslated)
    return {'book': None, 'reason': 'all_eligible_books_complete', 'skipped_untranslated': skipped_untranslated}


def placeholders(root, book):
    """Count `<!-- figure -->` markers that ck-trans leaves where an illustration belongs."""
    return len(re.findall(r'<!--\s*figure\b', local(root, book).read_text()))


def originals_in_history(root, manifest):
    paths = manifest.get('original_paths') or []
    return bool(paths) and bool(git(root, 'log', '--all', '--format=%H', '--', *paths).strip())


def verify(root, manifest):
    from PIL import Image
    book = manifest['book']
    items = manifest['items']
    current = inventory(root, book)['items']
    expected = [i.get('new_url') for i in items]
    if not items or any(not u for u in expected):
        raise ValueError('Every image slot must have a new local URL')
    slots = [i.get('slot_id') for i in items]
    if any(not s or not isinstance(s, str) for s in slots):
        raise ValueError('Every image slot in manifest must have a non-empty string slot_id')
    if len(slots) != len(set(slots)):
        raise ValueError('Duplicate slot_id found in manifest items')
    if Counter(i['old_url'] for i in current) != Counter(expected):
        raise ValueError('Current image references differ from the manifest slots')
    batches = {b['id']: b for b in manifest.get('batches', [])}
    hashes = set()
    for item in items:
        url = urlsplit(item['new_url'])
        if url.scheme or url.netloc:
            raise ValueError('Final artwork must be stored in the repository')
        output = local(root, str(Path(book).parent / unquote(url.path)))
        if item.get('old_local_path') == output.relative_to(root).as_posix() or item['old_url'] == item['new_url']:
            raise ValueError('Original image was not replaced: ' + item['slot_id'])
        with Image.open(output) as image:
            image.verify()
        actual = digest(output)
        if actual != item.get('sha256'):
            raise ValueError('Missing or mismatched artwork hash: ' + str(output))
        review = item.get('visual_review', batches.get(item.get('batch'), {}).get('visual_review'))
        if not ((isinstance(review, dict) and review.get('status') == 'pass') or (isinstance(review, str) and review.startswith('checked:'))):
            raise ValueError('Artwork needs visual review: ' + item.get('slot_id', str(output)))
        hashes.add(actual)
    return {'images': len(items), 'unique_artworks': len(hashes), 'missing': 0, 'old_image_references': 0}


def rebaseline(root, book, drop_unreferenced=False):
    """Re-record hashes after the book's Markdown was edited without changing its artwork.

    Returns None for books without a finished redraw. Slots whose image is no longer referenced are
    only dropped from the manifest when `drop_unreferenced` is set; otherwise they are reported so a
    human can confirm the deletion first. New image references that the manifest does not know are
    refused: artwork only enters a book through the redraw/revise workflows.
    """
    registry_path = root / REGISTRY
    if not registry_path.is_file():
        return None
    registry = json.loads(registry_path.read_text())
    entry = registry.get('books', {}).get(book)
    if not entry or entry.get('status') not in ('complete', 'history_deferred'):
        return None
    manifest_path = local(root, entry['manifest'])
    manifest = json.loads(manifest_path.read_text())
    current = Counter(i['old_url'] for i in inventory(root, book)['items'])
    recorded = Counter(i.get('new_url') for i in manifest['items'])
    unknown = current - recorded
    if unknown:
        raise ValueError('Image references not in the redraw manifest: ' + ', '.join(sorted(unknown)))
    extra = recorded - current
    dropped = []
    if extra:
        for item in reversed(manifest['items']):
            if extra.get(item.get('new_url')):
                extra[item['new_url']] -= 1
                dropped.append(item['slot_id'])
        if not drop_unreferenced:
            return {'book': book, 'needs_confirmation': sorted(dropped)}
        manifest['items'] = [i for i in manifest['items'] if i['slot_id'] not in dropped]
        proof = manifest.get('verification', {}).get('browser')
        if proof:
            # Removing slots cannot break the remaining pages; keep the QA counts consistent and say why.
            proof['images'] = sum(i.get('kind', 'image') == 'image' for i in manifest['items'])
            proof['gallery_cards'] = len(manifest['items'])
            proof.setdefault('adjustments', []).append({'removed_slots': sorted(dropped), 'by': 'text edit'})
    result = verify(root, manifest)
    dump(manifest_path, manifest)
    entry.update(book_sha256=digest(local(root, book)), manifest_sha256=digest(manifest_path))
    dump(registry_path, registry)
    return dict(result, book=book, dropped=sorted(dropped))


def advance_state(root, book):
    """A finished redraw (or a finished revision of one) puts the book in `review` for the human."""
    ledger = ledger_lib.load(root)
    entry = ledger['books'].get(book)
    if entry is None:
        return None
    if entry.get('state') in ('translated', 'revision'):
        ledger_lib.transition(ledger, book, 'review')
        ledger_lib.save(root, ledger)
    return entry.get('state')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--repo', type=Path, default=Path.cwd())
    parser.add_argument('command', choices=['next', 'start', 'inventory', 'verify', 'prepare-complete', 'rebaseline'])
    parser.add_argument('--drop-unreferenced', action='store_true', help='rebaseline: also drop slots whose image the text no longer uses')
    parser.add_argument('--book')
    parser.add_argument('--manifest')
    parser.add_argument('--audit')
    parser.add_argument('--defer-history', action='store_true',
                        help='Explicitly keep original images in history (also the default when no --audit is given)')
    args = parser.parse_args()
    root = args.repo.resolve()
    registry_path = root / REGISTRY
    registry = json.loads(registry_path.read_text()) if registry_path.exists() else {'schema': 1, 'books': {}}
    if args.command == 'next':
        result = select(root, registry)
    elif args.command == 'inventory':
        result = inventory(root, args.book)
    elif args.command == 'rebaseline':
        result = rebaseline(root, args.book, args.drop_unreferenced)
    elif args.command == 'start':
        if args.book:  # explicit book (e.g. outside the History & Geography queue)
            if not (root / args.book).is_file():
                raise ValueError('Book not found: ' + args.book)
            entry = ledger_lib.load(root)['books'].get(args.book, ledger_lib.describe(args.book))
            if not ledger_lib.redrawable(entry):
                raise ValueError('ck-redraw only applies to History & Geography student readers: ' + args.book)
            known = registry['books'].get(args.book)
            if known and known.get('status') == 'no_images':
                known = None
            choice = {'book': args.book, 'reason': 'unstarted'} if not known else {'book': args.book, 'reason': 'resume', 'record': known}
        else:
            choice = select(root, registry)
        if choice['book'] is None:
            result = choice
        elif choice['reason'] != 'unstarted':
            result = choice
        else:
            book = choice['book']
            book_id = re.sub(r'[^a-z0-9]+', '-', Path(book).stem.lower()).strip('-') + '-' + hashlib.sha256(book.encode()).hexdigest()[:6]
            manifest_rel = f'docs/redraw/books/{book_id}/manifest.json'
            manifest_file = root / manifest_rel
            if manifest_file.exists():
                manifest = json.loads(manifest_file.read_text())
                if manifest['book'] != book:
                    raise ValueError('Existing run belongs to another book')
            else:
                manifest = inventory(root, book)
                manifest.update(book_id=book_id, run_id=str(uuid.uuid4()), status='in_progress', batches=[],
                                owned_tracked_paths=[book, REGISTRY, manifest_rel],
                                original_paths=sorted({i['old_local_path'] for i in manifest['items'] if i.get('old_local_path')}))
                dump(manifest_file, manifest)
            registry['books'][book] = {'status': manifest['status'], 'run_id': manifest['run_id'], 'manifest': manifest_rel}
            dump(registry_path, registry)
            result = dict(choice, record=registry['books'][book])
    else:
        manifest_path = local(root, args.manifest)
        manifest = json.loads(manifest_path.read_text())
        result = verify(root, manifest)
        if args.command == 'prepare-complete':
            browser_proof(manifest)
            left = placeholders(root, manifest['book'])
            if left:
                raise ValueError(f'{left} <!-- figure --> placeholder(s) remain; replace each with an image or remove it')
            # History cleanup only runs when the user asks for it (`--audit` after purge.py).
            # Without an audit: nothing to clean -> complete; originals still in Git -> history_deferred.
            if not args.audit and not originals_in_history(root, manifest):
                manifest['status'] = 'complete'
                manifest['verification'] = dict(manifest.get('verification', {}), scripted=result)
                dump(manifest_path, manifest)
                registry['books'][manifest['book']] = {
                    'status': 'complete', 'run_id': manifest['run_id'], 'manifest': args.manifest,
                    'history': 'no_original_images_in_git',
                    'book_sha256': digest(local(root, manifest['book'])), 'manifest_sha256': digest(manifest_path)}
                dump(registry_path, registry)
                result['book_state'] = advance_state(root, manifest['book'])
                result.update(commit_trailers=[f"Redraw-Book: {manifest['book']}", f"Redraw-Run: {manifest['run_id']}"],
                              state='prepared (no original images in Git history); not complete until the scoped commit exists')
                print(json.dumps(result, ensure_ascii=False, indent=2))
                return
            if not args.audit or args.defer_history:
                manifest['status'] = 'history_deferred'
                manifest['verification'] = dict(manifest.get('verification', {}), scripted=result)
                dump(manifest_path, manifest)
                registry['books'][manifest['book']] = {
                    'status': 'history_deferred', 'run_id': manifest['run_id'], 'manifest': args.manifest,
                    'book_sha256': digest(local(root, manifest['book'])), 'manifest_sha256': digest(manifest_path)}
                dump(registry_path, registry)
                result['book_state'] = advance_state(root, manifest['book'])
                result.update(commit_trailers=[f"Redraw-Book: {manifest['book']}", f"Redraw-Run: {manifest['run_id']}"],
                              state='prepared with history cleanup deferred; not done until the scoped commit exists')
                print(json.dumps(result, ensure_ascii=False, indent=2))
                return
            audit_path = local(root, args.audit)
            audit = json.loads(audit_path.read_text())
            if audit.get('run_id') != manifest['run_id'] or audit.get('original_blobs_remaining') != 0 or audit.get('original_paths_remaining') != 0:
                raise ValueError('History cleanup has not been verified for this run')
            if manifest['original_paths'] and git(root, 'log', '--all', '--format=%H', '--', *manifest['original_paths']).strip():
                raise ValueError('Original image paths remain in history')
            for oid in audit.get('original_blob_ids', []):
                if subprocess.run(['git', '-C', str(root), 'cat-file', '-e', oid], capture_output=True).returncode == 0:
                    raise ValueError('An original image blob still exists: ' + oid)
            manifest['status'] = 'complete'
            manifest['verification'] = dict(manifest.get('verification', {}), scripted=result)
            dump(manifest_path, manifest)
            entry = {'status': 'complete', 'run_id': manifest['run_id'], 'manifest': args.manifest,
                     'history_audit': args.audit, 'book_sha256': digest(local(root, manifest['book'])),
                     'manifest_sha256': digest(manifest_path)}
            registry['books'][manifest['book']] = entry
            dump(registry_path, registry)
            result['book_state'] = advance_state(root, manifest['book'])
            result.update(commit_trailers=[f"Redraw-Book: {manifest['book']}", f"Redraw-Run: {manifest['run_id']}"],
                          state='prepared; not complete until the scoped commit exists')
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == '__main__':
    try:
        main()
    except (ValueError, OSError, KeyError, subprocess.CalledProcessError) as error:
        print(str(error), file=sys.stderr)
        sys.exit(1)
