"""Mount every <ck-lab> of a book in the local admin preview and report failures.

Usage (from the repo root, with `npm run admin` running on 127.0.0.1:8788):
  uv run -q --with playwright python skills/ck-lab/scripts/mountcheck.py "Science/Grade 4/<Book>.md"

Clicks each lab's start button, waits, and checks that the lab mounted
(its shadow root holds a .ck-stage with content) and that no page or console
error appeared. Also lists broken <img> elements. Exit code 1 on any problem.
"""
import asyncio
import os
import sys
import urllib.parse

from playwright.async_api import async_playwright

BASE = os.environ.get('CK_ADMIN', 'http://127.0.0.1:8788')


async def main(book):
    url = f'{BASE}/#/book/{urllib.parse.quote(book, safe="")}'
    problems = []
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'))
        page = await browser.new_page(viewport={'width': 1200, 'height': 900})
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
        await page.goto(url)
        await page.wait_for_timeout(3000)
        broken = await page.evaluate('''async () => {
          const im = [...document.querySelectorAll('img')];
          for (const i of im) { i.loading = 'eager'; i.scrollIntoView(); await new Promise(r => setTimeout(r, 40)); }
          await new Promise(r => setTimeout(r, 1500));
          return im.filter(i => !i.complete || i.naturalWidth === 0).map(i => i.src); }''')
        problems += [f'broken image {b}' for b in broken]
        labs = await page.query_selector_all('ck-lab')
        for lab in labs:
            src = await lab.get_attribute('src')
            await lab.scroll_into_view_if_needed()
            before = len(errors)
            await lab.evaluate('l => l.shadowRoot.querySelector("[data-launch]").click()')
            await page.wait_for_timeout(2500)
            mounted = await lab.evaluate('l => { const s = l.shadowRoot.querySelector(".ck-stage"); return !!(s && s.children.length); }')
            new_errors = errors[before:]
            status = 'ok' if mounted and not new_errors else 'FAIL'
            print(f'{status:4s} {src}' + (f'  errors={new_errors}' if new_errors else ''))
            if status != 'ok':
                problems.append(f'{src} did not mount cleanly')
            await lab.evaluate('l => l.collapse && l.collapse()')
        await browser.close()
    print(f'{len(labs)} labs, {len(broken)} broken images')
    print('OK' if not problems else 'PROBLEMS:\n- ' + '\n- '.join(problems))
    sys.exit(1 if problems else 0)


asyncio.run(main(sys.argv[1]))
