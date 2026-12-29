# Design

[한국어](README.ko.md)

A design guide for personal projects and open-source libraries. Define each screen’s purpose, content and order before styling it. Preserve familiar platform behavior and use typography and spacing to express hierarchy. Feedback from projects informs revisions to the guide and examples.

[Read on the web](https://design.taeyoon.xyz) · [Design guide](DESIGN.md) · [Chapters](guide) · [Adoption and updates](docs/adoption.md) · [Releases](https://github.com/taeyoon0137/design/releases) · [Workflow](docs/workflow.md)

[Open the preview](https://taeyoon0137.github.io/design/) · [Agent skill](skills/design/SKILL.md) · [Changelog](CHANGELOG.md)

## Use it with an agent

[Agents](docs/agents.md) has the commands that install the skill, the words that call it and the text that keeps it in a project. The [skill](skills/design) is one folder with the order of work, cards for each task and [review instructions](skills/design/review.md). If the project has a local copy or names a tag, that version comes first.

## Get started

- **Agents** with the skill start at [SKILL.md](skills/design/SKILL.md). Without it start at [DESIGN.md](DESIGN.md). It has the rules for every screen, [the order of work](DESIGN.md#work-in-this-order) and [cards by task](DESIGN.md#which-card-to-open). To change this repository, read [AGENTS.md](AGENTS.md) first. In another repository, you can add [a reference](docs/agents.md#keep-it-in-the-project).
- **People** read [the chapters](guide), with reasons, sources and pictures. Each is about one subject, and nobody has to read them all.
- **The preview** opens from a copy of the repository: run `python3 scripts/build.py`, then open [preview/index.html](preview/index.html) in a browser. You can try the conversation, expenses, booking and settings screens in the light and the dark theme.
- **The source of the values** is in [tokens/](tokens), in the [DTCG 2025.10](https://www.designtokens.org/tr/2025.10/) format. [design.resolver.json](tokens/design.resolver.json) brings the files together and separates the colors of the two themes, the sizes for touch and mouse, the spacing of reading screens and the colors for increased contrast. The tables and values in the guide and the CSS are made from these files. On platforms other than the web, read [Tokens on each platform](guide/platforms.md) or use `tokens.json` from a release. It holds every value fully calculated.
- **The guide as one download** is `guide.zip` in the [latest release](https://github.com/taeyoon0137/design/releases/latest). It holds DESIGN.md, the skill and all chapters in the same folders, so relative chapter links work offline. Links from the skill to GitHub need a connection.
- **The web files** come from the [latest release](https://github.com/taeyoon0137/design/releases/latest), or `python3 scripts/build.py` makes them in `dist/`. `tokens.css` has the values, `controls.css` the finished components and `moves.js` the motion that needs a script. `check.mjs` opens your screen in a browser and measures spacing, alignment, hierarchy and contrast. `film.mjs` finds the moments when the screen changes in a recording and [shows the frames side by side](guide/motion.md#watch-it-move). If you referred to the old CSS in the root folder or to `src/style/`, use `tokens.css` instead.

## Design principles

- [Follow the clues available to the person](guide/user-perspective.md). Decide what they should be able to tell before acting.
- Before styling, document the task, required facts, order, groups, behavior and states. Test the same facts against another user goal. Reorder them only if the product can distinguish the two goals.
- Design the full sequence from launch through exit and return. Account for system controls and device shape.
- Define Back and Close for each navigation structure, including web pages, desktop windows and mobile screen stacks.
- The platform's own controls and the shared components of the project come first.
- Every rule links to the document it follows or says that it is a decision of this guide.
- Group related controls so their relationship is clear even without a border.
- Base spacing on the relationship between adjacent elements. Keep gaps between groups wider than gaps within them.
- Establish hierarchy first. Use bold titles that state the main point. Category names and headings alone cannot establish groups.
- Use small, subtle areas of color to indicate category, state or available actions. Reserve the dark fill for one likely, safe next step. Omit it when each row has its own action.
- Choose text styles by role. Use emphasis sparingly, set line height relative to font size and retain the font’s letter spacing.
- The typefaces are SF Pro and Apple SD Gothic Neo, the system fonts of Apple devices. They are well drawn and neutral, but hard to use on other operating systems. Pretendard only stands in for them there. The font files are not included. The guide links to [the official repository](https://github.com/orioncactus/pretendard).
- Default to rounded rectangles. Use fully rounded shapes sparingly and align the centers of nested corners visually.
- Prefer lighter, filled icons so labels remain prominent. Keep icon size independent of rank.
- Shadows are wide and faint, and only for what floats above other content.
- Respond immediately to a press. Show the origin and destination of movement. Blur and refocus content replaced in place.
- Once the rest of the screen meets the design criteria, complete accessibility work, including enlarged text.
- Separate onboarding from working screens. Include only informative illustrations. Each alternative design should present a distinct approach.

If this summary differs from the guide, follow [DESIGN.md](DESIGN.md) and the chapters.

## Use it in another repository

Link to [the design guide](https://github.com/taeyoon0137/design/blob/main/DESIGN.md) from your planning documents. To stay on one version, put a link with the release tag in the project instructions (`AGENTS.md` or `CLAUDE.md`). The text to add and how to update are in [Adopt the guide in another repository](docs/adoption.md).

On the web, copy the files of the release you want into the project and note the source and the tag. You copy them once and install no package.

For a screen using the guide’s controls, add both CSS files and `moves.js`. Write the [plan of the screen](guide/planning.md#specifications) first, then look up the class for each planned part in the [full table of the web files](guide/web-files.md#find-the-class). Compare each state with the plan, inspect the whole picture beside the earlier one and correct confirmed faults. Run `node check.mjs page.html` at the end to include the 200% text check. That needs Node.js 22 or later and an installed Chrome, Edge or Chromium. `controls.css` changes the look of buttons, fields, lists and dialogs on the whole page. All its rules are inside `@layer`, so the CSS of your project always wins.

If the project already has components, add only `tokens.css` and connect the variables. The example below works when your CSS file and `tokens.css` are in the same folder.

```css
@import "./tokens.css";

/* This also changes the default text color and form controls of the whole page. For one part
   of a page, replace :root with .workspace and set data-design-theme on that element too. */
:root { color-scheme: light dark; }
[data-design-theme="light"] { color-scheme: light; }
[data-design-theme="dark"] { color-scheme: dark; }

.workspace {
  background: var(--design-canvas);
  color: var(--design-text);
}
.workspace :focus-visible {
  outline: 2px solid var(--design-focus);
  outline-offset: 3px;
}
```

By default, the theme follows the operating system. To switch it in the app, set `data-design-theme="light"` or `data-design-theme="dark"` on the root or on a part of the page. On a part, also declare `background` and `color` on the same element. Text color is inherited as a calculated value, so with the variables alone the color of the previous theme would stay.

Use one palette per product. Cool gray is the default. For neutral gray, set `data-design-gray="neutral"` on `html`. This setting applies to the entire page. Both themes run from `--design-gray-000` to `--design-gray-100` with pure white and black endpoints. Start with a component token or semantic role. See [Color](guide/color.md#two-palettes-of-gray) for step spacing and tint.

`tokens.css` only declares variables, so it does not affect your existing styles. That is why you add `color-scheme`, which sets the theme of scroll bars and default form controls, yourself, as in the example above. What each variable is for is in the tables for [color](guide/color.md#specifications), [type](guide/typography.md#specifications), [spacing and sizes](guide/layout.md#specifications), [corners, blur and shadows](guide/shape-and-depth.md#specifications) and [motion](guide/motion.md#specifications). How to connect shadcn/ui is in [Adoption and updates](docs/adoption.md#shadcnui).

The variables adapt to the device and its settings. With a mouse or trackpad, text, components and corners are one step smaller. Increased contrast uses the high-contrast values for secondary text, control edges and list separators. With reduced motion, movement ends at once. For a switch inside the app, set `data-design-motion="reduce"` on `html`. With reduced transparency, the background blur becomes 0. Make see-through bars that used it opaque in `@media (prefers-reduced-transparency: reduce)`. Safari and Firefox do not support this setting yet.

## References

[Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/) · [shadcn/ui Sidebar](https://ui.shadcn.com/blocks/sidebar) · [shadcn/ui Dashboard](https://ui.shadcn.com/examples/dashboard) · [Geist Colors](https://vercel.com/geist/colors) · [Geist Table](https://vercel.com/geist/table) · [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [Material 3](https://m3.material.io/styles/typography/type-scale-tokens) · [Fluent 2](https://fluent2.microsoft.design/typography) · [Radix Themes](https://www.radix-ui.com/themes/docs/theme/typography) · [DTCG](https://www.designtokens.org/) · [DESIGN.md specification](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md)

The colors and distances are defaults set by this guide. The samples were made for it and include no separate font or icon package.

## License

The design guide, the samples and the CSS are available under the [MIT License](LICENSE). When you distribute a copy or a substantial part, include the copyright and license notice.
