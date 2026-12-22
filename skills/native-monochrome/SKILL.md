---
name: native-monochrome
description: Design, build or review a user interface with the taeyoon0137/design guide (native-first, monochrome). Use when the user asks for this style by name, or when the project's instructions or DESIGN.md link to taeyoon0137/design and the task changes or reviews how a screen looks, moves or reads.
---

# Native monochrome

1. **Find the version.** Look in the project's AGENTS.md, CLAUDE.md or DESIGN.md for taeyoon0137/design. Use the first of these that exists: a local copy of the guide, such as `docs/upstream/design/DESIGN.md`, then the tag or commit in the link, then `main`, which holds the latest release.
2. **Read the whole guide once** before UI work. Read the original text, not a summary of it. Download it only when there is no local copy.

   ```sh
   curl -fsSL https://raw.githubusercontent.com/taeyoon0137/design/main/DESIGN.md
   ```

   Replace `main` with the tag or commit if you found one. If the download fails, say so and follow only the project's own conventions.
3. **Follow it in the order it gives.** The request and the project's own design rules come before the guide. Keep the project's recorded exceptions.
4. **Finish with the checks it lists** and report what you checked, what you could not check and any rule you set aside.

The [preview](https://taeyoon0137.github.io/design/) shows both themes. Update a pinned version only when asked, following the [adoption guide](https://github.com/taeyoon0137/design/blob/main/docs/adoption.md).
