# Repository workflow

## Branches and review

Use the current develop head for task branches. Check the base and run `git check-ref-format --branch <name>` before creating a branch. Use feat/, fix/ or docs/ followed by a short lowercase kebab-case topic. Keep develop for integration and main for released snapshots. Open task PRs against develop. Review the actual diff and squash each decision into develop. Promote the verified develop commit to main by fast-forward for release. Avoid rewriting shared history.

Keep guidance small. The chapters in docs/guide/ are the only source of the rules. A changed rule is finished when its Korean in docs/ko/ and the cards for agents in docs/rules/ say the same. A feedback change should describe the observed problem, the reusable decision and how to verify it. Document consumer impact when a token or recommendation changes. Write agent instructions in English. Everything people read exists in English and in Korean, and both change in the same pull request.

## Verify

Run from the repository root with Python 3.9+, Node.js 22+ and an installed Chrome, Edge or Chromium. Nothing has to be installed, except for the website: `cd site && npm ci --ignore-scripts && npm run check`.

```sh
python3 scripts/build.py
(cd dist && shasum -a 256 -c *.sha256)
for file in src/*.js src/*.mjs preview/*.js; do node --check "$file"; done
for dir in . tokens; do test "$(readlink $dir/CLAUDE.md)" = AGENTS.md || echo "$dir/CLAUDE.md is no link"; done
git diff --check
git diff --cached --check
```

The build stops when a token breaks the format, light and dark or touch and cursor have different names, a color role misses its contrast in one of the two palettes of gray, a gray does not have the hue of its palette on one of its grounds, a theme, palette or contrast leaves out a variable that another one has, a line height leaves its range, a corner does not fit the size it belongs to, or a file names a variable, class, file or section that does not exist. It also stops when a chapter asks for a token that does not exist, links to a file of the repository outside the guide by a relative path or cannot be reached from DESIGN.md, when no card in docs/rules/ names a chapter, or when the task index misses a card or a built file exceeds its byte limit (24,000 for DESIGN.md, 15,000 for SKILL.md, 5,000 for review.md and 5,000 per card), and then lists every such place at once. It does not open links to other sites. `python3 scripts/build.py --check` writes nothing and also fails when DESIGN.md, guide/ or skills/ is not what tokens/ and docs/ produce, when a section of a chapter has changed and its cards in docs/rules/ were not compared with it, or when a Korean section has other links, tokens, pictures, lists, tables or rules than the English one, or was written from an older version of it. The Check workflow runs it, so commit both with the change.

For changes to tokens/ or src/, build the website and try the controls it shows in both themes at a wide width and at 320 CSS px, with touch, a mouse and the keyboard. At step 6 run `node src/check.mjs page.html` on a page that uses what changed to include 200% text. Review links for documentation changes. The Check workflow covers the tokens, DESIGN.md, guide/, skills/ and their links, JavaScript syntax and the link from CLAUDE.md to AGENTS.md. It also builds the website and fails on a broken link. It does not open a page.

## Release

1. Add a [changeset](../.changeset/README.md) for each user-visible change, in the pull request that makes it. Run `python3 scripts/changeset.py` for a read-only preview. The highest bump wins.
2. After approval, fast-forward main to the verified head of develop: `git push origin origin/develop:refs/heads/main`. This publishes, so do it only when a release is wanted.
3. The Release workflow does the rest. It takes the version from the changesets, moves their text to CHANGELOG.md, verifies the build and commits this to main and develop together. Then it publishes the GitHub release with LICENSE and what is in dist/: guide.zip, which holds DESIGN.md, skills/, guide/, the Korean edition and LICENSE, skill.tar.gz with both skills, design.pyz for the CLI and MCP, tokens.json with the final values of all tokens, and the web files, each with a SHA-256 sidecar. DESIGN.md is not published on its own, because its links need the chapters beside it. Without a changeset, nothing is released. If it stops because develop has moved on, fast-forward main again. If it stops after the commit, run it again on main.
4. Pull develop, because it has the release commit now. Verify the downloads against that revision. Never repoint a published tag.

Vercel is connected to this repository and publishes site/ to [design.taeyoon.xyz](https://design.taeyoon.xyz), with the Korean pages under /ko, whenever main changes. If that build fails, the site stays as it was. Other branches are not published. The Preview workflow publishes only preview/ and the web files to [GitHub Pages](https://taeyoon0137.github.io/design/).

Keep dist/ untracked. guide.zip has the same bytes after every build of the same revision with the same Python. The web files are unminified UTF-8 without imports, external assets or dependencies.
