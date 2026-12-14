"""Local-only admin for the book ledger: browse every document, change states, edit text, annotate images.

Run `npm run admin` (or `python3 scripts/admin_server.py`) and open http://127.0.0.1:8788/.
It binds to 127.0.0.1, is never deployed, and never commits: Git stays in the human's hands.
"""
import argparse
import errno
import html
import json
import re
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import mimetypes
import sys
from urllib.parse import parse_qs, quote, unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))
sys.path.insert(0, str(ROOT / 'skills/ck-redraw-hg/scripts'))
import books as ledger_lib  # noqa: E402
import build_comic  # noqa: E402
import build_site  # noqa: E402
import reviews  # noqa: E402
from workflow import IMAGE_SUFFIXES, inventory, local, rebaseline  # noqa: E402

STATIC = ROOT / 'site/admin'


def title_of(root, book):
    path = root / book
    if not path.is_file():
        return Path(book).stem
    for line in path.read_text(encoding='utf-8').splitlines():
        if line.startswith('# '):
            return line[2:].strip()
    return Path(book).stem


def render(root, book, text):
    def rewrite(url, allow_lab_asset=False):
        parts = urlsplit(url)
        if parts.scheme or parts.netloc or not parts.path:
            return url
        if allow_lab_asset and parts.path.startswith('/vendor/'):
            return url
        target = (root / Path(book).parent / unquote(parts.path)).resolve()
        if not target.is_relative_to(root):
            return '#'
        suffix = target.suffix.lower()
        if suffix in IMAGE_SUFFIXES or (allow_lab_asset and suffix == '.js'):
            return '/file/' + quote(target.relative_to(root).as_posix())
        return '#'
    rewrite._supports_lab = True
    text = reviews.MARKER.sub(lambda m: '\n\n<div class="new-figure">新增插圖位置 ' + html.escape(m[1]) + '</div>\n\n', text)
    text = ASSET_NOTE.sub(lambda m: '\n\n<div class="asset-note">' + ASSET_NOTE_LABEL[m[1] + (m[2] or '')]
                          + '：' + html.escape(m[3].strip()) + '</div>\n\n', text)
    return build_site.render_markdown(text, rewrite)


# Science asset annotations, handled by ck-svg (svg, svg-anim), ck-lab (lab) and cc-photo (photo).
ASSET_NOTE = re.compile(r'<!--\s*(lab|photo|svg)(-fix|-anim)?:\s*([\s\S]*?)-->')
ASSET_NOTE_LABEL = {'lab': '🧪 新增 lab', 'lab-fix': '🧪 修改 lab', 'photo': '📷 新增照片', 'photo-fix': '📷 修改照片',
                    'svg': '✏️ 新增圖解', 'svg-anim': '🎞️ 新增動圖', 'svg-fix': '✏️ 修改圖解／動圖'}


def broken_anchors(body):
    parser = build_site.Links()
    parser.feed(body)
    return sorted({link for link in parser.links if link.startswith('#') and len(link) > 1
                   and unquote(link[1:]) not in parser.ids})


def slots(root, book):
    if reviews.is_science(root, book):
        return [{'slot_id': s['slot_id'], 'kind': s['kind'], 'alt': s['alt'], 'chapter': '',
                 'url': '/file/' + quote(s['image']) if s['image'] else ''}
                for s in reviews.science_slots(root, book)]
    manifest_rel, manifest = reviews.manifest_for(root, book)
    if not manifest:
        return []
    free = {}
    for item in manifest['items']:
        free.setdefault(item['new_url'], []).append(item)
    ordered = []
    for ref in inventory(root, book)['items']:
        bucket = free.get(ref['old_url']) or []
        if bucket:
            item = bucket.pop(0)
            path = (root / Path(book).parent / unquote(urlsplit(item['new_url']).path)).resolve()
            ordered.append({'slot_id': item.get('slot_id') or ref['slot_id'], 'kind': item.get('kind', 'image'),
                            'url': '/file/' + quote(path.relative_to(root).as_posix()),
                            'alt': item.get('final_alt') or item.get('alt') or ref.get('alt') or item.get('brief', ''),
                            'chapter': item.get('chapter', '')})
    return ordered


def transitions(root, book, entry):
    """Legal next states; 修改 (revision) only where image notes are possible."""
    current = entry.get('state')
    return [{'state': target, 'label': ledger_lib.STATES[target], 'by': by}
            for (source, target), by in ledger_lib.TRANSITIONS.items()
            if source == current and ledger_lib.allowed(entry, target)
            and (target != 'revision' or reviews.can_note(root, book))]


