# Color

Choose one gray palette for the product. Use lightness to rank text, define boundaries and emphasize the next action. Reserve hue for categories, states and content such as photos.

Start with the [role](#choose-a-gray) or [component](#component-colors). To trace a color from its HEX value to the UI, use the [step table](#the-steps).

## Best practices

**Use color selectively.** Color can [communicate state](https://developer.apple.com/design/human-interface-guidelines/color) and help people interpret content. Keep it in three cases.

- Identify categories in long lists. Pair color with a shape or label. In a [study of 96 participants](https://www.nngroup.com/articles/visual-indicators-differentiators/), people found items about 37% faster with colors and symbols than with text alone.
- Indicate status or a need for prompt attention.
- Preserve content colors, including photos, logos and user selections.

Limit each color to one meaning. If a color draws attention before the label, [reduce its intensity](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/) or area first. This avoids [visual overload](https://developer.apple.com/design/human-interface-guidelines/color) while retaining useful cues.

**Document removals.** When revising a screen, identify each color you remove and explain why.

**Choose a semantic role.** Use the [role table](#specifications) to select colors by [purpose](https://developer.apple.com/design/human-interface-guidelines/color). [Reference the role](https://design-system.service.gov.uk/styles/colour/) even when two values match. Their values may diverge in dark mode or at higher contrast.

**Limit text to three levels of emphasis.** Higher contrast [draws attention first](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/). Use `text`, `muted` and `pale` so readers can distinguish [primary and supporting information](hierarchy.md#rank-with-gray-first).

**Give the dark fill to one button.** `action` marks [the most likely action](https://developer.apple.com/design/human-interface-guidelines/buttons) in the view. With several of them, people [cannot tell which one comes next](https://design-system.service.gov.uk/components/button/). One is the default of this guide. A project may allow two in a view, but [only one in a toolbar](https://developer.apple.com/design/human-interface-guidelines/toolbars). If more than two are equally likely, [none of them is dark](https://fluent2.microsoft.design/components/web/react/core/button/usage).

<!-- pending: decision | two equally likely actions: both gray, or both dark -->

**Give one color one meaning.** [Do not use the same color](https://developer.apple.com/design/human-interface-guidelines/color) for different things. A color can mean something else in another country.

**Say it without color, too.** A state has a word, a symbol, an edge or a shape [in addition to its color](https://developer.apple.com/design/human-interface-guidelines/color). WCAG [requires](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) this for information that color carries.

**Measure on what lies underneath.** Contrast counts [between the text and the background](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) people see. `hover` and `pressed` are see-through, so the same gray text is weaker on them than on the page. Where two of them overlap, measure the mixed color.

<!-- figure: roles | left: a storage settings page with five unrelated grays and two dark buttons; right: the same page with text, muted, one fill and one dark button | fewer grays with clear jobs are easier to read -->

## Choose a gray

For text and icons, use the first matching role. Apple’s [label, secondary label and separator](https://developer.apple.com/design/human-interface-guidelines/color) follow the same principle.

| Element | Role | Rationale |
| --- | --- | --- |
| Text or icons on the main action | `on-action` | Contrast with the button fill, even when the theme reverses. |
| Errors or unexpected loss | `alert` | Name the problem so the warning remains clear without color. |
| Destructive action | `destructive` | Name the object in the label. Reserve warning color for unexpected loss. |
| Page or workspace name | `title` | Maximum separation from the page helps readers identify their location. |
| Unavailable controls with nonessential labels | `disabled` | Reduce emphasis only when the information is dispensable. |
| Names, prices, sizes and other decision criteria | `text` | Keep the information people scan for easy to locate. |
| Subtitles or settings values read after a label | `muted` | Supporting text stays legible without competing with the label. |
| Brief notes below a line or completed items | `pale` | Keep attention on active items. Check contrast on the actual fill. |
| Supporting [icons](icons.md) beside text | `symbol`, `filled` | Use `symbol` for outlines and `filled` for solid shapes. A solid icon covers more area, so it needs less contrast for similar emphasis. |
| Essential symbol or control edge | `control` | The shape alone may identify the control. Check for 3:1 against its background. |

Backgrounds, boundaries and states

| Element | Role | Rationale |
| --- | --- | --- |
| Page | `canvas` | Provides the reference background for text and overlays. |
| Sidebar or other secondary pane | `surface`, `material` | Use an opaque surface or tint the system material. Either separates panes without a second divider. |
| Button, choice, group or calendar entry | `fill` | A shared background marks the extent of one item or group. |
| Field, message bubble, chip or settings card | `compact-fill` | A subtle fill separates repeated shapes without outlining each one. |
| Small control or avatar in a filled row | `strong-fill` | The inner shape needs to remain distinct from the row. |
| Pointer, press and current row | `hover`, `pressed`, `chosen` | Keep the current row stronger than hover. Use a temporary overlay for the press. |
| Selected text | `selection` | Overlay the selection so text and existing highlights remain visible. |
| Sheet, floating control or menu | `floating`, `menu` | Give sheets and controls a separate background. A menu can then change independently. |
| Behind a sheet or dialog | `shade`, `shade-sharp` | Dim the inactive page. Use the stronger cover with reduced transparency. |
| Rows, panes and secondary boundaries | `line`, `outline` | Separate adjacent items with a line. Use an outline to show the perimeter of one object. |
| Hourly guides or comparison tables | `guide` | Repeated lines can overpower the values. Use `line` at higher contrast. |
| Primary action | `action` | A single prominent fill directs attention to the most likely next step. |
| Keyboard focus | `focus` | A ring identifies the next keyboard target independently of selection. |
| Switch off or on | `track`, `active-track` | Pair the track color with the knob position so the state remains clear without color. |
| Selected segment | `grip` | The raised fill identifies the active option within a shared track. |
| Search results | `match`, `current-match` | Emphasize the current match more strongly so users can resume scanning there. |
| Meter | `meter-base`, `meter-ink` | Show the full range even at zero. The filled length represents the measured value. |

- **A `fill` says where something ends.** It does not say that it can be pressed. Words, a familiar symbol or the place do. Where an edge is the only sign of a field or a button, WCAG [asks for 3:1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).
- **Add no gray ground without a reason.** A gray area has a job from the table. On a watch, [color a background only to communicate something](https://developer.apple.com/design/human-interface-guidelines/color).
- **`line` only separates.** Use a color [as it is meant](https://developer.apple.com/design/human-interface-guidelines/color): it is too faint to be the edge of a field or button.
- **Use `pale` for short notes.** Check [4.5:1](#contrast) on the actual background. Use `muted` on a selection or a gray area in a dark sheet.
- **Reserve `disabled` for unavailable controls.** WCAG lets only text of a part that [cannot be used](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) be this faint. A past date or someone else's name still has to be readable, so it takes `pale` or a darker gray, as the first table says.
- **Avoid a fill on a fill.** Show parts of a group with space and alignment, because [boxes in boxes](https://developer.apple.com/design/human-interface-guidelines/boxes) can make a screen busy. In the web files, a tag and the track of a segmented control still lie on the fill of their group.

**Good:** in a list of invoices, the number and the amount are `text`, and "Paid on March 3" below the number is `pale`.

**Bad:** the amount is `muted` because the row looked calmer that way. People open this list to find an amount, and [pale text is easily missed](https://www.nngroup.com/articles/low-contrast/). Lower the date instead.

## Component colors

**Use the component token for the element.** Each palette step has a fixed color. A semantic role selects a step for each theme and contrast setting. Components reference roles. In CSS, prefix the names below with `--design-`.

For example, `component-message-bubble` and `component-field-background` both reference `compact-fill`. In cool gray at normal contrast, that maps to `007` (`#f7f7f9`) in light mode and `086` (`#161719`) in dark mode. Higher contrast uses `015` and `075` respectively. Change the field reference to update only fields, or edit the shared role to update both.

**Let the container supply the background.** A page starts on `canvas`. A sidebar uses `surface` and a sheet uses `floating`. A cover, top fade or bottom bar continues the nearest painted surface. Scroll a line underneath each one. The line should fade without leaving a strip of another gray. Hover the row beside the current one. The selection must still stand out.

{{table components}}

## Two palettes of gray

There are two palettes of gray: one with a faint blue, which this guide recommends, and a neutral one. **Choose one for the whole product, and never mix them.** Gray areas, lines, text and the dark button all come from [one gray scale](https://www.radix-ui.com/colors/docs/palette-composition/composing-a-palette). Look at a new area beside the grays that are already there, such as the sidebar. If one is neutral and the other bluish, correct the one that is not from the palette. A bar that the system draws [follows what lies behind it](#platform-considerations).

**Choose from the [fixed scale](#the-steps).** Use multiples of five from white `000` to black `100` in both themes. Only cool gray has four extra steps. Use `002` for translucent sidebar tint, `007` and `086` for small fills and `092` for a dark pane. In the neutral palette the corresponding roles use `000`, `010`, `085` and `090`. Never insert a step to preserve an old color. Change the pairing when contrast falls short. Reproduce a step with the [palette formula](#how-the-palette-is-calculated).

**Compare colors at their actual size and on their intended background.** In [Whittle’s experiment (1992)](https://pubmed.ncbi.nlm.nih.gov/1455722/), observers needed smaller luminance differences near the background luminance to see equal brightness intervals. A numerical midpoint can look off-center.

**Reduce the tint near black and white.** A constant blue offset can make the extremes look more tinted than the middle. The cool palette [varies the tint](https://www.radix-ui.com/colors) and [tapers it at both ends](https://tailwindcss.com/docs/colors). The strength was judged visually in light and dark appearances. Both palettes use pure white and black.

For illustrations, use a defined step. For translucent fills, compare the composite with adjacent grays. See [web palette settings](web-files.md#the-grays).

## The dark button

Find it by finishing this sentence: *After reading this screen, most people press …* The dark fill belongs to that [most likely action](https://developer.apple.com/design/human-interface-guidelines/buttons).

| Screen | Dark |
| --- | --- |
| A product page | **Add to cart** |
| Three plans side by side, each with a button | [None of the three](https://fluent2.microsoft.design/components/web/react/core/button/usage). Emphasize Continue in the next step |
| A player | Play or pause |
| A question before a deletion | [Not the deletion](https://developer.apple.com/design/human-interface-guidelines/buttons). Use `destructive` for deletion and `alert` for unexpected loss |
| A page behind an open sheet with its own dark button | None. Emphasize the action in the sheet |

- **Emphasize the primary task.** On a list of unassigned tasks, emphasize **I’ll take it**. A dark **Add** bar would distract from that action. Use a secondary button or top icon for rare actions. When adding items is the task, as on a packing list, a dark circular button may float above the list. Omit the dark button if each row has its own action.
- **Keep button sizes consistent.** Equal sizes group related actions. Use [style](https://developer.apple.com/design/human-interface-guidelines/buttons) to distinguish the preferred action.
- **A checkbox or a switch that is on is dark, too,** and so are the person's own entries on [a time axis](arrangements.md#time-on-an-axis). This shows a state and does not count as an action. A checkmark or the place of the knob [says the same without color](https://developer.apple.com/design/human-interface-guidelines/toggles).
- **Never use the primary fill for a dangerous action,** even if it is the likely next step. People may press a prominent button [without reading it](https://developer.apple.com/design/human-interface-guidelines/buttons).
- **Remove the dark fill from disabled actions.** The web files show it with `fill` and `disabled`.

## Color with a meaning

**`alert` is for errors, unexpected loss and what has already gone wrong,** such as a delivery that is late or failed. What may still go wrong, such as a likely delay, stays gray. The web files also draw the line of now on [a time axis](arrangements.md#time-on-an-axis) in it. Bright red is [best kept for warnings and errors](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/). A native destructive button [can be red](https://developer.apple.com/design/human-interface-guidelines/buttons), and so are [an error and its field](https://design-system.service.gov.uk/components/error-message/). A value outside its limits says so [in words](accessibility.md#put-every-fact-into-words-or-structure).

**Show a state as a tag.** If it helps people to know that something is overdue, likely late or failed, give it a [tag](https://design-system.service.gov.uk/components/tag/). It is [an adjective, never a button](https://design-system.service.gov.uk/components/tag/). Start with as few states as you need. Sometimes one is enough, because people understand what its absence means. It must [not look like a button](https://design-system.service.gov.uk/components/tag/), so it is lower than any: strong `caption` text on a small `chosen` fill, 24 px high. What has gone wrong has `alert` words on a faint fill of the same hue. In the web files these are `.tag` and `.tag.alert`. [Layout](layout.md#pairs-on-one-line) has its place in a row.

- **The ground has the hue of the words.** An ordinary tag has `text` on `chosen`. A warning has `alert` on a pale `alert`, because red words on gray look like two different signs.
- **It must not pass for a button.** [Three signs](controls.md#a-tag-is-not-a-button) tell them apart.
- **Measure the words on their ground.** They are small and strong, but not [large enough](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) for the lower limit, so they need 4.5:1. The web files mix 8% of `alert` into the ground of the screen. On white, 10% is already at the limit. If the words fall short, make the ground paler and never the words.
- **On a gray group, red on two grays is too faint.** So the ground of `.tag.alert` lies on the color of the screen, not on the gray of the group. If the screen itself is `surface`, even that falls short in light mode. Take the ordinary tag there and let its word say what failed.

<!-- pending: decision | the color of something that needs attention soon, such as an expiry or a value outside its limits, and from when. There is no token for it, and alert is kept for what has already gone wrong -->

**Success may be [green](https://design-system.service.gov.uk/components/notification-banner/), with a word.** The tokens have no green, so the project adds one with a value for both themes.

**Use other colors for three purposes.**

1. It belongs to content, such as a photo, a cover, a flag or a company's icon. Then it keeps its own colors, and the controls around it stay plain. The same holds [for bars over colorful content](https://developer.apple.com/design/human-interface-guidelines/toolbars). [Never recolor](https://fluent2.microsoft.design/iconography) the icon of a product.
2. It indicates a state or category. A few such colors are allowed, each with one meaning, a value for both themes and a [second sign](https://www.carbondesignsystem.com/building-blocks/core/patterns/status-indicators).
3. It is the color of the brand. Used too widely, it [loses its effect](https://developer.apple.com/design/human-interface-guidelines/branding), so keep it off most controls.

**In a chart, let the series people came for stand out.** Give it `text` or a color with a meaning, and the others `control`, because [neutral colors suit what matters less](https://atlassian.design/foundations/color/data-visualization-color). Tell series apart with [shapes or patterns, too](https://developer.apple.com/design/human-interface-guidelines/charts), and leave a gap between areas that touch.

**Show how much is left even when the value is zero.** Use `meter-ink` on `meter-base`. In a list, only the one that needs attention may be stronger: [its fill changes](https://developer.apple.com/design/human-interface-guidelines/gauges#macOS) when a value gets very low or very high. Place the exact value beside the bar so readers need not estimate it. Give each kind a color only if one bar holds several of them. If each kind has a row, its name already tells them apart.

**Text on a picture** needs help, because the picture changes behind it. Give the words [a layer of their own or a shadow](https://developer.apple.com/design/human-interface-guidelines/image-views), or [darken or blur the picture](https://www.nngroup.com/articles/text-over-images/) behind them. Check that the words [contrast with the picture](https://developer.apple.com/design/human-interface-guidelines/image-views).

## Dark mode

Dark mode is the same set of roles with other values, [not an inversion](https://developer.apple.com/design/human-interface-guidelines/dark-mode).

- **Follow the system.** Offer [no setting of your own](https://developer.apple.com/design/human-interface-guidelines/dark-mode) for light and dark. Only something like a film viewer may stay dark at all times. For that, set `data-design-theme="dark"` on the page or the region.
- **Nearer is lighter.** `surface` and `floating` are lighter than `canvas`, because in the dark [what lies higher is lighter](https://developer.apple.com/design/human-interface-guidelines/dark-mode). The two have the same value in dark mode, so where something floats over a `surface`, its shadow and its edge set it apart.
- **The dark button becomes the lightest area.** There is still only one.
- **Check the small text again.** Contrast is weakest on a gray area in a sheet. Test it with [more contrast and less transparency](https://developer.apple.com/design/human-interface-guidelines/dark-mode), each alone and both together.
- **Darken a picture with a white background slightly,** so that it [does not glow](https://developer.apple.com/design/human-interface-guidelines/dark-mode). A logo or a drawing may need a version for each mode.

## Contrast

Text needs 4.5:1, or 3:1 from 24 px. Symbols people need, required edges and focus rings need 3:1. These are requirements of WCAG 2.2 for [text](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) and for [everything else](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html). WCAG compares the original ratio. This guide rounds at the second decimal place to one decimal for its own checks. For example, 4.49:1 becomes 4.5:1 here and still fails WCAG. Check `text` and `muted` on `canvas`, `surface`, `floating`, `fill` and `chosen`. Keep `alert` off `chosen`.

Passing is not yet comfortable. With colors of your own, [aim for 7:1](https://developer.apple.com/design/human-interface-guidelines/dark-mode), above all in small text. `pale` stays below that, so long or important small text takes `muted` or `text`.

For higher contrast, use the [stronger pairs](https://developer.apple.com/design/human-interface-guidelines/accessibility) for the same roles. Check both themes. Raw steps stay fixed.

Look at the screen [in bright and in dim light](https://developer.apple.com/design/human-interface-guidelines/color) and on more than one device. Outside, colors look darker and duller.

<!-- figure: contrast | left: a message list with the sender in muted and the preview in disabled; right: sender in text, preview in `pale` | quiet text stays readable in both themes -->

## Platform considerations

- **iOS, iPadOS, macOS.** What the system draws keeps the system's colors. What your app draws takes the grays of its palette. The system has grays of its own, and beside yours they would be a second palette. The platform prefers [system colors where possible](https://developer.apple.com/design/human-interface-guidelines/color), because they adapt by themselves. Yours do not, so give each gray its values for light, for dark and for more contrast. Make each gray a [color set](https://developer.apple.com/documentation/uikit/supporting-dark-mode-in-your-interface). The see-through ones have [a second form for gray grounds](../DESIGN.md#tokens). The last column of the [table](#specifications) has three kinds of entries. If it names a color or style of the system, as for `canvas` and `text`, use that. If it says *built into*, the system draws it, so take the token only for a part you draw yourself. If it says *the gray of your palette*, take the token and not the system color named there. A system list keeps its own lines. Never copy the values of system colors into the code, and never use a system color [for another purpose](https://developer.apple.com/design/human-interface-guidelines/color).
- **Do not paint the system's bars gray.** By default, Liquid Glass [has no color of its own](https://developer.apple.com/design/human-interface-guidelines/color) and takes on the colors directly behind it. So its hue comes from your screen. Lay no strip of color behind a bar to tint it: under controls belongs a [scroll edge effect instead of a background](https://developer.apple.com/design/human-interface-guidelines/layout). To mark the main action on it, color [its background](https://developer.apple.com/design/human-interface-guidelines/color), not its symbol or words.
- **On the Mac,** people may have chosen [their own accent color](https://developer.apple.com/design/human-interface-guidelines/color). Leave it. [Desktop](desktop.md#the-accent-color) says how to set yours beside it.
- **Web.** The web files replace the blue of the browser in focus rings and checkboxes. A link in a sentence keeps its underline and takes the color of the text. Without the underline, only color would tell it from the text, which [fails WCAG](https://www.w3.org/WAI/WCAG22/Techniques/failures/F73).

## Specifications

{{table color}}

### How the palette is calculated

The step number controls spacing. The conversion to sRGB determines the channel values. The curve and tint coefficients are design choices for this palette. The standards below define the color conversion.

1. **Set the lightness.** Read the three digits as a decimal number. Divide by 100 to get `t`. The smoothstep curve `S` flattens at both ends. Mixing 25% linear spacing with 75% smoothstep keeps subtle differences near the backgrounds and larger differences in the middle. From `000` to `005`, lightness falls by about 1.79 units. From `045` to `050`, it falls by 6.86.
2. **Convert lightness to light output.** [Newhall, Nickerson and Judd (1943)](https://opg.optica.org/josa/abstract.cfm?uri=josa-33-7-385) used visual estimates to relate Munsell value to measured luminance factors. [CIELAB](https://cie.co.at/eilvterm/17-23-076) approximates perceived lightness with `L*`. Invert its lightness function to obtain relative luminance `Y`, with white set to 1. The linear branch near black joins the cubic branch at `L* = 8`.
3. **Encode neutral gray.** For a neutral color, the three linear channels equal `Y`. Apply the [sRGB transfer function](https://www.w3.org/TR/css-color-4/#color-conversion-code), multiply by 255 and round to the nearest integer. At `L* = 50`, this gray has about 18.4% of white’s luminance (`Y ≈ 0.184`). The encoded channel is 119.
4. **Apply the cool tint.** Keep green at `g`. The sine term in `k` tapers the tint to zero at both ends. The fifth power favors the lighter half. The extra blue term `h` rises from `000` to `005`, holds through `030` and fades out at `065`. Use radians. Round the red and blue adjustments separately before applying them. The target lightness refers to the neutral color before tinting.

```text
t = step / 100
u(x) = min(1, max(0, x))
S(x) = u(x)² × (3 − 2u(x))
L* = 100 × (1 − 0.25t − 0.75S(t))
Y = L* × 27 / 24389                 if L* ≤ 8
    ((L* + 16) / 116)³             otherwise
c = 12.92Y                         if Y ≤ 0.0031308
    1.055 × Y^(1/2.4) − 0.055     otherwise
g = round(255c)
k = sin(πt) × (1 + 0.2(1 − 2t)⁵)
h = S(t / 0.05) × S((0.65 − t) / 0.35)
gray = (g, g, g)
coolGray = (g − round(1.6k), g, g + round(5k + h))
```

At `050`, `L* = 50`, `g = 119`, `k = 1` and `h ≈ 0.394`. The offsets round to 2 and 5. Neutral gray is `(119, 119, 119)` or `#777777`. Cool gray is `(117, 119, 124)` or `#75777c`.

### The steps

Read across a step to find its roles in the cool palette. The last two columns show higher contrast. Percentages indicate opacity before compositing. A dash indicates no step or no direct assignment. For the neutral substitutions see [palette selection](#two-palettes-of-gray). For background-dependent tints and error colors see [role values](#specifications).

{{table palette}}

## Check

- In a picture without color, is the order of importance the same?
- Is there at most one dark button, and is it the one people press next?
- Can people easily read every fact they decide by?
- Does every color that is not gray have one meaning and a second sign?
- Is every kind and state that color showed before still easy to tell?
- Are all grays from one palette, and does every gray area have a job?
- Are white and black free of any hue?
- Does the screen pass these questions in dark mode, with more contrast and with less transparency as well?

## Related

- [Hierarchy](hierarchy.md): which text steps back
- [Icons](icons.md): the color of symbols
- [Controls](controls.md): the color of each state
- [Shape and depth](shape-and-depth.md): layers and shadows
- [Accessibility](accessibility.md): more contrast and color blindness
- Apple's [Color](https://developer.apple.com/design/human-interface-guidelines/color) and [Dark Mode](https://developer.apple.com/design/human-interface-guidelines/dark-mode)
