"""Screenshot a dual-mode lab dev page.

Usage: labshot.py URL OUT.png [--w 820] [--wait 1500] [--el .ck-dev-host] [--js CODE]... [--after 1200]
Each --js runs in order (awaited), waiting --after ms after each. Prints errors, scrollWidth, and the
return value of the last --js.
"""
import argparse, asyncio, json, os
from playwright.async_api import async_playwright

ap = argparse.ArgumentParser()
ap.add_argument('url'); ap.add_argument('out')
ap.add_argument('--w', type=int, default=820); ap.add_argument('--h', type=int, default=900)
ap.add_argument('--wait', type=int, default=1500); ap.add_argument('--after', type=int, default=1200)
ap.add_argument('--el', default='.ck-dev-host'); ap.add_argument('--js', action='append', default=[])
ap.add_argument('--reduced', action='store_true')
a = ap.parse_args()

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--autoplay-policy=no-user-gesture-required'])
        ctx = await b.new_context(viewport={'width': a.w, 'height': a.h}, device_scale_factor=1,
                                  reduced_motion='reduce' if a.reduced else 'no-preference')
        pg = await ctx.new_page()
        errs = []
        pg.on('console', lambda m: errs.append(m.type + ': ' + m.text) if m.type in ('error',) else None)
        pg.on('pageerror', lambda e: errs.append('pageerror: ' + str(e)))
        await pg.goto(a.url); await pg.wait_for_timeout(a.wait)
        last = None
        for js in a.js:
            last = await pg.evaluate('async () => { ' + js + ' }')
            await pg.wait_for_timeout(a.after)
        sw = await pg.evaluate('document.documentElement.scrollWidth')
        el = await pg.query_selector(a.el) if a.el else None
        if el:
            await el.screenshot(path=a.out)
        else:
            await pg.screenshot(path=a.out, full_page=True)
        print('scrollWidth', sw, 'viewport', a.w, '| errors:', [e for e in errs if 'favicon' not in e])
        if last is not None:
            print('ret:', json.dumps(last, ensure_ascii=False)[:1500])
        await b.close()

asyncio.run(main())
