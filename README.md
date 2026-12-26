# Design

[한국어](README.ko.md)

A lightweight design guide for personal projects and open-source libraries. First decide what goes on a screen, why and in which order, and only then how it looks. The guide keeps the familiar behavior of the operating system and shows the order of information with type and space. Feedback from real work keeps improving the guide and its samples.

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
- Before styling a screen, put the job, the needed facts, the order, the groups, the behavior and the states into words. Try the same facts with a different reason to visit. Change what comes first only when the product can tell the visits apart.
- The experience starts when someone opens the app, not at the first screen, and lasts until they have left and come back. The parts of the operating system and the shape of the device belong to the design.
- A web page, a window on a desktop and the stacked screens of a phone differ in structure. First decide what Back and Close do.
- The platform's own controls and the shared components of the project come first.
- Every rule links to the document it follows or says that it is a decision of this guide.
- Things that are used together look like one group. What counts is whether the eye sees a group, not whether there is a box.
- Spacing comes from relations, not from values. Once you know what two neighbors are to each other, the distance is decided. The distance outside is wider than the one inside.
- Hierarchy comes first. Titles are strong and carry the main point rather than the name of a category. A title alone does not make a group.
- Color is chosen for its use and with restraint, which is not none. A color that tells a kind, a state or what can be pressed stays, in a small area and a soft tone. Use at most one dark button for the likely safe next step. Use none when each row has its own.
- Text styles are chosen by role. Emphasis is rare, line height is a percentage of the text size, and letter spacing stays as the font sets it.
- The typefaces are SF Pro and Apple SD Gothic Neo, the system fonts of Apple devices. They are well drawn and neutral, but hard to use on other operating systems. Pretendard only stands in for them there. The font files are not included. The guide links to [the official repository](https://github.com/orioncactus/pretendard).
- A rounded square is the default, and only a few things are fully round. Corners inside each other look as if they share a center.
- Filled icons come first, in a paler color, so that the words are read before them. Their size never shows rank.
- Shadows are wide and faint, and only for what floats above other content.
- A press is answered at once, and motion shows where a thing comes from and where it goes. When one thing replaces another in the same place, it goes out of focus and comes back into focus.
- Accessibility work such as enlarged text comes at the very end, once everything else on the screen is perfect.
- Onboarding is separate from the working screens and has no pictures without a meaning. If you offer several designs, each has a different idea.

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

There are two sets of grays, and each product uses one without mixing them. The recommended default is faintly blue. Set `data-design-gray="neutral"` on `html` to make the whole screen neutral gray. It cannot be set on a part of the page. Each set runs from `--design-gray-1` to `--design-gray-20`. White, black and six steps chosen from the set are enough for everyday use. White and black have no hue in either set. [Color](guide/color.md#two-palettes-of-gray) explains the distance between the steps and the amount of blue.

`tokens.css` only declares variables, so it does not affect your existing styles. That is why you add `color-scheme`, which sets the theme of scroll bars and default form controls, yourself, as in the example above. What each variable is for is in the tables for [color](guide/color.md#specifications), [type](guide/typography.md#specifications), [spacing and sizes](guide/layout.md#specifications), [corners, blur and shadows](guide/shape-and-depth.md#specifications) and [motion](guide/motion.md#specifications). How to connect shadcn/ui is in [Adoption and updates](docs/adoption.md#shadcnui).

The variables adapt to the device and its settings. With a mouse or trackpad, text, components and corners are one step smaller. With increased contrast, secondary text and the borders of controls take the color of the body text, and the lines in lists get darker. With reduced motion, movement ends at once. For a switch inside the app, set `data-design-motion="reduce"` on `html`. With reduced transparency, the background blur becomes 0. Make see-through bars that used it opaque in `@media (prefers-reduced-transparency: reduce)`. Safari and Firefox do not support this setting yet.

## References

[Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/) · [shadcn/ui Sidebar](https://ui.shadcn.com/blocks/sidebar) · [shadcn/ui Dashboard](https://ui.shadcn.com/examples/dashboard) · [Geist Colors](https://vercel.com/geist/colors) · [Geist Table](https://vercel.com/geist/table) · [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [Material 3](https://m3.material.io/styles/typography/type-scale-tokens) · [Fluent 2](https://fluent2.microsoft.design/typography) · [Radix Themes](https://www.radix-ui.com/themes/docs/theme/typography) · [DTCG](https://www.designtokens.org/) · [DESIGN.md specification](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md)

The colors and distances are defaults set by this guide. The samples were made for it and include no separate font or icon package.

## License

The design guide, the samples and the CSS are available under the [MIT License](LICENSE). When you distribute a copy or a substantial part, include the copyright and license notice.
