# Book image redraws

For each single-book redraw, follow [skills/core-knowledge-redraw/SKILL.md](skills/core-knowledge-redraw/SKILL.md). It defines selection/resume, the Chrome extension → Gemini route (ChatGPT extension for Codex; Claude in Chrome for Claude Code), context-based original illustrations, verification, exact-path history cleanup, and a scoped commit.

The user explicitly authorized local `git filter-branch`, removal of the original image objects, and a commit after each completed book. The sequence is artwork/link verification → history cleanup → commit. Preserve other books and unrelated work; this does not authorize remote rewriting or push.

Skill authoring/testing alone must not start another book or rewrite history.

Generated HTML belongs in ignored `dist/`, built by `scripts/build_site.py`. GitHub Actions builds and uploads it to Cloudflare Pages; commit only source inputs and build configuration. See [docs/static-site.md](docs/static-site.md).

If generated reading HTML entered Git history, remove its exact paths using local `git filter-branch` and verify its blobs are pruned. Preserve `games/` content and the game branch; user explicitly excluded games from this cleanup.
