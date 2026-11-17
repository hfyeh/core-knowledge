# Book state

Every document's processing state lives in the shared ledger `docs/books.json`, managed by `scripts/books.py` (untranslated → translated → review → approved → published, plus revision). ck-trans and ck-redraw move documents through it; the human approves, publishes or withdraws in the admin; only documents in state `published` reach the public site; approved and published documents are read-only until sent back to review; Science stops at `translated` for now.

The local admin (`npm run admin`, see [docs/admin.md](docs/admin.md)) lets the user approve, publish or withdraw books, edit text and leave image notes; books sent back with notes (退回修改) are in `revision` and are handled one at a time by [skills/ck-revise/SKILL.md](skills/ck-revise/SKILL.md).

# Book image redraws

For each single-book redraw, follow [skills/ck-redraw/SKILL.md](skills/ck-redraw/SKILL.md). It defines selection/resume, the Chrome extension → Gemini route (ChatGPT extension for Codex; Claude in Chrome for Claude Code), context-based original illustrations, verification, a scoped commit, and exact-path history cleanup only on request.

Most books ck-redraw now picks are text-only translations with `<!-- figure -->` markers; it plans every image from the text. The user authorized a scoped commit after each completed book. Original-image history cleanup (local `git filter-branch`, removing the original image objects) runs only when the user asks for it; the default sequence is artwork/link verification → commit. Preserve other books and unrelated work; this does not authorize remote rewriting or push.

Skill authoring/testing alone must not start another book or rewrite history.

Generated HTML belongs in ignored `dist/`, built by `scripts/build_site.py`. GitHub Actions builds it and deploys it to Cloudflare Workers (static assets); commit only source inputs and build configuration. See [docs/static-site.md](docs/static-site.md).

If generated reading HTML entered Git history, remove its exact paths using local `git filter-branch` and verify its blobs are pruned. Preserve `games/` content and the game branch; user explicitly excluded games from this cleanup.
