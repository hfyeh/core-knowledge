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
        run = self.root/'docs/redraw/books/read-me/manifest.json'
        run.parent.mkdir(parents=True,exist_ok=True)
        run.write_text(json.dumps(self.manifest))
        (self.root/'docs/books.json').write_text(json.dumps({'books': {
            'books/read me.md': {'subject': 'History & Geography', 'type': 'Student Reader', 'state': 'published'},
            'books/guide.md': {'subject': 'History & Geography', 'type': 'Teacher Guide', 'state': 'published'},
            'unfinished.md': {'subject': 'History & Geography', 'type': 'Student Reader', 'state': 'translated'}}}))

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

    def test_subject_page_groups_by_grade_in_index_order_and_publishes_guides(self):
        index=self.root/'History & Geography/INDEX.md'
        index.parent.mkdir()
        (self.root/'books/guide.md').write_text('# 我的書 教師手冊\n\n[單元介紹](#單元介紹)\n\n## 單元介紹\n\n教學重點\n')
        index.write_text('## Kindergarten（幼兒園課程總覽）\n\n| 代號 | 單元名稱 | 學生讀本 | 教師手冊 |\n| :--- | :--- | :--- | :--- |\n'
                         '| `CKHG_GK_U1_Later` | 幼兒園未完成 | [學生讀本](<Kindergarten/later_SR.md>) | [教師手冊](<Kindergarten/later_TG.md>) |\n\n'
                         '## Grade 1（一年級課程總覽）\n\n| 代號 | 單元名稱 | 學生讀本 | 教師手冊 |\n| :--- | :--- | :--- | :--- |\n'
                         '| `CKHG_G1_U2_Mine` | 已完成單元 | [學生讀本](<../books/read me.md>) | [教師手冊](<../books/guide.md>) |\n'
                         '| `CKHG_G1U10_Later` | 一年級未完成 | [學生讀本](<Grade 1/later_SR.md>) | [教師手冊](<Grade 1/later_TG.md>) |\n')
        out=self.root/'dist'
        result=self.builder.build(self.root,out)
        self.assertEqual(result['guides'],1)
        home=(out/'index.html').read_text()
        self.assertIn('<a class="subject subject--history" href="/history-geography/">',home)
        self.assertIn('<div class="subject subject--science is-disabled" aria-disabled="true">',home)
        subject=(out/'history-geography/index.html').read_text()
        order=[subject.index(mark) for mark in ['id="k"','幼兒園未完成','id="g1"','第 2 單元','第 10 單元']]
        self.assertEqual(order,sorted(order))
        self.assertIn('<h3>一年級未完成</h3>',subject)
        self.assertNotIn('later',subject)
        self.assertNotIn('id="more"',subject)
        book=next((out/'books').glob('*/index.html'))
        self.assertIn('教學重點',(book.parent/'tg/index.html').read_text())
        tabs=[book.read_text().index(label) for label in ['>學生讀本</a>','>教師手冊</a>','>圖庫</a>']]
        self.assertEqual(tabs,sorted(tabs))
        self.assertIn('href="'+'/'+book.parent.relative_to(out).as_posix()+'/tg/">教師手冊</a>',subject)
        self.assertNotIn('>SR<',subject+book.read_text())
        self.assertNotIn('>TG<',subject+book.read_text())
        self.assertIn('This does not imply that the Core Knowledge Foundation endorses this adaptation.',(out/'license/index.html').read_text())
        self.assertIn('href="/license/"',home)

    def test_unpublished_book_or_guide_stays_off_the_public_site(self):
        ledger=json.loads((self.root/'docs/books.json').read_text())
        ledger['books']['books/guide.md']['state']='approved'
        (self.root/'docs/books.json').write_text(json.dumps(ledger))
        index=self.root/'History & Geography/INDEX.md'
        index.parent.mkdir()
        (self.root/'books/guide.md').write_text('# 指南\n')
        index.write_text('## Grade 1\n\n| 代號 | 單元名稱 | 學生讀本 | 教師手冊 |\n| :--- | :--- | :--- | :--- |\n'
                         '| `CKHG_G1_U2_Mine` | 單元 | [學生讀本](<../books/read me.md>) | [教師手冊](<../books/guide.md>) |\n')
        self.assertEqual(self.builder.build(self.root,self.root/'dist')['guides'],0)
        ledger['books']['books/read me.md']['state']='approved'
        (self.root/'docs/books.json').write_text(json.dumps(ledger))
        self.assertEqual(self.builder.build(self.root,self.root/'dist')['books'],0)

    def science_book(self, state='published', extra=''):
        folder=self.root/'Science/Grade 3'
        (folder/'images/X/labs').mkdir(parents=True,exist_ok=True)
        (folder/'images/X/a.svg').write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 4"/>')
        Image.new('RGB',(8,8),'red').save(folder/'images/X/b.jpg')
        Image.new('RGB',(8,8),'blue').save(folder/'images/X/labs/l.webp','WEBP')
        (folder/'images/X/labs/l.js').write_text('export function mount(){return {};}\n')
        (folder/'X_SR.md').write_text('# 科學讀本\n\n![圖解](images/X/a.svg)\n\n![照片](images/X/b.jpg)\n\n'
                                      '<ck-lab src="images/X/labs/l.js" poster="images/X/labs/l.webp" title="實驗"></ck-lab>\n'+extra)
        (self.root/'Science/INDEX.md').write_text('## Grade 3（三年級課程總覽）\n\n| 代號 | 單元名稱 | 學生讀本 | 教師手冊 |\n| :--- | :--- | :--- | :--- |\n'
            '| `CKSci_G3_U1_X` | 科學單元 | [學生讀本](Grade 3/X_SR.md) | [教師手冊（未完成）](Grade 3/X_TG.md) |\n'
            '| `CKSci_G3_U2_Y` | 製作中單元 | [學生讀本](Grade 3/Y_SR.md) | [教師手冊](Grade 3/Y_TG.md) |\n')
        ledger=json.loads((self.root/'docs/books.json').read_text())
        ledger['books']['Science/Grade 3/X_SR.md']={'subject':'Science','type':'Student Reader','state':state}
        ledger['books']['Science/Grade 3/Y_SR.md']={'subject':'Science','type':'Student Reader','state':'review'}
        (self.root/'docs/books.json').write_text(json.dumps(ledger))

    def test_published_science_book_gets_its_own_shelf(self):
        self.science_book()
        out=self.root/'dist'
        result=self.builder.build(self.root,out)
        self.assertEqual(result['books'],2)
        home=(out/'index.html').read_text()
        self.assertIn('<a class="subject subject--science" href="/science/">',home)
        shelf=(out/'science/index.html').read_text()
        self.assertIn('id="g3"',shelf)
        self.assertIn('科學讀本',shelf)
        self.assertIn('<h3>製作中單元</h3>',shelf)  # no Markdown yet: the index title stands in
        page=(out/'books/x-sr/index.html').read_text() if (out/'books/x-sr').exists() else next(p for p in (out/'books').glob('*/index.html') if '科學讀本' in p.read_text()).read_text()
        self.assertIn('href="/science/"',page)
        self.assertNotIn('images/X/',page)
        science_route=next(p for p in (out/'books').glob('*/index.html') if '科學讀本' in p.read_text()).parent
        self.assertFalse((science_route/'gallery').exists())
        self.assertNotIn('圖庫',page+shelf)
        self.assertIn('labs/">實驗</a>',shelf)
        self.assertNotIn('Science',(out/'history-geography/index.html').read_text())

    def test_science_book_not_published_keeps_the_card_disabled(self):
        self.science_book(state='approved')
        out=self.root/'dist'
        self.assertEqual(self.builder.build(self.root,out)['books'],1)
        self.assertIn('<div class="subject subject--science is-disabled" aria-disabled="true">',(out/'index.html').read_text())
        self.assertFalse((out/'science').exists())

    def test_science_book_has_a_labs_tab_with_every_lab(self):
        self.science_book(extra='\n## 第二章\n\n<ck-lab src="images/X/labs/l.js" poster="images/X/labs/l.webp" title="第二個實驗"></ck-lab>\n'
                          '\n![齒輪轉動](images/X/gears.svg)\n*圖 2.1：齒輪互相帶動。*\n')
        (self.root/'Science/Grade 3/images/X/gears.svg').write_text('<svg xmlns="http://www.w3.org/2000/svg"><style>@keyframes s{to{transform:rotate(1turn)}}</style></svg>')
        (self.root/'Science/Grade 3/X_SR.md').write_text((self.root/'Science/Grade 3/X_SR.md').read_text().replace('# 科學讀本\n','# 科學讀本\n\n## 第一章\n',1))
        out=self.root/'dist'
        self.builder.build(self.root,out)
        book=next(p for p in (out/'books').glob('*/index.html') if '科學讀本' in p.read_text())
        route='/'+book.parent.relative_to(out).as_posix()+'/'
        tabs=[book.read_text().index(label) for label in ['>學生讀本</a>','>教師手冊<','>實驗</a>']]
        self.assertEqual(tabs,sorted(tabs))
        self.assertNotIn('圖庫',book.read_text())
        labs=(book.parent/'labs/index.html').read_text()
        self.assertEqual(labs.count('<ck-lab'),2)
        self.assertEqual(labs.count('<img'),1)  # the animation, not the static diagram
        self.assertIn('圖 2.1：齒輪互相帶動。',labs)
        self.assertLess(labs.index('第二個實驗'),labs.index('齒輪互相帶動'))
        self.assertIn('/lab-core.js',labs)
        self.assertNotIn('images/X/',labs)
        self.assertIn('href="'+route+'#第一章"',labs)
        self.assertIn('href="'+route+'#第二章"',labs)
        self.assertIn('aria-current="page" href="'+route+'labs/">實驗</a>',labs)

    def test_labs_tab_is_disabled_without_labs_and_absent_for_history(self):
        self.science_book()
        path=self.root/'Science/Grade 3/X_SR.md'
        path.write_text(path.read_text().split('<ck-lab')[0])
        out=self.root/'dist'
        self.builder.build(self.root,out)
        pages={p.read_text() for p in (out/'books').glob('*/index.html')}
        science=next(t for t in pages if '科學讀本' in t)
        history=next(t for t in pages if '科學讀本' not in t)
        self.assertIn('<span class="is-disabled" aria-disabled="true">實驗</span>',science)
        self.assertNotIn('實驗',history)
        self.assertFalse(any((out/'books').glob('*/labs')))

    def test_titles_come_from_the_book_heading_not_the_index(self):
        self.science_book()
        (self.root/'Science/Grade 3/Y_SR.md').write_text('# 製作中的真正書名\n')
        out=self.root/'dist'
        self.builder.build(self.root,out)
        shelf=(out/'science/index.html').read_text()
        self.assertIn('科學讀本',shelf)
        self.assertIn('製作中的真正書名',shelf)
        self.assertNotIn('科學單元',shelf)
        self.assertNotIn('製作中單元',shelf)
        book=next(p for p in (out/'books').glob('*/index.html') if '科學讀本' in p.read_text())
        for path in (book,book.parent/'labs/index.html'):
            self.assertNotIn('科學單元',path.read_text())

    def test_published_science_book_cannot_publish_other_repo_files(self):
        for ref in ('../../docs/books.json','../../History%20%26%20Geography/secret.png'):
            self.science_book(extra='\n![x]('+ref+')\n')
            (self.root/'History & Geography').mkdir(exist_ok=True)
            Image.new('RGB',(4,4)).save(self.root/'History & Geography/secret.png')
            with self.assertRaises(ValueError):
                self.builder.build(self.root,self.root/'dist')

    def test_published_science_book_with_open_asset_note_is_refused(self):
        self.science_book(extra='\n<!-- svg-fix: 箭頭改紅色 -->\n')
        with self.assertRaises(ValueError):
            self.builder.build(self.root,self.root/'dist')

    def test_gallery_has_slideshow(self):
        out=self.root/'dist'
        self.builder.build(self.root,out)
        gallery=next((out/'books').glob('*/gallery/index.html')).read_text()
        self.assertIn('data-slideshow',gallery)
        self.assertIn('lightbox',gallery)
        self.assertEqual(gallery.count('<figure>'),2)

    def test_brand_icon_is_the_seedling(self):
        out=self.root/'dist'
        self.builder.build(self.root,out)
        home=(out/'index.html').read_text()
        self.assertIn('<link rel="icon" href="data:image/svg+xml,',home)
        self.assertIn('class="brand__mark"><svg',home)
        self.assertNotIn('>CK<',home)
        self.assertNotIn('CK%3C',home)
        import html.parser
        class Icon(html.parser.HTMLParser):
            href=None
            def handle_starttag(self,tag,attrs):
                attrs=dict(attrs)
                if tag=='link' and attrs.get('rel')=='icon':
                    Icon.href=attrs['href']
        Icon().feed(home)
        self.assertTrue(Icon.href.endswith('%3C/svg%3E'),Icon.href[:80])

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

    def test_ck_lab_rewrites_module_and_poster_and_copies_core_runtime(self):
        (self.root/'books/demo_lab.js').write_text('export const css="";export const html="<div>ok</div>";export function mount(){return {};}\n')
        Image.new('RGB',(16,12),'blue').save(self.root/'books/demo_poster.webp')
        self.book.write_text(self.book.read_text()+'\n<ck-lab src="demo_lab.js" poster="demo_poster.webp" deps="matter" title="測試實驗室"></ck-lab>\n')
        out=self.root/'dist'
        self.builder.build(self.root,out)
        book_html=next((out/'books').glob('*/index.html')).read_text()
        self.assertIn('/lab-core.js',book_html)
        self.assertTrue((out/'lab-core.js').is_file())
        self.assertTrue((out/'lab-core.css').is_file())
        self.assertTrue((out/'vendor/matter.min.js').is_file())
        self.assertEqual(len(list((out/'assets').glob('*.js'))),1)
        self.assertEqual(len(list((out/'assets').glob('*.webp'))),1)


if __name__ == '__main__':
    unittest.main()
