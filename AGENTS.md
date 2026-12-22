# Working on Design

This repository is a small design guide, a set of CSS tokens and a preview for personal projects and open-source libraries. Keep it small. Keep CLAUDE.md as a relative symlink to AGENTS.md.

## Before editing

- Read the request. Inspect the current branch, staged and unstaged changes and untracked files. Preserve unrelated work.
- Read [the workflow](docs/workflow.md) before branch, commit, PR or release operations. Publish only within the user's authorization.
- Read [DESIGN.md](DESIGN.md) before design work and [the adoption guide](docs/adoption.md) before downstream integration or feedback.

## Where things go

| Change | Edit | Keep in step |
| --- | --- | --- |
| Design rule | DESIGN.md, the only source of the rules | The short Korean summary and CSS example in README.md, and preview/ where the rule is visible |
| Token name or value | src/style/, with index.css as a flat list of local imports | Every place that repeats it: the color table, spacing and radius values and shadcn/ui names in DESIGN.md, and the CSS example in README.md. The build checks only the color table. Recalculate contrast. State the migration in the changeset. |
| Demonstration markup, styles or behavior | preview/ | DESIGN.md decides. People and agents copy the preview, so it must match the guide. |
| How other projects adopt the guide | docs/adoption.md | The [consumer skill](skills/native-monochrome/SKILL.md), which links here instead of copying the rules |

Generate dist/ from source and never commit it. Keep product exceptions in the consuming project. Use public, synthetic examples.

## Writing rules in DESIGN.md

It must make sense when read alone, including by a smaller model. State one action per rule, add the reason when it is not obvious, and give a concrete value or example instead of words such as "appropriate". Add a rule only for a problem that has come up more than once. Remove or merge a rule before adding one that overlaps it.

## Before finishing

Review the diff and run the relevant [checks](docs/workflow.md#verify). For user-visible changes add a [changeset](.changeset/README.md) and preview it with `python3 scripts/changeset.py`. Report what was verified and any remaining limits.
