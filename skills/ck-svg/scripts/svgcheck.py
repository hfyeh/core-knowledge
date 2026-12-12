#!/usr/bin/env python3
"""Check a book SVG (static or animated) and optionally screenshot it.

Usage:
  python3 svgcheck.py file.svg [more.svg ...] [--shots DIR] [--at 0,2.5] [--width 800]

Checks: well-formed XML, viewBox, no <script>/<foreignObject>/on* handlers/
external http(s) references. Animated SVGs (CSS @keyframes or SMIL) must
not carry a prefers-reduced-motion rule: they play regardless of OS settings.

--shots renders each SVG as <img> (the way the reader embeds it) with
headless Chromium via Playwright: <name>_t<sec>.png for each --at time
(seconds since load) and <name>_still.png (all animations removed = the
frame used for PDF/EPUB). Use several times to review an animation's physics.
Run with: uv run --with playwright python svgcheck.py ... --shots DIR
Set CHROME to the browser binary (default /usr/bin/google-chrome).
"""
import argparse
import base64
import os
import re
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

SMIL = ('animate', 'animateTransform', 'animateMotion', 'set')


def local(tag):
    return tag.rsplit('}', 1)[-1]


def check(path):
    text = path.read_text(encoding='utf-8')
    problems = []
    if re.search(r'<!(DOCTYPE|ENTITY)', text, re.I):
        return ['DOCTYPE/ENTITY declarations are not allowed'], False
    try:
        root = ET.fromstring(text)
    except ET.ParseError as e:
        return [f'not well-formed XML: {e}'], False
    if local(root.tag) != 'svg':
        problems.append('root element is not <svg>')
    if not root.get('viewBox'):
        problems.append('missing viewBox')
    smil = False
    for el in root.iter():
        name = local(el.tag)
        if name == 'script':
            problems.append('<script> is not allowed')
        if name == 'foreignObject':
            problems.append('<foreignObject> is not allowed')
        if name in SMIL:
            smil = True
        for attr, value in el.attrib.items():
            if local(attr).lower().startswith('on'):
                problems.append(f'event handler attribute {local(attr)} on <{name}>')
            if local(attr) == 'href' and re.match(r'\s*(https?:)?//', value):
                problems.append(f'external reference {value[:60]}')
    if re.search(r'url\(\s*[\'"]?\s*(https?:)?//', text) or re.search(r'@import', text):
        problems.append('external CSS reference')
    animated = smil or '@keyframes' in text
    if animated and 'prefers-reduced-motion' in text:
        problems.append('prefers-reduced-motion rule found: animated diagrams must always play')
    return problems, animated


def shoot(paths, outdir, width, times):
    from playwright.sync_api import sync_playwright
    outdir.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'))
        for reduced in (False, True):
            page = browser.new_page(viewport={'width': width, 'height': 600},
                                    reduced_motion='reduce' if reduced else 'no-preference')
            for path in paths:
                text = path.read_text(encoding='utf-8')
                if reduced:
                    # The still frame = the SVG with every animation removed (what PDF/EPUB shows).
                    text = text.replace('</svg>', '<style>*{animation:none!important}</style></svg>')
                data = base64.b64encode(text.encode('utf-8')).decode()
                page.set_content(f'<body style="margin:0;background:#fff">'
                                 f'<img id="i" style="width:{width}px;display:block" '
                                 f'src="data:image/svg+xml;base64,{data}"></body>')
                page.wait_for_function('document.getElementById("i").complete')
                img = page.locator('#i')
                if reduced:
                    img.screenshot(path=str(outdir / f'{path.stem}_still.png'))
                else:
                    elapsed = 0.0
                    for sec in times:
                        page.wait_for_timeout(max(0.0, sec - elapsed) * 1000)
                        elapsed = max(elapsed, sec)
                        img.screenshot(path=str(outdir / f'{path.stem}_t{sec:g}.png'))
            page.close()
        browser.close()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('svgs', nargs='+', type=Path)
    ap.add_argument('--shots', type=Path)
    ap.add_argument('--at', default='0,2.5', help='comma-separated seconds for animation frames')
    ap.add_argument('--width', type=int, default=800)
    args = ap.parse_args()
    failed = False
    for path in args.svgs:
        problems, animated = check(path)
        kind = 'animated' if animated else 'static'
        size = path.stat().st_size // 1024
        if problems:
            failed = True
            print(f'FAIL {path} ({kind}, {size} KB)')
            for p in dict.fromkeys(problems):
                print('   -', p)
        else:
            print(f'OK   {path} ({kind}, {size} KB)')
    if args.shots:
        times = sorted(float(x) for x in args.at.split(',') if x.strip())
        shoot(args.svgs, args.shots, args.width, times)
        print('shots in', args.shots)
    sys.exit(1 if failed else 0)


if __name__ == '__main__':
    main()
