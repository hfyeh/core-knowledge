"""Image review notes (docs/books/reviews/<book-id>.json) shared by the local admin and the ck-revise skill.

The human drafts notes as HTML comments in the Markdown with the admin's 插入註記 menu (see NOTE):
a `*-fix` marker sits after the picture or lab it changes; `image`, `svg`, `svg-anim`, `photo` and `lab`
mark where a new one goes. `image-fix` asks for a local edit of a Gemini picture only; a new picture is drawn
whole (to replace a picture, add a new one and delete the old reference). 修改 (`review` → `revision`) turns the
markers into a submitted round of notes (each keeps its marker text); ck-revise resolves every note,
removing or replacing its marker, and `finish` returns the book to `review`. 取消修改 drops the unhandled
notes from the round; their markers are still in the text and are drafts again.

History readers address slots from their redraw manifest and install images with `apply`. Science books have
no manifest: a slot is an asset referenced in the Markdown (diagram SVG, photo, Gemini illustration, comic,
<ck-lab>), its id the
reference path; the agent changes the asset with the matching skill and records the note with `done`.
"""
import argparse
from datetime import datetime, timezone
import json
from pathlib import Path
import re
import shutil
import sys
from urllib.parse import quote, unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'skills/ck-redraw-hg/scripts'))
sys.path.insert(0, str(ROOT / 'scripts'))
import books as ledger_lib  # noqa: E402
from workflow import browser_proof, digest, dump, local, rebaseline, verify  # noqa: E402

REVIEWS = 'docs/books/reviews'
# image* = Gemini pictures (History readers; Science comics and .webp illustrations); svg/photo/lab = Science assets
# (ck-svg, cc-photo, ck-lab).
NOTE = re.compile(r'<!--\s*(image-fix|image|svg-anim|svg-fix|svg|photo-fix|photo|lab-fix|lab):\s*([\s\S]*?)-->')
NEW_KINDS = {'image', 'svg', 'svg-anim', 'photo', 'lab'}
FIX_KINDS = {'image-fix', 'svg-fix', 'photo-fix', 'lab-fix'}
HISTORY_KINDS = {'image', 'image-fix'}
SCIENCE_KINDS = NEW_KINDS | FIX_KINDS
OPEN, DONE, FAILED = 'open', 'done', 'failed'


def now():
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat()


def review_path(root, book):
    return Path(root) / REVIEWS / (ledger_lib.book_id(book) + '.json')


def load(root, book):
    path = review_path(root, book)
    return json.loads(path.read_text()) if path.is_file() else {'book': book, 'rounds': []}


def save(root, data):
    path = review_path(root, data['book'])
    path.parent.mkdir(parents=True, exist_ok=True)
    dump(path, data)


def all_notes(data):
    return [note for rnd in data['rounds'] for note in rnd['notes']]


def next_id(data):
    numbers = [int(n['id'][1:]) for n in all_notes(data) if re.fullmatch(r'n\d+', n['id'])]
    return 'n' + str(max(numbers, default=0) + 1)


def manifest_for(root, book):
    manifest_rel, manifest = ledger_lib.redraw_manifest(root, book)
    if not manifest or manifest.get('status') != 'complete':
        return None, None
    return manifest_rel, manifest


IMAGE_REF = re.compile(r'!\[([^\]]*)\]\(<?([^)\s>]+)>?\)')
LAB_TAG = re.compile(r'<ck-lab\b([^>]*)>')
ATTR = re.compile(r'([\w-]+)="([^"]*)"')
PHOTO_SUFFIXES = {'.jpg', '.jpeg', '.png', '.webp', '.gif'}


def is_science(root, book):
    entry = ledger_lib.load(root)['books'].get(book) or ledger_lib.describe(book)
    return entry.get('subject') == 'Science' and entry.get('type') == ledger_lib.STUDENT_READER


