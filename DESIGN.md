# Native-first monochrome

A self-contained design guide for personal projects and open-source libraries.

The result should feel like part of the operating system. Neutral surfaces, system type and spacing carry the structure.

## How to use this guide

When sources disagree, the first one that answers the question wins:

1. The request for this task.
2. The host project's own design document, shared components and recorded exceptions.
3. The platform's standard controls and behavior.
4. This guide.

Accessibility settings always apply. Aim for the contrast minimums in [Check before finishing](#check-before-finishing) too, except where the platform supplies both colors, such as `secondary` text on a system background.

Work in this order:

1. List the host project's shared controls you can reuse and find a finished neighboring screen. Capture the screen you are about to change.
2. Name the primary action, the information people scan first and the narrowest supported width. List the states the screen needs, such as empty, no match, loading and failure, and a way back from deletions.
3. Build with the reused parts first, then the platform's standard controls, then this guide.
4. After the last edit, open the changed code again and go through the checks at the end. Fix what fails in your change and report older problems.

If a rule here makes a screen harder to recognize, read or press, keep the better screen and say why.

## Principles

1. **Use what the platform provides.** Prefer system titles, search, lists, menus, sheets, materials and shortcuts. A hand-made copy loses focus return, text scaling and accessibility settings. Leave system materials alone, even when content shows through them, and do not imitate them with a translucent fill. In a native app, use a web view only for content that is already HTML.
2. **Reuse before you draw.** Take buttons, fields, rows and panels from the host project's shared components. If a variant is missing, add it there. Do not set a private background, radius or padding on one screen.
3. **Change only what was asked for.** Extra badges, indicators, icons, rows, helper text and repeated labels or values cost attention on every visit. Do not restyle or remove what the request does not mention. Suggest such changes separately.
4. **Choose color by purpose.** Elements with the same job share one color role. Different jobs use different roles, even when the values match today. Do not sample a screenshot or match a nearby value.
5. **Show order with type and space.** Position, weight and spacing come first, then a thin line, then a separate surface. Do not draw a card around every group, or inside another card just to separate paragraphs. Shadows are for floating menus and popovers.
6. **Keep people's place.** Redrawing a list, searching, resizing, going back, a failure, a theme change or new content must not lose the selection, keyboard focus, scroll position, search text or draft. On the web, do not rebuild a list with `innerHTML` or `replaceChildren` after a click or key press. Change the attributes and text of the elements already there, or call `focus()` on the same item afterwards. Follow new content only while the reader is already at its end.

## Layout

- Start with one clear title, then rows that can be scanned straight down. Keep each row to its name, supporting information and the actions it needs. Align labels, values and icons to shared edges.
- Give each region at most one strongest action. Put less frequent actions in a menu that touch and keyboard can also reach. When space runs out, use that menu instead of bare icons.
- On a wide screen, show navigation, list and detail side by side when people move between them. On a narrow screen only, the opened item replaces the list and has a back button at its top. Going back restores the list as it was.
- Keep unaffected edges still while something opens or resizes.
- Let names, explanations and errors wrap. Truncate only in dense one-line rows, and show the full text in a tooltip or the detail.
- Use the spacing scale 4, 8, 12, 16, 24, 32 for custom layout, `--mono-space-1` to `--mono-space-6` on the web. Start web corners at 6 px for controls (`--mono-radius-sm`) and 10 px for containers (`--mono-radius-md`). On Apple platforms, use system control sizes and spacing.

## Color

On the web, each role below is a CSS variable with the `--mono-` prefix, such as `--mono-canvas`, from `monochrome.css` in the same [release](https://github.com/taeyoon0137/design/releases) as this guide. Without that file, use the project's own variables for the same roles or define these first. An undefined variable silently drops a fill, border or focus ring. On Apple platforms, use the system color for the same role, so appearance and accessibility settings keep working.

| Role | Light | Dark | Use for | Apple platforms |
| --- | --- | --- | --- | --- |
| `canvas` | `#ffffff` | `#0a0a0a` | Main background | System background |
| `surface` | `#fafafa` | `#111111` | Secondary area, field fill | Secondary background |
| `hover` | `#f5f5f5` | `#1a1a1a` | Fill under the pointer | Built into system controls |
| `text` | `#171717` | `#ededed` | Titles, body, values | `primary` |
| `muted` | `#666666` | `#a1a1a1` | Supporting text people still need to read | `secondary` |
| `line` | `#e5e5e5` | `#262626` | Decorative separators only | Separator |
| `control` | `#808080` | `#858585` | Boundary needed to recognize a field or control | Built into system controls |
| `focus` | `#171717` | `#ededed` | Keyboard focus ring | System focus ring |
| `action` | `#171717` | `#ededed` | Fill of the strongest action | Prominent button style |
| `on-action` | `#ffffff` | `#0a0a0a` | Text and icons on `action` | Set by the button style |

`text`, `muted` and `control` meet the contrast minimums on every background role. `line` does not, so never make it the only edge of a field or button.

- Keep the default screen neutral. Use accent and status colors only for meaning, such as selection, attention, success or danger.
- Never rely on color alone. Pair it with text, a symbol or a change in shape.
- Take accent and status colors from the platform or the host project. If neither has one, use `text`. Do not add new color values or `--mono-*` names.
- Words in a status color must reach the contrast minimum. Where they miss it, as Apple's red and green do on white, keep them in `text` and color only the symbol.

## Type and icons

- Use the system font on Apple platforms and Geist or the system font on the web. Follow the user's text size setting, with `rem` instead of `px` on the web.
- Within one label, keep one size and separate its parts by weight or by `text` and `muted`.
- Use monospace for code, and equal-width digits (`tabular-nums` on the web, `.monospacedDigit()` in SwiftUI) for numbers that are compared or change in place.
- Use SF Symbols on Apple platforms and one line icon set on the web. Match the text beside them in size and weight.
- If a logo, illustration or app icon is missing, leave a labeled placeholder. Do not draw or generate a substitute.

## Controls and states

Every control you show must work. Leave out one whose feature does not exist yet, and disable one that cannot act in the current state, also in menus. Each state below must be recognizable by itself, without moving neighbors. On the web:

- **Hover:** `hover` fill, but not on a selected item or an `action` fill, where the text can disappear. For example, `:hover:not([aria-pressed="true"])`.
- **Focus:** On an existing screen, keep its ring, even the browser default. On a new one, 2 px `focus` outline, offset 3 px. Where a neighbor is closer than 5 px, draw it inside with offset -2 px, or -4 px in `on-action` on an `action` fill.
- **Selected:** A fill that stays when the pointer leaves, plus a second cue such as weight or a checkmark. Set `aria-selected` on tabs, options, grid rows and tree items, and `aria-current` elsewhere.
- **Pressed:** A brief visible change.
- **Disabled:** `muted` text and no `action` fill. Use the `disabled` attribute.

Standard Apple controls bring these states and colors. Keep them.

- Give custom and borderless Apple controls a pressable area of at least [44 × 44 pt](https://developer.apple.com/design/human-interface-guidelines/accessibility) on iOS and iPadOS and 28 × 28 pt on macOS.
- On the web, [24 × 24 CSS px](https://www.w3.org/TR/WCAG22/#target-size-minimum) is the minimum, except for links inside a sentence. Aim for 44 where touch is the main input.
- When a control is hard to press, keep its visible size and extend only the pressable area, on the web to 44 with a transparent `::before`. Stop halfway to the next control. A row responds across its whole height.
- Give every icon-only button an accessible name and a tooltip where the platform has one.
- Closing a menu, sheet or dialog returns focus to where it was opened.
- Ask before a deletion or offer undo. Run every other action at once.

## Motion

Motion explains where something came from and where it went.

- Prefer the platform's or host project's existing transition, including its duration and curve.
- When an element changes size, shape or position, carry it from the old state to the new one. Do not cover the change by cross-fading two versions in place.
- An element that moves away goes past a visible edge or behind something that covers it. Do not cut it off at an invisible line such as inner padding.
- A fade suits a whole surface that appears or disappears, or an element that turns transparent while it moves.
- With reduced motion on, reach the same final state with a short fade or no animation.
- Input keeps working during a transition.

## Words

- Use the words the product already uses, in the languages it supports. One thing has one name everywhere.
- Name a button by its result, such as **Delete 3 files**, not **OK**.
- A list with no items yet says what belongs here and how to start. A search with no match says what to change. An error says what happened and what to do next, and keeps what the person typed. A loading state says what is happening and how to stop it, if possible.
- Translate whole sentences, including tooltips and accessibility labels. Keep product names, terms the project leaves untranslated and people's own text as they are.

## Platform notes

| Job | Apple platforms | Web |
| --- | --- | --- |
| Navigation | `NavigationSplitView`, which collapses by itself when narrow, or `NavigationStack` for one column. Title with `.navigationTitle`. | Sidebar, list and detail, one at a time when narrow |
| Lists and forms | `List(selection:)` with `.contextMenu`, `Form`, `.searchable`, `.toolbar` | Semantic list or table, labeled fields |
| Commands | `Menu`, sheets, standard shortcuts | shadcn/ui Dropdown Menu, Dialog and Command, or equivalents |
| [Materials](https://developer.apple.com/design/human-interface-guidelines/materials) | Only system navigation, controls, menus, popovers and sheets. Keep reading surfaces plain. | Opaque `canvas` and `surface` |

**Web themes.** The variables follow the system appearance. Set `color-scheme: light dark` on `:root` so scrollbars and form controls follow too. To fix the theme of a region, set `data-mono-theme="light"` or `"dark"` on its element, together with `background`, `color` and the matching `color-scheme`.

**shadcn/ui.** Put this after shadcn/ui's own `:root` and `.dark` blocks. Keep both selectors, or a region with its own theme keeps the outer colors.

```css
:root, [data-mono-theme] {
  --background: var(--mono-canvas); --foreground: var(--mono-text);
  --card: var(--mono-canvas); --card-foreground: var(--mono-text);
  --popover: var(--mono-canvas); --popover-foreground: var(--mono-text);
  --primary: var(--mono-action); --primary-foreground: var(--mono-on-action);
  --secondary: var(--mono-surface); --secondary-foreground: var(--mono-text);
  --muted: var(--mono-surface); --muted-foreground: var(--mono-muted);
  --accent: var(--mono-hover); --accent-foreground: var(--mono-text);
  --border: var(--mono-line); --input: var(--mono-control); --ring: var(--mono-focus);
}
```

Map `--sidebar-*` names to the same roles. Give the `outline` button a `control` border and fields a `surface` fill. If a `.dark` class switches the theme, also set `data-mono-theme` to `light` or `dark` on that element.

**Libraries.** Inherit the font, text color and theme of the app that uses the component. Let that app override roles on the component's outermost element. Do not ship global resets.

## Check before finishing

Compare the whole screen before and after, not only the part that changed. Skip a check only when your change cannot affect it.

1. The primary task works in light and dark, at the narrowest and a wide width. Web pages reflow at 320 CSS px without sideways scrolling.
2. Every action works and can be found by keyboard alone and by touch. Every deletion asks first or can be undone.
3. Focus is always visible and never falls back to the page. When a list redraws, it stays where it was. When an item opens, it moves to the title or back button.
4. No items, no match, loading and failure each show their own message, at every width.
5. Nothing is cut off, overlapping, misaligned or unevenly spaced. Long Korean and English names and enlarged text still fit.
6. Text reaches [4.5:1](https://www.w3.org/TR/WCAG22/#contrast-minimum), or 3:1 from 24 px (19 px when bold). Required control boundaries and focus rings reach [3:1](https://www.w3.org/TR/WCAG22/#non-text-contrast). Skip pairs the platform supplies, except words in a status color.
7. Selection, errors and status are clear without color.
8. In the middle of a motion, nothing flashes, doubles, jumps or is cut off.
9. Increased contrast, reduced transparency and reduced motion are respected.
10. Every visible difference was requested or is needed for the request. Undo the rest.

Report what you checked, what you could not check and any rule you set aside. Show each visible change before and after, or as a recording if it moves. For an open design choice, show the options side by side in both themes, say what each one makes worse, and let the project owner decide.

## Keeping this guide useful

When feedback changes a decision, record the problem and the smallest fix. Keep an exception for one product in its own design document, as the [adoption guide](https://github.com/taeyoon0137/design/blob/main/docs/adoption.md) describes. [Propose a change](https://github.com/taeyoon0137/design/issues/new) only when it helps several projects, with a made-up example. Never publish private project material.
