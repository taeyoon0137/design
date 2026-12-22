# Working on Design

This repository is a small design guide, a set of design tokens and a preview for personal projects and open-source libraries. Keep it small. Keep CLAUDE.md as a relative symlink to AGENTS.md.

## Before editing

- Read the request. Inspect the current branch, staged and unstaged changes and untracked files. Preserve unrelated work.
- Read [the workflow](docs/workflow.md) before branch, commit, PR or release operations. Publish only within the user's authorization.
- Read [DESIGN.md](DESIGN.md) before design work and [the adoption guide](docs/adoption.md) before downstream integration or feedback.

## Where things go

| Change | Edit | Keep in step |
| --- | --- | --- |
| Design rule | src/guide.md, the only source of the rules | The short Korean summary in README.md, and preview/ where the rule is visible |
| Token name or value | tokens/ | preview/ and the CSS examples in README.md and docs/adoption.md when a name changes. State the migration in the changeset. |
| How tokens become CSS and DESIGN.md | scripts/build.py | The sections below |
| Demonstration markup, styles or behavior | preview/ | DESIGN.md decides. People and agents copy the preview, so it must match the guide. |
| How other projects adopt the guide | docs/adoption.md | The [consumer skill](skills/native-monochrome/SKILL.md), which links here instead of copying the rules |

DESIGN.md and dist/ are generated. Never edit them. After a change to tokens/ or src/guide.md, run `python3 scripts/build.py` and commit DESIGN.md with it, but never dist/. Keep product exceptions in the consuming project. Use public, synthetic examples.

## Changing a token

- The files follow [DTCG 2025.10](https://www.designtokens.org/tr/2025.10/). tokens/design.resolver.json lists them. Two choices change values: `theme` (light, dark) and `pointer` (touch, cursor). Each choice has one file with the same names.
- A token becomes the CSS variable of the same path: `space.1` is `--mono-space-1`. Colors drop the first word: `color.canvas` is `--mono-canvas`. The `response` and `damping` of a spring become one variable. Text sizes, line heights and letter spacing get none, because screens use the roles in `type`.
- `$value` holds what every tool can read. What the format has no place for goes under `$extensions`: a line height is managed as `percent` 150 next to the `$value` 1.5. Change both. The build fails when they differ or leave their `range`.
- `$description` is printed as the "Use for" column in DESIGN.md.

## Writing rules in src/guide.md

Write `{{radius.sm}}` for the value of a token, `{{font.line-height.body.range}}` for a `range` or `apple` under its `$extensions`, `{{space}}` for all values of a group and `{{table color}}` for a table (color, type, size or motion). Do not type a value that a token holds. Keep the section titles and order of the [DESIGN.md format](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md).

DESIGN.md must make sense when read alone, including by a smaller model. State one action per rule, add the reason when it is not obvious, and give a concrete value or example instead of words such as "appropriate". Add a rule only for a problem that has come up more than once. Remove or merge a rule before adding one that overlaps it.

## Before finishing

Review the diff and run the relevant [checks](docs/workflow.md#verify). For user-visible changes add a [changeset](.changeset/README.md) and preview it with `python3 scripts/changeset.py`. Report what was verified and any remaining limits.
