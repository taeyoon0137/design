# Working on Design

Keep this a lightweight guide for personal projects and open-source libraries. Keep CLAUDE.md as a relative symlink to AGENTS.md.

- Read the request, inspect the current branch, staged and unstaged changes and untracked files. Preserve unrelated work. Read [the workflow](docs/workflow.md) before branch, commit, PR or release operations. Publish only within the user's authorization.
- Before design work, read [DESIGN.md](DESIGN.md). For downstream integration or feedback, read [the adoption guide](docs/adoption.md). Keep product exceptions in the consuming project. Use public, synthetic examples.
- Edit tokens in src/style/. Keep index.css a flat list of local imports. Put demonstration-only markup, styles and behavior under preview/. Generate dist/ from source. Never commit generated bundles.
- Keep guidance, examples and documented token names consistent. Review changes and run the relevant [checks](docs/workflow.md#verify). Report what was verified and any remaining limits.
- For user-visible changes add a [changeset](.changeset/README.md). Preview notes with `python3 scripts/changeset.py`. Keep the [consumer skill](skills/native-monochrome/SKILL.md) linked to this repository instead of copying the rules.
