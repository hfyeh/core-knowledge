import importlib.util
import json
from pathlib import Path
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location('books', ROOT / 'scripts/books.py')
books = importlib.util.module_from_spec(spec)
spec.loader.exec_module(books)

SR = 'History & Geography/Grade 1/U1_SR.md'
TG = 'History & Geography/Grade 1/U1_TG.md'
SCI = 'Science/Grade 1/U1_SR.md'


class LedgerTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.root = Path(self.tmp.name)
        for book in (SR, TG, SCI):
            (self.root / book).parent.mkdir(parents=True, exist_ok=True)
            (self.root / book).write_text('# 書名\n中文內容\n')
        (self.root / 'docs').mkdir()
        self.ledger = {'schema': 1, 'books': {b: dict(books.describe(b), state='untranslated') for b in (SR, TG, SCI)}}

    def tearDown(self):
        self.tmp.cleanup()

    def test_describe_detects_teacher_guides(self):
        self.assertEqual(books.describe(TG)['type'], 'Teacher Guide')
        self.assertEqual(books.describe('History & Geography/Grade 5/CKHG_G5_U2_MayaAztecInca_Teacher-Guide.md')['type'], 'Teacher Guide')
        self.assertEqual(books.describe(SR)['type'], 'Student Reader')

    def test_translation_moves_reader_to_translated_and_guide_to_review(self):
        self.assertEqual(books.record_translation(self.root, self.ledger, SR)['state'], 'translated')
        self.assertEqual(books.record_translation(self.root, self.ledger, TG)['state'], 'review')
        self.assertEqual(books.record_translation(self.root, self.ledger, SCI)['state'], 'translated')
        self.assertEqual(self.ledger['books'][SR]['translation']['zh_chars'], 6)

    def redrawn(self):
        (self.root / 'docs/redraw/books/sr').mkdir(parents=True, exist_ok=True)
        (self.root / 'docs/redraw/books/sr/manifest.json').write_text(json.dumps({'book': SR, 'status': 'complete', 'items': []}))

    def test_retranslating_an_approved_reader_returns_it_to_review(self):
        self.redrawn()
        self.ledger['books'][SR]['state'] = 'approved'
        self.assertEqual(books.record_translation(self.root, self.ledger, SR)['state'], 'review')

    def test_retranslation_with_figure_markers_returns_reader_to_translated(self):
        self.redrawn()
        self.ledger['books'][SR]['state'] = 'approved'
        (self.root / SR).write_text((self.root / SR).read_text() + '\n<!-- figure -->\n')
        self.assertEqual(books.record_translation(self.root, self.ledger, SR)['state'], 'translated')

    def test_retranslating_a_published_reader_is_refused(self):
        self.redrawn()
        self.ledger['books'][SR]['state'] = 'published'
        with self.assertRaises(ValueError):
            books.record_translation(self.root, self.ledger, SR)
        self.assertEqual(self.ledger['books'][SR]['state'], 'published')

    def test_full_happy_path(self):
        for target in ('translated', 'review', 'approved', 'published'):
            entry = books.transition(self.ledger, SR, target)
        self.assertEqual(entry['state'], 'published')
        self.assertNotIn('published', entry)

    def test_withdraw_and_rereview(self):
        self.ledger['books'][SR]['state'] = 'published'
        books.transition(self.ledger, SR, 'approved')
        books.transition(self.ledger, SR, 'review')
        books.transition(self.ledger, SR, 'revision')
        books.transition(self.ledger, SR, 'review')
        for state, target in (('published', 'review'), ('published', 'revision'), ('approved', 'revision'),
                              ('review', 'published'), ('translated', 'approved')):
            self.ledger['books'][SR]['state'] = state
            with self.assertRaises(ValueError, msg=f'{state}->{target}'):
                books.transition(self.ledger, SR, target)

    def test_redraw_request_is_set_by_review_to_translated_and_cleared_later(self):
        self.ledger['books'][SR]['state'] = 'review'
        entry = books.transition(self.ledger, SR, 'translated')
        self.assertTrue(entry['redraw_requested'])
        entry = books.transition(self.ledger, SR, 'review')
        self.assertNotIn('redraw_requested', entry)

    def test_redraw_only_for_student_readers(self):
        guide = 'History & Geography/Grade 1/X_TG.md'
        self.ledger['books'][guide] = dict(books.describe(guide), state='review')
        with self.assertRaises(ValueError):
            books.transition(self.ledger, guide, 'translated')

    def test_transition_has_no_force(self):
        with self.assertRaises(TypeError):
            books.transition(self.ledger, SR, 'published', force=True)

    def test_science_follows_the_full_flow_to_published(self):
        self.ledger['books'][SCI]['state'] = 'translated'
        for target in ('review', 'revision', 'review', 'approved', 'published', 'approved', 'review'):
            self.assertEqual(books.transition(self.ledger, SCI, target)['state'], target)

    def test_science_reader_can_be_sent_back_for_redraw(self):
        self.ledger['books'][SCI]['state'] = 'review'
        entry = books.transition(self.ledger, SCI, 'translated')
        self.assertTrue(entry['redraw_requested'])

    def test_science_reader_needs_no_redraw_manifest(self):
        self.ledger['books'][SCI]['state'] = 'published'
        self.assertEqual(books.check(self.root, self.ledger), [])

    def test_editable(self):
        for state, expected in (('untranslated', True), ('translated', True), ('review', True),
                                ('approved', False), ('published', False), ('revision', False)):
            self.assertEqual(books.editable({'state': state}), expected, state)

    def test_migrate(self):
        self.ledger['books'][SR].update(state='publishable', published=True)
        self.ledger['books'][TG].update(state='review', published=False)
        self.assertEqual(books.migrate(self.ledger), 2)
        self.assertEqual(self.ledger['books'][SR], dict(books.describe(SR), state='published'))
        self.assertEqual(self.ledger['books'][TG], dict(books.describe(TG), state='review'))
        self.assertEqual(books.migrate(self.ledger), 0)

    def test_check_flags_legacy(self):
        self.ledger['books'][TG]['published'] = False
        self.ledger['books'][SCI]['state'] = 'publishable'
        problems = books.check(self.root, self.ledger)
        self.assertTrue(any(TG in p and 'published' in p for p in problems))
        self.assertTrue(any(SCI in p and 'publishable' in p for p in problems))

    def test_check_flags_reader_in_review_without_redraw(self):
        self.ledger['books'][SR]['state'] = 'review'
        self.assertTrue(any('without a completed redraw' in p for p in books.check(self.root, self.ledger)))


if __name__ == '__main__':
    unittest.main()
