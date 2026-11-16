"""Shared book state ledger (docs/books.json) used by ck-trans, ck-redraw, the site builder and the local admin.

State machine (per document, keyed by repo-relative Markdown path):

  untranslated ─ck-trans→ translated ─ck-redraw→ review ─human→ publishable
                     └────(History TG: no redraw)──┘   ↑   │            │
                                                       │   └─human→ revision ←┘
                                                       └──────agent──────┘

* History & Geography student readers: untranslated → translated → (redraw) → review → publishable.
* History & Geography teacher guides: untranslated → review (translation done) → publishable.
* Science: for now never beyond `translated` (ck-redraw does not apply).
* `published` is sticky: it turns on when a document first becomes publishable and stays on while the
  document goes through later revision/review cycles, until explicitly unpublished. The public site
  shows exactly the documents with `published: true`.
"""
import argparse
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys

LEDGER = 'docs/books.json'
REDRAW_REGISTRY = 'docs/redraw/registry.json'
STATES = {
    'untranslated': '未處理',
    'translated': '已翻譯',
    'review': '待審核',
    'revision': '待 agent 修改',
    'publishable': '可發布',
}
# Allowed transitions without --force: (from, to) -> who normally performs it.
TRANSITIONS = {
    ('untranslated', 'translated'): 'ck-trans',
    ('untranslated', 'review'): 'ck-trans',
    ('translated', 'review'): 'ck-redraw',
    ('review', 'publishable'): 'human',
    ('review', 'revision'): 'human',
    ('publishable', 'revision'): 'human',
    ('publishable', 'review'): 'human',
    ('revision', 'review'): 'agent',
}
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
    if entry.get('subject') != HISTORY:
        return 'translated'
    return 'publishable'


def redrawable(entry):
    return entry.get('subject') == HISTORY and entry.get('type') == STUDENT_READER


def allowed(entry, target):
    return not (target in ('review', 'revision', 'publishable') and max_state(entry) == 'translated')


def transition(ledger, book, target, force=False):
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
    if not force and (current, target) not in TRANSITIONS:
        raise ValueError(f'{book}: transition {current} → {target} is not allowed (use --force for a manual override)')
    entry['state'] = target
    if target == 'publishable':
        entry['published'] = True
    return entry


def redraw_done(root, book):
    path = Path(root) / REDRAW_REGISTRY
    if not path.is_file():
        return False
    record = json.loads(path.read_text()).get('books', {}).get(book, {})
    return record.get('status') in ('complete', 'history_deferred')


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
    entry = ledger['books'].setdefault(book, dict(describe(book), state='untranslated', published=False))
    zh = cjk_count((root / book).read_text(encoding='utf-8'))
    translation = dict(entry.get('translation', {}), audit_verdict='完整翻譯', zh_chars=zh)
    if pdf:
        words, pages = pdf_metrics(pdf)
        translation.update(pdf_words=words, pdf_pages=pages, ratio=round(zh / words, 2) if words else None)
    entry['translation'] = translation
    target = translated_state(root, entry, book)
    entry['state'] = target  # a retranslation may move a later state back to review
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
            problems.append(f'{book}: unknown state {state!r}')
            continue
        if not allowed(entry, state):
            problems.append(f'{book}: {entry.get("subject")} cannot be {state}')
        if entry.get('published') and entry.get('subject') != HISTORY:
            problems.append(f'{book}: only History & Geography can be published')
        if state != 'untranslated' and not (Path(root) / book).is_file():
            problems.append(f'{book}: state {state} but Markdown is missing')
        if redrawable(entry) and state in ('review', 'revision', 'publishable') and not redraw_done(root, book):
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
    listing.add_argument('--published', action='store_true')
    show = sub.add_parser('show')
    show.add_argument('book')
    setter = sub.add_parser('set', help='Move a document to another state')
    setter.add_argument('book')
    setter.add_argument('state', choices=list(STATES))
    setter.add_argument('--force', action='store_true', help='Manual override of the transition table')
    unpublish = sub.add_parser('unpublish', help='Remove a document from the public site')
    unpublish.add_argument('book')
    translated = sub.add_parser('record-translation', help='ck-trans: refresh metrics and advance state')
    translated.add_argument('book')
    translated.add_argument('--pdf', type=Path, help='Source PDF for word/page counts')
    sub.add_parser('check', help='Validate the ledger against the rules and the redraw registry')
    args = parser.parse_args()
    root = args.repo.resolve()
    ledger = load(root)
    if args.command == 'summary':
        result = summary(ledger)
    elif args.command == 'list':
        result = [dict(book=b, **{k: e.get(k) for k in ('subject', 'grade', 'type', 'state', 'published')})
                  for b, e in sorted(ledger['books'].items(), key=lambda kv: sort_key(*kv))
                  if (not args.state or e.get('state') == args.state) and (not args.subject or e.get('subject') == args.subject)
                  and (not args.type or e.get('type') == args.type) and (not args.published or e.get('published'))]
    elif args.command == 'show':
        result = ledger['books'].get(args.book) or sys.exit('Not in ledger: ' + args.book)
    elif args.command == 'set':
        result = transition(ledger, args.book, args.state, force=args.force)
        save(root, ledger)
    elif args.command == 'unpublish':
        ledger['books'][args.book]['published'] = False
        result = ledger['books'][args.book]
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
