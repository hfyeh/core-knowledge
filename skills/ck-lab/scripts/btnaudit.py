"""Audit lab buttons against references/ui-buttons.md.

Usage (from the repo root):
  uv run -q --with playwright python skills/ck-lab/scripts/btnaudit.py path/to/A1.html [more.html ...] [--w 820] [--guess]

Serves the repo root on a free local port, opens each dev lab page, and lists
every visible button with its ck-ui kind, colours and position. --guess clicks
the first guess choice before auditing, so operation buttons appear.
Exit code 1 when a button has no ck-ui-* class, a kind's colours differ between
labs, or 「下一步 →」 is not the bottom-right button.
"""
import asyncio
import functools
import http.server
import os
import sys
import threading

from playwright.async_api import async_playwright

KINDS = ('ck-ui-tab', 'ck-ui-choice', 'ck-ui-op', 'ck-ui-sec', 'ck-ui-prev', 'ck-ui-next', 'ck-ui-icon')
JS = '''(kinds) => {
  const out = [];
  const walk = (r) => r.querySelectorAll('*').forEach((e) => {
    if (e.shadowRoot) walk(e.shadowRoot);
    if (e.tagName !== 'BUTTON') return;
    const b = e.getBoundingClientRect();
    if (b.width < 2 || b.height < 2) return;
    const cs = getComputedStyle(e);
    const kind = kinds.find((k) => e.classList.contains(k)) || '';
    const state = ['is-active', 'is-selected', 'is-on'].some((c) => e.classList.contains(c))
      || e.getAttribute('aria-selected') === 'true' || e.getAttribute('aria-pressed') === 'true';
    out.push({ t: e.textContent.trim().replace(/\\s+/g, ' ').slice(0, 16), kind, state, dis: e.disabled,
      bg: cs.backgroundColor, fg: cs.color, radius: cs.borderTopLeftRadius,
      x: Math.round(b.x), y: Math.round(b.y), r: Math.round(b.right), btm: Math.round(b.bottom),
      w: Math.round(b.width), h: Math.round(b.height) });
  });
  walk(document);
  return out;
}'''


def serve(root):
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=root)
    handler.log_message = lambda *a: None
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv


async def main():
    args = [a for a in sys.argv[1:] if a.strip()]
    width = 820
    if '--w' in args:
        i = args.index('--w'); width = int(args[i + 1]); del args[i:i + 2]
    guess = '--guess' in args
    args = [a for a in args if a != '--guess']
    root = os.getcwd()
    srv = serve(root)
    base = f'http://127.0.0.1:{srv.server_address[1]}/'
    problems, palette = [], {}
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'))
        for path in args:
            rel = os.path.relpath(os.path.abspath(path), root)
            page = await browser.new_page(viewport={'width': width, 'height': 1000})
            errors = []
            page.on('pageerror', lambda e: errors.append(str(e)))
            await page.goto(base + rel)
            try:
                await page.wait_for_selector('.ck-ui-next', state='visible', timeout=8000)
            except Exception:
                pass
            await page.wait_for_timeout(800)
            if guess:
                await page.evaluate('''() => { const b = document.querySelector('.ck-ui-choice'); if (b) b.click(); }''')
                await page.wait_for_timeout(600)
            buttons = await page.evaluate(JS, list(KINDS))
            await page.close()
            name = os.path.basename(path)
            print(f'== {name}' + (f'  JS errors: {errors}' if errors else ''))
            if errors:
                problems.append(f'{name}: JS errors')
            for b in buttons:
                flag = ''
                if not b['kind']:
                    flag = '  <-- no ck-ui class'
                    problems.append(f"{name}: '{b['t']}' has no ck-ui class")
                elif not b['dis']:
                    key = (b['kind'], b['state'])
                    palette.setdefault(key, {}).setdefault((b['bg'], b['fg'], b['radius']), []).append(f"{name}:{b['t']}")
                print(f"  {b['kind'] or '?':13s} {'*' if b['state'] else ' '} {b['t']:16s} bg={b['bg']:22s} fg={b['fg']:20s} "
                      f"({b['x']},{b['y']}) {b['w']}x{b['h']}{' DIS' if b['dis'] else ''}{flag}")
            nexts = [b for b in buttons if b['kind'] == 'ck-ui-next']
            if nexts:
                n = nexts[0]
                lowest = max(b['btm'] for b in buttons)
                rightest = max(b['r'] for b in buttons if b['btm'] >= lowest - 4)
                if n['btm'] < lowest - 4 or n['r'] < rightest - 2:
                    problems.append(f'{name}: 下一步 is not the bottom-right button')
            else:
                problems.append(f'{name}: no ck-ui-next button')
        await browser.close()
    srv.shutdown()
    for (kind, state), looks in palette.items():
        if len(looks) > 1:
            problems.append(f"{kind}{' (selected)' if state else ''} has {len(looks)} different looks: "
                            + '; '.join(f'{k} <- {v[:3]}' for k, v in looks.items()))
    print('\nOK' if not problems else '\nPROBLEMS:\n- ' + '\n- '.join(problems))
    sys.exit(1 if problems else 0)


asyncio.run(main())
