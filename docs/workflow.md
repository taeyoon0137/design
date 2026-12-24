# Repository workflow

## Branches and review

Use the current develop head for task branches. Check the base and run `git check-ref-format --branch <name>` before creating a branch. Use feat/, fix/ or docs/ followed by a short lowercase kebab-case topic. Keep develop for integration and main for released snapshots. Open task PRs against develop. Review the actual diff and squash each decision into develop. Promote the verified develop commit to main by fast-forward for release. Avoid rewriting shared history.

Keep guidance small. A feedback change should describe the observed problem, the reusable decision and how to verify it. Document consumer impact when a token or recommendation changes. Keep agent instructions in English and reader-facing Korean documentation aligned.

## Verify

Run from the repository root with Python 3.9+, Node.js 22+ and an installed Chrome, Edge or Chromium. Nothing has to be installed, except for the website: `cd site && npm ci --ignore-scripts && npm run check`.

```sh
python3 scripts/build.py
(cd dist && shasum -a 256 -c *.sha256)
for file in src/*.js src/*.mjs preview/*.js; do node --check "$file"; done
for page in preview/*.html; do node src/check.mjs "$page" dist/check; done
test "$(readlink CLAUDE.md)" = AGENTS.md
git diff --check
git diff --cached --check
```

The build stops when a token breaks the format, light and dark or touch and cursor have different names, a color role misses its contrast in one of the two palettes of gray, a gray does not have the hue of its palette on one of its grounds, a theme, palette or contrast leaves out a variable that another one has, a line height leaves its range, a corner does not fit the size it belongs to, or a file names a variable, class, file or section that does not exist. It also stops when a chapter asks for a token that does not exist, links to something outside the guide or cannot be reached from DESIGN.md, and then lists every such place at once. It does not open links to other sites. `python3 scripts/build.py --check` writes nothing and also fails when DESIGN.md or guide/ is not what tokens/ and src/ produce. The Check workflow runs it, so commit both with the change.

For changes to tokens/, src/ or preview/, build and then open preview/index.html with the repository structure intact. Check the three screens in both themes at a wide width and at 320 CSS px, with touch, a mouse and the keyboard. Open each sheet and menu, choose, add, delete and undo, and cause an error. Review links for documentation changes. The Check workflow covers the tokens, DESIGN.md, guide/ and their links, JavaScript syntax and the agent link. It also builds the website and fails on a broken link. It does not open a page.

## Release

1. Add a [changeset](../.changeset/README.md) for each user-visible change. Run `python3 scripts/changeset.py` for a read-only preview. The highest bump wins.
2. After approval, run `python3 scripts/changeset.py release` on a preparation branch from develop. Review VERSION, CHANGELOG.md and the consumed entries in one PR. Use `python3 scripts/changeset.py notes` to inspect the release body.
3. Merge into develop and fast-forward main to the verified revision. Vercel is connected to this repository and publishes site/ to [design.taeyoon.xyz](https://design.taeyoon.xyz) whenever main changes. If that build fails, the site stays as it was. Other branches are not published. The Preview workflow publishes only preview/ and the web files to [GitHub Pages](https://taeyoon0137.github.io/design/).
4. Run the Release workflow on main without inputs. It checks for pending entries and matching main and develop heads, then uses VERSION and CHANGELOG.md to publish LICENSE and what is in dist/: guide.zip, which holds DESIGN.md, guide/ and LICENSE, tokens.json with the final values of all tokens, and the web files, each with a SHA-256 sidecar. DESIGN.md is not published on its own, because its links need the chapters beside it. Verify the downloads against that revision. Never repoint a published tag.

Keep dist/ untracked. guide.zip has the same bytes after every build of the same revision with the same Python. The web files are unminified UTF-8 without imports, external assets or dependencies.
