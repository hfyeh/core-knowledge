"""Build self-contained comic SVGs: a raster page with speech bubbles overlaid as text.

The site shows images through <img>, which blocks external references and web
fonts, so the raster is embedded as a data URI and the text uses system fonts.

Usage: python3 scripts/build_comic.py <spec.json>...   (writes <spec>.svg)
"""
import base64
import json
import math
import re
import sys
from pathlib import Path
from xml.sax.saxutils import escape, quoteattr

FONT_STACK = '"Noto Sans TC","Noto Sans CJK TC","PingFang TC","Microsoft JhengHei",sans-serif'
NO_LINE_START = set('，。、？！」』）：；…—,.?!)')
PAD = 16
MAX_SIZE, MIN_SIZE = 26, 22
LEADING = 1.3
MIME = {'.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg'}
STROKE = 'stroke="#222" stroke-width="3" stroke-linejoin="round"'


TOKEN = re.compile(r'[A-Za-z0-9]+ ?|.', re.S)
LATIN_EM = 0.55  # an ASCII glyph is roughly half as wide as a CJK one


def em_width(text: str) -> float:
    return sum(LATIN_EM if c.isascii() else 1 for c in text)


def wrap(text: str, per_line: float) -> list[str]:
    """Break CJK text by character and Latin text by word, measuring in em.

    A punctuation mark never starts a line (it hangs instead); a word longer
    than a line gets a line of its own.
    """
    per_line = max(per_line, 1)
    tokens = TOKEN.findall(text)
    lines, cur, width = [], '', 0.0
    for tok in tokens:
        w = em_width(tok)
        if cur and width + w > per_line and tok[0] not in NO_LINE_START:
            lines.append(cur)
            cur, width = '', 0.0
        cur += tok
        width += w
    if cur:
        lines.append(cur)
    return lines


def fit(text: str, w: float, h: float, inset: float = 0) -> tuple[int, list[str]]:
    """Pick the largest font size whose wrapped lines fit; inset narrows the text width for round corners."""
    usable = w - 2 * (PAD + inset)
    for size in range(MAX_SIZE, MIN_SIZE - 1, -1):
        lines = wrap(text, math.floor(usable / size))
        if len(lines) * size * LEADING <= h - 2 * PAD:
            return size, balance(text, lines)
    return MIN_SIZE, balance(text, wrap(text, math.floor(usable / MIN_SIZE)))


def balance(text: str, lines: list[str]) -> list[str]:
    """Re-wrap to the same line count with even line lengths, so no line is a lone orphan."""
    if len(lines) < 2:
        return lines
    even = wrap(text, math.ceil(em_width(text) / len(lines)))
    return even if len(even) <= len(lines) else lines


def _tail(box, tail, shape):
    x, y, w, h = box
    cx, cy = x + w / 2, y + h / 2
    tx, ty = tail
    if shape == 'cloud':
        circles = []
        for k, r in ((0.55, 12), (0.75, 8), (0.92, 5)):
            px = cx + (tx - cx) * k if not (x <= tx <= x + w and y <= ty <= y + h) else tx
            py = cy + (ty - cy) * k
            circles.append(f'<circle cx="{px:.1f}" cy="{py:.1f}" r="{r}" fill="#fff" {STROKE}/>')
        return '', ''.join(circles)
    # Triangle whose base sits inside the box, so the bubble's fill hides it.
    ang = math.atan2(ty - cy, tx - cx)
    nx, ny = -math.sin(ang), math.cos(ang)
    half = min(w, h) * 0.12
    bx, by = cx + (tx - cx) * 0.2, cy + (ty - cy) * 0.2
    pts = f'{bx + nx * half:.1f},{by + ny * half:.1f} {tx:.1f},{ty:.1f} {bx - nx * half:.1f},{by - ny * half:.1f}'
    return pts, ''


def bubble_svg(b: dict) -> str:
    x, y, w, h = b['box']
    shape = b.get('shape', 'round')
    rx = min(w, h) * (0.5 if shape == 'cloud' else 0.35)
    rect = f'x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx:.1f}"'
    tri, extra = _tail(b['box'], b['tail'], shape) if b.get('tail') else ('', '')
    parts = [f'<rect {rect} fill="#fff" {STROKE}/>']
    if tri:
        parts += [f'<polygon points="{tri}" fill="#fff" {STROKE}/>', f'<polygon points="{tri}" fill="#fff"/>']
    parts.append(f'<rect {rect} fill="#fff"/>')
    parts.append(extra)
    size, lines = fit(b['text'], w, h, rx * 0.5)
    cx = x + w / 2
    top = y + h / 2 - (len(lines) - 1) * size * LEADING / 2 + size * 0.35
    spans = ''.join(f'<tspan x="{cx:.1f}" y="{top + i * size * LEADING:.1f}">{escape(line)}</tspan>'
                    for i, line in enumerate(lines))
    parts.append(f'<text font-family={quoteattr(FONT_STACK)} font-size="{size}" fill="#111" '
                 f'text-anchor="middle">{spans}</text>')
    label = escape(b.get('speaker', ''))
    return f'<g><title>{label}</title>{"".join(parts)}</g>'


def build_svg(spec: dict, base_dir: Path) -> str:
    img = Path(base_dir) / spec['image']
    if not img.is_file():
        raise FileNotFoundError(img)
    mime = MIME[img.suffix.lower()]
    data = base64.b64encode(img.read_bytes()).decode('ascii')
    w, h = spec['width'], spec['height']
    bubbles = ''.join(bubble_svg(b) for b in spec.get('bubbles', []))
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">'
            f'<image href="data:{mime};base64,{data}" x="0" y="0" width="{w}" height="{h}"/>'
            f'{bubbles}</svg>\n')


def main(argv: list[str]) -> int:
    for arg in argv:
        path = Path(arg)
        spec = json.loads(path.read_text(encoding='utf-8'))
        out = path.with_suffix('.svg')
        out.write_text(build_svg(spec, path.parent), encoding='utf-8')
        print(out)
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