def science_slots(root, book):
    """Assets a Science book shows, in text order: id = reference path; kind tells which skill changes it."""
    text = local(Path(root), book).read_text(encoding='utf-8')
    found = []
    for match in IMAGE_REF.finditer(text):
        ref = unquote(match[2])
        if urlsplit(ref).scheme:
            continue
        suffix = Path(ref).suffix.lower()
        if suffix == '.svg':
            kind = 'comic' if '/comics/' in '/' + ref else 'svg'
        elif suffix == '.webp':  # Science photos are .jpg/.png; a .webp is a Gemini illustration
            kind = 'illustration'
        elif suffix in PHOTO_SUFFIXES:
            kind = 'photo'
        else:
            continue
        found.append((match.start(), {'slot_id': ref, 'kind': kind, 'image': ref, 'alt': match[1]}))
    for match in LAB_TAG.finditer(text):
        attrs = dict(ATTR.findall(match[1]))
        if attrs.get('src'):
            found.append((match.start(), {'slot_id': attrs['src'], 'kind': 'lab', 'image': attrs.get('poster'),
                                          'alt': attrs.get('title', '')}))
    folder = Path(book).parent
    slots, seen = [], set()
    for _, slot in sorted(found, key=lambda pair: pair[0]):
        if slot['slot_id'] in seen:
            continue
        seen.add(slot['slot_id'])
        if slot['image']:
            slot['image'] = (folder / slot['image']).as_posix()
        slots.append(slot)
    return slots


def slot_ids(root, book):
    if is_science(root, book):
        return {s['slot_id'] for s in science_slots(root, book)}
    _, manifest = manifest_for(root, book)
    return {i['slot_id'] for i in manifest['items'] if i.get('slot_id')} if manifest else set()


def can_note(root, book):
    """Image notes exist only under review: for a redrawn History reader or a Science reader."""
    state = ledger_lib.load(root)['books'].get(book, {}).get('state')
    return state == 'review' and (is_science(root, book) or manifest_for(root, book)[1] is not None)


def require_note_state(root, book):
    if not can_note(root, book):
        raise ValueError('此狀態不可送出圖片註記：只有待審核且已重繪的書可以按「修改」')


def _nearest_ref(text, pos):
    """The image or lab referenced last before `pos`: (kind, ref) with kind 'image' or 'lab'."""
    best = None
    for match in IMAGE_REF.finditer(text, 0, pos):
        best = (match.start(), 'image', unquote(match[2]))
    for match in LAB_TAG.finditer(text, 0, pos):
        src = dict(ATTR.findall(match[1])).get('src')
        if src and (best is None or match.start() > best[0]):
            best = (match.start(), 'lab', src)
    return best[1:] if best else (None, None)


def _excerpt(marker):
    return marker if len(marker) <= 50 else marker[:47] + '…'


def draft_notes(root, book, text=None):
    """The note markers in the book's text, resolved to slots, in text order (no ids yet)."""
    root = Path(root)
    if text is None:
        text = local(root, book).read_text(encoding='utf-8')
    science = is_science(root, book)
    manifest = None if science else manifest_for(root, book)[1]
    by_url = {}
    for item in (manifest or {}).get('items', []):
        by_url.setdefault(unquote(urlsplit(item['new_url']).path), item.get('slot_id'))
    notes = []
    for match in NOTE.finditer(text):
        kind, body, marker = match[1], match[2].strip(), match[0]
        if kind not in (SCIENCE_KINDS if science else HISTORY_KINDS):
            raise ValueError(f'此書不能用這種註記：{_excerpt(marker)}')
        if not body:
            raise ValueError(f'註記沒有內容：{_excerpt(marker)}')
        note = {'kind': kind, 'marker': marker, 'text': body, 'slot_id': None,
                'new_figure': kind in NEW_KINDS, 'redraw': kind in NEW_KINDS}
        if kind in FIX_KINDS:
            ref_kind, ref = _nearest_ref(text, match.start())
            if ref is None:
                raise ValueError(f'註記上方找不到要修改的圖：{_excerpt(marker)}')
            if science:
                suffix = Path(urlsplit(ref).path).suffix.lower()
                actual = ('lab-fix' if ref_kind == 'lab' else
                          'image-fix' if suffix == '.svg' and '/comics/' in '/' + ref else
                          'svg-fix' if suffix == '.svg' else
                          'image-fix' if suffix == '.webp' else 'photo-fix')
                # Older menus wrote svg-fix for a comic page and photo-fix for a .webp illustration.
                if actual == 'image-fix' and kind == ('photo-fix' if suffix == '.webp' else 'svg-fix'):
                    note['kind'] = kind = 'image-fix'
                if actual != kind:
                    raise ValueError(f'註記種類和上方的圖不符（上方是 {ref}）：{_excerpt(marker)}')
                note['slot_id'] = ref
            else:
                note['slot_id'] = by_url.get(urlsplit(ref).path)
                if not note['slot_id']:
                    raise ValueError(f'註記上方的圖不在重繪紀錄中（{ref}）：{_excerpt(marker)}')
        notes.append(note)
    seen = set()
    for note in notes:
        if note['marker'] in seen:
            raise ValueError(f'有兩則一模一樣的註記，請改寫其中一則：{_excerpt(note["marker"])}')
        seen.add(note['marker'])
    return notes


