# Repository workflow

## Branches and review

Use the current develop head for task branches. Check the base and run `git check-ref-format --branch <name>` before creating a branch. Use feat/, fix/ or docs/ followed by a short lowercase kebab-case topic. Keep develop for integration and main for released snapshots. Open task PRs against develop. Review the actual diff and squash each decision into develop. Promote the verified develop commit to main by fast-forward for release. Avoid rewriting shared history.

Keep guidance small. A feedback change should describe the observed problem, the reusable decision and how to verify it. Document consumer impact when a token or recommendation changes. Keep agent instructions in English and reader-facing Korean documentation aligned.

## Verify

Run from the repository root with Python 3.9+ and Node.js. No package installation is required.

```sh
python3 scripts/build.py
(cd dist && shasum -a 256 -c monochrome.css.sha256)
node --check preview/preview.js
test "$(readlink CLAUDE.md)" = AGENTS.md
git diff --check
git diff --cached --check
```

Open preview/index.html with the repository structure intact. Check both themes, a matching query, empty results and keyboard operation. Compare the standalone bundle with source styles when changing packaging. Review links for documentation changes. The Check workflow covers builds, JavaScript syntax and the agent link.

## Release

Choose a new vMAJOR.MINOR.PATCH tag. Use major for breaking changes, minor for additive features and patch for corrections. Record changes, impact and any migration steps in the release notes. Keep generated files in ignored dist/. The release bundle is unminified UTF-8 CSS without imports, external assets or a runtime.

After approval and promotion, run the Release workflow on main with the tag and notes. It checks that main and develop point at the selected revision, rebuilds the bundle and publishes DESIGN.md, monochrome.css and its SHA-256 sidecar. Never repoint a published tag. Verify the downloadable files against that revision. Fix a published mistake in a new release.
