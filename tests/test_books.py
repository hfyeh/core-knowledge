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
        self.ledger = {'schema': 1, 'books': {b: dict(books.describe(b), state='untranslated', published=False) for b in (SR, TG, SCI)}}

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

    def test_retranslating_a_redrawn_reader_returns_it_to_review(self):
        (self.root / 'docs/redraw').mkdir()
        (self.root / 'docs/redraw/registry.json').write_text(json.dumps({'books': {SR: {'status': 'complete'}}}))
        self.ledger['books'][SR].update(state='publishable', published=True)
        entry = books.record_translation(self.root, self.ledger, SR)
        self.assertEqual(entry['state'], 'review')
        self.assertTrue(entry['published'])

    def test_science_never_goes_beyond_translated(self):
        self.ledger['books'][SCI]['state'] = 'translated'
        for target in ('review', 'publishable'):
            with self.assertRaises(ValueError):
                books.transition(self.ledger, SCI, target, force=True)

    def test_publish_is_sticky_through_revision(self):
        self.ledger['books'][SR]['state'] = 'review'
        books.transition(self.ledger, SR, 'publishable')
        books.transition(self.ledger, SR, 'revision')
        books.transition(self.ledger, SR, 'review')
        self.assertTrue(self.ledger['books'][SR]['published'])
        with self.assertRaises(ValueError):
            books.transition(self.ledger, SR, 'untranslated')
        books.transition(self.ledger, SR, 'untranslated', force=True)

    def test_check_flags_reader_in_review_without_redraw(self):
        self.ledger['books'][SR]['state'] = 'review'
        self.assertTrue(any('without a completed redraw' in p for p in books.check(self.root, self.ledger)))


if __name__ == '__main__':
    unittest.main()
