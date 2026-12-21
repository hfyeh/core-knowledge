import hashlib
import importlib.util
import json
from pathlib import Path
import sys
import tempfile
import threading
import unittest
from urllib.parse import quote
from urllib.request import Request, urlopen
from urllib.error import HTTPError

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))
sys.path.insert(0, str(ROOT / 'skills/ck-redraw-hg/scripts'))
import books  # noqa: E402
import reviews  # noqa: E402
import workflow  # noqa: E402

BOOK = 'History & Geography/Grade 1/B_SR.md'
TEXT = '# 書\n\n[第一章](#第一章)\n\n## 第一章\n\n![甲](images/B_redrawn/image-0001.webp)\n\n文字。\n\n![乙](images/B_redrawn/image-0002.webp)\n'


def sha(path):
    return hashlib.sha256(Path(path).read_bytes()).hexdigest()


class Fixture(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.root = Path(self.tmp.name)
        folder = self.root / 'History & Geography/Grade 1/images/B_redrawn'
        folder.mkdir(parents=True)
        for n, color in ((1, 'red'), (2, 'blue')):
            Image.new('RGB', (8, 8), color).save(folder / f'image-000{n}.webp', 'WEBP')
        (self.root / BOOK).write_text(TEXT)
        self.manifest_rel = 'docs/redraw/books/b/manifest.json'
        manifest = {'book': BOOK, 'run_id': 'run', 'status': 'complete', 'items': [
            {'slot_id': f'image-000{n}', 'kind': 'image', 'old_url': 'old', 'new_url': f'images/B_redrawn/image-000{n}.webp',
             'sha256': sha(folder / f'image-000{n}.webp'), 'visual_review': {'status': 'pass'}} for n in (1, 2)],
            'verification': {'browser': {'images': 2, 'unloaded': 0, 'brokenAnchors': [], 'gallery_cards': 2}}}
        path = self.root / self.manifest_rel
        path.parent.mkdir(parents=True)
        path.write_text(json.dumps(manifest))
        books.save(self.root, {'schema': 1, 'books': {BOOK: dict(books.describe(BOOK), state='review')}})

    def tearDown(self):
        self.tmp.cleanup()

    def entry(self):
        return json.loads((self.root / self.manifest_rel).read_text())

    def state(self):
        return books.load(self.root)['books'][BOOK]['state']


class RebaselineTests(Fixture):
    def test_text_edit_keeps_completion_valid(self):
        (self.root / BOOK).write_text(TEXT.replace('文字。', '改過的文字。'))
        self.assertTrue(workflow.completion_valid(self.root, BOOK, self.entry()))
        workflow.rebaseline(self.root, BOOK)
        self.assertTrue(workflow.completion_valid(self.root, BOOK, self.entry()))

    def test_removing_an_image_needs_confirmation_then_drops_the_slot(self):
        (self.root / BOOK).write_text(TEXT.replace('![乙](images/B_redrawn/image-0002.webp)\n', ''))
        self.assertEqual(workflow.rebaseline(self.root, BOOK)['needs_confirmation'], ['image-0002'])
        result = workflow.rebaseline(self.root, BOOK, drop_unreferenced=True)
        self.assertEqual(result['dropped'], ['image-0002'])
        self.assertTrue(workflow.completion_valid(self.root, BOOK, self.entry()))

    def test_unknown_new_image_reference_is_refused(self):
        (self.root / BOOK).write_text(TEXT + '\n![丙](images/B_redrawn/other.webp)\n')
        with self.assertRaises(ValueError):
            workflow.rebaseline(self.root, BOOK)


class ReviewTests(Fixture):
    def write(self, text):
        (self.root / BOOK).write_text(text)

    def test_marker_submit_apply_edit_and_finish(self):
        marked = TEXT.replace('image-0001.webp)\n', 'image-0001.webp)\n\n<!-- image-fix: 右下方的物件移除 -->\n')
        self.write(marked)
        reviews.submit(self.root, BOOK)
        self.assertEqual(self.state(), 'revision')
        [note] = reviews.pending(self.root, BOOK)
        self.assertEqual((note['id'], note['slot_id'], note['redraw'], note['text']), ('n1', 'image-0001', False, '右下方的物件移除'))
        with self.assertRaises(ValueError):
            reviews.finish(self.root, BOOK)
        png = self.root / 'edited.png'
        Image.new('RGB', (8, 8), 'green').save(png)
        note = reviews.apply_image(self.root, BOOK, 'n1', png, 'checked: object removed', 'prompt', 'https://gemini.example/c')
        self.assertEqual(note['status'], 'done')
        self.assertTrue(note['result']['new_url'].endswith('image-0001-r1.webp'))
        text = (self.root / BOOK).read_text()
        self.assertEqual(text, TEXT.replace('image-0001.webp', 'image-0001-r1.webp'))
        self.assertFalse((self.root / 'History & Geography/Grade 1/images/B_redrawn/image-0001.webp').exists())
        result = reviews.finish(self.root, BOOK)
        self.assertEqual(self.state(), 'review')
        self.assertIn(BOOK, result['paths'])
        self.assertTrue(workflow.completion_valid(self.root, BOOK, self.entry()))

    def test_new_picture_replaces_its_marker_and_needs_browser_qa(self):
        self.write(TEXT + '\n<!-- image: 畫尼羅河 -->\n')
        reviews.submit(self.root, BOOK)
        png = self.root / 'new.png'
        Image.new('RGB', (8, 8), 'yellow').save(png)
        reviews.apply_image(self.root, BOOK, 'n1', png, 'checked', 'prompt', 'https://gemini.example/c', alt='尼羅河')
        text = (self.root / BOOK).read_text()
        self.assertIn('![尼羅河](images/B_redrawn/new-n1-r1.webp)', text)
        self.assertNotIn('<!--', text)
        with self.assertRaises(ValueError):  # browser QA still counts two slots
            reviews.finish(self.root, BOOK)

    def test_bad_markers_are_refused(self):
        for text in (TEXT + '\n<!-- svg: 科學才有 -->\n', TEXT + '\n<!-- image:   -->\n',
                     '<!-- image-fix: 上方沒有圖 -->\n' + TEXT,
                     TEXT + '\n<!-- image: 同一句 -->\n\n<!-- image: 同一句 -->\n'):
            with self.assertRaises(ValueError, msg=text[-30:]):
                reviews.draft_notes(self.root, BOOK, text)

    def test_failed_note_blocks_finish(self):
        self.write(TEXT + '\n<!-- image-fix: 改顏色 -->\n')
        reviews.submit(self.root, BOOK)
        reviews.resolve(self.root, BOOK, 'n1', reviews.FAILED, 'Gemini kept redrawing the whole scene')
        with self.assertRaises(ValueError):
            reviews.finish(self.root, BOOK)
        self.assertEqual(self.state(), 'revision')

    def set_state(self, state):
        ledger = books.load(self.root)
        ledger['books'][BOOK]['state'] = state
        books.save(self.root, ledger)

    def test_submit_requires_review_state_and_notes(self):
        with self.assertRaises(ValueError):
            reviews.submit(self.root, BOOK)
        self.write(TEXT + '\n<!-- image-fix: x -->\n')
        for state in ('approved', 'published', 'revision', 'translated'):
            self.set_state(state)
            with self.assertRaises(ValueError, msg=state):
                reviews.submit(self.root, BOOK)
            self.assertEqual(self.state(), state)


class AdminServerTests(Fixture):
    def setUp(self):
        super().setUp()
        spec = importlib.util.spec_from_file_location('admin_server', ROOT / 'scripts/admin_server.py')
        self.admin = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(self.admin)
        handler = type('H', (self.admin.Handler,), {'root': self.root, 'log_message': lambda *a: None})
        self.server = self.admin.ThreadingHTTPServer(('127.0.0.1', 0), handler)
        threading.Thread(target=self.server.serve_forever, daemon=True).start()
        self.base = f'http://127.0.0.1:{self.server.server_address[1]}'

    def tearDown(self):
        self.server.shutdown()
        self.server.server_close()
        super().tearDown()

    def post(self, path, body):
        req = Request(self.base + path, json.dumps(body).encode(), {'Content-Type': 'application/json'})
        try:
            with urlopen(req) as res:
                return res.status, json.loads(res.read())
        except HTTPError as error:
            return error.code, json.loads(error.read())

    def test_book_payload(self):
        with urlopen(self.base + '/api/book?path=' + quote(BOOK)) as res:
            data = json.loads(res.read())
        self.assertEqual({t['state'] for t in data['transitions']}, {'approved', 'translated'})
        self.assertTrue(data['editable'])
        self.assertTrue(data['can_note'])

    def test_save_rejects_broken_anchor_and_keeps_file(self):
        status, body = self.post('/api/save', {'path': BOOK, 'text': TEXT.replace('## 第一章', '## 第1章')})
        self.assertEqual(status, 409)
        self.assertIn('#第一章', body['broken_anchors'])
        self.assertEqual((self.root / BOOK).read_text(), TEXT)

    def test_save_with_dropped_image_asks_first(self):
        edited = TEXT.replace('![乙](images/B_redrawn/image-0002.webp)\n', '')
        status, body = self.post('/api/save', {'path': BOOK, 'text': edited})
        self.assertEqual((status, body['needs_confirmation']), (409, ['image-0002']))
        self.assertEqual((self.root / BOOK).read_text(), TEXT)
        status, _ = self.post('/api/save', {'path': BOOK, 'text': edited, 'confirm_drop': True})
        self.assertEqual(status, 200)
        self.assertTrue(workflow.completion_valid(self.root, BOOK, self.entry()))

    def book(self):
        with urlopen(self.base + '/api/book?path=' + quote(BOOK)) as res:
            return json.loads(res.read())

    def test_publish_and_withdraw_via_state(self):
        self.assertEqual(self.post('/api/state', {'path': BOOK, 'state': 'published'})[0], 400)
        self.assertEqual(self.post('/api/state', {'path': BOOK, 'state': 'approved'})[0], 200)
        self.assertEqual(self.post('/api/state', {'path': BOOK, 'state': 'published'})[0], 200)
        data = self.book()
        self.assertEqual(data['entry']['state'], 'published')
        self.assertEqual({t['state'] for t in data['transitions']}, {'approved'})
        self.assertFalse(data['editable'])
        self.assertFalse(data['can_note'])
        self.assertEqual(self.post('/api/state', {'path': BOOK, 'state': 'approved'})[0], 200)
        self.assertEqual(self.post('/api/published', {'path': BOOK, 'published': True})[0], 404)

    def test_book_list_has_no_published_flag(self):
        with urlopen(self.base + '/api/books') as res:
            row = json.loads(res.read())['books'][0]
        self.assertEqual(row['state'], 'review')
        self.assertNotIn('published', row)
        self.assertEqual({t['state'] for t in row['transitions']}, {'approved', 'translated'})

    def test_save_can_submit_notes_and_cancel_leaves_them_in_text(self):
        marked = TEXT.replace('image-0001.webp)\n', 'image-0001.webp)\n\n<!-- image-fix: 甲 -->\n') + '\n<!-- image-fix: 乙 -->\n'
        self.assertEqual(self.post('/api/save', {'path': BOOK, 'text': marked})[0], 200)
        self.assertEqual(self.state(), 'review')
        self.assertEqual(self.post('/api/state', {'path': BOOK, 'state': 'revision'})[0], 400)
        self.assertEqual(self.post('/api/save', {'path': BOOK, 'text': marked, 'submit': True})[0], 200)
        self.assertEqual(self.state(), 'revision')
        data = reviews.load(self.root, BOOK)
        data['rounds'][0]['notes'][0]['status'] = 'done'
        reviews.save(self.root, data)
        self.assertEqual(self.post('/api/state', {'path': BOOK, 'state': 'review'})[0], 200)
        self.assertEqual(self.state(), 'review')
        data = reviews.load(self.root, BOOK)
        self.assertEqual([[n['text'] for n in r['notes']] for r in data['rounds']], [['甲']])
        self.assertEqual(reviews.pending(self.root, BOOK), [])
        self.assertIn('<!-- image-fix: 乙 -->', (self.root / BOOK).read_text())

    def test_submit_with_bad_note_leaves_file_and_state(self):
        bad = '<!-- image-fix: 上方沒有圖 -->\n' + TEXT
        status, _ = self.post('/api/save', {'path': BOOK, 'text': bad, 'submit': True})
        self.assertEqual(status, 400)
        self.assertEqual((self.root / BOOK).read_text(), TEXT)
        self.assertEqual(self.state(), 'review')
        status, _ = self.post('/api/save', {'path': BOOK, 'text': TEXT, 'submit': True})
        self.assertEqual(status, 400)

    def test_publish_refused_while_a_note_is_in_the_text(self):
        (self.root / BOOK).write_text(TEXT + '\n<!-- image-fix: x -->\n')
        self.assertEqual(self.post('/api/state', {'path': BOOK, 'state': 'approved'})[0], 200)
        self.assertEqual(self.post('/api/state', {'path': BOOK, 'state': 'published'})[0], 400)

    def test_redraw_sends_reader_back_to_translated(self):
        self.assertEqual(self.post('/api/state', {'path': BOOK, 'state': 'translated'})[0], 200)
        entry = books.load(self.root)['books'][BOOK]
        self.assertEqual((entry['state'], entry['redraw_requested']), ('translated', True))
        self.assertEqual([t['by'] for t in self.book()['transitions']], ['ck-redraw-hg / ck-redraw-sci'])

    def test_save_rejected_when_not_editable(self):
        ledger = books.load(self.root)
        for state in ('approved', 'published', 'revision'):
            ledger['books'][BOOK]['state'] = state
            books.save(self.root, ledger)
            status, body = self.post('/api/save', {'path': BOOK, 'text': TEXT.replace('文字。', '改。')})
            self.assertEqual(status, 400, state)
            self.assertIn('不可編輯', body['error'])
            self.assertEqual((self.root / BOOK).read_text(), TEXT)

    def test_guide_without_redraw_cannot_take_notes(self):
        guide = 'History & Geography/Grade 1/B_TG.md'
        (self.root / guide).write_text('# 指南\n')
        ledger = books.load(self.root)
        ledger['books'][guide] = dict(books.describe(guide), state='review')
        books.save(self.root, ledger)
        with urlopen(self.base + '/api/book?path=' + quote(guide)) as res:
            data = json.loads(res.read())
        self.assertTrue(data['editable'])
        self.assertFalse(data['can_note'])
        self.assertEqual(self.post('/api/save', {'path': guide, 'text': '# 指南\n\n<!-- image: x -->\n', 'submit': True})[0], 400)
        self.assertEqual({t['state'] for t in data['transitions']}, {'approved'})

    def test_seedling_icon_routes(self):
        for path in ('/seedling.svg', '/favicon.svg'):
            with urlopen(self.base + path) as res:
                self.assertEqual(res.headers['Content-Type'], 'image/svg+xml')
                self.assertIn(b'<svg', res.read())

    def test_file_route_serves_only_images_inside_repo(self):
        with self.assertRaises(HTTPError):
            urlopen(self.base + '/file/' + quote(BOOK))
        with self.assertRaises(HTTPError):
            urlopen(self.base + '/file/..%2F..%2Fetc%2Fpasswd')

    def test_notes_fall_back_when_manifest_items_lack_slot_id(self):
        manifest_path = self.root / self.manifest_rel
        manifest = json.loads(manifest_path.read_text())
        for item in manifest['items']:
            item.pop('slot_id', None)
        manifest_path.write_text(json.dumps(manifest))
        with self.assertRaises(ValueError):
            reviews.draft_notes(self.root, BOOK, TEXT + '\n<!-- image-fix: x -->\n')


SCI = 'Science/Grade 3/X_SR.md'
SCI_TEXT = ('# 科學\n\n![圖解](images/X/a.svg)\n\n![照片](images/X/b.jpg)\n\n'
            '![漫畫：凱：「好。」](images/X/comics/p01.svg)\n\n![插圖](images/X/c.webp)\n\n'
            '<ck-lab src="images/X/labs/l.js" poster="images/X/labs/l.webp" title="斜坡實驗"></ck-lab>\n')


class ScienceReviewTests(unittest.TestCase):
    """Science books have no redraw manifest: slots come from the asset references in the Markdown."""

    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.root = Path(self.tmp.name)
        folder = self.root / 'Science/Grade 3/images/X'
        (folder / 'labs').mkdir(parents=True)
        (folder / 'comics').mkdir()
        (folder / 'a.svg').write_text('<svg xmlns="http://www.w3.org/2000/svg"/>')
        (folder / 'comics/p01.svg').write_text('<svg xmlns="http://www.w3.org/2000/svg"/>')
        Image.new('RGB', (8, 8), 'red').save(folder / 'b.jpg')
        Image.new('RGB', (8, 8), 'green').save(folder / 'c.webp', 'WEBP')
        Image.new('RGB', (8, 8), 'blue').save(folder / 'labs/l.webp', 'WEBP')
        (folder / 'labs/l.js').write_text('export function mount() {}\n')
        (self.root / SCI).write_text(SCI_TEXT)
        (self.root / 'docs').mkdir()
        books.save(self.root, {'schema': 1, 'books': {SCI: dict(books.describe(SCI), state='review')}})

    def tearDown(self):
        self.tmp.cleanup()

    def state(self):
        return books.load(self.root)['books'][SCI]['state']

    def test_slots_follow_the_text_with_asset_kinds(self):
        slots = reviews.science_slots(self.root, SCI)
        self.assertEqual([(s['slot_id'], s['kind']) for s in slots], [
            ('images/X/a.svg', 'svg'), ('images/X/b.jpg', 'photo'),
            ('images/X/comics/p01.svg', 'comic'), ('images/X/c.webp', 'illustration'), ('images/X/labs/l.js', 'lab')])
        self.assertEqual(slots[4]['image'], 'Science/Grade 3/images/X/labs/l.webp')
        self.assertEqual(slots[4]['alt'], '斜坡實驗')

    def test_notes_submit_done_and_finish(self):
        self.assertTrue(reviews.can_note(self.root, SCI))
        text = SCI_TEXT.replace('b.jpg)\n', 'b.jpg)\n\n<!-- photo-fix: 換一張更清楚的照片 -->\n') + '\n<!-- svg: 畫斜坡 -->\n'
        (self.root / SCI).write_text(text)
        reviews.submit(self.root, SCI)
        self.assertEqual(self.state(), 'revision')
        self.assertEqual(reviews.next_book(self.root)['book'], SCI)
        fix, new = reviews.pending(self.root, SCI)
        self.assertEqual((fix['kind'], fix['slot_id']), ('photo-fix', 'images/X/b.jpg'))
        self.assertTrue(new['new_figure'])
        with self.assertRaises(ValueError):
            reviews.finish(self.root, SCI)
        reviews.mark_done(self.root, SCI, fix['id'], '已用 cc-photo 換成 b.jpg 的新照片')
        with self.assertRaises(ValueError):  # ck-svg must replace the new-asset marker itself
            reviews.mark_done(self.root, SCI, new['id'], 'x')
        (self.root / SCI).write_text((self.root / SCI).read_text().replace('<!-- svg: 畫斜坡 -->', '![斜坡](images/X/a.svg)'))
        reviews.mark_done(self.root, SCI, new['id'], '已用 ck-svg 畫斜坡')
        self.assertNotIn('<!--', (self.root / SCI).read_text())
        result = reviews.finish(self.root, SCI)
        self.assertEqual(self.state(), 'review')
        self.assertNotIn(None, result['paths'])

    def test_fix_kind_must_match_the_asset_above(self):
        self.assertEqual([n['kind'] for n in reviews.draft_notes(self.root, SCI, SCI_TEXT.replace(
            'p01.svg)\n', 'p01.svg)\n\n<!-- image-fix: 改表情 -->\n'))], ['image-fix'])
        self.assertEqual([n['kind'] for n in reviews.draft_notes(self.root, SCI, SCI_TEXT.replace(
            'p01.svg)\n', 'p01.svg)\n\n<!-- svg-fix: 舊選單寫的 -->\n'))], ['image-fix'])
        for kind in ('photo-fix', 'lab-fix'):
            with self.assertRaises(ValueError, msg=kind):
                reviews.draft_notes(self.root, SCI, SCI_TEXT.replace('p01.svg)\n', f'p01.svg)\n\n<!-- {kind}: x -->\n'))
        for kind in ('image-fix', 'photo-fix'):  # older menus wrote photo-fix for a .webp illustration
            self.assertEqual([n['kind'] for n in reviews.draft_notes(self.root, SCI, SCI_TEXT.replace(
                'c.webp)\n', f'c.webp)\n\n<!-- {kind}: 加一個人 -->\n'))], ['image-fix'])
        with self.assertRaises(ValueError):
            reviews.draft_notes(self.root, SCI, SCI_TEXT.replace('c.webp)\n', 'c.webp)\n\n<!-- svg-fix: x -->\n'))
        new = reviews.draft_notes(self.root, SCI, SCI_TEXT + '\n<!-- image: 小孩爬上下鋪 -->\n')
        self.assertEqual([(n['kind'], n['new_figure']) for n in new], [('image', True)])

    def test_mark_done_is_only_for_books_without_a_manifest(self):
        (self.root / SCI).write_text(SCI_TEXT.replace('a.svg)\n', 'a.svg)\n\n<!-- svg-fix: 箭頭改紅色 -->\n'))
        reviews.submit(self.root, SCI)
        with self.assertRaises(ValueError):
            reviews.mark_done(self.root, BOOK, 'n1', 'x')


class ScienceAdminTests(ScienceReviewTests):
    def setUp(self):
        super().setUp()
        spec = importlib.util.spec_from_file_location('admin_server', ROOT / 'scripts/admin_server.py')
        admin = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(admin)
        handler = type('H', (admin.Handler,), {'root': self.root, 'log_message': lambda *a: None})
        self.server = admin.ThreadingHTTPServer(('127.0.0.1', 0), handler)
        threading.Thread(target=self.server.serve_forever, daemon=True).start()
        self.base = f'http://127.0.0.1:{self.server.server_address[1]}'

    def tearDown(self):
        self.server.shutdown()
        self.server.server_close()
        super().tearDown()

    def test_publish_refused_while_an_asset_note_is_open(self):
        (self.root / SCI).write_text(SCI_TEXT + '\n<!-- photo-fix: 換照片 -->\n')
        self.assertEqual(self.post('/api/state', {'path': SCI, 'state': 'approved'})[0], 200)
        status, body = self.post('/api/state', {'path': SCI, 'state': 'published'})
        self.assertEqual(status, 400)
        self.assertIn('圖片註記', body['error'])
        (self.root / SCI).write_text(SCI_TEXT)
        self.assertEqual(self.post('/api/state', {'path': SCI, 'state': 'published'})[0], 200)

    def post(self, path, body):
        req = Request(self.base + path, json.dumps(body).encode(), {'Content-Type': 'application/json'})
        try:
            with urlopen(req) as res:
                return res.status, json.loads(res.read())
        except HTTPError as error:
            return error.code, json.loads(error.read())

    def test_book_payload_for_science(self):
        with urlopen(self.base + '/api/book?path=' + quote(SCI)) as res:
            data = json.loads(res.read())
        self.assertTrue(data['can_note'])
        self.assertTrue(data['science'])
        self.assertEqual({t['state'] for t in data['transitions']}, {'approved', 'translated'})


if __name__ == '__main__':
    unittest.main()
