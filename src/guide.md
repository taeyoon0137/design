# Native-first monochrome

A self-contained design guide for personal projects and open-source libraries.

## Overview

The result feels like part of the operating system: neutral surfaces, system type, plenty of space, one thing that stands out, and small movements that answer every touch. Restraint carries the look, so type, alignment and spacing have to be exact.

### How to use this guide

When sources disagree, the first one that answers the question wins:

1. The request for this task.
2. The host project's own design document, shared components and recorded exceptions.
3. The platform's standard controls and behavior. On Apple platforms, these follow the [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines).
4. This guide.

Accessibility settings always apply.

Work in this order:

1. List the host project's shared controls you can reuse and find a finished neighboring screen. Capture the screen you are about to change.
2. Name the main action, what people scan first and the narrowest supported width. List the states the screen needs, such as empty, no match, loading and failure, and a way back from deletions.
3. Build with the reused parts first, then the platform's standard controls, then this guide.
4. After the last edit, open the result, use it like a person would and go through [the checks](#check-before-finishing). Fix what fails in your change and report older problems.

If a rule here makes a screen harder to recognize, read or press, keep the better screen and say why.

### Names and values

On the web, every name in the tables below is a CSS variable from `monochrome.css` in the same [release](https://github.com/taeyoon0137/design/releases) as this guide. A color is `--mono-` and its role, such as `--mono-canvas`. Text, sizes and movements add their kind, such as `--mono-type-body`, `--mono-size-control` and `--mono-motion-move`. Without that file, use the project's own variables or define these first. A name that is not defined silently drops a fill, a font or a focus ring, so do not invent one.

On Apple platforms, use the system color, text style or control for the same role, so appearance and accessibility settings keep working.

## Colors

{{table color}}

- Choose a color by its role, even when two roles share a value. Do not sample a screenshot or match a nearby value.
- `text`, `muted` and `control` meet the contrast minimums on `canvas`, `surface` and `hover`. `line` does not, so never make it the only edge of a field or button.
- Keep the default screen neutral. Accent and status colors carry meaning only, always with text, a symbol or a change in shape. Take them from the platform or the host project. If neither has one, use `text`.
- Words in a status color must reach the contrast minimum. Where they miss it, as Apple's red and green do on white, keep them in `text` and color only the symbol.
- The theme follows the system appearance. On the web, set `color-scheme: light dark` on `:root` so scrollbars and form controls follow too. To fix the theme of a region, set `data-mono-theme="light"` or `"dark"` on its element, together with `background`, `color` and the matching `color-scheme`.

## Typography

Five roles cover every text. On the web, a role is one `font` value in `rem`, such as `font: var(--mono-type-body)`. In a native app, use the system text style in the last column. Both follow the text size people set.

{{table type}}

- **One role, one size.** A role has the same size on every screen. Do not add a size in between, or numbered variants such as title 1 and title 2.
- **One size per line.** A number and its unit, currency sign, decimals or AM/PM are one text with one size, weight and color: `486,300원`. Never write a large number with a small unit. Texts of the same rank share one size too.
- **Emphasis is weight, never size.** Keep the role and set its weight to {{font.weight.strong}}, never bolder: `font-weight: var(--mono-font-weight-strong)` on the web, also for `<strong>`, which browsers draw at 700, and `.fontWeight({{font.weight.strong.apple}})` in SwiftUI. For a quieter part, use the color `muted`.
- **Line height is a percentage of the text size.** Sentences stay within {{font.line-height.body.range}}. Titles, rows and buttons stay within {{font.line-height.tight.range}}.
- **Leave letter spacing alone.** The system font [adjusts it at every size](https://developer.apple.com/design/human-interface-guidelines/typography). Do not set `letter-spacing`, `tracking` or `kerning`.
- **System font.** A web project that wants another one, such as Geist, sets `--mono-font-family` on `:root` and keeps the rest.
- Digits that change or are compared have equal width: `tabular-nums` on the web, `.monospacedDigit()` in SwiftUI. Use monospace for code.
- Let names, explanations and errors wrap. Korean wraps between words (`word-break: keep-all`). Truncate only in dense one-line rows, and show the full text in a tooltip or the detail.

The sizes behind the roles are {{font.size}}. Each one is a step in at least three of [Apple's iOS text styles](https://developer.apple.com/design/human-interface-guidelines/typography), [Material 3](https://m3.material.io/styles/typography/type-scale-tokens), [Fluent 2](https://fluent2.microsoft.design/typography) and [Radix Themes](https://www.radix-ui.com/themes/docs/theme/typography).

## Layout

- Start with one clear title, then rows that can be scanned straight down. Keep each row to its name, supporting information and the actions it needs.
- Give each region at most one strongest action. Put less frequent actions in a menu that touch and keyboard can also reach. When space runs out, use that menu instead of bare icons.
- Use the spacing scale {{space}} for custom layout, `--mono-space-1` to `--mono-space-6` on the web.
- Align labels, values and symbols to shared edges. Then correct by eye: center a symbol on the letters beside it, and compare gaps as they look, not as they are written.
- On a wide screen, show navigation, list and detail side by side when people move between them. On a narrow screen only, the opened item replaces the list and has a back button at its top. Going back restores the list as it was.
- Keep unaffected edges still while something opens or resizes.

Heights depend on how people point. On the web, use them as `min-height`, so a control grows with its text. On Apple platforms, keep the sizes of the system controls.

{{table size}}

- What can be pressed may be larger than what is drawn. On the web, extend it with a transparent `::before` and stop halfway to the next control. A row responds across its whole height.
- The smallest pressable area is [24 × 24 CSS px](https://www.w3.org/TR/WCAG22/#target-size-minimum) on the web, except for links inside a sentence. For custom and borderless Apple controls it is [44 × 44 pt](https://developer.apple.com/design/human-interface-guidelines/accessibility) on iOS and iPadOS and 28 × 28 pt on macOS.

## Elevation & Depth

Position, weight and spacing show the order first, then a thin `line`, then a separate surface.

- Do not draw a card around every group, or inside another card just to separate paragraphs.
- Shadows are for what floats above the page, such as menus, popovers and dialogs.
- Surfaces are opaque on the web. On Apple platforms, leave system [materials](https://developer.apple.com/design/human-interface-guidelines/materials) to navigation, controls, menus and sheets, even when content shows through them, and do not imitate them with a translucent fill.

## Shapes

Web corners start at {{radius.sm}} for controls (`--mono-radius-sm`) and {{radius.md}} for containers (`--mono-radius-md`). An inner corner is the outer corner minus the gap between them. On Apple platforms, keep the corners of the system controls.

## Motion & Micro-interaction

Every press gets an answer, and every change shows where something came from and where it went. Prefer the movement of the platform or the host project, including its time and curve. Give controls you draw this one:

{{table motion}}

On the web, each variable holds a time and a curve: `transition: translate var(--mono-motion-move)`. In SwiftUI, a spring is `.spring(response:dampingFraction:)` with the two numbers.

- **Press.** A control shrinks toward its center to {{scale.press}} (`--mono-scale-press`), a row, a card or a full-width button to {{scale.press-wide}} (`--mono-scale-press-wide`), and returns with `move`. Its neighbors do not move.
- **Move, do not swap.** When an element changes size, shape or position, carry it from the old state to the new one. Do not cover the change by cross-fading two versions in place.
- **Leave through an edge.** Something that goes away passes behind what covers it or past an edge people can see. Do not cut it off at an invisible line such as inner padding.
- **Never block.** Input works during a movement.
- **Reduced motion.** Reach the same result with `fade` or no movement, and without shrinking. The web variables switch by themselves.

## Voice & Content Strategy

- Use the words the product already uses, in the languages it supports. One thing has one name everywhere.
- Name a button by its result, such as **Delete 3 files**, not **OK**.
- A list with no items yet says what belongs here and how to start. A search with no match says what to change. An error says what happened and what to do next, and keeps what the person typed. A loading state says what is happening and how to stop it, if possible.
- Translate whole sentences, including tooltips and accessibility labels. Keep product names, terms the project leaves untranslated and people's own text as they are.

## Components

Every control you show must work. Leave out one whose feature does not exist yet, and disable one that cannot act in the current state, also in menus. Standard Apple controls bring the states below. On the web, each state must be recognizable by itself, without moving neighbors:

- **Hover:** `hover` fill, but not on a selected item or an `action` fill, where the text can disappear. For example, `:hover:not([aria-pressed="true"])`.
- **Focus:** On an existing screen, keep its ring, even the browser default. On a new one, 2 px `focus` outline, offset 3 px. Where a neighbor is closer than 5 px, draw it inside with offset -2 px, or -4 px in `on-action` on an `action` fill.
- **Selected:** A fill that stays when the pointer leaves, plus a second cue such as strong text or a checkmark. Set `aria-selected` on tabs, options, grid rows and tree items, and `aria-current` elsewhere.
- **Pressed:** The answer to a press in [Motion](#motion--micro-interaction).
- **Disabled:** `muted` text and no `action` fill. Use the `disabled` attribute.

Use SF Symbols on Apple platforms and one line icon set on the web. A symbol matches the text beside it in size and weight. Every button with only a symbol has an accessible name, and a tooltip where the platform has one.

Closing a menu, sheet or dialog returns focus to where it was opened. Ask before a deletion or offer undo. Run every other action at once.

| Job | Apple platforms | Web |
| --- | --- | --- |
| Navigation | `NavigationSplitView`, which collapses by itself when narrow, or `NavigationStack` for one column. Title with `.navigationTitle`. | Sidebar, list and detail, one at a time when narrow |
| Lists and forms | `List(selection:)` with `.contextMenu`, `Form`, `.searchable`, `.toolbar` | Semantic list or table, labeled fields |
| Commands | `Menu`, sheets, standard shortcuts | Dropdown menu, dialog and command menu, such as those of shadcn/ui |

If a project already uses shadcn/ui, map its variables to these roles as the [adoption guide](https://github.com/taeyoon0137/design/blob/main/docs/adoption.md#shadcnui) shows.

A component library inherits the font, text color and theme of the app that uses it, and ships no global reset. That app can override a color role on the component's outermost element.

## Do's and Don'ts

- **Do** use what the platform provides. Prefer system titles, search, lists, menus, sheets and shortcuts. A hand-made copy loses focus return, text scaling and accessibility settings. In a native app, use a web view only for content that is already HTML.
- **Do** reuse before you draw. Take buttons, fields, rows and panels from the host project's shared components. If a variant is missing, add it there, not on one screen.
- **Do** keep people's place. Redrawing a list, searching, resizing, going back, a failure, a theme change or new content must not lose the selection, keyboard focus, scroll position, search text or draft. On the web, change the elements already there after a click or key press instead of rebuilding a list with `innerHTML` or `replaceChildren`. Follow new content only while the reader is already at its end.
- **Don't** change what was not asked for. Extra badges, indicators, icons, rows, helper text and repeated labels or values cost attention on every visit. Suggest such changes separately.
- **Don't** draw or generate a missing logo, illustration or app icon. Leave a labeled placeholder.

## Check before finishing

Compare the whole screen before and after, not only the part that changed. Skip a check only when your change cannot affect it.

1. The main task works in light and dark, at the narrowest and a wide width. Web pages reflow at 320 CSS px without sideways scrolling.
2. Every action works and can be found by keyboard alone and by touch. Every deletion asks first or can be undone.
3. Focus is always visible and never falls back to the page. When a list redraws, it stays where it was. When an item opens, it moves to the title or back button.
4. No items, no match, loading and failure each show their own message, at every width.
5. Nothing is cut off, overlapping, misaligned or unevenly spaced. Long Korean and English names and enlarged text still fit.
6. Every text has one of the five roles, and no line mixes text sizes.
7. Text reaches [4.5:1](https://www.w3.org/TR/WCAG22/#contrast-minimum), or 3:1 from 24 px. Required control boundaries and focus rings reach [3:1](https://www.w3.org/TR/WCAG22/#non-text-contrast). Skip pairs the platform supplies, except words in a status color.
8. Selection, errors and status are clear without color.
9. In the middle of a movement, nothing flashes, doubles, jumps or is cut off.
10. Increased contrast, reduced transparency and reduced motion are respected.
11. Every visible difference was requested or is needed for the request. Undo the rest.

Report what you checked, what you could not check and any rule you set aside. Show each visible change before and after, or as a recording if it moves. For an open design choice, show the options side by side in both themes, say what each one makes worse, and let the project owner decide.

## Keeping this guide useful

When feedback changes a decision, record the problem and the smallest fix. Keep an exception for one product in its own design document, as the [adoption guide](https://github.com/taeyoon0137/design/blob/main/docs/adoption.md) describes. [Propose a change](https://github.com/taeyoon0137/design/issues/new) only when it helps several projects, with a made-up example. Never publish private project material.
