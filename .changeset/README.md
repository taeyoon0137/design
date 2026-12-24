# Changesets

Add one short Markdown file per user-facing change, for example `.changeset/focus-ring.md`.

```md
---
bump: patch
---
Improve focus contrast on dark surfaces. Existing imports continue to work.
```

Use major for breaking changes, minor for additions or patch for corrections. Include the effect and any migration step. Run `python3 scripts/changeset.py` to preview the highest bump and combined notes. When main moves, the Release workflow sets VERSION, moves the entries to CHANGELOG.md and publishes them, so never do that by hand.
