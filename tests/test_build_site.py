import hashlib
import importlib.util
import json
from pathlib import Path
import tempfile
import unittest
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]


class SiteTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.root = Path(self.tmp.name)
        self.book = self.root / 'books/read me.md'
        self.book.parent.mkdir()
        Image.new('RGB', (8, 8), 'green').save(self.root / 'books/new.png')
        self.book.write_text('# 我的書\n\n[第一章](#第一章)\n\n## 第一章\n\n![new](new.png)\n\n[view](new.png)\n\n| A | B |\n|---|---|\n| 1 | 2 |\n\nNote[^one]\n\n[^one]: Footnote.\n')
        self.manifest = {'book': 'books/read me.md', 'status': 'complete', 'items': [dict(kind=kind, slot_id=str(n), old_url='old.png', new_url='new.png', sha256=hashlib.sha256((self.root/'books/new.png').read_bytes()).hexdigest(), visual_review={'status': 'pass'}) for n,kind in enumerate(['image','image_link'])], 'verification': {'browser': {'images': 1, 'unloaded': 0, 'brokenAnchors': [], 'gallery_cards': 2}}}
        self.save()
        spec = importlib.util.spec_from_file_location('build_site', ROOT/'scripts/build_site.py')
        self.builder = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(self.builder)

    def save(self):
        proof = self.root/'proof.json'
        proof.write_text(json.dumps(self.manifest))
        registry = self.root/'docs/redraw/registry.json'
        registry.parent.mkdir(parents=True,exist_ok=True)
        registry.write_text(json.dumps({'books': {'books/read me.md': {'status':'complete','manifest':'proof.json','book_sha256': hashlib.sha256(self.book.read_bytes()).hexdigest(),'manifest_sha256': hashlib.sha256(proof.read_bytes()).hexdigest()}, 'unfinished.md':{'status':'in_progress','manifest':'missing.json'}}}))

    def tearDown(self):
        self.tmp.cleanup()

    def test_build_is_complete_self_contained_and_does_not_edit_sources(self):
        before = {p.relative_to(self.root):p.read_bytes() for p in self.root.rglob('*') if p.is_file()}
        out=self.root/'dist'
        result=self.builder.build(self.root,out)
        self.assertEqual(result['books'],1)
        self.assertEqual(result['image_slots'],2)
        self.assertEqual(len(list((out/'assets').glob('*.png'))),1)
        book=next((out/'books').glob('*/index.html')).read_text()
        self.assertIn('<table>',book)
        self.assertIn('id="第一章"',book)
        self.assertNotIn('old.png',book)
        self.assertNotIn('proof.json',(out/'index.html').read_text())
        self.assertFalse((out/'proof.json').exists())
        for name,data in before.items():
            self.assertEqual((self.root/name).read_bytes(),data)
        first={p.relative_to(out):p.read_bytes() for p in out.rglob('*') if p.is_file()}
        self.builder.build(self.root,out)
        self.assertEqual(first,{p.relative_to(out):p.read_bytes() for p in out.rglob('*') if p.is_file()})

    def test_broken_anchor_fails_without_replacing_previous_good_build(self):
        out=self.root/'dist'
        self.builder.build(self.root,out)
        before=(out/'index.html').read_bytes()
        self.book.write_text(self.book.read_text()+'\n[broken](#does-not-exist)\n')
        self.save()
        with self.assertRaises(ValueError):
            self.builder.build(self.root,out)
        self.assertEqual((out/'index.html').read_bytes(),before)

    def test_changed_or_missing_artwork_blocks_publish(self):
        (self.root/'books/new.png').unlink()
        with self.assertRaises(ValueError):
            self.builder.build(self.root,self.root/'dist')

    def test_preview_can_render_unfinished_book_without_marking_it_complete(self):
        self.manifest['status']='in_progress'
        self.save()
        proof=(self.root/'proof.json').read_bytes()
        result=self.builder.build(self.root,self.root/'dist',preview_manifest='proof.json')
        self.assertEqual(result['books'],1)
        self.assertEqual((self.root/'proof.json').read_bytes(),proof)
        self.assertIn('預覽',(self.root/'dist/index.html').read_text())


if __name__ == '__main__':
    unittest.main()
