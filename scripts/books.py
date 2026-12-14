"""Shared book state ledger (docs/books.json) used by ck-trans, ck-redraw-hg, the site builder and the local admin.

State machine (per document, keyed by repo-relative Markdown path):

  untranslated ─ck-trans→ translated ─ck-redraw-hg→ review ─通過→ approved ─發布→ published
       └──────ck-trans (History TG)──────────────┘ ↑  │  ↑      │  ↑            │
                                ↑                  │  │  └─重審─┘  └────撤回────┘
                                │ ck-revise／取消修改└──┴─修改→ revision
                                └─────────重繪───────┘

* History & Geography student readers: untranslated → translated → (redraw) → review → approved → published.
  重繪 sends a student reader under review back to `translated` with `redraw_requested`, so ck-redraw-hg
  re-plans and redraws the whole book.
* History & Geography teacher guides: untranslated → review (no redraw) → approved → published.
* Science student readers: untranslated ─ck-trans→ translated ─ck-redraw-sci→ review → approved → published, with the same
  修改 (revision, handled by ck-revise) and 重繪 (back to `translated`; ck-redraw-sci re-plans the book's visuals).
  Science has no redraw manifest: its assets (SVG, photos, labs, comics) are tracked in the book folder.
* The public site shows exactly the documents in state `published`. Text and image notes may only be
  edited in untranslated/translated/review; approved and published books must be sent back to review
  (重審, after 撤回 for a published book) before they change.
"""
import argparse
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys

LEDGER = 'docs/books.json'
# Each redraw run keeps its work in one manifest; the ledger state is the lifecycle.
REDRAW_MANIFESTS = ('docs/redraw/books/*/manifest.json', 'docs/redraw-pilot/*/manifest.json')
STATES = {
    'untranslated': '未處理',
    'translated': '已翻譯',
    'review': '待審核',
    'approved': '已審核',
    'published': '已發布',
    'revision': '待修改',
}
# The only allowed transitions: (from, to) -> who performs it.
TRANSITIONS = {
    ('untranslated', 'translated'): 'ck-trans',
    ('untranslated', 'review'): 'ck-trans',
    ('translated', 'review'): 'ck-redraw-hg / ck-redraw-sci',
    ('review', 'approved'): 'human',
    ('review', 'revision'): 'human',
    ('review', 'translated'): 'human',  # 重繪: ck-redraw-hg / ck-redraw-sci redraws the whole book
    ('revision', 'review'): 'ck-revise / human',  # human: 取消修改
    ('approved', 'published'): 'human',
    ('approved', 'review'): 'human',
    ('published', 'approved'): 'human',
}
EDITABLE_STATES = ('untranslated', 'translated', 'review')
# States that require a completed redraw for a student reader.
REVIEWED_STATES = ('review', 'approved', 'published', 'revision')
SUBJECTS = ('History & Geography', 'Science')
GRADE_ORDER = ['Kindergarten'] + ['Grade %d' % n for n in range(1, 9)]
HISTORY = 'History & Geography'
STUDENT_READER = 'Student Reader'
TEACHER_GUIDE = 'Teacher Guide'


def book_id(book):
    """Stable per-document ID shared by the redraw manifests, the site routes and the review files."""
    return re.sub(r'[^a-z0-9]+', '-', Path(book).stem.lower()).strip('-') + '-' + hashlib.sha256(book.encode()).hexdigest()[:6]


def load(root):
    path = Path(root) / LEDGER
    if not path.is_file():
        return {'schema': 1, 'books': {}}
    return json.loads(path.read_text(encoding='utf-8'))


