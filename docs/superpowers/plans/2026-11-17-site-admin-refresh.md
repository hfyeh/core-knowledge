# Site & Admin Refresh Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the `published` flag with a single 6-state machine (untranslated → translated → review → approved → published, plus revision), simplify the admin to match, and restyle the public site (#A5DEE4 palette, seedling icon, 3-column gallery with a slideshow).

**Architecture:** `scripts/books.py` owns states/transitions and an `editable()` rule. `reviews.py` and `admin_server.py` enforce it. `build_site.py` filters on `state == 'published'`. The admin front end (`site/admin/*`) only shows legal transition buttons. Scroll sync is client-side: heading and image lines in the Markdown are mapped to the same-order elements in the preview.

**Tech Stack:** Python 3 stdlib + Markdown 3.10 (unittest), vanilla JS/CSS, no new dependencies.

**Spec:** `docs/superpowers/specs/2026-11-16-site-admin-refresh-design.md`

## Global Constraints

- State keys and labels: `untranslated` 未處理, `translated` 已翻譯, `review` 待審核, `approved` 已審核, `published` 已發布, `revision` 待修改.
- Transitions (no force anywhere): untranslated→translated (ck-trans), untranslated→review (ck-trans, H&G TG), translated→review (ck-redraw), review→approved (human), review→revision (human, needs an open draft image note), revision→review (agent), approved→published (human), approved→review (human), published→approved (human).
- Editable (text save, image notes) only in `untranslated`, `translated` and `review`. Image notes and 退回修改 are allowed only in `review`.
- The `published` key is deleted from every ledger entry. The public site shows exactly `state == 'published'`.
- Science stays capped at `translated`. TGs after ck-trans → `review`, regardless of image content.
- Primary colour `#A5DEE4`. Text on it must be dark, and all text/background pairs must meet WCAG AA (4.5:1 body, 3:1 large/UI).
- Run the tests with `uv run --no-project --with-requirements site/requirements.txt python3 -m unittest discover tests`.
- Code and comments are in English, and UI copy is in Traditional Chinese.

## Review Focus

- A published book opened in the admin: the editor and image tab must be read-only, and a direct POST `/api/save` must get 400 (test in Task 2).
- An old ledger entry still carrying `published: true/false` or `state: publishable`: `check` must flag it, and the migration converts it (test in Task 1).
- A TG in review has no redraw manifest: the review bar shows 通過 but not 退回修改, and `/api/submit` returns 400 (test in Task 2).
- A gallery with a single image: the slideshow prev/next must not break, and the counter shows "1 / 1" (manual check in Task 3).
- A very long chapter with many images: scroll sync stays monotonic. When the preview has fewer anchors than the source (e.g. a `![` inside a code block), it falls back to proportional scroll and does not jump (manual check in Task 4).

---

### Task 1: State machine in `books.py` + ledger migration

**Files:**
- Modify: `scripts/books.py`, `docs/books.json`
- Test: `tests/test_books.py`

**Interfaces:**
- Produces: `STATES` (ordered dict above), `TRANSITIONS: dict[(from,to)] -> actor`, `transition(ledger, book, target) -> entry` (no `force` param), `editable(entry) -> bool`, `migrate(ledger) -> int` (count changed), CLI `set`, `migrate`; `unpublish` and `--force` removed.

- [ ] **Step 1: Rewrite tests in `tests/test_books.py`**: drop the force/sticky-published tests and add:
  - `test_full_happy_path`: SR goes untranslated→translated→review→approved→published, and `'published' not in entry`.
  - `test_withdraw_and_rereview`: published→approved→review OK. published→review, published→revision and approved→revision each raise `ValueError`.
  - `test_tg_translation_goes_to_review`: `record_translation` on a TG with no images gives `'review'`.
  - `test_science_capped`: Science translated→review raises.
  - `test_editable`: True for untranslated/translated/review, False for approved/published/revision.
  - `test_migrate`: `{state:'publishable', published:True}` → `{state:'published'}`, `{state:'review', published:False}` → `{state:'review'}`, and it returns 2.
  - `test_check_flags_legacy`: an entry with a `published` key or `state:'publishable'` appears in `check()`.
