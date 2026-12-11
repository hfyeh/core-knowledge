# Delegating to the Gemini web app through BrowserOS neo

This applies to ck-svg diagrams and ck-lab labs alike. Use BrowserOS neo only, never Claude in Chrome. Run one generation at a time.

## 1. Getting the brief into Gemini

- **Do not upload brief files.** Uploaded briefs arrive blank or bounce. Paste the text instead.
- Serve the repo root locally:
  ```sh
  python3 -m http.server 18920 --bind 127.0.0.1 --directory <repo>
  ```
- Keep one neo tab open on `http://127.0.0.1:18920/`. The helper fetches the brief files there, then inserts them into Gemini with `page.insertText` (no Enter key, so the message is not sent early).
- **Mode:** a new chat in 「對話」 mode for every asset.
- **Model:** `4 Hydrogen`, thinking level 高.
- **Write it like a colleague:** open with what you want, for whom (grade) and why (the one idea the student should get), then the details that must be correct. A short request plus one or two rounds of concrete feedback in the same chat beats a long rule list sent once.
- **Ending:** every brief ends with 「只輸出一個完整的 ```html（或 ```svg）fenced code block，不省略任何一行、不用 `...`、不用 Canvas 功能、不加外部 CDN」.

Helper (save once with `page.saveHelper('newModel', …)` inside a neo `run`, then call `helpers.newModel(browser, geminiPageId, textPageId, ['path/a.md', 'path/b.md'], header, 'Hydrogen', '高')`):

```js
async (browser, pageId, txtPageId, paths, header, model, level) => {
  const q = browser.page(txtPageId);
  const got = await q.evaluateInPage(async (us) => { const out = []; for (const u of us) { const b = await (await fetch(u, {cache: 'no-store'})).arrayBuffer(); out.push(new TextDecoder('utf-8').decode(b)); } return out; }, paths.map(x => '/' + x));
  const body = (header ? header + '\n\n' : '') + got.value.join('\n\n');
  const p = browser.page(pageId);
  await p.goto('https://gemini.google.com/app');
  await p.waitForSelector('[aria-label*="模式挑選器"]', {timeout: 15000}); await p.waitForTime(1500);
  let s = await p.snapshot({mode: 'interactive'}); const ref = (re) => { const m = s.text.match(re); return m && m[1]; };
  const picker = /模式挑選器[^\]]*\] \[ref=(e\d+)\]/;
  await p.click(ref(picker)); s = await p.snapshot({mode: 'interactive'});
  if (!new RegExp('已選取[^"]*4 ' + model).test(s.text)) { await p.click(ref(new RegExp('menuitemradio "[^"]*4 ' + model + '" \\[ref=(e\\d+)\\]'))); await p.waitForTime(500); await p.click((s = await p.snapshot({mode: 'interactive'}), ref(picker))); s = await p.snapshot({mode: 'interactive'}); }
  const think = ref(/menuitem "思考程度"[^\n]*\[ref=(e\d+)\]/);
  if (think && level) { await p.click(think); s = await p.snapshot({mode: 'interactive'}); const lv = ref(new RegExp('menuitemradio "' + level + '[^"]*" \\[ref=(e\\d+)\\]')); if (lv) await p.click(lv); else await p.press('Escape'); }
  else await p.press('Escape');
  s = await p.snapshot({mode: 'interactive'}); const mode = ref(/目前為「([^」]*)」/);
  await p.click(ref(/textbox "[^"]*提示詞" \[ref=(e\d+)\]/)); await p.press('Control+a'); await p.press('Delete');
  await p.insertText(body); await p.waitForTime(800);
  s = await p.snapshot({mode: 'interactive'}); await p.click(ref(/button "傳送訊息" \[ref=(e\d+)\]/));
  await p.waitForTime(8000);
  return {sent: true, mode, chars: body.length, url: (await p.info()).url};
}
```

- **Check the chat was saved:** after sending, the URL must change from `/app` to `/app/<id>`. If it stays at `/app`, nothing was saved. Record the chat URL in the unit's `manifest.json`, so revisions can return to the same chat.

## 2. Waiting

- **Done when:** the 「停止回覆」 button is gone and the 「答得好」 feedback button has appeared. Poll every 10–20 s. A neo `run` is capped at 30 s, so wait across several short calls.
- **Rate limit:**
  - The "Too many requests (1155)" error is drawn in the reply area and does not show in `grep`/`read`. When a reply has not finished after the usual time, take a `screenshot`.
  - If you see the error, wait 9–15 minutes, then click 「重試」 in the same chat. Do not open new chats to get around it.

## 3. Extracting the output

- **SVG:** Gemini wraps the SVG in a preview card (`<iframe title="Model Generated UI Container">`). Use the last 「下載 SVG」 button with `page.download(ref)`. If the toolbar is hidden, intercept the clipboard instead:
  1. In `evaluate_in_page`, replace `navigator.clipboard.writeText` with a function that stores the text.
  2. Click `button[aria-label="複製 SVG"]` and wait about 450 ms.
  3. Read the stored text, then restore `writeText`.
- **HTML lab:** use the same clipboard interception on the code block's 「複製程式碼」 button. Accept the result only if it starts with `<!doctype html` and ends with `</html>`. Write it to `src/<lab>.html` with Python, not by pasting through your own context.
- **Truncated output:** a lab missing `</html>` or `window.__labs` was cut off. In the same chat, ask for the whole file again, written more compactly (under about 60 KB, short comments, shared drawing helpers).

## 4. Revisions

- **Return to the chat:** go back to the chat URL recorded in `manifest.json`. Paste a numbered list of concrete fixes, each naming what is wrong now and what it should look like. Ask for the full file again.
- **Small, exact fixes:** a wrong label position or one condition can be edited locally instead. Record "edited by hand" in the unit's `REVIEW.md`, so the user knows which changes Gemini made.
