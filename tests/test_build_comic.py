import struct
import sys
import tempfile
import unittest
import xml.etree.ElementTree as ET
import zlib
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'scripts'))
import json  # noqa: E402
from build_comic import FONT_STACK, build_svg, sync_from_book  # noqa: E402

SVG = '{http://www.w3.org/2000/svg}'
PUNCT = '，。、？！」』）：；'


def _png(path: Path) -> None:
    def chunk(kind, data):
        return struct.pack('>I', len(data)) + kind + data + struct.pack('>I', zlib.crc32(kind + data))
    raw = b'\x00\xff\xff\xff'
    path.write_bytes(b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', 1, 1, 8, 2, 0, 0, 0))
                     + chunk(b'IDAT', zlib.compress(raw)) + chunk(b'IEND', b''))


def _spec(text='比賽要開始了，我準備好了。', box=(100, 100, 400, 200), image='p.png', shape='round'):
    return {'image': image, 'width': 1200, 'height': 900,
            'bubbles': [{'speaker': '克里斯蒂安', 'text': text, 'box': list(box), 'tail': [300, 400], 'shape': shape}]}


def _lines(svg):
    root = ET.fromstring(svg)
    return [t.text or '' for t in root.iter(SVG + 'tspan')]


class BuildComicTests(unittest.TestCase):
    def setUp(self):
        self.base = Path(self.enterContext(tempfile.TemporaryDirectory()))
        _png(self.base / 'p.png')

    def test_output_is_valid_svg(self):
        root = ET.fromstring(build_svg(_spec(), self.base))
        self.assertEqual(root.tag, SVG + 'svg')
        self.assertEqual(root.get('viewBox'), '0 0 1200 900')

    def test_embeds_image_as_data_uri(self):
        svg = build_svg(_spec(), self.base)
        self.assertIn('href="data:image/png;base64,', svg)
        self.assertNotIn('href="p.png"', svg)

    def test_text_present_and_font_stack(self):
        svg = build_svg(_spec(), self.base)
        self.assertEqual(''.join(_lines(svg)), '比賽要開始了，我準備好了。')
        root = ET.fromstring(svg)
        for element in root.iter(SVG + 'text'):
            self.assertEqual(element.get('font-family'), FONT_STACK)

    def test_wraps_long_text_within_box(self):
        text = '我可以看到電視這點很好但我能感覺到小腿後面頂著樹枝那感覺不太好受喔'
        svg = build_svg(_spec(text=text, box=(0, 0, 200, 400)), self.base)
        lines = _lines(svg)
        self.assertGreater(len(lines), 1)
        root = ET.fromstring(svg)
        size = float(next(root.iter(SVG + 'text')).get('font-size'))
        for line in lines:
            self.assertLessEqual(len(line) * size, 200 - 2 * 16 + size)  # one hanging mark allowed

    def test_no_leading_punctuation(self):
        text = '甲乙丙丁戊己庚辛，壬癸子丑寅卯辰巳。午未申酉戌亥'
        for width in range(120, 400, 13):
            with self.subTest(width=width):
                lines = _lines(build_svg(_spec(text=text, box=(0, 0, width, 600)), self.base))
                self.assertFalse(any(line[:1] in PUNCT for line in lines), lines)

    def test_escapes_xml(self):
        ET.fromstring(build_svg(_spec(text='A&B<"C">'), self.base))

    def test_missing_image_raises(self):
        with self.assertRaises(FileNotFoundError):
            build_svg(_spec(image='nope.webp'), self.base)

    def test_thought_bubble_and_shrink(self):
        text = '下次我們看比賽時我也想把腳翹起來我該怎麼做才能辦到呢' * 2
        svg = build_svg(_spec(text=text, box=(0, 0, 300, 160), shape='cloud'), self.base)
        root = ET.fromstring(svg)
        self.assertGreaterEqual(float(next(root.iter(SVG + 'text')).get('font-size')), 22)


def test_round_corner_inset_narrows_lines():
    from build_comic import fit
    text = '甲' * 40
    _, plain = fit(text, 480, 300)
    _, inset = fit(text, 480, 300, inset=50)
    assert max(map(len, inset)) < max(map(len, plain))