- [ ] **Step 2:** Run `... -m unittest tests.test_books -v`. Expected: the new tests FAIL.
- [ ] **Step 3: Implement** the constants and functions above. `transition` drops the force branch and the `published` side effect. `allowed()` covers `review/approved/published/revision` for the Science cap. `check()` adds the legacy-key and unknown-state problems, and the redraw requirement now applies to `review/approved/published/revision`. `summary` and `list` drop `published`. Update the module docstring diagram to the spec's.
- [ ] **Step 4:** Run the full suite. `test_books` passes. `test_reviews` and `test_build_site` may fail; they are fixed in Tasks 2–3.
- [ ] **Step 5:** Run `python3 scripts/books.py migrate`, then `python3 scripts/books.py check`. Expected: 1 published, 28 review, and `check` prints `[]`.
- [ ] **Step 6:** Commit `scripts/books.py tests/test_books.py docs/books.json` with the message "Replace publish flag with approved/published states".

### Task 2: Review flow and admin API enforce the new rules

**Files:**
- Modify: `scripts/reviews.py`, `scripts/admin_server.py`
- Test: `tests/test_reviews.py`

**Interfaces:**
- Consumes: `books.editable`, `books.transition`, `books.STATES`.
- Produces: `/api/books` rows without `published`; `/api/book` adds `editable: bool`, `can_note: bool` (state review and redrawn); `/api/state {path,state}` (no force); `/api/published` removed; `/api/submit` = 退回修改 (review→revision, needs ≥1 draft note); `/api/save` and `/api/notes` return 400 `此狀態不可編輯` unless editable (notes need `can_note`).

- [ ] **Step 1: Update tests**:
  - Replace `test_first_publication_requires_publishable` with `test_publish_and_withdraw_via_state`: review→approved→published, then published→approved.
  - Change the transitions assertion to `{'approved','revision'}` for a review book.
  - `test_save_rejected_when_not_editable`: set state `published`, POST `/api/save`, expect 400. Same for `approved` and `revision`.
  - `test_notes_rejected_outside_review`: approved → `/api/notes` gives 400.
  - `test_submit_requires_notes`: `/api/submit` with no draft gives 400 and the state stays review.
  - Remove any `published=` fixture keys.
- [ ] **Step 2:** Run `... -m unittest tests.test_reviews -v`. Expected: FAIL.
- [ ] **Step 3: Implement** per the Interfaces block. `reviews.set_draft_notes` and `submit` check the state themselves too, so the CLI is guarded as well. `finish` is unchanged (revision→review). Update the docstrings.
- [ ] **Step 4:** Run `test_reviews` and `test_books`: PASS.
- [ ] **Step 5:** Commit with the message "Admin API: enforce state-machine editing rules".

### Task 3: Public site — palette, seedling icon, gallery slideshow, published filter

**Files:**
- Modify: `scripts/build_site.py` (lines ~39 favicon, ~92 brand mark, ~250–270 filter, ~297–334 gallery), `site/style.css`
- Create: `site/seedling.svg` (single source; `build_site.py` inlines it for the brand mark and URL-encodes it for the favicon)
- Test: `tests/test_build_site.py`

