---
name: design
description: Design, build or review a user interface with the taeyoon0137/design guide (native-first, black, white and gray). Use when the user asks for this style by name, or when the project's instructions or DESIGN.md link to taeyoon0137/design and the task changes or reviews how a screen looks, moves or reads.
---

# Design

1. **Find the version.** Look in the project's AGENTS.md, CLAUDE.md or DESIGN.md for taeyoon0137/design. Use the first of these that exists: a local copy of the guide, such as `docs/upstream/design/DESIGN.md` with `guide/` beside it, then the tag or commit in the link, then `main`, which holds the latest release.
2. **Read the entry, DESIGN.md, in full** before UI work. Read the original text, not a summary of it. Download it only when there is no local copy.

   ```sh
   curl -fsSL https://raw.githubusercontent.com/taeyoon0137/design/main/DESIGN.md
   ```

   Replace `main` with the tag or commit if you found one. If the download fails, say so and follow only the project's own conventions.
3. **Read the chapters your task needs.** The table [Which chapter to read](https://github.com/taeyoon0137/design/blob/main/DESIGN.md#which-chapter-to-read) in the entry names them. Take every row that fits. If a row leads to a section, that section is enough to begin with. Read the other rows when you reach them, not all chapters at once. Take them from the same version as the entry:

   ```sh
   curl -fsSL "https://raw.githubusercontent.com/taeyoon0137/design/main/guide/{planning,layout,hierarchy}.md"
   ```

   For one section, take the words after `#` in its link. This prints that section alone:

   ```sh
   curl -fsSL https://raw.githubusercontent.com/taeyoon0137/design/main/guide/layout.md |
     awk -v s=narrow-and-wide '/^##+ /{t=tolower($0); sub(/^#+ /,"",t); gsub(/[^a-z0-9 -]/,"",t); gsub(/ /,"-",t); n=index($0," "); if (on && n<=on) on=0; if (t==s) on=n} on'
   ```

   With a local copy, give awk the file instead of the download.

   If a tag has no `guide/`, its DESIGN.md holds the whole guide. If a chapter cannot be loaded, follow the short rules in the entry and name the chapter in your report.
4. **Copy the nearest sample first.** The table [Samples](https://github.com/taeyoon0137/design/blob/main/DESIGN.md#samples) in the entry names it. Take it from the same version. Keep how its parts are built, and replace the words, the facts and the groups.
5. **Follow the guide in the order it gives.** The request and the project's own design rules come before it. Keep the project's recorded exceptions.
6. **Finish with the checks** in the entry and at the end of each chapter you used. Then [hold your screen beside a finished sample](https://github.com/taeyoon0137/design/blob/main/DESIGN.md#beside-a-finished-sample). A choice of the project is no fault, a missing level is. Report what you checked, what you could not check and any rule you set aside.

The [preview](https://taeyoon0137.github.io/design/) shows both themes. Update a pinned version only when asked, following the [adoption guide](https://github.com/taeyoon0137/design/blob/main/docs/adoption.md).
