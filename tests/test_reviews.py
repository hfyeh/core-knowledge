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
    def test_draft_submit_apply_edit_and_finish(self):
        reviews.set_draft_notes(self.root, BOOK, [{'slot_id': 'image-0001', 'text': '右下方的物件移除'}])
        reviews.submit(self.root, BOOK)
        self.assertEqual(self.state(), 'revision')
        self.assertEqual([n['id'] for n in reviews.pending(self.root, BOOK)], ['n1'])
        with self.assertRaises(ValueError):
            reviews.finish(self.root, BOOK)
        png = self.root / 'edited.png'
        Image.new('RGB', (8, 8), 'green').save(png)
        note = reviews.apply_image(self.root, BOOK, 'n1', png, 'checked: object removed', 'prompt', 'https://gemini.example/c')
        self.assertEqual(note['status'], 'done')
        self.assertTrue(note['result']['new_url'].endswith('image-0001-r1.webp'))
        text = (self.root / BOOK).read_text()
        self.assertIn('image-0001-r1.webp', text)
        self.assertFalse((self.root / 'History & Geography/Grade 1/images/B_redrawn/image-0001.webp').exists())
        result = reviews.finish(self.root, BOOK)
        self.assertEqual(self.state(), 'review')
        self.assertIn(BOOK, result['paths'])
        self.assertTrue(workflow.completion_valid(self.root, BOOK, self.entry()))

    def test_new_figure_needs_marker_and_browser_qa(self):
        (self.root / BOOK).write_text(TEXT + '\n<!-- new-figure: n1 -->\n')
        reviews.set_draft_notes(self.root, BOOK, [{'id': 'n1', 'new_figure': True, 'text': '畫尼羅河'}])
        reviews.submit(self.root, BOOK)
        png = self.root / 'new.png'
        Image.new('RGB', (8, 8), 'yellow').save(png)
        reviews.apply_image(self.root, BOOK, 'n1', png, 'checked', 'prompt', 'https://gemini.example/c', alt='尼羅河')
        self.assertIn('![尼羅河](images/B_redrawn/new-n1-r1.webp)', (self.root / BOOK).read_text())
        with self.assertRaises(ValueError):  # browser QA still counts two slots
            reviews.finish(self.root, BOOK)

    def test_failed_note_blocks_finish(self):
        reviews.set_draft_notes(self.root, BOOK, [{'slot_id': 'image-0002', 'text': '改顏色'}])
        reviews.submit(self.root, BOOK)
        reviews.resolve(self.root, BOOK, 'n1', reviews.FAILED, 'Gemini kept redrawing the whole scene')
        with self.assertRaises(ValueError):
            reviews.finish(self.root, BOOK)
        self.assertEqual(self.state(), 'revision')

    def set_state(self, state):
        ledger = books.load(self.root)
        ledger['books'][BOOK]['state'] = state
        books.save(self.root, ledger)

    def test_notes_only_in_review(self):
        for state in ('approved', 'published', 'revision', 'translated'):
            self.set_state(state)
            with self.assertRaises(ValueError, msg=state):
                reviews.set_draft_notes(self.root, BOOK, [{'slot_id': 'image-0001', 'text': 'x'}])

    def test_submit_requires_review_state(self):
        reviews.set_draft_notes(self.root, BOOK, [{'slot_id': 'image-0001', 'text': 'x'}])
        self.set_state('approved')
        with self.assertRaises(ValueError):
            reviews.submit(self.root, BOOK)
        self.assertEqual(self.state(), 'approved')

    def test_removed_marker_drops_its_draft_note(self):
        reviews.set_draft_notes(self.root, BOOK, [{'id': 'n1', 'new_figure': True, 'text': 'x'},
                                                   {'slot_id': 'image-0001', 'text': 'y'}])
        reviews.sync_markers(self.root, BOOK, TEXT)
        notes = reviews.load(self.root, BOOK)['rounds'][-1]['notes']
        self.assertEqual([n.get('slot_id') for n in notes], ['image-0001'])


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

    def test_book_payload_lists_slots_in_text_order(self):
        with urlopen(self.base + '/api/book?path=' + quote(BOOK)) as res:
            data = json.loads(res.read())
        self.assertEqual([s['slot_id'] for s in data['slots']], ['image-0001', 'image-0002'])
        self.assertEqual({t['state'] for t in data['transitions']}, {'approved', 'revision', 'translated'})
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
        self.assertEqual({t['state'] for t in row['transitions']}, {'approved', 'revision', 'translated'})

    def test_cancel_revision_returns_open_notes_to_draft(self):
        self.assertEqual(self.post('/api/notes', {'path': BOOK, 'notes': [
            {'slot_id': 'image-0001', 'text': '甲'}, {'slot_id': 'image-0002', 'text': '乙'}]})[0], 200)
        self.assertEqual(self.post('/api/submit', {'path': BOOK})[0], 200)
        data = reviews.load(self.root, BOOK)
        data['rounds'][0]['notes'][0]['status'] = 'done'
        reviews.save(self.root, data)
        self.assertEqual(self.post('/api/state', {'path': BOOK, 'state': 'review'})[0], 200)
        self.assertEqual(self.state(), 'review')
        data = reviews.load(self.root, BOOK)
        self.assertEqual([[n['text'] for n in r['notes']] for r in data['rounds']], [['甲'], ['乙']])
        self.assertIsNone(data['rounds'][-1]['submitted_at'])
        self.assertEqual(reviews.pending(self.root, BOOK), [])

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

    def test_notes_rejected_outside_review(self):
        self.post('/api/state', {'path': BOOK, 'state': 'approved'})
        status, _ = self.post('/api/notes', {'path': BOOK, 'notes': [{'slot_id': 'image-0001', 'text': 'x'}]})
        self.assertEqual(status, 400)

    def test_submit_requires_notes(self):
        status, _ = self.post('/api/submit', {'path': BOOK})
        self.assertEqual(status, 400)
        self.assertEqual(self.state(), 'review')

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
        self.assertEqual(self.post('/api/submit', {'path': guide})[0], 400)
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

    def test_slots_fallback_when_manifest_items_lack_slot_id(self):
        manifest_path = self.root / self.manifest_rel
        manifest = json.loads(manifest_path.read_text())
        for item in manifest['items']:
            item.pop('slot_id', None)
        manifest_path.write_text(json.dumps(manifest))
        with urlopen(self.base + '/api/book?path=' + quote(BOOK)) as res:
            data = json.loads(res.read())
        self.assertEqual([s['slot_id'] for s in data['slots']], ['image-0001', 'image-0002'])


