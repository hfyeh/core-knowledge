# Static reading site implementation plan

Goal: keep Markdown, new illustrations and build sources in Git; generate HTML deterministically in GitHub Actions and upload only the generated static output to Cloudflare Pages.

Architecture: reuse the existing Python Markdown rendering and redraw manifest validation. The default build publishes only complete registry entries; local single-book previews use an explicit preview option. No Gemini access or human layout editing occurs during CI. Direct Upload matches the requested GitHub Actions build; Cloudflare-side Git builds would put the build in a different service.

- [x] Add behavioral tests for a self-contained completed-book site, broken references and source preservation; observe failures before implementation.
- [x] Implement read-only source rendering, shared CSS, gallery/home pages and internal link/anchor/asset checks. Keep outputs in ignored `dist/` only.
- [x] Configure Actions: test/build PRs, upload CI artifact, deploy default-branch pushes using scoped Cloudflare credentials. Never write generated files back to Git.
- [x] Remove tracked pilot HTML, retire pilot-specific HTML generators, update the skill and deployment documentation to use the common builder.
- [x] Run fixture tests and a real GK U1 build; independently test the changed skill guidance. Commit source/config changes. Actual remote setup/deployment awaits the specified GitHub repository and Cloudflare project.

Validation: 4 static-site tests + 11 workflow tests pass; real GK U1 build yields 85 image positions and 79 files with no broken local references. Fresh-session review confirms preview-before-completion and source-only commits; no concrete defects found. No remote or Cloudflare credentials/project have been provided, so live Actions/deployment remain unexecuted.
