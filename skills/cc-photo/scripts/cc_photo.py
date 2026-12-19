#!/usr/bin/env python3
"""Find, vet and place freely licensed Wikimedia Commons photos in a book.

License gate (checked on search AND re-checked on fetch): Public domain / PD-* and
CC0 only. CC BY is accepted only with --allow-cc-by, after the user approved that
photo; its credit then goes under the caption (place prints the line).
Always rejected: SA, NC, ND, GFDL, fair use, unknown.

Subcommands (run from the repo root; needs Pillow: `uv run -q --with pillow python ...`):
  search "query" [-n 12] [--allow-cc-by] list candidates; ✓ = license passes the gate
  fetch CANDDIR key="File:Title.jpg" ... [--allow-cc-by]
                                         re-verify licence, download 1280px JPEG to CANDDIR/key.jpg,
                                         record metadata in CANDDIR/candidates.json
  sheet CANDDIR [keys...]                numbered contact sheet CANDDIR/contact.jpg for visual checking
  place CANDDIR key DEST_DIR file.jpg --caption "…" [--lines "L12–20"]
                                         copy into the book's image folder, update
                                         DEST_DIR/photos_manifest.json and DEST_DIR/CREDITS.md
                                         (an internal record; the site does not show it)
"""
import argparse
import io
import json
import re
import shutil
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

UA = 'CoreKnowledgeTW-cc-photo/1.0 (educational textbook illustrations)'
API = 'https://commons.wikimedia.org/w/api.php'
REJECT = re.compile(r'(^|[^a-z])(sa|nc|nd|gfdl|fair use|non-free|copyrighted|all rights reserved)([^a-z]|$)')


def api(params):
    url = API + '?' + urllib.parse.urlencode({**params, 'format': 'json'})
    for attempt in range(5):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': UA})
            with urllib.request.urlopen(req, timeout=30) as r:
                d = json.loads(r.read().decode('utf-8', 'replace'), strict=False)
            err = d.get('error') or {}
            if err:
                # CirrusSearch throttling arrives as a JSON error with HTTP 200, not as a 429.
                if 'too-busy' in err.get('code', '') and attempt < 4:
                    time.sleep(15 * (attempt + 1))
                    continue
                raise RuntimeError(f"Commons API error {err.get('code')}: {err.get('info')}")
            return d
        except urllib.error.HTTPError as e:
            if e.code == 429 and attempt < 4:
                time.sleep(6 * (attempt + 1))
                continue
            raise
    raise RuntimeError('unreachable')


def clean(html_text):
    return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', html_text or '')).strip()


def licence_ok(short, url, allow_by=False):
    s, u = (short or '').strip().lower(), (url or '').strip().lower()
    if not s or REJECT.search(s) or 'by-sa' in u or 'by-nc' in u or 'by-nd' in u:
        return False
    if s.startswith('public domain') or s.startswith('pd') or s.startswith('cc0') or s == 'cc-zero':
        return True
    return allow_by and bool(re.match(r'^cc[- ]by([- ]\d(\.\d)?)?$', s))


def info(meta):
    g = lambda k: clean((meta.get(k) or {}).get('value', ''))
    return {'license': g('LicenseShortName'), 'license_url': g('LicenseUrl'), 'author': g('Artist')[:200] or 'Unknown',
            'credit': g('Credit')[:200], 'description': g('ImageDescription')[:300]}


def cmd_search(a):
    d = api({'action': 'query', 'generator': 'search', 'gsrsearch': a.query + ' filetype:bitmap', 'gsrnamespace': 6,
             'gsrlimit': a.n, 'prop': 'imageinfo', 'iiprop': 'url|size|mime|extmetadata', 'iiurlwidth': 1280})
    pages = sorted((d.get('query') or {}).get('pages', {}).values(), key=lambda p: p.get('index', 0))
    for p in pages:
        ii = (p.get('imageinfo') or [{}])[0]
        m = info(ii.get('extmetadata') or {})
        ok = licence_ok(m['license'], m['license_url'], a.allow_cc_by)
        print(f"{'✓' if ok else '✗'} {ii.get('width', 0)}x{ii.get('height', 0)} | {m['license'][:18]:18s} | "
              f"{m['author'][:30]:30s} | {p['title']}")


