"""Frames of a lab after JS setup: labframes.py URL OUTPREFIX 'setup js' t1,t2,... [--w 820]; tiles into a sheet."""
import sys, asyncio, os
from playwright.async_api import async_playwright
from PIL import Image
url, out, setup, times = sys.argv[1], sys.argv[2], sys.argv[3], [float(x) for x in sys.argv[4].split(',')]
w = int(sys.argv[sys.argv.index('--w') + 1]) if '--w' in sys.argv else 820
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'))
        pg = await b.new_page(viewport={'width': w, 'height': 900})
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(url); await pg.wait_for_timeout(1500)
        await pg.evaluate('async () => { ' + setup + ' }')
        el = await pg.query_selector('.ck-dev-host'); last = 0; files = []
        for t in times:
            await pg.wait_for_timeout(int((t - last) * 1000)); last = t
            f = f'{out}_{t}.png'; await el.screenshot(path=f); files.append(f)
        ret = await pg.evaluate('JSON.stringify(Object.values(window.__labs)[0].state())')
        await b.close()
    ims = [Image.open(f) for f in files]; W, H = ims[0].size; cols = 3
    sheet = Image.new('RGB', (W * cols, H * ((len(ims) + cols - 1) // cols)), 'white')
    for i, im in enumerate(ims): sheet.paste(im, ((i % cols) * W, (i // cols) * H))
    sheet = sheet.resize((sheet.width // 2, sheet.height // 2)); sheet.save(out + '_sheet.png')
    print(out + '_sheet.png', 'errors:', errs, 'state:', ret)
asyncio.run(main())
