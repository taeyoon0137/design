# Icons

An icon helps people recognize an action, a kind of thing or a state sooner than its word would.

A good icon is [simple and familiar](https://developer.apple.com/design/human-interface-guidelines/icons). Most drawings, though, [mean different things to different people](https://www.nngroup.com/articles/icon-usability/), and too many of them [clutter and confuse](https://atlassian.design/foundations/iconography). The chapter goes from the need to the set, the size, the color, the line and the name.

This chapter is about the small drawings inside the interface, called *symbols*. An app icon follows [rules of its own](https://developer.apple.com/design/human-interface-guidelines/app-icons), and a logo [keeps its original form](https://developer.apple.com/design/human-interface-guidelines/right-to-left). Words in `code` are roles from [Color](color.md#specifications).

## Best practices

**Use a symbol where it helps, and leave it out where it does not.** In menus, use symbols [sparingly and with a purpose](https://developer.apple.com/design/human-interface-guidelines/menus): for the most common actions, places and things. Leave out [needless ones](https://atlassian.design/foundations/iconography) everywhere. Sparingly does not mean never: a symbol people know may replace [a common action in words](https://github.com/Shopify/polaris/blob/main/polaris.shopify.com/content/design/icons/using-icons.mdx).

**Let the word be read first.** A symbol draws more attention than the word beside it. Lower its color by several steps until the two are in balance: a gray gets lighter, and a color with a [job](color.md#best-practices) gets softer but stays. This is a decision of this guide.

**Never use size to show rank.** Size only makes symbols look even beside each other and beside the text. If one is too loud, soften its color. This is a decision of this guide.

**Use filled symbols first.** This is a decision of this guide. It holds for the status marks at the end of a row too. An outline has one job: where two forms of a symbol tell two states apart, as in a tab bar, it is the other state. In a soft color, a filled symbol is the better choice, because a thin line can [look fainter than the color you gave it](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html). An outline may also [stand beside text](https://developer.apple.com/design/human-interface-guidelines/sf-symbols), and a fill gives a symbol more emphasis.

**Let all symbols look like one set.** All symbols of a product share [size, detail, line width and perspective](https://developer.apple.com/design/human-interface-guidelines/icons), also where you mix your own with those of the system. Two sets often differ in these. If a symbol is missing, [a short label can be clearer](https://developer.apple.com/design/human-interface-guidelines/buttons).

**Choose a drawing for its looks as well as its meaning.** Of the drawings that say the right thing, take one that looks good and is not dense. This is a decision of this guide. Too many details can make a small one [confusing or unreadable](https://developer.apple.com/design/human-interface-guidelines/icons).

**Never use sparkles,** also not for AI. This is a decision of this guide. In a study, 107 people read this symbol [in many different ways](https://www.nngroup.com/articles/ai-sparkles-icon-problem/). Name the result instead: **Summarize**, **Translate to Korean**.

## Decide whether you need one

Cover the words and ask people what each symbol does. If they have to think, it is [not a familiar one](https://www.nngroup.com/articles/icon-usability/). Then add the word or use only the word.

| Place | Use | Why |
| --- | --- | --- |
| A familiar action in a bar or at the end of a row, such as close, back, search, share or copy | A symbol alone, with a [name](#give-it-a-name) | In bars, [simple, known symbols](https://developer.apple.com/design/human-interface-guidelines/toolbars) are preferred, and [common actions](https://developer.apple.com/design/human-interface-guidelines/icons#Standard-icons) have such symbols elsewhere, too |
| An action no symbol shows well, such as **Edit** | A word | People should [not have to guess](https://developer.apple.com/design/human-interface-guidelines/toolbars) |
| A tab bar | A symbol and a word | The word [says what the tab holds](https://developer.apple.com/design/human-interface-guidelines/tab-bars) |
| Several tools side by side, as in a photo editor | A symbol above a short word | [A menu](https://developer.apple.com/design/human-interface-guidelines/menus) can begin with such a row |
| The main button | A word that starts with a verb, such as **Delete 3 files** | A short label can be [clearer than a symbol](https://developer.apple.com/design/human-interface-guidelines/buttons) |
| Rows of different kinds: places, folders, areas of an app | A [familiar symbol](https://developer.apple.com/design/human-interface-guidelines/sidebars) before the word | It helps people [find a row faster](https://developer.apple.com/design/human-interface-guidelines/menus) |
| Rows of one kind: people, messages, songs | None, or the picture of the thing itself | The same symbol in every row [adds nothing](https://github.com/Shopify/polaris/blob/main/polaris.shopify.com/content/design/icons/using-icons.mdx) |
| A state | A word. A symbol may stand beside it | [Plain text](https://www.carbondesignsystem.com/building-blocks/core/patterns/status-indicators) is enough where nobody has to act at once |

**In a menu, [all items of a group have a symbol or none has](https://developer.apple.com/design/human-interface-guidelines/menus).** Where none clearly fits, use none. This is about symbols that name the items. A symbol for a state or [a warning](hierarchy.md#emphasize-rarely) stands only where it applies.

<!-- figure: icons-need | Left: a list of six messages, each with the same envelope before it. Right: the same list without them. Shows that nothing is lost and the names gain the space -->

## Choose the set and the drawing

1. **On Apple platforms,** take [SF Symbols wherever possible](https://developer.apple.com/design/human-interface-guidelines/dark-mode), with `.symbolVariant(.fill)`. For common actions, use the symbols [Apple lists](https://developer.apple.com/design/human-interface-guidelines/icons#Standard-icons). Their [license](https://www.apple.com/legal/sla/docs/xcode.pdf) covers apps for Apple's systems, so keep them out of websites, and out of app icons and logos everywhere.
2. **On the web,** take [an open set that has a filled form](https://github.com/phosphor-icons/core) of the symbols you use. If the project already has a set, [keep to it](https://atlassian.design/foundations/iconography).
3. **Sort each symbol: thing or mark.** A *thing* encloses an area, such as a house, a bell or a folder. A *mark* has none, such as a cross, a check, a plus or an arrow. Things are filled, marks are strokes. A filled form fills only [the areas inside a shape](https://developer.apple.com/design/human-interface-guidelines/sf-symbols).
4. **Open the file before you use it.** In [some sets](https://github.com/phosphor-icons/core/tree/main/assets/fill), the filled forms of cross, check, plus and three dots are squares with the mark cut out. Take those marks from the bold form of the set, and things from the filled form.
5. **Paste the file as it is,** add `class="symbol"` from `controls.css` and ship the license of the set. A [vector file](https://developer.apple.com/design/human-interface-guidelines/icons) stays sharp at every size.

**If a set has only outlines,** or the project uses them everywhere, stay with outlines and lower their color less. Avoid very thin lines, because they can [look fainter than their color](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).

### Companies and agents

**Show an agent by the icon of the company that provides it.** This is a decision of this guide.

- Use the icon the company publishes and [keep its original form](https://developer.apple.com/design/human-interface-guidelines/right-to-left). Do not redraw it, and [never change its colors](https://fluent2.microsoft.design/iconography).
- Without the file, write the name. A short label [can be clearer than a symbol](https://developer.apple.com/design/human-interface-guidelines/buttons).

## Balance the size

Every set draws its symbols with its own empty space, so no number fits all of them.

1. Start with a square of {{size.symbol}}. This is a decision of this guide.
2. Put your symbols beside real text, at real size. Do all of them look too large or too small? Change `--design-size-symbol` once, because all symbols of a product need [a consistent size](https://developer.apple.com/design/human-interface-guidelines/icons).
3. Does a single one stand out? Correct only that one. Heavy and light drawings may need [slightly different sizes](https://developer.apple.com/design/human-interface-guidelines/icons) to look the same.

On Apple platforms, give the symbol the text style of its word. It then takes [the weight of the text](https://developer.apple.com/design/human-interface-guidelines/sf-symbols), lines up with it and [grows with it](https://developer.apple.com/design/human-interface-guidelines/typography). On the web, let symbols that carry meaning grow with the text, too.

## Lower the color

There are two ways to bring a symbol into balance with its word. They are a decision of this guide. Use one of them in the whole product, because the symbols of an app share [one line width and level of detail](https://developer.apple.com/design/human-interface-guidelines/icons):

- **Filled, and several steps lighter.** This is the default.
- **Outlined, and one step lighter.**

Then take the first row that fits. Apart from the second row, the table says how the web files color a symbol:

| The symbol | Color |
| --- | --- |
| Is the icon of a company | Its own |
| Has a color with a [job](color.md#best-practices), such as telling kinds apart | That color, soft enough that the name is read first |
| Is in something pressed or off, in a row under the pointer, on `action`, or in a button that deletes | The color of its text |
| Shows a status without a word | `text`, `muted` if nobody has to act on it, or `alert` for an error |
| Is alone in a button | `text`, or `muted` if it should stay back, such as the cross of a sheet |
| Helps the text of something that stays chosen or open | `muted` |
| Helps the text beside it, filled | `control` |
| Helps the text beside it, a stroke | `muted` |

- **`control` is the limit.** A symbol people need has a [contrast of 3:1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html), and `control` keeps it wherever this table uses it. Only something that cannot be used may be fainter.
- **The symbol of a chosen or open row is one step darker** in the web files, because the fill below it takes contrast away.
- **Take the color from a token.** Only then does it follow the [setting for more contrast](https://developer.apple.com/design/human-interface-guidelines/accessibility).
- **If symbols have colors of their own, each color [has a purpose](https://developer.apple.com/design/human-interface-guidelines/sidebars),** such as telling one kind of thing from another. Give each kind [a drawing of its own as well](https://www.nngroup.com/articles/visual-indicators-differentiators/).
- **Soften a color before you remove it.** If a softer tone is not enough, color a smaller part of the symbol. This is a decision of this guide.
- **Over a photo, a symbol needs the same contrast.** Below clear Liquid Glass on a bright picture, [add a dark layer](https://developer.apple.com/design/human-interface-guidelines/materials).

<!-- figure: icons-color | One settings row three times at real size: a filled bell in text, in muted and in control, beside the same word. Shows at which step the word is read before the bell. In light and in dark -->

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
- **Turn arrows for back and forward around** in languages that run from right to left. Clocks, checkmarks and logos [stay as they are](https://developer.apple.com/design/human-interface-guidelines/right-to-left).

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
