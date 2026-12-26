# Working on Design

This repository is a small design guide, its design tokens, finished controls for the web, for personal projects and open-source libraries. Keep it small. Keep CLAUDE.md as a relative symlink to AGENTS.md, here and in tokens/.

## Start with the request

- For a question, list or status, answer from the relevant evidence. A screen name or a pending item starts no visual work. For guide text check the source, translation, generated files and links. Plans and documents alone start no app, preview build, capture or visual review.
- Before editing, check the branch, staged and unstaged changes and untracked files. Preserve unrelated work. Find the row in [Where things go](docs/editing.md#where-things-go) and check every dependency it names.
- Before editing docs/, follow [the editing guide](docs/editing.md) for the affected sources, links and translations. Before changing the agent entry, compare docs/skill.md with docs/design.md and docs/ko/design.md. Check [the evidence](docs/editing.md#why-the-files-for-agents-are-built-this-way) before changing how agents read the guide.
- Before a token change read [tokens/AGENTS.md](tokens/AGENTS.md). For downstream integration or feedback read [adoption](docs/adoption.md). Before branch, commit, PR or release operations read [the workflow](docs/workflow.md). Publish only as authorized.

For a feature that changes what people can see or do, settle the user’s goal and how to recognize failure before splitting up UI code. Use [user-perspective](skills/user-perspective/SKILL.md) when the need is unclear. Pass the decision into the steps below once.

## When making or checking a screen

- Apply this to the website, figures and screens others will copy. Before drawing, read [Judge a screen](docs/editing.md#judge-a-screen), including the reference and reset rules. Follow [DESIGN.md](DESIGN.md) step by step. [The skill](skills/design/SKILL.md) contains the same steps, common rules and card index. Read shared text once.
- Read each applicable card in full at its step. Check related cases, exceptions and final checks. Recheck coverage after edits. Before the first visual check read [the review instructions](skills/design/review.md). Inspect each new picture in full before opening another. Reuse it across all three passes. Keep every required comparison. Only the owner judges quality.

## Guard the standards

- Before using agents read [Work with other agents](docs/editing.md#work-with-other-agents). No fault-finding agents. Isolate each test agent, use only owner-approved examples and wait for the owner to see each round before the next.
- **Other repositories are only read.** Their code and names never enter this one, which is public.
- **No standard of the owner is dropped.** Text may be cut only after each standard in it has another place: the code to copy, a check by a tool, a question for the one who looks, or a rule. Say in the report which place each one got.
- **What you learn goes into this file or into docs/.** Never into the memory of one tool, which the others cannot read.

## Write a rule for agents

A rule has three parts: why people need it, what to do, and how to see in the picture that it is done. If two agents could understand it differently, rewrite it. *Give it room* can mean anything. *The gap between two blocks is wider than every gap inside them* cannot.

Decide how the guide is split and delivered from what others measured, not from a guess. The sources stand in [how the guide is written](docs/editing.md#why-the-files-for-agents-are-built-this-way).

## Never edit what the build makes

DESIGN.md, DESIGN.ko.md, guide/, skills/ and dist/ are generated. Only the figures in guide/figures/ and guide/ko/figures/ come from figures/ instead. After a change to tokens/, docs/ or src/, run `python3 scripts/build.py` and commit DESIGN.md, DESIGN.ko.md, guide/ and skills/ with it, but never dist/.

Keep product exceptions in the consuming project. Use public, synthetic examples.

## Two languages

Everything people read exists in English and in Korean, and a change is finished only when both say the same. English is the source. AGENTS.md, docs/editing.md, docs/rules/, docs/skill.md, the changelog and code are only in English.

## Before finishing

Review the diff and run the relevant [checks](docs/workflow.md#verify). For user-visible changes add a [changeset](.changeset/README.md) and preview it with `python3 scripts/changeset.py`. Report what was verified and any remaining limits.