def save(root, ledger):
    path = Path(root) / LEDGER
    ledger['books'] = dict(sorted(ledger['books'].items(), key=lambda kv: sort_key(kv[0], kv[1])))
    temporary = path.with_name(path.name + '.tmp')
    temporary.write_text(json.dumps(ledger, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    temporary.replace(path)


def sort_key(book, entry):
    subject = entry.get('subject', book.split('/')[0])
    grade = entry.get('grade', '')
    return (SUBJECTS.index(subject) if subject in SUBJECTS else len(SUBJECTS),
            GRADE_ORDER.index(grade) if grade in GRADE_ORDER else len(GRADE_ORDER), book)


def describe(book):
    """Infer subject/grade/type from a repo-relative Markdown path."""
    parts = book.split('/')
    subject = parts[0]
    grade = parts[1] if len(parts) > 2 else ''
    stem = Path(book).stem
    kind = TEACHER_GUIDE if re.search(r'(^|[_\-\s])(TG|Teacher[-_ ]Guide)([_\-\s.]|$)', stem, re.I) else STUDENT_READER
    return {'subject': subject, 'grade': grade, 'type': kind}


def max_state(entry):
    """Highest state a document may reach under the current rules."""
    return 'published'


def editable(entry):
    """Text and image notes may change only before a book is approved."""
    return entry.get('state', 'untranslated') in EDITABLE_STATES


def redrawable(entry):
    """Student readers whose visuals a redraw skill re-plans: ck-redraw-hg (History) or ck-redraw-sci (Science)."""
    return entry.get('subject') in SUBJECTS and entry.get('type') == STUDENT_READER


def manifest_tracked(entry):
    """History student readers record their artwork in a redraw manifest; Science keeps assets in the book folder."""
    return entry.get('subject') == HISTORY and entry.get('type') == STUDENT_READER


def allowed(entry, target):
    """Whether the rules let this document reach `target` from its current state."""
    cap = max_state(entry)
    if cap == 'translated' and target in REVIEWED_STATES:
        return False
    if cap == 'review' and target in ('approved', 'published'):
        return False
    # 重繪 only makes sense for a document ck-redraw-hg can pick up again.
    return not (entry.get('state') == 'review' and target == 'translated' and not redrawable(entry))


def transition(ledger, book, target):
    if target not in STATES:
        raise ValueError('Unknown state: ' + target)
    entry = ledger['books'].get(book)
    if entry is None:
        raise ValueError('Book is not in the ledger: ' + book)
    if not allowed(entry, target):
        raise ValueError(f'{book}: {entry.get("subject")} documents cannot reach {target} under the current rules')
    current = entry.get('state', 'untranslated')
    if current == target:
        return entry
    if (current, target) not in TRANSITIONS:
        raise ValueError(f'{book}: transition {STATES.get(current, current)} → {STATES[target]} is not allowed')
    entry['state'] = target
    if (current, target) == ('review', 'translated'):
        entry['redraw_requested'] = True
    else:
        entry.pop('redraw_requested', None)
    return entry


def migrate(ledger):
    """Convert the old publishable/published-flag ledger to the current states; returns entries changed."""
    changed = 0
    for entry in ledger['books'].values():
        before = dict(entry)
        if entry.get('state') == 'publishable':
            entry['state'] = 'published' if entry.get('published') else 'approved'
        entry.pop('published', None)
        changed += entry != before
    return changed


def redraw_manifests(root):
    """Map each book to (repo-relative manifest path, manifest) of its redraw run."""
    root = Path(root)
    found = {}
    for pattern in REDRAW_MANIFESTS:
        for path in sorted(root.glob(pattern)):
            manifest = json.loads(path.read_text())
            if isinstance(manifest.get('book'), str) and isinstance(manifest.get('items'), list):
                found[manifest['book']] = (path.relative_to(root).as_posix(), manifest)
    return found


def redraw_manifest(root, book):
    return redraw_manifests(root).get(book, (None, None))


def figure_placeholders(root, book):
    """`<!-- figure -->` markers that ck-trans leaves where an illustration belongs."""
    path = Path(root) / book
    return len(re.findall(r'<!--\s*figure\b', path.read_text())) if path.is_file() else 0


def redraw_done(root, book):
    """A finished redraw whose pictures still cover the text (no unfilled figure markers)."""
    manifest = redraw_manifest(root, book)[1]
    return bool(manifest) and manifest.get('status') == 'complete' and not figure_placeholders(root, book)


def translated_state(root, entry, book):
    """State a document enters after a (re)translation is committed."""
    if entry.get('subject') != HISTORY:
        return 'translated'
    if entry.get('type') == TEACHER_GUIDE:
        return 'review'
    return 'review' if redraw_done(root, book) else 'translated'


def cjk_count(text):
    return len(re.findall(r'[㐀-䶿一-鿿豈-﫿]', text))


def pdf_metrics(pdf):
    text = subprocess.check_output(['pdftotext', '-q', str(pdf), '-'], text=True, errors='replace')
    info = subprocess.check_output(['pdfinfo', str(pdf)], text=True, errors='replace')
    pages = re.search(r'^Pages:\s+(\d+)', info, re.M)
    return len(re.findall(r"[A-Za-z']+", text)), int(pages[1]) if pages else None


def record_translation(root, ledger, book, pdf=None):
    """ck-trans hook: refresh translation metrics and advance the state."""
    root = Path(root)
    entry = ledger['books'].setdefault(book, dict(describe(book), state='untranslated'))
    if entry.get('state') == 'published':
        raise ValueError(f'{book}: withdraw the published book (撤回) before re-translating it')
    zh = cjk_count((root / book).read_text(encoding='utf-8'))
    translation = dict(entry.get('translation', {}), audit_verdict='完整翻譯', zh_chars=zh)
    if pdf:
        words, pages = pdf_metrics(pdf)
        translation.update(pdf_words=words, pdf_pages=pages, ratio=round(zh / words, 2) if words else None)
    entry['translation'] = translation
    target = translated_state(root, entry, book)
    entry['state'] = target  # a retranslation may move a later state (approved, revision) back to review
    return entry


def summary(ledger):
    counts = {}
    for entry in ledger['books'].values():
        key = (entry.get('subject'), entry.get('type'), entry.get('state'))
        counts[key] = counts.get(key, 0) + 1
    return [{'subject': s, 'type': t, 'state': st, 'label': STATES.get(st), 'count': n}
            for (s, t, st), n in sorted(counts.items(), key=lambda kv: (str(kv[0][0]), str(kv[0][1]), list(STATES).index(kv[0][2]) if kv[0][2] in STATES else 99))]


def check(root, ledger):
    problems = []
    for book, entry in ledger['books'].items():
        state = entry.get('state')
        expected = describe(book)
        for key in ('subject', 'grade', 'type'):
            if entry.get(key) != expected[key]:
                problems.append(f'{book}: {key} is {entry.get(key)!r}, path implies {expected[key]!r}')
        if state not in STATES:
            problems.append(f'{book}: unknown state {state!r}' + ('; run `books.py migrate`' if state == 'publishable' else ''))
            continue
        if not allowed(entry, state):
            problems.append(f'{book}: {entry.get("subject")} cannot be {state}')
        if 'published' in entry:
            problems.append(f'{book}: legacy "published" flag; run `books.py migrate`')
        if state != 'untranslated' and not (Path(root) / book).is_file():
            problems.append(f'{book}: state {state} but Markdown is missing')
        if manifest_tracked(entry) and state in REVIEWED_STATES and not redraw_done(root, book):
            problems.append(f'{book}: student reader in {state} without a completed redraw record')
    return problems


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('--repo', type=Path, default=Path(__file__).resolve().parents[1])
    sub = parser.add_subparsers(dest='command', required=True)
    sub.add_parser('summary', help='Count documents per subject/type/state')
    listing = sub.add_parser('list', help='List documents in curriculum order')
    listing.add_argument('--state', choices=list(STATES))
    listing.add_argument('--subject', choices=SUBJECTS)
    listing.add_argument('--type', choices=[STUDENT_READER, TEACHER_GUIDE])
    show = sub.add_parser('show')
    show.add_argument('book')
    setter = sub.add_parser('set', help='Move a document to another state')
    setter.add_argument('book')
    setter.add_argument('state', choices=list(STATES))
    sub.add_parser('migrate', help='Convert the old publishable/published ledger to the current states')
    translated = sub.add_parser('record-translation', help='ck-trans: refresh metrics and advance state')
    translated.add_argument('book')
    translated.add_argument('--pdf', type=Path, help='Source PDF for word/page counts')
    sub.add_parser('check', help='Validate the ledger against the rules and the redraw manifests')
    args = parser.parse_args()
    root = args.repo.resolve()
    ledger = load(root)
    if args.command == 'summary':
        result = summary(ledger)
    elif args.command == 'list':
        result = [dict(book=b, **{k: e.get(k) for k in ('subject', 'grade', 'type', 'state')})
                  for b, e in sorted(ledger['books'].items(), key=lambda kv: sort_key(*kv))
                  if (not args.state or e.get('state') == args.state) and (not args.subject or e.get('subject') == args.subject)
                  and (not args.type or e.get('type') == args.type)]
    elif args.command == 'show':
        result = ledger['books'].get(args.book) or sys.exit('Not in ledger: ' + args.book)
    elif args.command == 'set':
        result = transition(ledger, args.book, args.state)
        save(root, ledger)
    elif args.command == 'migrate':
        result = {'changed': migrate(ledger)}
        save(root, ledger)
    elif args.command == 'record-translation':
        result = record_translation(root, ledger, args.book, args.pdf)
        save(root, ledger)
    else:
        result = check(root, ledger)
        print(json.dumps(result, ensure_ascii=False, indent=2))
        sys.exit(1 if result else 0)
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == '__main__':
    try:
        main()
    except (ValueError, OSError, KeyError, subprocess.CalledProcessError) as error:
        print(str(error), file=sys.stderr)
        sys.exit(1)
