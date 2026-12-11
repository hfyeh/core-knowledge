"""Build one dual-mode lab into the files a book embeds.

Usage (from the repo root):
  uv run -q --with playwright --with pillow python skills/ck-lab/scripts/build_lab.py \
      .science-pilot/<unit>/src/A1_stored.html --out-dir .science-pilot/<unit>/labs \
      [--book-dir "Science/Grade 4/images/<Unit_Slug>/labs"]

1. Serves the repo root on a free port and screenshots the dev page at
   #shot=poster (820 px wide, the .ck-dev-host element).
2. Runs extract_lab.py: <out-dir>/<name>.js and <out-dir>/<name>_preview.webp.
3. With --book-dir, copies both files there.
Fails on any page error during the poster shot.
"""
import argparse
import asyncio
import functools
import http.server
import json
import os
import shutil
import sys
import tempfile
import threading
from pathlib import Path

from playwright.async_api import async_playwright

sys.path.insert(0, str(Path(__file__).resolve().parent))
from extract_lab import extract_lab  # noqa: E402


def serve(root):
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=root)
    handler.log_message = lambda *a: None
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv


async def poster(url, out_png):
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'))
        page = await browser.new_page(viewport={'width': 820, 'height': 900}, device_scale_factor=1)
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        await page.goto(url)
        await page.wait_for_timeout(2500)
        await (await page.query_selector('.ck-dev-host')).screenshot(path=out_png)
        await browser.close()
    if errors:
        raise SystemExit(f'page errors during poster shot: {errors}')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('src', type=Path)
    ap.add_argument('--out-dir', type=Path, required=True)
    ap.add_argument('--book-dir', type=Path)
    a = ap.parse_args()
    root = Path.cwd()
    name = a.src.stem
    srv = serve(str(root))
    rel = os.path.relpath(a.src.resolve(), root)
    url = f'http://127.0.0.1:{srv.server_address[1]}/{rel}#shot=poster'
    with tempfile.TemporaryDirectory() as tmp:
        png = Path(tmp) / f'{name}_poster.png'
        asyncio.run(poster(url, png))
        srv.shutdown()
        stats = extract_lab(a.src, a.out_dir / f'{name}.js', png, a.out_dir / f'{name}_preview.webp')
    if a.book_dir:
        a.book_dir.mkdir(parents=True, exist_ok=True)
        for f in (f'{name}.js', f'{name}_preview.webp'):
            shutil.copy2(a.out_dir / f, a.book_dir / f)
        stats['book_dir'] = str(a.book_dir)
    print(json.dumps(stats, ensure_ascii=False, indent=2))


if __name__ == '__main__':
    main()