class Handler(BaseHTTPRequestHandler):
    root = ROOT

    def log_message(self, fmt, *args):
        sys.stderr.write('[admin] ' + fmt % args + '\n')

    def send(self, status, body, kind='application/json; charset=utf-8'):
        data = body if isinstance(body, bytes) else json.dumps(body, ensure_ascii=False).encode()
        try:
            self.send_response(status)
            self.send_header('Content-Type', kind)
            self.send_header('Content-Length', str(len(data)))
            self.send_header('Cache-Control', 'no-store')
            self.end_headers()
            self.wfile.write(data)
        except (BrokenPipeError, ConnectionResetError):
            # The browser left (reload or navigation) before the reply was sent; nothing to answer.
            self.close_connection = True

    def book_param(self, value):
        if not value or value not in ledger_lib.load(self.root)['books']:
            raise ValueError('Unknown book: ' + str(value))
        local(self.root, value)
        return value

    def do_GET(self):
        url = urlsplit(self.path)
        try:
            if url.path in ('/', '/index.html'):
                return self.send(200, (STATIC / 'index.html').read_bytes(), 'text/html; charset=utf-8')
            if url.path in ('/admin.js', '/admin.css'):
                kind = 'text/javascript' if url.path.endswith('.js') else 'text/css'
                return self.send(200, (STATIC / url.path.lstrip('/')).read_bytes(), kind + '; charset=utf-8')
            if url.path == '/seedling.svg':
                return self.send(200, build_site.SEEDLING.encode(), 'image/svg+xml')
            if url.path == '/favicon.svg':
                return self.send(200, unquote(build_site.FAVICON.split(',', 1)[1]).encode(), 'image/svg+xml')
            if url.path == '/style.css':
                return self.send(200, (ROOT / 'site/style.css').read_bytes(), 'text/css; charset=utf-8')
            if url.path in ('/lab-core.js', '/lab-core.css', '/vendor/matter.min.js'):
                asset = (ROOT / 'site' / url.path.lstrip('/')).resolve()
                if not asset.is_file():
                    return self.send(404, {'error': 'not found'})
                kind = 'text/javascript; charset=utf-8' if asset.suffix == '.js' else 'text/css; charset=utf-8'
                return self.send(200, asset.read_bytes(), kind)
            if url.path.startswith('/file/'):
                target = local(self.root, unquote(url.path[len('/file/'):]))
                suffix = target.suffix.lower()
                if (suffix not in IMAGE_SUFFIXES and suffix != '.js') or not target.is_file():
                    return self.send(404, {'error': 'not found'})
                kind = 'text/javascript; charset=utf-8' if suffix == '.js' else (mimetypes.guess_type(target.name)[0] or 'application/octet-stream')
                return self.send(200, target.read_bytes(), kind)
            if url.path == '/api/books':
                ledger = ledger_lib.load(self.root)
                rows = []
                for book, entry in sorted(ledger['books'].items(), key=lambda kv: ledger_lib.sort_key(*kv)):
                    data = reviews.load(self.root, book)
                    rows.append(dict(book=book, title=title_of(self.root, book), label=ledger_lib.STATES.get(entry.get('state')),
                                     draft_notes=len((reviews.draft(data, create=False) or {'notes': []})['notes']),
                                     pending_notes=len(reviews.pending(self.root, book)),
                                     transitions=transitions(self.root, book, entry),
                                     **{k: entry.get(k) for k in ('subject', 'grade', 'type', 'state')}))
                return self.send(200, {'states': ledger_lib.STATES, 'books': rows})
            if url.path == '/api/book':
                book = self.book_param(parse_qs(url.query).get('path', [''])[0])
                entry = ledger_lib.load(self.root)['books'][book]
                path = self.root / book
                text = path.read_text(encoding='utf-8') if path.is_file() else ''
                data = reviews.load(self.root, book)
                return self.send(200, {
                    'book': book, 'title': title_of(self.root, book), 'entry': entry,
                    'label': ledger_lib.STATES.get(entry.get('state')), 'text': text,
                    'html': render(self.root, book, text) if text else '', 'transitions': transitions(self.root, book, entry),
                    'slots': slots(self.root, book), 'reviews': data,
                    'editable': ledger_lib.editable(entry), 'can_note': reviews.can_note(self.root, book),
                    'next_note_id': reviews.next_id(data), 'redrawn': reviews.is_science(self.root, book) or reviews.manifest_for(self.root, book)[1] is not None})
            return self.send(404, {'error': 'not found'})
        except (ValueError, OSError, KeyError) as error:
            return self.send(400, {'error': str(error)})

    def do_POST(self):
        url = urlsplit(self.path)
        try:
            if self.headers.get('Origin') and urlsplit(self.headers['Origin']).hostname not in ('127.0.0.1', 'localhost'):
                return self.send(403, {'error': 'cross-origin request refused'})
            body = json.loads(self.rfile.read(int(self.headers.get('Content-Length') or 0)) or b'{}')
            book = self.book_param(body.get('path'))
            if url.path == '/api/render':
                rendered = render(self.root, book, body.get('text', ''))
                return self.send(200, {'html': rendered, 'broken_anchors': broken_anchors(rendered)})
            if url.path == '/api/save':
                return self.save_text(book, body.get('text', ''), bool(body.get('confirm_drop')))
            if url.path == '/api/state':
                ledger = ledger_lib.load(self.root)
                if body.get('state') == 'revision':
                    raise ValueError('修改請用 /api/submit（需要圖片註記）')
                if ledger['books'][book].get('state') == 'revision' and body.get('state') == 'review':
                    reviews.cancel(self.root, book)
                    return self.send(200, {'entry': ledger_lib.load(self.root)['books'][book]})
                if body.get('state') == 'published' and reviews.is_science(self.root, book):
                    build_site.science_items(self.root, book)  # refuse open asset notes or missing pictures before CI does
                entry = ledger_lib.transition(ledger, book, body.get('state'))
                ledger_lib.save(self.root, ledger)
                return self.send(200, {'entry': entry})
            if url.path == '/api/notes':
                return self.send(200, {'reviews': reviews.set_draft_notes(self.root, book, body.get('notes', []))})
            if url.path == '/api/submit':
                return self.send(200, {'reviews': reviews.submit(self.root, book)})
            return self.send(404, {'error': 'not found'})
        except (ValueError, OSError, KeyError, json.JSONDecodeError) as error:
            return self.send(400, {'error': str(error)})

    def save_text(self, book, text, confirm_drop):
        entry = ledger_lib.load(self.root)['books'][book]
        if not ledger_lib.editable(entry):
            raise ValueError(f'此狀態不可編輯（{ledger_lib.STATES.get(entry.get("state"))}）：已審核請先重審，已發布請先撤回')
        if not text.strip():
            raise ValueError('Refusing to save an empty document')
        text = text.replace('\r\n', '\n')
        path = local(self.root, book)
        previous = path.read_text(encoding='utf-8') if path.is_file() else None
        # Only anchors this edit breaks block the save; documents may already carry older broken ones.
        before = set(broken_anchors(render(self.root, book, previous))) if previous else set()
        broken = sorted(set(broken_anchors(render(self.root, book, text))) - before)
        if broken:
            return self.send(409, {'error': '目錄或站內連結指向不存在的標題', 'broken_anchors': broken})
        path.write_text(text, encoding='utf-8')
        try:
            result = rebaseline(self.root, book, drop_unreferenced=confirm_drop)
        except ValueError:
            if previous is not None:
                path.write_text(previous, encoding='utf-8')
            raise
        if result and result.get('needs_confirmation'):
            if previous is not None:
                path.write_text(previous, encoding='utf-8')
            return self.send(409, {'error': '這次修改會刪除插圖位置', 'needs_confirmation': result['needs_confirmation']})
        reviews.sync_markers(self.root, book, text)
        # Comic dialogue lives in the image alt text; copy edited wording into the bubble SVGs.
        comics = build_comic.sync_from_book(path)
        return self.send(200, {'saved': True, 'redraw': result, 'comics': comics})


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--port', type=int, default=8788)
    parser.add_argument('--repo', type=Path, default=ROOT)
    args = parser.parse_args()
    Handler.root = args.repo.resolve()
    try:
        server = ThreadingHTTPServer(('127.0.0.1', args.port), Handler)
    except OSError as e:
        if e.errno != errno.EADDRINUSE:
            raise
        raise SystemExit(f'Port {args.port} is already in use: another admin (or an agent\'s copy) is running. '
                         f'Open http://127.0.0.1:{args.port}/ if it is yours, stop it '
                         f'(`ss -ltnp | grep {args.port}` shows the process), or use --port.')
    print(f'Admin at http://127.0.0.1:{args.port}/ (local only; Ctrl+C to stop)', flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print()


if __name__ == '__main__':
    main()
