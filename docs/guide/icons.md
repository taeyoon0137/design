# Icons

Icons help users identify actions, categories and states faster than text alone.

Choose [simple, familiar](https://developer.apple.com/design/human-interface-guidelines/icons) icons. Users may [interpret the same drawing differently](https://www.nngroup.com/articles/icon-usability/), and too many icons [clutter the interface](https://atlassian.design/foundations/iconography). Decide whether an icon is needed, then choose its set, size, color, alignment and name.

This chapter covers interface icons, also called *symbols*. App icons have [separate guidelines](https://developer.apple.com/design/human-interface-guidelines/app-icons). Logos [retain their original form](https://developer.apple.com/design/human-interface-guidelines/right-to-left). Terms in `code` denote [Color](color.md#specifications) roles.

## Best practices

**Use symbols only when they help recognition.** In menus, [reserve them](https://developer.apple.com/design/human-interface-guidelines/menus) for common actions, destinations and items. Omit [unnecessary symbols](https://atlassian.design/foundations/iconography) throughout the interface. A familiar symbol can replace [the label for a common action](https://github.com/Shopify/polaris/blob/main/polaris.shopify.com/content/design/icons/using-icons.mdx).

**Give the label visual priority.** Symbols often draw attention first. Soften the icon color by several steps to balance it with the label. Lighten grays and retain the hue of [meaningful colors](color.md#best-practices) at lower intensity.

**Keep size independent of rank.** Adjust size only to balance symbols with one another and with text. Reduce emphasis through color.

**Prefer filled symbols**, including status indicators at the ends of rows. Use an outline for the alternate state when two variants distinguish states, as in tab bars. Prefer fills in soft colors because thin strokes may [appear fainter than specified](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html). An outline can also [accompany text](https://developer.apple.com/design/human-interface-guidelines/sf-symbols). A fill adds emphasis.

**Use a consistent icon set.** Match [size, detail, stroke width and perspective](https://developer.apple.com/design/human-interface-guidelines/icons) even when combining custom and system symbols. These attributes often differ across sets. If a symbol is missing, [a short label may be clearer](https://developer.apple.com/design/human-interface-guidelines/buttons).

**Consider both appearance and meaning.** Choose the clearest, least crowded drawing among accurate alternatives. Excess detail can make small symbols [confusing or unreadable](https://developer.apple.com/design/human-interface-guidelines/icons).

**Never use sparkles, even for AI features.** In one study, 107 participants [interpreted the symbol differently](https://www.nngroup.com/articles/ai-sparkles-icon-problem/). Name the result with labels such as **Summarize** or **Translate to Korean**.

## Decide whether you need one

Hide labels and ask users to identify each action. Hesitation suggests an [unfamiliar symbol](https://www.nngroup.com/articles/icon-usability/). Add a label or use text alone.

| Place | Use | Why |
| --- | --- | --- |
| A familiar action in a bar or at the end of a row, such as close, back, search, share or copy | A symbol alone, with a [name](#give-it-a-name) | In bars, [simple, known symbols](https://developer.apple.com/design/human-interface-guidelines/toolbars) are preferred, and [common actions](https://developer.apple.com/design/human-interface-guidelines/icons#Standard-icons) have such symbols elsewhere, too |
| An action no symbol shows well, such as **Edit** | A word | People should [not have to guess](https://developer.apple.com/design/human-interface-guidelines/toolbars) |
| A tab bar | A symbol and a word | The word [says what the tab holds](https://developer.apple.com/design/human-interface-guidelines/tab-bars) |
| Several tools side by side, as in a photo editor | A symbol above a short word | [A menu](https://developer.apple.com/design/human-interface-guidelines/menus) can begin with such a row |
| The main button | A word that starts with a verb, such as **Delete 3 files** | A short label can be [clearer than a symbol](https://developer.apple.com/design/human-interface-guidelines/buttons) |
| Rows of different kinds: places, folders, areas of an app | A [familiar symbol](https://developer.apple.com/design/human-interface-guidelines/sidebars) before the word | It helps people [find a row faster](https://developer.apple.com/design/human-interface-guidelines/menus) |
| Rows of one kind: people, messages, songs | None, or the picture of the item | The same symbol in every row [adds nothing](https://github.com/Shopify/polaris/blob/main/polaris.shopify.com/content/design/icons/using-icons.mdx) |
| A state | A word. A symbol may stand beside it | [Plain text](https://www.carbondesignsystem.com/building-blocks/core/patterns/status-indicators) is enough when no immediate action is needed |

**In a menu group, use identifying symbols for [every item or none](https://developer.apple.com/design/human-interface-guidelines/menus).** Omit them if no clear set fits. State and [warning](hierarchy.md#emphasize-rarely) icons appear only where applicable.

<!-- figure: icons-need | Left: a list of six messages, each with the same envelope before it. Right: the same list without them. Shows that nothing is lost and the names gain the space -->

## Choose the set and the drawing

1. **On Apple platforms,** take [SF Symbols wherever possible](https://developer.apple.com/design/human-interface-guidelines/dark-mode), with `.symbolVariant(.fill)`. For common actions, use the symbols [Apple lists](https://developer.apple.com/design/human-interface-guidelines/icons#Standard-icons). Their [license](https://www.apple.com/legal/sla/docs/xcode.pdf) covers apps for Apple's systems, so keep them out of websites, and out of app icons and logos everywhere.
2. **On the web,** take [an open set that has a filled form](https://github.com/phosphor-icons/core) of the symbols you use. If the project already has a set, [keep to it](https://atlassian.design/foundations/iconography).
3. **Sort each symbol: thing or mark.** A *thing* encloses an area, such as a house, a bell or a folder. A *mark* has none, such as a cross, a check, a plus or an arrow. Things are filled, marks are strokes. A filled form fills only [the areas inside a shape](https://developer.apple.com/design/human-interface-guidelines/sf-symbols).
4. **Open the file before you use it.** In [some sets](https://github.com/phosphor-icons/core/tree/main/assets/fill), the filled forms of cross, check, plus and three dots are squares with the mark cut out. Take those marks from the bold form of the set, and things from the filled form.
5. **Paste the file as it is,** add `class="symbol"` from `controls.css` and ship the license of the set. A [vector file](https://developer.apple.com/design/human-interface-guidelines/icons) stays sharp at every size.

**Keep outlines when the set or project uses them exclusively.** Reduce color intensity less than for filled symbols. Avoid very thin strokes, which can [appear fainter than specified](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).

### Companies and agents

**Identify each agent with its provider’s icon.**

- Use the icon the company publishes and [keep its original form](https://developer.apple.com/design/human-interface-guidelines/right-to-left). Do not redraw it, and [never change its colors](https://fluent2.microsoft.design/iconography).
- Without the file, write the name. A short label [can be clearer than a symbol](https://developer.apple.com/design/human-interface-guidelines/buttons).

## Balance the size

Internal padding varies by set, so a single size cannot suit every symbol.

1. Start with a square of {{size.symbol}}.
2. Put your symbols beside real text, at real size. Do all of them look too large or too small? Change `--design-size-symbol` once, because all symbols of a product need [a consistent size](https://developer.apple.com/design/human-interface-guidelines/icons).
3. Adjust only symbols that stand out. Heavier and lighter drawings may need [slightly different sizes](https://developer.apple.com/design/human-interface-guidelines/icons) for visual balance.

On Apple platforms, apply the label’s text style to its symbol. This matches [text weight](https://developer.apple.com/design/human-interface-guidelines/sf-symbols) and alignment and [scales the symbol with the text](https://developer.apple.com/design/human-interface-guidelines/typography). On the web, scale meaningful symbols with text too.

## Lower the color

There are two ways to bring a symbol into balance with its word. Use one of them in the whole product, because the symbols of an app share [one line width and level of detail](https://developer.apple.com/design/human-interface-guidelines/icons):

- **Filled, and several steps lighter.** This is the default.
- **Outlined, and one step lighter.**

Then take the first row that fits. Apart from the second row, the table says how the web files color a symbol:

| The symbol | Color |
| --- | --- |
| Is the icon of a company | Its own |
| Has a color with a [job](color.md#best-practices), such as telling kinds apart | That color, soft enough that the name is read first |
| Is in something pressed or off, in a row under the pointer, on `action`, or in a button that deletes | The color of its text |
| Shows a status without a word | `text`, `muted` if no action is required, or `alert` for an error |
| Is alone in a button | `text`, or `muted` if it should stay back, such as the cross of a sheet |
| Helps the text of something that stays chosen or open | `muted` |
| Helps the text beside it, filled | `control` |
| Helps the text beside it, a stroke | `muted` |

- **`control` is the limit.** A symbol people need has a [contrast of 3:1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html), and `control` keeps it wherever this table uses it. Only something that cannot be used may be fainter.
- **The symbol of a chosen or open row is one step darker** in the web files, because the fill below it takes contrast away.
- **Take the color from a token.** Only then does it follow the [setting for more contrast](https://developer.apple.com/design/human-interface-guidelines/accessibility).
- **If symbols have colors of their own, each color [has a purpose](https://developer.apple.com/design/human-interface-guidelines/sidebars),** such as telling one kind of thing from another. Give each kind [a drawing of its own as well](https://www.nngroup.com/articles/visual-indicators-differentiators/).
- **Soften a color before you remove it.** If a softer tone is not enough, color a smaller part of the symbol.
- **Over a photo, a symbol needs the same contrast.** Below clear Liquid Glass on a bright picture, [add a dark layer](https://developer.apple.com/design/human-interface-guidelines/materials).

<!-- figure: icons-color | One settings row three times at real size: a filled bell in text, in muted and in control, beside the same word. Shows at which step the word is read before the bell -->

### Show a state without the fill

Often [the filled form marks what is selected](https://developer.apple.com/design/human-interface-guidelines/sf-symbols). Where everything is filled, that sign is gone. The difference still has to be [obvious](https://developer.apple.com/design/human-interface-guidelines/toggles):

| State | Do | Do not |
| --- | --- | --- |
| Chosen, open or on | The sign of [its state](controls.md#specifications), such as a fill or a checkmark | [Only another color](https://developer.apple.com/design/human-interface-guidelines/toggles) |
| Saved or liked | The outline of the same symbol for "not yet", [the filled form](https://developer.apple.com/design/human-interface-guidelines/sf-symbols) for "yes" | The same form in another gray |

## Line it up

- **In rows, all symbols stand in a column of one width.** Then all names start on one line and are [easier to scan](https://developer.apple.com/design/human-interface-guidelines/layout). The lists of the web files do this.
- **In the web files, the button beside a title** has the drawn edge of its symbol, not its own edge, on the line of the text.
- **Center it on the text,** [not on the baseline](https://www.carbondesignsystem.com/building-blocks/foundations/icons/guidelines). SF Symbols [line up with the text](https://developer.apple.com/design/human-interface-guidelines/sf-symbols) by themselves.
- **Move an uneven drawing to its visual center.** A play triangle or a download arrow can look off when its box is centered. A [very small shift](https://developer.apple.com/design/human-interface-guidelines/icons) is enough.
- **Mirror Back and Forward arrows** in right-to-left languages. [Preserve the orientation](https://developer.apple.com/design/human-interface-guidelines/right-to-left) of clocks, checkmarks and logos.

<!-- figure: icons-line | Left: four rows whose symbols are as wide as their drawings, so the names start at four places. Right: the same rows with one column. Shows the shared starting line -->

## Give it a name

- **A symbol alone has a [name that a screen reader speaks](https://developer.apple.com/design/human-interface-guidelines/icons).** A symbol beside a word that says the same is [hidden from it](https://www.w3.org/WAI/tutorials/images/decorative/). [Accessibility](accessibility.md#name-what-people-hear) says how to write it.
- **A symbol alone has a [tooltip](https://developer.apple.com/design/human-interface-guidelines/buttons) where there is a pointer.** A finger [gets none](https://www.nngroup.com/articles/tooltip-guidelines/). If people on a phone would need the tooltip, use a word.
- **One action has one symbol in the whole product.** Show common actions [the same way in every menu](https://developer.apple.com/design/human-interface-guidelines/menus). WCAG asks that people can [recognize the same function](https://www.w3.org/WAI/WCAG22/Understanding/consistent-identification.html) across the pages of a site. If one symbol stands for two things, [their names differ](https://www.w3.org/WAI/WCAG22/Understanding/consistent-identification.html).

## Platform considerations

**iOS and iPadOS.** A tab bar takes [the filled form](https://developer.apple.com/design/human-interface-guidelines/sf-symbols) by itself, and a toolbar the outline. Leave both. In a toolbar, use the system's [Back and Close](https://developer.apple.com/design/human-interface-guidelines/toolbars), and add no border to a symbol.

**macOS.** The symbols of a sidebar take [the accent color](https://developer.apple.com/design/human-interface-guidelines/sidebars) people chose. Leave it. [Desktop](desktop.md#the-sidebar) says when one symbol may have a color of its own.

**Web.** Paste symbols into the page as [vector drawings](https://developer.apple.com/design/human-interface-guidelines/icons), as the web files do.

## Specifications

| What | Value |
| --- | --- |
| Square of a symbol | {{size.symbol}}, as a start |
| Gray beside a word, if its color has no job | `control` filled, `muted` as a stroke |

The area that can be pressed is larger than the symbol: see [Layout](layout.md#platform-considerations). [Color](color.md#contrast) has the values of the roles and the contrast they need.

## Check

- Does every symbol [help people](#best-practices), or is it needless?
- Do people name each symbol that stands alone without thinking?
- In each row, do you read the word before the symbol, in light and in dark?
- With all symbols in one line, do they look like one set?
- Do all names in a list start on one line?
- Does every color that told kinds apart before still do so?
- In a gray picture, can you tell what is chosen or on?
- Does every symbol alone have a name that says what happens?
- Is every agent shown by the icon of its provider, or by its name in words?

## Related

[Hierarchy](hierarchy.md), [Color](color.md), [Controls](controls.md), [Accessibility](accessibility.md) and Apple's [Icons](https://developer.apple.com/design/human-interface-guidelines/icons) and [SF Symbols](https://developer.apple.com/design/human-interface-guidelines/sf-symbols).