def submit(root, book):
    """修改: turn the note markers in a reviewed book into a round for the agent (review → revision)."""
    require_note_state(root, book)
    notes = draft_notes(root, book)
    if not notes:
        raise ValueError('沒有註記可送出：先用「插入註記」在內文加註記並儲存')
    data = load(root, book)
    ledger = ledger_lib.load(root)
    ledger_lib.transition(ledger, book, 'revision')
    rnd = {'submitted_at': now(), 'notes': []}
    data['rounds'].append(rnd)
    for note in notes:
        rnd['notes'].append(dict(note, id=next_id(data), status=OPEN))
    save(root, data)
    ledger_lib.save(root, ledger)
    return data


def cancel(root, book):
    """取消修改: take a book back from the agent (revision → review).

    Notes the agent has not handled yet leave the round; their markers are still in the text, so they are
    drafts again. Done and failed notes stay as history.
    """
    ledger = ledger_lib.load(root)
    if ledger['books'].get(book, {}).get('state') != 'revision':
        raise ValueError('只有待修改的書可以取消修改')
    data = load(root, book)
    for rnd in data['rounds']:
        rnd['notes'] = [n for n in rnd['notes'] if n['status'] != OPEN]
    data['rounds'] = [r for r in data['rounds'] if r['notes']]
    ledger_lib.transition(ledger, book, 'review')
    save(root, data)
    ledger_lib.save(root, ledger)
    return data


def pending(root, book):
    data = load(root, book)
    return [n for rnd in data['rounds'] if rnd.get('submitted_at') for n in rnd['notes'] if n['status'] != DONE]


def next_book(root):
    ledger = ledger_lib.load(root)
    for book, entry in sorted(ledger['books'].items(), key=lambda kv: ledger_lib.sort_key(*kv)):
        if entry.get('state') == 'revision':
            return {'book': book, 'manifest': manifest_for(root, book)[0], 'notes': pending(root, book)}
    return {'book': None}


def find_note(data, note_id):
    for note in all_notes(data):
        if note['id'] == note_id:
            return note
    raise ValueError('Unknown note: ' + note_id)


def resolve(root, book, note_id, status, message):
    data = load(root, book)
    note = find_note(data, note_id)
    note['status'] = status
    note.setdefault('result', {})['message'] = message
    note['result']['at'] = now()
    save(root, data)
    return note


def mark_done(root, book, note_id, message):
    """Science: the agent changed the asset with ck-svg / cc-photo / ck-lab / the comic tools; record it."""
    if manifest_for(root, book)[1] is not None or not is_science(root, book):
        raise ValueError('done is for Science books; History readers install images with apply')
    if ledger_lib.load(root)['books'].get(book, {}).get('state') != 'revision':
        raise ValueError('只有待修改的書可以處理註記')
    note = find_note(load(root, book), note_id)
    marker = note.get('marker')
    path = local(Path(root), book)
    text = path.read_text(encoding='utf-8')
    if marker and marker in text:
        if note.get('new_figure'):
            raise ValueError('The skill should have replaced this marker with the new asset: ' + marker)
        path.write_text(_remove_marker(text, marker), encoding='utf-8')
    return resolve(root, book, note_id, DONE, message)


