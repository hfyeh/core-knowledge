# Lab buttons: shared classes, colours and positions

Every lab button uses one of the shared `ck-ui-*` classes defined in `site/lab-core.css`. In the book, that stylesheet is linked inside each `<ck-lab>` shadow root. In dev pages, `site/lab-dev-harness.js` links it. The colours are the site's own tokens from `site/style.css`, so lab buttons look like the site's tabs, chips and to-top button.

A lab's own CSS may give buttons **layout only**: `flex`, `width`, `min-width`, `gap`, `padding` for narrow screens, `white-space`, and `order`. It must not set background, colour, border, border-radius, font or shadow on buttons. Lab CSS loads after lab-core.css, so any such rule would override the shared look.

## The seven classes

| Class | Use for | Look |
|---|---|---|
| `ck-ui-tabs` (container) + `ck-ui-tab` | Step tabs ① ② ③ | Soft teal pill track. The active tab is a white pill with a shadow, like the site's reading-mode tabs. State: `.is-active` or `aria-selected="true"`. |
| `ck-ui-choice` | Guess options (「比較多」「會」) | White card with a 1.5px line border. Hover gives a soft teal fill. Chosen: 2px deep-teal border on soft teal. State: `.is-selected` or `aria-pressed="true"`. |
| `ck-ui-op` | Operation buttons (示範, 放手, 輕輕丟, 微風, 撞下去) | Brand `#a5dee4` pill with deep-teal text. In a segmented group, the current one is solid deep teal: `.is-on` or `aria-pressed="true"`. |
| `ck-ui-sec` | Secondary buttons (再試一次, 慢動作再看一次, 全部重來) | White outline pill. |
| `ck-ui-prev` | 「← 上一步」 | White outline pill. |
| `ck-ui-next` | 「下一步 →」 | The only solid primary: deep-teal `#1f555c` pill with a soft shadow. |
| `ck-ui-icon` | Mute 🔊／🔇 | 40px white circle. |
| `ck-ui-nav` (container) | Row holding prev and next | Flex row; prev and next get equal widths. |

- **Disabled:** use the `disabled` attribute only. The shared CSS sets opacity 0.45. Do not swap colours.
- **No other colours:** no orange, grey or accent fills on buttons. The accent `#f2a28a` is for scene marks, never buttons.
- **Labels:** always 「← 上一步」 and 「下一步 →」, with arrows.

## Positions

- **Step tabs:** top row, with the mute icon at its right end.
- **Below the scene, two blocks:**
  - Left (top on narrow screens): the message card, holding the question, guess choices, result text and the book quote.
  - Right (bottom on narrow screens): the control card. From top to bottom it holds operation buttons, then secondary buttons, then the `ck-ui-nav` row.
- **Nav row:** always the last row of the control card, so 「下一步 →」 is always the bottom-right corner of the lab.
- **Narrow screens (< 560px):** the message card goes on top and the control card below it. The nav row comes last, with each button taking half the width.
- **Guess phase:**
  - Guess choices appear only in the message card.
  - Operation buttons (including 示範) are not rendered until the reader answers.
  - The scene ignores pointer input until the reader answers.
  - The nav row still shows.

## Markup example

```html
<div class="lab-top">
  <div class="lab-steps ck-ui-tabs" role="tablist">
    <button type="button" class="step-btn ck-ui-tab is-active" role="tab" aria-selected="true">① 風力</button>
    <button type="button" class="step-btn ck-ui-tab" role="tab" aria-selected="false">② 水壩</button>
  </div>
  <button type="button" class="ck-ui-icon" data-mute aria-label="開關聲音">🔊</button>
</div>
…
<div class="card ctrl-box">
  <div class="act-row"><button type="button" class="ck-ui-op is-on">微風</button>…</div>
  <div class="util-row"><button type="button" class="ck-ui-sec" data-retry>↺ 再試一次</button></div>
  <div class="ck-ui-nav">
    <button type="button" class="ck-ui-prev" data-prev>← 上一步</button>
    <button type="button" class="ck-ui-next" data-next>下一步 →</button>
  </div>
</div>
```

## Check

Run `uv run -q --with playwright python skills/ck-lab/scripts/btnaudit.py <lab.html>…`. Every visible button must report a `ck-ui-*` class. Within each kind, the colours must be identical across labs, and 「下一步 →」 must be the right-most button of the bottom-most row.
