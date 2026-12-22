---
bump: minor
---
Take text, control sizes and movement from the same file as the colors. `monochrome.css` adds five text roles such as `--mono-type-body`, sizes such as `--mono-size-control` and springs such as `--mono-motion-move`. They follow touch or mouse and reduced motion by themselves. Existing variables keep their names and values. If you import files from `src/style/`, import `monochrome.css` instead. The values now come from [design tokens](https://github.com/taeyoon0137/design/tree/main/tokens) in the DTCG 2025.10 format, and DESIGN.md starts with them in a form that other tools can read. The shadcn/ui mapping moved to the [adoption guide](https://github.com/taeyoon0137/design/blob/main/docs/adoption.md#shadcnui).