**Interfaces:**
- Produces: CSS tokens reused by the admin: `--brand:#A5DEE4`, `--brand-soft` (very pale tint), `--brand-ink` (~#2B6F78, AA on white and on `--paper`), `--brand-deep` (~#1F555C), `--paper` (cool off-white), `--card`, `--ink`, `--muted`, `--line`, `--accent` (soft coral, replaces terra), `--warm` (pale butter, replaces gold). Old names `--green*`, `--terra`, `--gold` are removed and every use is migrated.
- Gallery markup: `<div class="grid" data-slideshow>` holding the `figure > a > img` cards (unchanged), plus one inline `<script>` that builds the overlay `<div class="lightbox" role="dialog" aria-modal="true">` with `button.lightbox__prev/next/close`, `img`, and a caption `"n / N · label"`.

- [ ] **Step 1: Tests**:
  - Fixtures use `state:'published'` without the `published` key. `test_unpublished_book_or_guide_stays_off_the_public_site` sets the state to `approved`.
  - New `test_gallery_has_slideshow`: the built gallery HTML contains `data-slideshow` and `lightbox`.
  - New `test_brand_icon`: the home page contains `<link rel="icon"` with `svg`, and does not contain the `>CK<` text mark.
- [ ] **Step 2:** Run `test_build_site`. Expected: FAIL.
- [ ] **Step 3: Implement** the filter (`e.get('state')=='published'`), the icon (line-art seedling: soil line, stem, two cotyledons, `stroke-width` uniform, `fill="none"`, `stroke` = `--brand-ink`; favicon on a `#A5DEE4` rounded square), and the gallery CSS: `.grid{grid-template-columns:repeat(3,1fr)}`, `@media(max-width:760px){repeat(2,1fr)}`, `.grid img{aspect-ratio:4/3;height:auto;object-fit:cover}`. Slideshow JS: click → `preventDefault`, open at the index; ←/→ wrap; Esc/×/backdrop close; restore focus. Then the palette swap across `style.css`.
- [ ] **Step 4:** Run the full suite: PASS. Run `npm run build` and check that it succeeds.
- [ ] **Step 5: Visual check** with `npx wrangler dev` (or `python3 -m http.server -d dist`) in the browser: home, subject page, the published book, and its gallery (3 per row, cover-fit, slideshow open/next/Esc, and the single-image case if available). Check contrast with devtools on the header, links and buttons.
- [ ] **Step 6:** Commit with the message "Site: #A5DEE4 palette, seedling icon, gallery slideshow".

### Task 4: Admin UI

**Files:**
- Modify: `site/admin/index.html`, `site/admin/admin.css`, `site/admin/admin.js`

**Interfaces:**
- Consumes: Task 2 API and the Task 3 tokens/`seedling.svg` (the admin server already serves `site/style.css`; serve `seedling.svg` the same way if it is not already static).

- [ ] **Step 1: List.** Remove the `published` filter and the 公開 column. Add an 操作 column: approved → `button.btn--primary` 發布 (`/api/state` → published), published → `button` 撤回 (→ approved), with `stopPropagation` so the row does not open. Refresh the row in place.
- [ ] **Step 2: Book page.** Remove the force `<details>`, the `#pub` checkbox and the 已公開 text. Transition buttons get fixed labels: review→approved 「通過」, review→revision 「退回修改」 (calls `/api/submit` after saving the notes; disabled without a draft note), approved→published 「發布」, approved→review 「重新審核」, published→approved 「撤回」. Rename the tab to 編輯圖片 and remove the 送出給 agent button. When `!editable`, the textarea is `readonly` and the save/insert buttons are hidden, with a note 「已審核／已發布／待修改的書不可編輯；請先重新審核或撤回」. When `!can_note`, the note inputs are disabled.
- [ ] **Step 3: Badges/colours.** Add `.badge--approved` and `.badge--published`, remove `.badge--publishable`, and switch `admin.css` to the Task 3 tokens.
- [ ] **Step 4: Scroll sync** in `admin.js`: `syncScroll(textarea, preview)`. The anchors are source lines matching `/^#{1,6}\s/` or `/!\[/` outside fenced code, paired in order with `preview.querySelectorAll('h1,h2,h3,h4,h5,h6,img')`. If the counts differ, use proportional scroll. Measure each anchor line's pixel offset in the textarea with a hidden mirror `div` (same width/font/padding, `white-space:pre-wrap`), rebuilt on input (debounced) and on resize. On textarea `scroll`, find the surrounding anchor pair, interpolate the target preview `scrollTop`, and set it in `requestAnimationFrame`. One direction only. The preview pane must be its own scroll container with the same height as the textarea.
- [ ] **Step 5: Browser check** with `npm run admin` and Claude in Chrome. Walk a review book through 通過 → (list) 發布 → (list) 撤回 → 重新審核 → write a note → 退回修改. Confirm that a published book is read-only. Scroll a long SR in the editor and watch the preview follow headings and images. Then restore the test book's original state: `git checkout docs/books.json` and delete the review JSON if one was created.
- [ ] **Step 6:** Commit with the message "Admin: state-machine controls, 編輯圖片, synced editor scroll".

### Task 5: Skills and docs

**Files:**
- Modify: `skills/ck-trans/SKILL.md`, `skills/ck-redraw/SKILL.md`, `skills/ck-revise/SKILL.md`, `docs/admin.md`, `CLAUDE.md` (the "Book state" paragraph), `scripts/redraw*` if any still writes `published` (grep).

- [ ] **Step 1:** Run `grep -rn "publishable\|可發布\|published\|待 agent 修改\|送出給 agent\|圖片註記\|--force" skills docs/admin.md CLAUDE.md AGENTS.md scripts`. Update every hit to the new state names and labels. CLAUDE.md: "untranslated → translated → review → approved → published, plus revision; only `published` documents reach the public site".
- [ ] **Step 2:** Run the grep again. Only historical spec/plan files may still match. Run the full suite again: PASS.
- [ ] **Step 3:** Commit with the message "Docs/skills: new book state machine".
