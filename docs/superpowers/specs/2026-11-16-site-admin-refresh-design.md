# Site & admin refresh — design

## Why

Give the public site a lighter brand (#A5DEE4) with a sprouting-seedling mark, make the gallery easier to browse, and simplify the admin so one state machine controls publishing. This replaces the separate `published` flag and the escape hatches (force, submit).

## Front site (`site/style.css`, `scripts/build_site.py`)

- **Palette:** #A5DEE4 is the brand surface and accent: header mark, hero and subject card, chips, blockquote, hover fills. It is too light to carry white text, so link and button text uses a deep teal derived from it (~#2B6F78, with a darker ~#1F555C for hover and the subject card). The warm paper and card backgrounds shift to a cool off-white. Terra and gold become a soft coral and a pale butter tone. All text keeps WCAG AA contrast. (Exact values are the builder's call.)
- **Icon:** a minimal line-art SVG (two cotyledons and a stem rising from a soil line, uniform stroke, no fill) replaces the `CK` badge in the header and the data-URI favicon.
- **Gallery:** three per row on desktop and two on narrow screens. Fixed-ratio tiles use `object-fit: cover`. Clicking a tile opens a full-screen slideshow overlay with the image, caption or counter, prev/next buttons, ←/→ keys, Esc/×/backdrop to close, and wrap-around. Inline vanilla JS, no library. Without JS, tiles still link to the full-size image.

## State machine (`scripts/books.py`)

```
untranslated ─ck-trans→ translated ─ck-redraw→ review ─human 通過→ approved ─human 發布→ published
     │  (History TG)                          ↑ │  ↑                ↑    │                     │
     └───────────ck-trans────────────────────┘ │  │                │    └human 重新審核→ review
                                               │  └agent ck-revise─┐│                          │
                                               └human 退回修改→ revision                 human 撤回→ approved
```

| key | label |
|---|---|
| untranslated | 未處理 |
| translated | 已翻譯 |
| review | 待審核 |
| approved | 已審核 |
| published | 已發布 |
| revision | 待修改 |

Allowed transitions (no force):
- untranslated→translated (ck-trans), untranslated→review (ck-trans, History & Geography teacher guide; TGs are never redrawn)
- translated→review (ck-redraw)
- review→approved (human 通過), review→revision (human 退回修改, requires at least one open image note)
- revision→review (agent ck-revise)
- approved→published (human 發布), approved→review (human 重新審核)
- published→approved (human 撤回)

Rules:
- The `published` field is removed. The site builds exactly the `state == published` documents.
- `--force` and `unpublish` are removed from the CLI and the API.
- **Editing permissions:** text editing and image notes are allowed only in untranslated, translated and review. Approved and published are read-only. Revision is read-only too, because the agent is working on it. Image notes and 退回修改 exist only in review. The API rejects edits in other states, and the UI hides or disables them.
- ck-trans `record-translation` (unchanged): a History & Geography TG always goes to review. A student reader goes to translated, or to review if its redraw is already complete. Image presence is never used, because images only exist after ck-redraw. Science goes to translated (cap unchanged).
- `check` gets updated rules: a student reader in review, approved, published or revision needs a completed redraw. Science can only be untranslated or translated.
- **Migration:** publishable+published → published. Every review document, including the 2 TGs, stays in review.
- Skills and docs to update: ck-trans, ck-redraw, ck-revise SKILL.md, `docs/admin.md`, `reviews.py` (submit becomes the 退回修改 action, and finish → review), the `books.py` docstring, and tests.

## Admin (`site/admin/*`, `scripts/admin_server.py`)

- Reuses the front-site palette and the seedling mark.
- **List:** remove the 只看已公開 checkbox and the 公開 column. Each row gets a 發布 action button (approved) or a 撤回 action button (published). The button does not open the book.
- **Book page:** state badge plus the legal transition buttons only. Review shows 通過 and 退回修改, approved shows 發布 and 重新審核, and published shows 撤回. Remove 強制改狀態, the 出現在公開網站 checkbox and 送出給 agent. Rename the 圖片註記 tab to 編輯圖片. Notes save as a draft, and 退回修改 submits them.
- **Synced scrolling** in the text editor: as the left Markdown textarea scrolls, the right preview follows. The mapping uses headings and images as anchors: the Markdown lines are paired in order with the preview's `h1–h6, img`, and the scroll position is interpolated between neighbouring anchors. It falls back to proportional scrolling when the counts differ. One direction only (editor drives preview) to avoid feedback loops.

## Non-goals

Slideshow zoom, autoplay, swipe gestures or thumbnails. Bidirectional scroll sync. Keeping an old published version live while a book is being re-reviewed (withdraw first).

## Approaches considered

- Keep the `published` flag next to the new states: rejected, because the user wants the state machine to be the only control.
- Allow edits in approved with automatic demotion: rejected by the user in favour of an explicit 重新審核.