def _add_batch(manifest, note, prompt, conversation, source):
    batch_id = f"revise-{note['id']}-{len(manifest.get('batches', [])) + 1}"
    manifest.setdefault('batches', []).append({'id': batch_id, 'prompt': prompt, 'conversation': conversation,
                                               'source': source, 'items': [], 'status': 'accepted', 'note': note['id']})
    return batch_id


def _revision_name(folder, stem):
    base = re.sub(r'-r\d+$', '', stem)
    n = 1
    while any((folder / f'{base}-r{n}{ext}').exists() for ext in ('.png', '.webp')):
        n += 1
    return f'{base}-r{n}'


def _remove_marker(text, marker):
    """Drop a handled marker together with the blank line it was given."""
    at = text.index(marker)
    before, after = text[:at].rstrip('\n '), text[at + len(marker):].lstrip('\n ')
    if not before:
        return after
    return before + ('\n\n' + after if after else '\n')


def _replace_url(text, old, new):
    for spelling in {old, unquote(old), quote(unquote(old), safe='/')}:
        text = text.replace('(' + spelling + ')', '(' + new + ')').replace('"' + spelling + '"', '"' + new + '"')
        text = text.replace('(<' + spelling + '>)', '(<' + new + '>)')
    return text


def apply_image(root, book, note_id, png, review_notes, prompt, conversation, alt=None):
    """Put an accepted PNG into the book for one note, convert it to WebP and re-baseline the hashes."""
    import webp
    root = Path(root)
    data = load(root, book)
    note = find_note(data, note_id)
    manifest_rel, manifest = manifest_for(root, book)
    if manifest is None:
        raise ValueError('Book has no finished redraw manifest: ' + book)
    png = Path(png).resolve()
    book_path = local(root, book)
    text = book_path.read_text()
    batch = _add_batch(manifest, note, prompt, conversation, str(png))
    review = {'status': 'pass', 'notes': review_notes}
    marker = note.get('marker')
    if not marker or text.count(marker) != 1:
        raise ValueError('The note marker must appear exactly once in the text: ' + str(marker))
    if note.get('new_figure'):
        sample = manifest['items'][0]['new_url']
        folder_url = sample.rsplit('/', 1)[0] if '/' in sample else ''
        folder = local(root, str(Path(book).parent / unquote(folder_url)))
        name = _revision_name(folder, 'new-' + note_id)
        target = folder / (name + '.png')
        url = (folder_url + '/' if folder_url else '') + quote(name) + '.png'
        shutil.copyfile(png, target)
        if not alt:
            raise ValueError('A new figure needs --alt text')
        text = text.replace(marker, '![' + alt + '](' + url + ')')
        slot = 'image-new-' + note_id
        manifest['items'].append({'slot_id': slot, 'kind': 'image', 'old_url': 'new:' + slot, 'old_local_path': None,
                                  'context': note['text'], 'brief': note['text'], 'alt': alt, 'new_url': url,
                                  'sha256': digest(target), 'batch': batch, 'visual_review': review})
        slots = [slot]
    else:
        item = next(i for i in manifest['items'] if i['slot_id'] == note['slot_id'])
        old_url = item['new_url']
        old_file = local(root, str(Path(book).parent / unquote(urlsplit(old_url).path)))
        name = _revision_name(old_file.parent, old_file.stem)
        target = old_file.parent / (name + '.png')
        shutil.copyfile(png, target)
        url = old_url[:old_url.rindex('/') + 1] + quote(name) + '.png' if '/' in old_url else quote(name) + '.png'
        text = _remove_marker(_replace_url(text, old_url, url), marker)
        slots = []
        for other in manifest['items']:
            if other.get('new_url') == old_url:
                other.update(new_url=url, sha256=digest(target), batch=batch, visual_review=review)
                slots.append(other['slot_id'])
    manifest['batches'][-1]['items'] = slots
    book_path.write_text(text)
    dump(local(root, manifest_rel), manifest)
    webp.convert(root, manifest_rel)
    manifest = json.loads(local(root, manifest_rel).read_text())
    verify(root, manifest)
    if not note.get('new_figure'):
        still_used = any(i.get('new_url') == old_url for i in manifest['items'])
        if not still_used and old_file.exists():
            old_file.unlink()  # the previous version stays in Git history
    rebaseline(root, book)
    final = next(i for i in manifest['items'] if i['slot_id'] == slots[0])
    note['status'] = DONE
    note['result'] = {'at': now(), 'new_url': final['new_url'], 'sha256': final['sha256'], 'batch': batch,
                      'message': review_notes}
    save(root, data)
    return note