def test_lines_are_balanced():
    from build_comic import fit
    text = '你可以用你的零用錢買一張自己的腳凳啊。'
    _, lines = fit(text, 440, 100)
    assert len(lines) == 2
    assert min(map(len, lines)) >= 5


def test_latin_words_are_not_split():
    from build_comic import wrap
    text = '你們每個人都要設計一台魯布·戈德堡機械（Rube Goldberg machine）。設計出最複雜的學生'
    for per_line in range(8, 24):
        lines = wrap(text, per_line)
        assert ''.join(lines) == text
        for a, b in zip(lines, lines[1:]):
            assert not (a[-1].isascii() and a[-1].isalpha() and b[0].isascii() and b[0].isalpha()), (per_line, lines)


def test_latin_letters_count_as_narrow():
    from build_comic import wrap
    assert wrap('Rube Goldberg一二', 10) == ['Rube Goldberg一二']


class SyncFromBookTests(unittest.TestCase):
    """The book's comic alt text is the dialogue source; sync copies its wording into the bubble specs."""

    def setUp(self):
        self.root = Path(self.enterContext(tempfile.TemporaryDirectory()))
        self.comics = self.root / 'images/comics'
        self.comics.mkdir(parents=True)
        _png(self.comics / 'p.png')

    def _page(self, name, bubbles):
        spec = {'image': 'p.png', 'width': 1200, 'height': 900,
                'bubbles': [{'speaker': s, 'text': t, 'box': [10, 10, 400, 120], 'tail': [50, 300]} for s, t in bubbles]}
        (self.comics / f'{name}.json').write_text(json.dumps(spec, ensure_ascii=False), encoding='utf-8')

    def _book(self, *alts):
        body = '\n\n'.join(f'![漫畫：{alt}](images/comics/{name}.svg)' for name, alt in alts)
        book = self.root / 'book.md'
        book.write_text(body + '\n', encoding='utf-8')
        return book

    def _texts(self, name):
        return [b['text'] for b in json.loads((self.comics / f'{name}.json').read_text(encoding='utf-8'))['bubbles']]

    def test_changed_line_updates_bubble_and_svg(self):
        self._page('p01', [('凱', '我懂你的心情。'), ('克里斯蒂安', '那我該怎麼辦？')])
        book = self._book(('p01', '凱：「我懂你的心情。」　克里斯蒂安：「那我該怎麼解決呢？」'))
        result = sync_from_book(book)
        self.assertEqual(self._texts('p01'), ['我懂你的心情。', '那我該怎麼解決呢？'])
        self.assertEqual(result['updated'], ['p01'])
        self.assertIn('那我該怎麼解決呢？', (self.comics / 'p01.svg').read_text(encoding='utf-8'))

    def test_one_quote_spanning_two_bubbles_keeps_the_split(self):
        # The alt text joins consecutive bubbles of one speaker into a single quote.
        self._page('p02', [('克里斯蒂安', '對啊，這樣擱著腿才舒服。'), ('克里斯蒂安', '我們去外面看看吧。')])
        book = self._book(('p02', '克里斯蒂安：「對啊，這樣放腿才舒服。我們去外面看看吧。」'))
        sync_from_book(book)
        self.assertEqual(self._texts('p02'), ['對啊，這樣放腿才舒服。', '我們去外面看看吧。'])

    def test_unchanged_page_is_not_rewritten(self):
        self._page('p03', [('凱', '好。')])
        book = self._book(('p03', '凱：「好。」'))
        self.assertEqual(sync_from_book(book)['updated'], [])
        self.assertFalse((self.comics / 'p03.svg').exists())

    def test_different_speakers_are_skipped_not_guessed(self):
        self._page('p04', [('凱', '好。')])
        book = self._book(('p04', '凱：「好。」　克里斯蒂安：「新的一句。」'))
        result = sync_from_book(book)
        self.assertEqual(self._texts('p04'), ['好。'])
        self.assertEqual([s['page'] for s in result['skipped']], ['p04'])
