# Color

Using black, white and one palette of grays, faintly blue or neutral, so that color means something when it appears.

In this guide, lightness ranks text, shows where things end and marks the next action. Color is left free for what lightness cannot say: which kind, which state, whose picture. The black and white base is a decision of this guide.

## Best practices

**Restraint is not absence.** Used sparingly, color [shows a state and helps people understand](https://developer.apple.com/design/human-interface-guidelines/color) what they see. Keep it where it does a job:

- it lets people recognize a kind of thing in a long list, always together with a shape or a word. In [a test with 96 people](https://www.nngroup.com/articles/visual-indicators-differentiators/), color and symbol together were found about 37% faster than words alone,
- it reports a state or something that needs attention soon,
- it belongs to the content, such as a photo, a logo or a color people chose.

Then control its amount: a small area, a softer tone, one meaning for each color. Strong colors [stand out and soft ones step back](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/). So if a color is seen before the name, reduce its area or its strength before you think of removing it. Too much color [can be overwhelming](https://developer.apple.com/design/human-interface-guidelines/color), but turning everything gray is no answer either. To keep color wherever it has a job is a decision of this guide.

**Do not take away color without saying so.** When you change an existing screen, say which color you remove and why. This is a decision of this guide.

**Choose a color by its role.** Ask what the thing does, then take the role from the [table](#specifications). Do this even when two roles share a value, because they differ in dark mode or with more contrast. Define a color [by its purpose, not by its appearance](https://developer.apple.com/design/human-interface-guidelines/color), and write the [role instead of a copied value](https://design-system.service.gov.uk/styles/colour/).

**Rank with lightness.** What differs more from its background [is seen first](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/), and with more than three such steps nothing stands out. So text has three grays on every screen: `text`, `muted` and step 15. [Hierarchy](hierarchy.md#rank-with-gray-first) says which text takes which.

**Give the dark fill to one button.** `action` marks [the most likely action](https://developer.apple.com/design/human-interface-guidelines/buttons) in the view. With several of them, people [cannot tell which one comes next](https://design-system.service.gov.uk/components/button/). One is the default of this guide. A project may allow two in a view, but [only one in a toolbar](https://developer.apple.com/design/human-interface-guidelines/toolbars). If more than two are equally likely, [none of them is dark](https://fluent2.microsoft.design/components/web/react/core/button/usage).

<!-- pending: decision | two equally likely actions: both gray, or both dark -->

**Give one color one meaning.** [Do not use the same color](https://developer.apple.com/design/human-interface-guidelines/color) for different things. A color can mean something else in another country.

**Say it without color, too.** A state has a word, a symbol, an edge or a shape [in addition to its color](https://developer.apple.com/design/human-interface-guidelines/color). WCAG [requires](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) this for information that color carries.

**Measure on what lies underneath.** Contrast counts [between the text and the background](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) people see. `fill`, `hover` and `chosen` are see-through, so the same gray text is weaker on them than on the page. Where two of them overlap, measure the mixed color.

<!-- figure: roles | left: a storage settings page with five unrelated grays and two dark buttons; right: the same page with text, muted, one fill and one dark button | fewer grays with clear jobs are easier to read -->

## Choose a gray

The tables say what each role was made for. On Apple platforms, the system colors have roles of the same kind, such as [label, secondary label and separator](https://developer.apple.com/design/human-interface-guidelines/color). For text and symbols, take the first row that fits:

| It | Color |
| --- | --- |
| Lies on `action` | `on-action` |
| Reports an error or deletes something | `alert`, with words |
| Cannot be used now, and nobody needs to read it | `disabled` |
| Is what people look for or decide by, such as a name, a price or a size | `text` |
| Is read once or right after the name, such as the line below a title or the value of a setting | `muted` |
| Only adds to the line right above it, or is done | Step 15 |
| Is a symbol beside a word | See [Icons](icons.md) |

For areas and edges:

| You want to show | Use |
| --- | --- |
| Where a button, a field, a choice, a group, an entry or the passage being played ends | `fill` |
| That it is pressed, or that its content is open | `chosen` |
| A whole area that only serves the main one, such as a sidebar | `surface` |
| Something that floats over content, such as a menu or a field on a map | `floating`, because a see-through `fill` would let the content show |
| A division between rows or panes | `line` |
| A line that comes back many times and only guides the eye, at each hour of a time axis or between the facts of a comparison | Step 4, and `line` when people ask for more contrast. This is a decision of this guide |

- **A `fill` says where something ends.** It does not say that it can be pressed. Words, a familiar symbol or the place do. Where an edge is the only sign of a field or a button, WCAG [asks for 3:1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).
- **Add no gray ground without a reason.** A gray area has a job from the table. This is a decision of this guide. On a watch, [color a background only to communicate something](https://developer.apple.com/design/human-interface-guidelines/color).
- **`line` only separates.** Use a color [as it is meant](https://developer.apple.com/design/human-interface-guidelines/color): it is too faint to be the edge of a field or button.
- **Step 15 is the palest gray for reading.** In light and in dark mode, the next step toward the ground comes close to the [4.5:1](#contrast) that text needs, or falls below it on a gray area. This is a decision of this guide.
- **`disabled` is no quiet text.** WCAG lets only text of a part that [cannot be used](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) be this faint. A past date or someone else's name still has to be readable, so it takes step 15 or a darker gray, as the first table says.
- **Avoid a fill on a fill.** Show parts of a group with space and alignment, because [boxes in boxes](https://developer.apple.com/design/human-interface-guidelines/boxes) can make a screen busy. In the web files, a tag and the track of a segmented control still lie on the fill of their group.

**Good:** in a list of invoices, the number and the amount are `text`, and "Paid on March 3" below the number is step 15.

**Bad:** the amount is `muted` because the row looked calmer that way. People open this list to find an amount, and [pale text is easily missed](https://www.nngroup.com/articles/low-contrast/). Lower the date instead.

## Two palettes of gray

There are two palettes of gray: one with a faint blue, which this guide recommends, and a neutral one. **Choose one for the whole product, and never mix them.** This is a decision of this guide. Gray areas, lines, text and the dark button all come from [one gray scale](https://www.radix-ui.com/colors/docs/palette-composition/composing-a-palette). Look at a new area beside the grays that are already there, such as the sidebar. If one is neutral and the other bluish, correct the one that is not from the palette. A bar that the system draws [follows what lies behind it](#platform-considerations).

**Take eight for everyday use:** white, black and six of the steps, marked in the [table](#the-steps). They were chosen by what the grays of well-known systems are used for, not by even distances. Most of the roles above take their grays from them. Three do not: the third gray for text is step 15 in both modes, and in dark mode `control` is step 15 and `grip` step 12. Where a role fits, take the role. Take another of the twenty steps only where the six are too coarse, such as in a chart. The steps have numbers and no names, because a step can have more than one use.

**The numbers are not evenly far apart, but they should look it.** Near the ground, people tell small differences apart that they miss further away. So the steps follow [a curve of how bright people see a gray](https://pubmed.ncbi.nlm.nih.gov/1455722/) on a white or a black ground: close together at the ground, wider apart in the middle. That is why you never find a gray between two steps by taking the middle of their numbers, and why light and dark have steps of their own.

**The blue is strongest in the middle.** With the same blue everywhere, the light and the dark grays look bluish, but those between them look neutral. So it [grows toward the middle](https://www.radix-ui.com/colors) and [fades toward both ends](https://tailwindcss.com/docs/colors). How strong it is was chosen by eye, for light and dark apart. White and black stay without a hue in both palettes.

If you make a gray yourself, such as for a picture, take a step. If it has to be see-through, look at what people see on the ground: does it have the hue of the steps around it? [Web files in full](web-files.md#the-grays) says how to choose a palette on the web and what see-through grays need there.

## The dark button

Find it by finishing this sentence: *After reading this screen, most people press …* The dark fill belongs to that [most likely action](https://developer.apple.com/design/human-interface-guidelines/buttons).

| Screen | Dark |
| --- | --- |
| A product page | **Add to cart** |
| Three plans side by side, each with a button | [None of the three](https://fluent2.microsoft.design/components/web/react/core/button/usage). Later the one that continues |
| A player | Play or pause |
| A question before a deletion | [Not the deletion](https://developer.apple.com/design/human-interface-guidelines/buttons). It has `alert` words |
| A page behind an open sheet with its own dark button | Nothing. The button in the sheet has it |

- **It is what this screen is for, not what is possible on it.** On a list of what still needs somebody, **I’ll take it** is the job, and adding one more thing is rare. A dark bar for **Add** would be the first thing people see. Give a rare action a quiet button or a symbol at the top. Where people fill the list on this very screen, such as what to pack, adding is the job, and a dark round button may float over the list. If every row has its own button, the screen has no dark one. This is a decision of this guide.
- **Size does not replace it.** The [style, not the size](https://developer.apple.com/design/human-interface-guidelines/buttons), tells the preferred button from the others. Buttons of one size look like a set.
- **A checkbox or a switch that is on is dark, too,** and so are the person's own entries on [a time axis](arrangements.md#time-on-an-axis). This shows a state and does not count as an action. A checkmark or the place of the knob [says the same without color](https://developer.apple.com/design/human-interface-guidelines/toggles).
- **A dangerous action never gets it,** even when it is the likely one. People may press a prominent button [without reading it](https://developer.apple.com/design/human-interface-guidelines/buttons).
- **A button that cannot be used yet has no dark fill.** The web files show it with `fill` and `disabled`.

## Color with a meaning

**`alert` is for errors, deletions and what has already gone wrong,** such as a delivery that is late or failed. What may still go wrong, such as a likely delay, stays gray. The web files also draw the line of now on [a time axis](arrangements.md#time-on-an-axis) in it. This is a decision of this guide. Bright red is [best kept for warnings and errors](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/). A button that destroys data [is red](https://developer.apple.com/design/human-interface-guidelines/buttons), and so are [an error and its field](https://design-system.service.gov.uk/components/error-message/). A value outside its limits says so [in words](accessibility.md#put-every-fact-into-words-or-structure).

**Show a state as a tag.** If it helps people to know that something is overdue, likely late or failed, give it a [tag](https://design-system.service.gov.uk/components/tag/). It is [an adjective, never a button](https://design-system.service.gov.uk/components/tag/). Start with as few states as you need. Sometimes one is enough, because people understand what its absence means. It must [not look like a button](https://design-system.service.gov.uk/components/tag/), so it is lower than any: strong `caption` text on a small `chosen` fill, 24 px high. What has gone wrong has `alert` words on a faint fill of the same hue. In the web files these are `.tag` and `.tag.alert`. [Layout](layout.md#pairs-on-one-line) has its place in a row.

- **The ground has the hue of the words.** An ordinary tag has `text` on `chosen`. A warning has `alert` on a pale `alert`, because red words on gray look like two different signs. This is a decision of this guide.
- **It must not pass for a button.** [Three signs](controls.md#a-tag-is-not-a-button) tell them apart.
- **Measure the words on their ground.** They are small and strong, but not [large enough](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) for the lower limit, so they need 4.5:1. The web files mix 8% of `alert` into the ground of the screen. On white, 10% is already at the limit. If the words fall short, make the ground paler and never the words.
- **On a gray group, red on two grays is too faint.** So the ground of `.tag.alert` lies on the color of the screen, not on the gray of the group. If the screen itself is `surface`, even that falls short in light mode. Take the ordinary tag there and let its word say what failed.

<!-- pending: decision | the color of something that needs attention soon, such as an expiry or a value outside its limits, and from when. There is no token for it, and alert is kept for what has already gone wrong -->

**Success may be [green](https://design-system.service.gov.uk/components/notification-banner/), with a word.** The tokens have no green, so the project adds one with a value for both themes.

**Every other color has a job, too.** There are three:

1. It belongs to content, such as a photo, a cover, a flag or a company's icon. Then it keeps its own colors, and the controls around it stay plain. The same holds [for bars over colorful content](https://developer.apple.com/design/human-interface-guidelines/toolbars). [Never recolor](https://fluent2.microsoft.design/iconography) the icon of a product.
2. It tells people a state or a kind of thing. A few such colors are allowed, each with one meaning, a value for both themes and a [second sign](https://www.carbondesignsystem.com/building-blocks/core/patterns/status-indicators).
3. It is the color of the brand. Used too widely, it [loses its effect](https://developer.apple.com/design/human-interface-guidelines/branding), so keep it off most controls.

**In a chart, let the series people came for stand out.** Give it `text` or a color with a meaning, and the others `control`, because [neutral colors suit what matters less](https://atlassian.design/foundations/color/data-visualization-color). Tell series apart with [shapes or patterns, too](https://developer.apple.com/design/human-interface-guidelines/charts), and leave a gap between areas that touch.

**A bar that shows how full something is follows the same rule.** The filled part is `control`, the rest `fill`. The `progress` of the web files is dark, because it shows a running job. For how full something is, set its filled part to `control`. In a list, only the one that needs attention may be stronger: [its fill changes](https://developer.apple.com/design/human-interface-guidelines/gauges#macOS) when a value gets very low or very high. The number stands beside it in words, because nobody reads an amount from a bar. Give each kind a color only if one bar holds several of them. If each kind has a row, its name already tells them apart. This is a decision of this guide.

**Text on a picture** needs help, because the picture changes behind it. Give the words [a layer of their own or a shadow](https://developer.apple.com/design/human-interface-guidelines/image-views), or [darken or blur the picture](https://www.nngroup.com/articles/text-over-images/) behind them. Check that the words [contrast with the picture](https://developer.apple.com/design/human-interface-guidelines/image-views).

## Dark mode

Dark mode is the same set of roles with other values, [not an inversion](https://developer.apple.com/design/human-interface-guidelines/dark-mode).

- **Follow the system.** Offer [no setting of your own](https://developer.apple.com/design/human-interface-guidelines/dark-mode) for light and dark. Only something like a film viewer may stay dark at all times. For that, set `data-design-theme="dark"` on the page or the region.
- **Nearer is lighter.** `surface` and `floating` are lighter than `canvas`, because in the dark [what lies higher is lighter](https://developer.apple.com/design/human-interface-guidelines/dark-mode). The two have the same value in dark mode, so where something floats over a `surface`, its shadow and its edge set it apart.
- **The dark button becomes the lightest area.** There is still only one.
- **Check the small text again.** Contrast is weakest on a gray area in a sheet. Test it with [more contrast and less transparency](https://developer.apple.com/design/human-interface-guidelines/dark-mode), each alone and both together.
- **Darken a picture with a white background slightly,** so that it [does not glow](https://developer.apple.com/design/human-interface-guidelines/dark-mode). A logo or a drawing may need a version for each mode.

## Contrast

Text needs 4.5:1, or 3:1 from 24 px. Symbols people need, required edges and focus rings need 3:1. These are requirements of WCAG 2.2 for [text](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) and for [everything else](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html), and 2.99 fails. The tokens meet them on `canvas`, `surface` and `floating`. `text` and `muted` also meet them on `fill` and `chosen`. Step 15 does on a `fill` that lies on the page, but not on `chosen` or on a gray area in a dark sheet. There, take `muted`. `alert` is too weak on `chosen`, so a deletion keeps `fill` while it is pressed.

Passing is not yet comfortable. With colors of your own, [aim for 7:1](https://developer.apple.com/design/human-interface-guidelines/dark-mode), above all in small text. Step 15 stays below that, so long or important small text takes `muted` or `text`.

When people ask for more contrast, `muted`, step 15 in text and `control` turn into `text` and `line` gets darker. [Such a set is needed](https://developer.apple.com/design/human-interface-guidelines/accessibility) where the normal colors are weaker. It works only for colors that come from the tokens.

Look at the screen [in bright and in dim light](https://developer.apple.com/design/human-interface-guidelines/color) and on more than one device. Outside, colors look darker and duller.

<!-- figure: contrast | left: a message list with the sender in muted and the preview in disabled; right: sender in text, preview in step 15, both again in dark | quiet text stays readable in both themes -->

## Platform considerations

- **iOS, iPadOS, macOS.** What the system draws keeps the system's colors. What your app draws takes the grays of its palette. The system has grays of its own, and beside yours they would be a second palette. This is a decision of this guide. The platform prefers [system colors where possible](https://developer.apple.com/design/human-interface-guidelines/color), because they adapt by themselves. Yours do not, so give each gray its values for light, for dark and for more contrast. Make each gray a [color set](https://developer.apple.com/documentation/uikit/supporting-dark-mode-in-your-interface). The see-through ones have [a second form for gray grounds](../DESIGN.md#tokens). The last column of the [table](#specifications) has three kinds of entries. If it names a color or style of the system, as for `canvas` and `text`, use that. If it says *built into*, the system draws it, so take the token only for a part you draw yourself. If it says *the gray of your palette*, take the token and not the system color named there. A system list keeps its own lines. Never copy the values of system colors into the code, and never use a system color [for another purpose](https://developer.apple.com/design/human-interface-guidelines/color).
- **Do not paint the system's bars gray.** By default, Liquid Glass [has no color of its own](https://developer.apple.com/design/human-interface-guidelines/color) and takes on the colors directly behind it. So its hue comes from your screen. Lay no strip of color behind a bar to tint it: under controls belongs a [scroll edge effect instead of a background](https://developer.apple.com/design/human-interface-guidelines/layout). To mark the main action on it, color [its background](https://developer.apple.com/design/human-interface-guidelines/color), not its symbol or words.
- **On the Mac,** people may have chosen [their own accent color](https://developer.apple.com/design/human-interface-guidelines/color). Leave it. [Desktop](desktop.md#the-accent-color) says how to set yours beside it.
- **Web.** The web files replace the blue of the browser in focus rings and checkboxes. A link in a sentence keeps its underline and takes the color of the text. Without the underline, only color would tell it from the text, which [fails WCAG](https://www.w3.org/WAI/WCAG22/Techniques/failures/F73).

## Specifications

{{table color}}

### The steps

Light counts from white, dark from black.

{{table gray}}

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