def cmd_fetch(a):
    out = Path(a.canddir)
    out.mkdir(parents=True, exist_ok=True)
    mp = out / 'candidates.json'
    cands = json.loads(mp.read_text()) if mp.exists() else {}
    from PIL import Image, ImageOps
    for pair in a.items:
        key, title = pair.split('=', 1)
        d = api({'action': 'query', 'titles': title, 'prop': 'imageinfo', 'iiprop': 'url|size|extmetadata', 'iiurlwidth': 1280})
        page = next(iter((d.get('query') or {}).get('pages', {}).values()))
        if 'imageinfo' not in page:
            print(f'✗ {key}: not found: {title}')
            continue
        ii = page['imageinfo'][0]
        m = info(ii.get('extmetadata') or {})
        if not licence_ok(m['license'], m['license_url'], a.allow_cc_by):
            print(f"✗ {key}: licence rejected ({m['license']}): {title}")
            continue
        req = urllib.request.Request(ii.get('thumburl') or ii['url'], headers={'User-Agent': UA})
        with urllib.request.urlopen(req, timeout=60) as r:
            img = Image.open(io.BytesIO(r.read()))
        img = ImageOps.exif_transpose(img)
        if img.mode in ('RGBA', 'LA', 'P'):
            # Flatten transparency onto white; a plain convert('RGB') turns it black.
            img = img.convert('RGBA')
            bg = Image.new('RGB', img.size, 'white')
            bg.paste(img, mask=img.getchannel('A'))
            img = bg
        img = img.convert('RGB')
        if img.width > 1280:
            img = img.resize((1280, round(img.height * 1280 / img.width)), Image.Resampling.LANCZOS)
        img.save(out / f'{key}.jpg', 'JPEG', quality=88, optimize=True)
        cands[key] = {'commons_title': page['title'], 'commons_url': ii.get('descriptionurl'), **m,
                      'width': img.width, 'height': img.height}
        print(f"✓ {key}: {m['license']} {img.width}x{img.height} {page['title']}")
        time.sleep(1.5)
    mp.write_text(json.dumps(cands, ensure_ascii=False, indent=1), encoding='utf-8')


def cmd_sheet(a):
    from PIL import Image, ImageDraw
    out = Path(a.canddir)
    keys = a.keys or sorted(json.loads((out / 'candidates.json').read_text()))
    tw, th, cols = 420, 300, 3
    rows = (len(keys) + cols - 1) // cols
    sheet = Image.new('RGB', (tw * cols, (th + 28) * rows), 'white')
    dr = ImageDraw.Draw(sheet)
    for i, k in enumerate(keys):
        im = Image.open(out / f'{k}.jpg')
        im.thumbnail((tw - 8, th - 8))
        x, y = (i % cols) * tw, (i // cols) * (th + 28)
        sheet.paste(im, (x + 4, y + 4))
        dr.text((x + 6, y + th + 6), f'{i + 1}. {k}', fill='black')
    sheet.save(out / 'contact.jpg', quality=85)
    print(out / 'contact.jpg')


def write_credits(dest, manifest):
    rows = ['# 照片來源與授權（Photo credits）', '', '| 檔案 | 作者 | 授權 | 來源 |', '|---|---|---|---|']
    for e in manifest:
        rows.append(f"| {e['filename']} | {e['author']} | [{e['license']}]({e.get('license_url') or e['commons_url']}) | "
                    f"[{e['commons_title']}]({e['commons_url']}) |")
    (dest / 'CREDITS.md').write_text('\n'.join(rows) + '\n', encoding='utf-8')


def cmd_place(a):
    cand = json.loads((Path(a.canddir) / 'candidates.json').read_text())[a.key]
    dest = Path(a.dest)
    dest.mkdir(parents=True, exist_ok=True)
    shutil.copy2(Path(a.canddir) / f'{a.key}.jpg', dest / a.filename)
    mp = dest / 'photos_manifest.json'
    manifest = [e for e in (json.loads(mp.read_text()) if mp.exists() else []) if e['filename'] != a.filename]
    manifest.append({'filename': a.filename, 'lines': a.lines, 'caption': a.caption,
                     'commons_title': cand['commons_title'], 'commons_url': cand['commons_url'],
                     'author': cand['author'], 'license': cand['license'], 'license_url': cand['license_url'],
                     'width': cand['width'], 'height': cand['height']})
    mp.write_text(json.dumps(manifest, ensure_ascii=False, indent=1), encoding='utf-8')
    write_credits(dest, manifest)
    print(f"placed {dest / a.filename} ({cand['license']}, {cand['author']})")
    if not licence_ok(cand['license'], cand['license_url']):
        print('CC BY: end the caption with this credit:\n'
              f"照片：{cand['author']}，[{cand['license']}]({cand['license_url'] or cand['commons_url']})，"
              f"[Wikimedia Commons]({cand['commons_url']})")



def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest='cmd', required=True)
    s = sub.add_parser('search'); s.add_argument('query'); s.add_argument('-n', type=int, default=12)
    s.add_argument('--allow-cc-by', action='store_true')
    s = sub.add_parser('fetch'); s.add_argument('canddir'); s.add_argument('items', nargs='+')
    s.add_argument('--allow-cc-by', action='store_true')
    s = sub.add_parser('sheet'); s.add_argument('canddir'); s.add_argument('keys', nargs='*')
    s = sub.add_parser('place'); s.add_argument('canddir'); s.add_argument('key'); s.add_argument('dest')
    s.add_argument('filename'); s.add_argument('--caption', required=True); s.add_argument('--lines', default='')
    a = ap.parse_args()
    {'search': cmd_search, 'fetch': cmd_fetch, 'sheet': cmd_sheet, 'place': cmd_place}[a.cmd](a)


if __name__ == '__main__':
    sys.exit(main())
