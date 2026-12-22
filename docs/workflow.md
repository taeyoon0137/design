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

The build stops when a token breaks the format, light and dark or touch and cursor have different names, a color role misses its contrast, a line height leaves its range, or a document names a variable or section that does not exist. `python3 scripts/build.py --check` writes nothing and also fails when DESIGN.md is not what tokens/ and src/guide.md produce. The Check workflow runs it, so commit DESIGN.md with the change.

For preview or token changes, build and then open preview/index.html with the repository structure intact. Check both themes at a wide width and at 320 CSS px, with touch and with a mouse, a matching query, empty results and keyboard operation. Review links for documentation changes. The Check workflow covers the tokens, DESIGN.md, JavaScript syntax and the agent link.

## Release

1. Add a [changeset](../.changeset/README.md) for each user-visible change. Run `python3 scripts/changeset.py` for a read-only preview. The highest bump wins.
2. After approval, run `python3 scripts/changeset.py release` on a preparation branch from develop. Review VERSION, CHANGELOG.md and the consumed entries in one PR. Use `python3 scripts/changeset.py notes` to inspect the release body.
3. Merge into develop and fast-forward main to the verified revision. The Preview workflow publishes only the demo and bundled styles to [GitHub Pages](https://taeyoon0137.github.io/design/).
4. Run the Release workflow on main without inputs. It checks for pending entries and matching main and develop heads, then uses VERSION and CHANGELOG.md to publish LICENSE, DESIGN.md, monochrome.css and its SHA-256 sidecar. Verify the downloads against that revision. Never repoint a published tag.

Keep dist/ untracked. Release CSS is unminified UTF-8 with no imports, external assets or runtime.
