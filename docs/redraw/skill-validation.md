# Single-book redraw skill validation

Validated 2026-11-06. Skill authoring did not start another book, generate images, or rewrite production history.

## Claude Code compatibility — 2026-11-08

A read-only baseline review found that Claude Code lacked a discoverable skill entry and could not follow the Codex-only Chrome bootstrap. The update adds a project skill symlink to the shared source, a `CLAUDE.md` pointer to `AGENTS.md`, and a separate Claude in Chrome branch while retaining the Codex route.

An independent read-only review of the updated files checked invocation, missing browser capabilities, downloads without a download API, disconnected sessions, and skill-edit-only scope. It found no remaining documentation blockers. This was a scenario review, not a live Claude Code / Chrome / Gemini integration test.

Validation: `quick_validate.py` passed; the project skill symlink, shared resources and Markdown links resolved; `git diff --check` passed; all 13 existing workflow tests passed, with history cleanup confined to temporary test repositories. No production book was started and no production history was rewritten.

## Fresh-session behavior

A baseline agent given existing pilot artifacts selected the next book, but could not recover the working Chrome bootstrap and would have retried `cua_repl`. It also lacked an authoritative selection/resume registry and reusable cleanup procedure.

A fresh agent given the skill selected Kindergarten U2 Native Americans (45 image positions), recovered the dedicated Chrome ChatGPT extension runtime → Gemini route, and described the required sequence and recovery behavior. It correctly handled host-unavailable fallback, commit failure, rewritten hashes, shared originals, unrelated staged/dirty work, and interrupted cleanup checkpoints.

Its review exposed three reproducible defects: missing completed Markdown crashed selection; ordinary image links were incorrectly included in the reading-page DOM image count; an old commit trailer could falsely validate a later uncommitted repair. Each now has regression coverage and a corresponding correction.

## Automated evidence

`python3 -m unittest discover -s skills/core-knowledge-redraw/tests -v`: 11 tests pass, covering curriculum order, resume priority, uncommitted completion, changing commit hashes, missing/corrupt outputs, mixed Markdown/HTML/reference/image links, browser QA, external-only originals, and committed deliverable evidence.

The suite actually runs `git filter-branch` in isolated temporary repositories. It verifies all local branches lose the original paths and blobs while new assets, unrelated tracked/untracked work, and an unrelated unreachable blob survive. It also verifies shared originals, unrelated dirty work, and a book still using original URLs block cleanup.

`quick_validate.py skills/core-knowledge-redraw`: valid skill.

Existing GK U1 pilot verification: 85 image positions, 73 distinct artworks, no missing images or original references. Read-only queue selection: GK U2 Native Americans, `reason=unstarted`.

The tests do not claim a new live Gemini generation or live production rewrite. Browser instructions are based on the successfully completed GK U1 pilot; interrupted cleanup recovery remains an explicit phase-by-phase procedure rather than an automatic retry command.
