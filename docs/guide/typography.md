# Typography

Set type size, weight and line height according to how users read each text.

A small, consistent set of roles makes titles, rows and hints instantly recognizable. On Apple platforms, these roles are called [text styles](https://developer.apple.com/design/human-interface-guidelines/typography).

See [Hierarchy](hierarchy.md) for ranking text. This chapter covers each role’s appearance and use.

## Best practices

**Choose a type role instead of specifying a size.** A role [combines size, weight and line height](https://developer.apple.com/design/human-interface-guidelines/typography). These values adapt together to touch, mouse and user text settings. Use `font: var(--design-type-body)` on the web for the body role. In native apps, use the text style in the last column of the [table](#specifications).

**Reserve the largest type for the most important text.** [Two or three sizes](https://www.nngroup.com/articles/principles-visual-design/) usually suffice per screen. Keep [each line](hierarchy.md#give-each-rank-its-look) at one size, including numbers and their units.

**Match line height to reading conditions.** [Increase line spacing](https://developer.apple.com/design/human-interface-guidelines/typography) in wide columns and long passages so readers can follow lines. Reduce it where height is limited, as in list rows.

**Keep default letter spacing.** System fonts [adjust spacing by size](https://developer.apple.com/design/human-interface-guidelines/typography), and optimal values [vary by typeface](https://developer.mozilla.org/en-US/docs/Web/CSS/letter-spacing). Generally leave `letter-spacing`, `tracking` and `kerning` unset.

**Allow text to scale and wrap.** Support [twice the original size](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html) and [longer translations](https://www.w3.org/International/articles/article-text-size) by letting rows [grow with the text](https://developer.apple.com/design/human-interface-guidelines/layout).

**When text grows, let what matters grow first.** People who choose a larger size want to read the content, [not every word on the screen](https://developer.apple.com/design/human-interface-guidelines/typography) at that size. Keep the ranks as they are at every size, and enlarge symbols that carry meaning with their text. A title or a symbol in a bar may stop growing, because a larger bar [takes the room from the content](https://developer.apple.com/documentation/swiftui/view/accessibilityshowslargecontentviewer%28%29). Wherever you stop it, let people hold it to see it large, in SwiftUI with `accessibilityShowsLargeContentViewer`. That never replaces growing text, so a list, a question and an answer always grow. At the largest sizes, a field at the bottom grows by fewer lines, so that what people answer stays in sight.

**Use Apple system fonts where available.** Fall back to Pretendard only when they are unavailable. See [Typeface](#typeface) for the rationale and fallback order.

## Typeface

**The typeface is the system font of Apple platforms:** SF Pro for Latin letters and digits, Apple SD Gothic Neo for Korean. Both are neutral and drawn with great care. In a native app you get them by naming no font. Do [not embed](https://developer.apple.com/design/human-interface-guidelines/typography) them. This guide gets by with one. Too many [hide the hierarchy](https://developer.apple.com/design/human-interface-guidelines/typography).

**Pretendard stands in for them.** Other operating systems do not offer these fonts, so there [Pretendard](https://github.com/orioncactus/pretendard) takes their place. That is its only role. It is not the typeface of this guide, not a brand font and not a choice beside the system font. Never put it first, and never use it on an Apple device for its look.

On the web, `--design-font-family` already holds the order. Name no font anywhere else, apart from the [monospaced one](#choose-the-role) for code.

```css
-apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Pretendard JP", Pretendard, sans-serif
```

- **Keep all three Apple names.** `-apple-system` is WebKit's name for [the platform's font](https://webkit.org/blog/3709/using-the-system-font-in-web-content/), and other browsers go on to the next one. In a test with Chrome on a Mac, the first name was not known, and without the third Korean appeared in Pretendard.
- **Leave out `system-ui`.** It names the [interface font of whatever system](https://developer.mozilla.org/en-US/docs/Web/CSS/font-family) the page runs on, so elsewhere it would come before Pretendard.
- **The font files are not part of this package.** Without them the browser takes the generic name at the end, which is [what it is for](https://developer.mozilla.org/en-US/docs/Web/CSS/font-family). A product that wants Pretendard there loads it as [its project page](https://github.com/orioncactus/pretendard) describes.
- **To see which one you got,** look at the top of `ㅊ`. A level stroke is Apple SD Gothic Neo, an upright one is Pretendard. Pictures in this guide show the Apple fonts.

## Choose the role

For titles, key numbers and field or value labels, [choose the role by rank](hierarchy.md#give-each-rank-its-look). For other text, use the first applicable row.

| The text | Role |
| --- | --- |
| Is part of several paragraphs that people read in a row, on a [reading screen](layout.md#working-or-reading) | `read` |
| Stands on a time axis, where an entry [cannot grow with its words](arrangements.md#time-on-an-axis), or only adds to a line or a picture, also as a sentence below the name of a setting | `caption` |
| Is a sentence, or can run over more than two lines | `body` |
| Is anything else: a row, a button, what people type | `label` |

- **For web body text, use 14 CSS px on desktop and 16 CSS px on mobile.** Check ordinary paragraphs at the default zoom. Keep the separate reading size for articles and conversations.
- **`read` is one size for touch and for a mouse, {{type-size.read}},** with more air than `body`. Text to read needs [at least 16 px](https://designsystem.digital.gov/components/typography/), and more line height the longer it is.
- **`label` and `body` have the same size** and differ only in line height. From three lines on, [avoid close lines](https://developer.apple.com/design/human-interface-guidelines/typography), so a longer text is a `body`.
- **`caption` is for what only adds.** [Larger text is noticed first](https://www.nngroup.com/articles/principles-visual-design/), so the smallest role suits what matters less. [A warning](hierarchy.md#emphasize-rarely) beside a `caption` is an exception, and so is the text on a time axis. An entry is only as long as it lasts, so a smaller role lets more of its words fit. It matters as much as other content and keeps the color `text`.
- **`caption` is the smallest role.** In an app, use [no less than 11 points on iOS and 10 on the Mac](https://developer.apple.com/design/human-interface-guidelines/typography).

Set code, commands and keys in the platform’s [monospaced font](#set-code-a-little-smaller). Keep the surrounding text role.

### Set code a little smaller

**Set a monospaced font a little smaller than the text around it.** At the same size, it looks larger and takes the attention from the words. Fonts are not equally large at one size, and where two are mixed, [one can look much larger](https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/visually-stable-mixed-fonts) than the other. Others do the same: GitHub sets code inside a line at [93%](https://github.com/primer/primitives/blob/main/src/tokens/functional/typography/typography.json5) and in its documents at [85%](https://github.com/primer/css/blob/main/src/markdown/code.scss).

**Determine size by measuring both fonts.**

1. Set the same words in both fonts at the same size, and compare how high an `x` is and how long the line is.
2. Work out at which size each of the two would match. The smaller result is the lower limit, 100% the upper one.
3. Take the middle, and judge it by eye. In a sentence, a word of code must neither stand out nor look like a note.

Our measurements of Apple fonts found equal lowercase heights. Fixed character widths made monospaced lines about a fifth longer. Matching height suggests 100% and matching width just over 80%, so code uses **90%** of the surrounding size. The web files set `.9em` on `code`, `kbd`, `samp` and `pre`. Measure again if the code font changes.

- **This keeps the rule of [one size on a line](hierarchy.md#give-each-rank-its-look).** The correction makes the two fonts look alike. It gives no rank.
- **Count it once.** `code` inside `pre` takes the size of the `pre`, otherwise it shrinks twice.
- **Stay above the smallest size of the platform.** In an app, that is [11 points on iOS and 10 on the Mac](https://developer.apple.com/design/human-interface-guidelines/typography).
- **Keep the line height of the role,** so that a line with code is as high as the others.

## Weight

There are three weights for general use. Regular is for content, strong ({{font.weight.strong}}) for the [few things that may stand out](hierarchy.md#emphasize-rarely), bold ({{font.weight.bold}}) only for `title`. A fourth, medium (500), has one use, the [quiet title of a group](hierarchy.md#choose-the-title-of-a-group), and no token: write `font-weight: 500`, in SwiftUI `.fontWeight(.medium)`. Used [sparingly](https://atlassian.design/foundations/typography), a heavier weight keeps its effect and can [add a level](https://developer.apple.com/design/human-interface-guidelines/typography).

**Follow the project’s weight choices consistently.** The defaults below allow alternatives such as lighter titles. Respect them in reviews. In a blurred image, titles and names must still stand out. Never rely on barely distinguishable weights to convey rank.

**By default, titles are [semibold or bold](https://fluent2.microsoft.design/typography),** on the web and on iOS. The text styles of Apple platforms set titles regular by default and offer a heavier form of each. The tokens have no medium, though [it would also be legible](https://developer.apple.com/design/human-interface-guidelines/typography). In Korean it is harder to tell from regular than in English, so it never carries a rank alone. The quiet title of a group also has its size, its gray and the space above it. If a font has no semibold, a browser [takes the next heavier one](https://www.w3.org/TR/css-fonts-4/#font-style-matching), so the title stays a title.

**Use regular through bold.** Avoid [lighter weights](https://developer.apple.com/design/human-interface-guidelines/typography), which are hard to see at small sizes.

**Emphasize only a few words per sentence.** [Long bold passages](https://designsystem.digital.gov/components/typography/) are harder to read.

**Do not use italics or capitals for rank.** Fonts for Korean [seldom have italics](https://developer.mozilla.org/en-US/docs/Web/CSS/font-synthesis), and a slant made by the browser can harm reading. Avoid [all capitals](https://fluent2.microsoft.design/typography), too.

<!-- figure: typography-weight-ko | left: 이번 주 문서 as a title at 400, 500 and 600 above regular rows | right: the same with an English title | 500 is hard to tell from 400 in Korean and clearer in English -->

## Line height

Set line height as a proportion of type size so it [scales with the text](https://developer.mozilla.org/en-US/docs/Web/CSS/line-height). CSS generally [favors unitless values](https://developer.mozilla.org/en-US/docs/Web/CSS/line-height). Korean text also supports [proportional line spacing](https://www.w3.org/TR/klreq/).

| Text | Line height | Why |
| --- | --- | --- |
| Titles, rows, buttons | {{font.line-height.tight.range}} | Few lines, and [less height](https://developer.apple.com/design/human-interface-guidelines/typography) |
| Sentences and captions | {{font.line-height.body.range}} | The eye has to [find the next line](https://developer.apple.com/design/human-interface-guidelines/typography) |

They lie close to [1 to 1.35 for headings and 1.5 or more for longer text](https://designsystem.digital.gov/components/typography/). The role already holds a value from its range.

- **Keep a title short.** Titles have close lines, and [from three lines on](https://developer.apple.com/design/human-interface-guidelines/typography) those should be avoided.
- **The space it adds above and below a text is not a distance.** [Layout](layout.md#measure-what-people-see) says what to measure from.

## Line length and wrapping

**Keep sentences at most {{measure}} wide,** the token `measure`. That is about 50 Korean letters, and it grows with the size of the text. Use it for `read` and `body`. Lists, fields and buttons follow [the column](layout.md#narrow-and-wide). In [a small experiment](https://koreascience.or.kr/article/JAKO200310103403108.pdf) with Korean web pages, 50 letters were read a little faster than 30, though people liked 30 better. For English, [45 to 90 characters](https://designsystem.digital.gov/components/typography/) are a good range. At its strictest level, WCAG [asks for](https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html) at most 80 characters, and 40 in Korean, Chinese and Japanese. A project that has to meet that level sets a smaller `measure`.

**Choose where lines may break.**

- Korean [allows both](https://www.w3.org/TR/klreq/), a break between words and one inside them. The web files break between words with `word-break: keep-all`, and with `overflow-wrap: anywhere` inside a long address or file name.
- In a title, balance the lines: `text-wrap: balance`. In sentences use `text-wrap: pretty`. That is [what the two are for](https://developer.mozilla.org/en-US/docs/Web/CSS/text-wrap-style).
- Keep a number and its unit on one line, with a [space that does not break](https://developers.google.com/style/units-of-measure). Korean [keeps them together](https://www.w3.org/TR/klreq/), too.
- Align text at its start and do not justify it. The [uneven spaces](https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html) make reading harder.

**Wrap before you shorten.** [Keep shortened text to a minimum](https://developer.apple.com/design/human-interface-guidelines/typography), above all where the page scrolls and there is room below.

| The text | If there is no room |
| --- | --- |
| A title, a label, an error or a notice | It wraps. [Never shorten these](https://carbondesignsystem.com/patterns/overflow-content/) |
| A row in a list | It wraps, and the row [gets taller](https://developer.apple.com/design/human-interface-guidelines/layout). [Keep the text of a row short](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables) and show the rest in a detail view |
| A text that has only one line, as in a dense table | It ends in an ellipsis, and the full text can be [opened](https://developer.apple.com/design/human-interface-guidelines/typography) or [shown in a tooltip](https://developer.apple.com/design/human-interface-guidelines/entering-data) |
| A file name or a path in such a place | The [middle is left out](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables), so that the beginning and the end still tell two of them apart |

<!-- figure: typography-long-names | left: three files cut off at the end, all reading "Quarterly report for the…" | right: the same names cut in the middle | people can tell the rows apart -->

**Let people copy what is useful.** An error message, an address or a number of an order [can be selected](https://developer.apple.com/design/human-interface-guidelines/labels).

## Numbers

**Use digits of equal width where digits change or are compared:** a timer, a total that counts, a column of prices. They suit [tables and live counters](https://design-system.service.gov.uk/styles/font-override-classes/). Write `font-variant-numeric: tabular-nums`, or [`.monospacedDigit()`](https://developer.apple.com/documentation/swiftui/font/monospaceddigit()) in SwiftUI.

**Line up what people compare.** Numbers in a column [stand at the right](https://design-system.service.gov.uk/components/table/) and have [the same number of decimals](https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-tables/), so tens stand above tens: `$8.50` under `$120.00`, not `$8.5` under `$120`.

**Let the system format dates, times, amounts and separators.** They [differ by region](https://developer.apple.com/design/human-interface-guidelines/inclusion). In an English text, a range takes [an en dash without spaces](https://learn.microsoft.com/en-us/style-guide/punctuation/dashes-hyphens/): `10–15`. If both ends have a date and a time, spaces stand around it.

## Korean and Latin together

- **Say which language it is.** Set `lang` on the page and on text in another language. It decides [fonts and line breaks](https://www.w3.org/International/questions/qa-lang-why), and a screen reader needs it to [speak the words right](https://www.w3.org/WAI/WCAG22/Understanding/language-of-parts.html).
- **Keep a Korean particle attached** to the Latin word or the number before it: `PDF를`, `486,300원을`. Korean puts [no space there](https://www.w3.org/TR/klreq/).
- **[Preview the screen in its languages](https://developer.apple.com/design/human-interface-guidelines/layout).** The same sentence [differs in length](https://www.w3.org/International/articles/article-text-size) from one to the next.

## If a project brings its own font

A brand font is the project's decision, and it then replaces the whole order above. Set `--design-font-family` on `:root`, or the font of each text style in a native app. Before you do, check that it:

- is [easy to read](https://developer.apple.com/design/human-interface-guidelines/typography) at every size and distance people use
- has every script of the product, or a second font for the missing ones. A browser [searches the list](https://developer.mozilla.org/en-US/docs/Web/CSS/font-family) letter by letter
- has the weights {{font.weight.regular}}, {{font.weight.strong}} and {{font.weight.bold}} as real drawings. For a missing weight, the browser may [thicken the letters itself](https://developer.mozilla.org/en-US/docs/Web/CSS/font-synthesis)
- has [digits of equal width](https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric)
- grows with the text size people set, and [gets heavier with Bold Text](https://developer.apple.com/design/human-interface-guidelines/typography) on Apple platforms. System fonts do both by themselves, a font of your own does not

## Platform considerations

**iOS and iPadOS.** Text styles follow the size people choose. For the largest sizes, put things that stand side by side [below each other](https://developer.apple.com/design/human-interface-guidelines/typography) and use fewer columns. The sizes in the table are for the web. In a native app, the text style brings its own.

**macOS.** Apple's text styles [do not follow Dynamic Type](https://developer.apple.com/design/human-interface-guidelines/typography) there and are smaller, with 13 points for body text.

**SwiftUI.** Strong is `.fontWeight({{font.weight.strong.apple}})`, and `.headline` for a strong `label`. For the line height of sentences, use [`.lineHeight(.multiple(factor:))`](https://developer.apple.com/documentation/swiftui/view/lineheight(_:)) with the value in the table, available from version 26 of the systems. Before that, the text style sets it. In an app we looked at, the added height lay below the line, so words sat too high in a bubble, in a button or beside a symbol. The documentation does not mention this, so check it in a picture of your own app. If you see it, move the text down by half of the height you added. Calculate that from the text size, once in the role and not in each place. The headers of a system `List` or `Form` keep their own look.

**Korean lines in an app.** Look first whether words break inside. UIKit and AppKit have a line break strategy for this, [`hangulWordPriority`](https://developer.apple.com/documentation/uikit/nsparagraphstyle/linebreakstrategy-swift.struct/hangulwordpriority), which is preferred for text in an interface. We found no such setting for `Text` in SwiftUI. There, one helper can put a [word joiner](https://www.unicode.org/reports/tr14/) (U+2060) between the syllables of a word, only in what is drawn. What people copy, search or hear stays without it. Leave out long addresses and file names, or they no longer break at all.

**Web.** The roles use `rem`, so they follow the text size set in the browser. Strong is `var(--design-font-weight-strong)`. Write it after `font`, which [resets the weight](https://developer.mozilla.org/en-US/docs/Web/CSS/font). Give nothing that holds text a fixed height, because text that is cut off at 200% [fails WCAG](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html).

## Specifications

{{table type}}

With a mouse, `title` is one step smaller and still larger than a `heading`. <!-- pending: decision | the size of title with a mouse. 28 px is proposed instead of 24 px -->

## Check

- Does every text use a role, with no size, weight or spacing of its own, and is bold only in `title`?
- Do sentences have more air than titles and rows, and does no line run longer than `measure`?
- With the longest name in every language and text at 200%, is nothing cut off or covered?
- Are the ranks the same with the largest text?
- Do numbers that are compared end on one line, with the same number of decimals?

## Related

[Hierarchy](hierarchy.md) · [Layout](layout.md) · [Color](color.md) · [Writing](writing.md) · [Accessibility](accessibility.md) · Apple's [Typography](https://developer.apple.com/design/human-interface-guidelines/typography)