SCI = 'Science/Grade 3/X_SR.md'
SCI_TEXT = ('# 科學\n\n![圖解](images/X/a.svg)\n\n![照片](images/X/b.jpg)\n\n'
            '![漫畫：凱：「好。」](images/X/comics/p01.svg)\n\n'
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
            ('images/X/comics/p01.svg', 'comic'), ('images/X/labs/l.js', 'lab')])
        self.assertEqual(slots[3]['image'], 'Science/Grade 3/images/X/labs/l.webp')
        self.assertEqual(slots[3]['alt'], '斜坡實驗')

    def test_notes_submit_done_and_finish(self):
        self.assertTrue(reviews.can_note(self.root, SCI))
        data = reviews.set_draft_notes(self.root, SCI, [{'slot_id': 'images/X/b.jpg', 'text': '換一張更清楚的照片'}])
        note = data['rounds'][-1]['notes'][0]['id']
        with self.assertRaises(ValueError):
            reviews.set_draft_notes(self.root, SCI, [{'slot_id': 'images/X/none.jpg', 'text': 'x'}])
        reviews.submit(self.root, SCI)
        self.assertEqual(self.state(), 'revision')
        self.assertEqual(reviews.next_book(self.root)['book'], SCI)
        with self.assertRaises(ValueError):
            reviews.finish(self.root, SCI)
        reviews.mark_done(self.root, SCI, note, '已用 cc-photo 換成 b.jpg 的新照片')
        result = reviews.finish(self.root, SCI)
        self.assertEqual(self.state(), 'review')
        self.assertNotIn(None, result['paths'])

    def test_mark_done_is_only_for_books_without_a_manifest(self):
        reviews.set_draft_notes(self.root, SCI, [{'slot_id': 'images/X/a.svg', 'text': '箭頭改紅色'}])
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
        self.assertIn('open asset note', body['error'])
        (self.root / SCI).write_text(SCI_TEXT)
        self.assertEqual(self.post('/api/state', {'path': SCI, 'state': 'published'})[0], 200)

    def post(self, path, body):
        req = Request(self.base + path, json.dumps(body).encode(), {'Content-Type': 'application/json'})
        try:
            with urlopen(req) as res:
                return res.status, json.loads(res.read())
        except HTTPError as error:
            return error.code, json.loads(error.read())

    def test_book_payload_has_science_slots_and_full_transitions(self):
        with urlopen(self.base + '/api/book?path=' + quote(SCI)) as res:
            data = json.loads(res.read())
        self.assertTrue(data['can_note'])
        self.assertTrue(data['redrawn'])
        self.assertEqual({t['state'] for t in data['transitions']}, {'approved', 'revision', 'translated'})
        self.assertEqual([s['kind'] for s in data['slots']], ['svg', 'photo', 'comic', 'lab'])
        for slot in data['slots']:
            with urlopen(self.base + slot['url']) as res:
                self.assertEqual(res.status, 200)


if __name__ == '__main__':
    unittest.main()
