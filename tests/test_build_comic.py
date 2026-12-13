import struct
import sys
import xml.etree.ElementTree as ET
import zlib
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'scripts'))
from build_comic import FONT_STACK, build_svg  # noqa: E402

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


@pytest.fixture
def base(tmp_path):
    _png(tmp_path / 'p.png')
    return tmp_path


def _lines(svg):
    root = ET.fromstring(svg)
    return [t.text or '' for t in root.iter(SVG + 'tspan')]


def test_output_is_valid_svg(base):
    root = ET.fromstring(build_svg(_spec(), base))
    assert root.tag == SVG + 'svg'
    assert root.get('viewBox') == '0 0 1200 900'


def test_embeds_image_as_data_uri(base):
    svg = build_svg(_spec(), base)
    assert 'href="data:image/png;base64,' in svg
    assert 'href="p.png"' not in svg


def test_text_present_and_font_stack(base):
    svg = build_svg(_spec(), base)
    assert ''.join(_lines(svg)) == '比賽要開始了，我準備好了。'
    root = ET.fromstring(svg)
    assert all(t.get('font-family') == FONT_STACK for t in root.iter(SVG + 'text'))


def test_wraps_long_text_within_box(base):
    text = '我可以看到電視這點很好但我能感覺到小腿後面頂著樹枝那感覺不太好受喔'
    svg = build_svg(_spec(text=text, box=(0, 0, 200, 400)), base)
    lines = _lines(svg)
    assert len(lines) > 1
    root = ET.fromstring(svg)
    size = float(next(root.iter(SVG + 'text')).get('font-size'))
    assert all(len(line) * size <= 200 - 2 * 16 + size for line in lines)  # one hanging mark allowed


def test_no_leading_punctuation(base):
    text = '甲乙丙丁戊己庚辛，壬癸子丑寅卯辰巳。午未申酉戌亥'
    for w in range(120, 400, 13):
        lines = _lines(build_svg(_spec(text=text, box=(0, 0, w, 600)), base))
        assert not any(line[:1] in PUNCT for line in lines), (w, lines)


def test_escapes_xml(base):
    ET.fromstring(build_svg(_spec(text='A&B<"C">'), base))


def test_missing_image_raises(base):
    with pytest.raises(FileNotFoundError):
        build_svg(_spec(image='nope.webp'), base)


def test_thought_bubble_and_shrink(base):
    text = '下次我們看比賽時我也想把腳翹起來我該怎麼做才能辦到呢' * 2
    svg = build_svg(_spec(text=text, box=(0, 0, 300, 160), shape='cloud'), base)
    root = ET.fromstring(svg)
    assert float(next(root.iter(SVG + 'text')).get('font-size')) >= 22
