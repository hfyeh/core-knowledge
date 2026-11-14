---
name: ck-extract-trans
description: Translate one Core Knowledge book (student reader, especially picture-book style Kindergarten/Grade 1 readers) from raw PDF into unabridged Traditional Chinese Markdown with linked TOC and illustration placeholders (optionally the artwork cropped out as separate images), delegating the translation to an agy Flash worker through herdr. Use when the user asks to translate a whole Core Knowledge PDF in raw/, or to extract its pictures into Markdown.
---

# ck-extract-trans

Goal: `raw/<subject>/<grade>/<book>.pdf` → `<subject>/<grade>/<book>.md`. **Text-only by default**: every book is redrawn later by `ck-redraw` from the text, so the original art is neither extracted nor committed (nothing to purge from Git history later). Pass `--images` to `extract` only when the book will *not* be redrawn; that adds `<subject>/<grade>/images/<unit>/*.png`. Quality bar: `History & Geography/Kindergarten/CKHG_GK_U1_Let's_Explore_Our_World_SR.md`.

## Output contract
1. `# 中文書名 (English Title)`, then the cover image, then `## 目錄` with links and **no page numbers**, then chapters (`## 第一章：中文（English）`, Chinese numerals, `---` between chapters).
2. Remove the ownership form, copyright/CC page, and everything from the `CKSci™` / series-blurb page onward (credits, back cover).
3. **Never a full-page screenshot.** Text → Markdown. Each illustration is marked `<!-- figure -->` where it appears (default; ck-redraw plans the real images from the text and may add, merge or move them). With `--images`, each illustration → its own PNG with a Chinese `![alt]` (for labeled diagrams list the labels as `中文（English）`). Text printed inside art (thought-bubble captions) becomes italic `*caption*` lines before the image.
4. Unabridged, 1:1, child-friendly 臺灣用語. Bold + English in parentheses at the first definition of each vocabulary word.

## Why pictures are cropped, not dumped (only with `--images`)
`pdfimages` / embedded-image export gives ~240 objects for 50 pages: page-wide background layers, soft masks, 60px icons, and an illustration split into several tiles. Labels and bubbles are vector or text, not images, and text is drawn over art. There is no "one illustration = one image" in these PDFs. So the script renders each page with its text removed and auto-crops the artwork: one command, no per-image work.

## Selection and commit (user-authorized; do not ask)
- **No book given → pick one yourself, lowest grade first** (Kindergarten, then Grade 1 … 8; within a grade by unit number): the first student reader (SR/SB) whose entry in `History & Geography/INDEX.md` (and the grade's `INDEX.md`) is marked `（未完成）`, or that has no `.md`. Then do the whole book, start to finish, without asking which one. Teacher guides (TG) are out of scope unless named.
- **"Not complete" is judged by volume, not by the INDEX label alone** (labels have been wrong): Chinese chars ÷ English words of the PDF should be ≥ ~1.4 (K picture books ≥ ~1.1 because of boilerplate pages); per-chapter ratios should be uniform. If a book labelled complete is below that, treat it as incomplete: re-translate it and fix the label.
- **Overwrite the existing `.md`** with the full translation. Old image links to deleted originals are dropped (text-only mode); keep existing redrawn `images/*_redrawn/` links where the picture still fits, other illustrations stay `<!-- figure -->`.
- **Registry check (redrawn books).** Before overwriting, look the book's path up in `docs/redraw/registry.json` (`books` keys are repo-relative `.md` paths). If it is there (status `complete` or in progress), the `.md` is tied to a redraw manifest (`docs/redraw/books/<book-id>/manifest.json`) whose `items[].new_url` must match the Markdown's image links, so a re-translation must keep that in sync: (1) keep every existing `![…](…_redrawn/…webp)` line in the new text, in the matching section, and translate only its alt/caption; (2) if chapters/sections moved or were renamed, update each affected item's `chapter`/`context` in the manifest; (3) run `python3 skills/ck-redraw/scripts/workflow.py --repo . verify --manifest <manifest>` and fix until it passes; (4) commit the manifest (and registry if touched) in the same scoped commit, keeping the existing `Redraw-Book:`/`Redraw-Run:` trailers' book/run unchanged only if verify passes. If images cannot be matched, stop and report instead of dropping redrawn links. Books not in the registry need nothing here (all G4/G5 books retranslated so far were unregistered).
- **After the book is done: update the INDEX files** (remove `（未完成）` from that student reader in `History & Geography/INDEX.md` and the grade `INDEX.md`; add it to any book you found incomplete), **commit without asking** (only this book's `.md`, the INDEX files and any skill/script fix; message e.g. `Translate <book> in full (text-only)`), then **report in 3 lines and stop**: book, chars/words ratio, anything unreviewed. Do not start the next book in the same run, and do not push.

## Steps
All commands: `uv run --with pymupdf --with pillow --with numpy python3 skills/ck-extract-trans/scripts/ck_pdf.py …` (`WORK` = `.ck-trans/<book>` or the scratchpad; see `--help` in the script docstring).

1. **Extract.** `extract BOOK.pdf WORK --pages <first story page>-<last> --cover 1 [--images]`. Find the story range from `pdftotext` / the TOC. Text-only mode needs no visual check. With `--images`, **look at `WORK/sheets/*.png`** and fix bad crops by rerunning with `--keep-text N` (labels are real text that must stay), `--mask-corner N,…` (chapter-tab corner leaks in; the opener pages), `--box N=x0,y0,x1,y1` (points).
2. **Split.** `split WORK --starts <first page of each chapter> --unit <Unit_Slug> --cover 1` → `WORK/src/chNN.md` + `WORK/images/`. Then edit each src file: fill `<TITLE>`, (with `--images`) write an English `<ALT>` per picture, delete stray digits/headers/non-story text, and turn in-picture captions (flagged by an HTML comment) into `[Captions inside the picture, in order: "…" / "…"]` notes.
3. **Guide.** Copy `references/guide-template.md` to `WORK/GUIDE.md`; replace the glossary, character names and chapter titles for this book.
4. **Translate via herdr** (user's requirement: not by yourself). Split a pane, `herdr agent start translator --kind agy --pane <id> -- --model gemini-3.8-flash-medium --mode auto`. Prompt it with absolute paths: read GUIDE.md, translate `src/ch01.md` → `out/ch01.md`, reply `done ch01`. Read ch01 yourself; if good, send all remaining chapters in **one** prompt and add "do not read other files, do not use git" (otherwise it wanders into git history). `herdr agent prompt --timeout` needs `--wait`; for long jobs skip `--wait` and watch with Monitor: `until [ -s out/ch08.md ]; do sleep 10; done`.
5. **Assemble.** `assemble WORK <book>.md --title "…" --unit <Unit_Slug> --cover-caption "▲ …"`; with `--images` copy `WORK/images/*` to `<grade>/images/<unit>/`. Text-only output has `<!-- figure -->` markers and `<!-- figure: cover -->` instead of images. The script renumbers headings, adds hard breaks to caption lines, builds the TOC and reports missing image files.
6. **Review** every chapter for glitches (tautologies, wrong terms) and patch by hand. Check that the TOC anchors work. Then commit (see *Selection and commit*); never delete other files in the image folder without asking.

## Pitfalls
- Redaction must use `fill=False` (the script does) or text boxes punch white holes in the art.
- Keep the cover's text, otherwise a ghost title stays; crop off the green spine.
- Source typos ("They keyboards") are listed in the guide; don't copy them into Chinese.