def finish(root, book):
    """All submitted notes done → verify everything and return the book to review."""
    root = Path(root)
    left = pending(root, book)
    if left:
        raise ValueError('Notes still open or failed: ' + ', '.join(n['id'] + ':' + n['status'] for n in left))
    manifest_rel, manifest = manifest_for(root, book)
    if manifest is not None:
        result = rebaseline(root, book)
        browser_proof(json.loads(local(root, manifest_rel).read_text()))
    else:
        result = None
    ledger = ledger_lib.load(root)
    ledger_lib.transition(ledger, book, 'review')
    ledger_lib.save(root, ledger)
    return {'book': book, 'state': 'review', 'verify': result,
            'paths': [p for p in (book, 'docs/books.json', manifest_rel, str(review_path(root, book).relative_to(root))) if p]}


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('--repo', type=Path, default=ROOT)
    sub = parser.add_subparsers(dest='command', required=True)
    sub.add_parser('next', help='First book waiting for the agent, with its unresolved notes')
    show = sub.add_parser('show')
    show.add_argument('--book', required=True)
    apply = sub.add_parser('apply', help='Install an accepted PNG for a note (edit or new figure)')
    apply.add_argument('--book', required=True)
    apply.add_argument('--note', required=True)
    apply.add_argument('--png', required=True)
    apply.add_argument('--review-notes', required=True, help='What you checked on the new image')
    apply.add_argument('--prompt', required=True, help='Exact prompt sent to Gemini')
    apply.add_argument('--conversation', required=True, help='Gemini conversation URL')
    apply.add_argument('--alt', help='Alt text (required for a new figure)')
    fail = sub.add_parser('fail', help='Record that a note could not be done as asked')
    fail.add_argument('--book', required=True)
    fail.add_argument('--note', required=True)
    fail.add_argument('--message', required=True)
    marked = sub.add_parser('done', help='Science: record a note handled by editing its asset directly')
    marked.add_argument('--book', required=True)
    marked.add_argument('--note', required=True)
    marked.add_argument('--message', required=True, help='What changed and which skill did it')
    done = sub.add_parser('finish', help='All notes done: re-verify and move the book to review')
    done.add_argument('--book', required=True)
    args = parser.parse_args()
    root = args.repo.resolve()
    if args.command == 'next':
        result = next_book(root)
    elif args.command == 'show':
        result = load(root, args.book)
    elif args.command == 'apply':
        result = apply_image(root, args.book, args.note, args.png, args.review_notes, args.prompt, args.conversation, args.alt)
    elif args.command == 'done':
        result = mark_done(root, args.book, args.note, args.message)
    elif args.command == 'fail':
        result = resolve(root, args.book, args.note, FAILED, args.message)
    else:
        result = finish(root, args.book)
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == '__main__':
    try:
        main()
    except (ValueError, OSError, KeyError, StopIteration) as error:
        print(str(error) or type(error).__name__, file=sys.stderr)
        sys.exit(1)
