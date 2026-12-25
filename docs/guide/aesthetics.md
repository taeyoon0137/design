# Aesthetics

Making a correct screen look considered: restrained, well proportioned and made by one hand.

A screen can answer every question and still look careless. People [judge the care behind it](https://developer.apple.com/design/human-interface-guidelines/design-principles) by what they see. This chapter is about seeing what is wrong, naming it and correcting its cause. The values and their rules belong to the other chapters.

## Best practices

**Remove before you add.** Every extra unit [competes with those that matter](https://www.nngroup.com/articles/aesthetic-minimalist-design/). Stop before something needed would go: a simple screen [keeps what is important close by](https://developer.apple.com/design/human-interface-guidelines/design-principles).

**Let one thing lead,** but not so much that [the rest is no longer seen](https://www.nngroup.com/articles/principles-visual-design/). [Hierarchy](hierarchy.md#give-each-rank-its-look) says which.

**Make things equal or clearly different.** A [noticeable difference](https://www.nngroup.com/articles/principles-visual-design/) says that two things are not the same.

**Repeat every decision.** The same thing looks and works [the same everywhere](https://developer.apple.com/design/human-interface-guidelines/design-principles) in the product.

**Design with real content.** Try [realistic amounts and lengths](https://www.nngroup.com/articles/closeness-of-actions-and-objects-gui/), not the ones that fit best.

**Correct by eye last, and by little.** Start from the tokens, then make [minor changes](https://atlassian.design/foundations/spacing) where they do not look right. [Try, compare and discard](https://developer.apple.com/design/human-interface-guidelines/design-principles) what does not work.

<!-- figure: restraint | left: a reading list where each row has a card, a shadow, a large bright tag for its kind and a strong date; right: the same rows set apart by space alone, the kind a word in the line below the name, in a softer tone of the same color, and a quiet date | removing repeated signs makes the names easier to find while every fact and every color with a job stays -->

## Restraint

Go through everything visible that is not content:

1. **Does it help people?** What [only decorates](https://www.nngroup.com/articles/aesthetic-minimalist-design/) goes. So does a gray area that has [no job](color.md#choose-a-gray).
2. **Would space show the group as clearly?** Then take away [the border or the background](https://www.nngroup.com/articles/common-region/). If the group [falls apart without it](layout.md#look-at-the-groups), it stays.
3. **Is something needed lost?** Then it stays. Showing [too little](https://www.nngroup.com/articles/aesthetic-minimalist-design/) gets in the way as well.
4. **Is it needed but too loud?** Then lower it, for example with [a less saturated color](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/), and do not remove it.

**Restraint is not zero.** A color that helps people [tell a kind, a state or what they can press](https://developer.apple.com/design/human-interface-guidelines/color) stays. [Color](color.md#best-practices) says how to tune it.

**A graphic has to mean something here.** Words of the screen made very large are no graphic, and an abstract shape without a meaning does not help. This is a decision of this guide, and [Onboarding](onboarding.md#when-there-is-no-graphic) has examples of what can be one.

**Good:** an account page with rows set apart by space and one group of settings on a single fill. **Bad:** the same page with a box around every section. The titles and the space already show the sections, and the boxes [only add clutter](https://www.nngroup.com/articles/common-region/). **Also bad:** the same page without its current values. It is empty, not restrained, because people have to press to learn what is set.

## Proportion

- **Few sizes.** A pleasing design [generally has no more than three](https://www.nngroup.com/articles/principles-visual-design/), the largest for the most important thing. The [roles](typography.md#specifications) add a small fourth, `caption`, for what only adds. Take no size beside them.
- **Fit a field to its content.** A field for a year [is short](https://developer.apple.com/design/human-interface-guidelines/text-fields). A column of text is as wide as [a comfortable line](typography.md#line-length-and-wrapping), not as the window.
- **Fit a chart to its detail.** It is [large enough](https://developer.apple.com/design/human-interface-guidelines/charting-data) to read what it shows, and no larger.
- **Size a graphic by a relation,** not by a fixed number: as [a share of the window or column](https://developer.apple.com/documentation/swiftui/view/containerrelativeframe(_:alignment:)) it stands in. [Larger things draw more attention](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/), so make it smaller if it is seen before what people came for. That the size comes from a relation is a decision of this guide.
- **Pictures in one row share** [one ratio](https://developer.android.com/design/ui/mobile/guides/layout-and-content/grids-and-units).
- **Keep a box small** beside [what surrounds it](https://developer.apple.com/design/human-interface-guidelines/boxes). A box nearly as large as the screen separates little.
- **Side by side, let the content set the widths.** Where panes are too narrow, their content [wraps or gets cut off](https://developer.apple.com/design/human-interface-guidelines/split-views) and is harder to read. So give each the width its real content needs, which is a decision of this guide. Then try [several window widths](https://developer.apple.com/design/human-interface-guidelines/split-views), not only the widest.

## Rhythm

Things and the space between them [form a rhythm](https://atlassian.design/foundations/spacing) that guides how people scan.

- **Keep the interval equal among equal things,** as in a list or a table. It says that they are [equally important](https://atlassian.design/foundations/spacing), and people know where to look next.
- **Break it where the meaning changes.** A different distance [draws attention](https://atlassian.design/foundations/spacing). Where that is, the [groups](layout.md#decide-the-groups) say.
- **Let a row grow with its text,** as when [people enlarge it](https://developer.apple.com/design/human-interface-guidelines/layout).

To see it, write down the relationship behind each gap from top to bottom, such as *title, item, item, part, title, detail*. [Layout](layout.md#group-with-space) has the five. Every gap comes from one of them, and none is chosen on its own, which is a decision of this guide. Two gaps with one name that look different often have [two owners that have added up](layout.md#one-owner-for-each-distance).

## Empty space

Empty space [has a purpose](https://www.nngroup.com/articles/aesthetic-minimalist-design/). It does one of three jobs:

| Job | It says | Ask |
| --- | --- | --- |
| [Separates](https://www.nngroup.com/articles/gestalt-proximity/) | These are two groups | Is it [wider than the gaps inside them](layout.md#group-with-space)? |
| [Frames](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/) | This one thing matters | Is that thing the first answer? |
| Is left over | The content ends here | Does it lie after the content, not between its parts? |

- **A hole lies between things that belong together.** What stands far apart [seems unrelated](https://www.nngroup.com/articles/gestalt-proximity/), and people overlook it. [Layout](layout.md#pairs-on-one-line) says what to do.
- **A button needs air.** Leave [enough space around it](https://developer.apple.com/design/human-interface-guidelines/buttons), also inside a container.

## Balance and tension

- **Balance does not need symmetry.** What stands on both sides [weighs about the same](https://www.nngroup.com/articles/principles-visual-design/), even if it is not alike. Symmetry looks quiet and still, asymmetry gives movement.
- **Start text at one leading edge.** Most websites benefit from [text aligned at the start](https://designsystem.digital.gov/components/typography/) throughout. Centered text has its place too.
- **Give a quiet screen contrast.** If everything has [the same importance](https://atlassian.design/foundations/spacing), people do not know where to look. Rank [with gray first](hierarchy.md#rank-with-gray-first), then with size and space.

<!-- figure: tension | left: a listening statistics page where number, period and list have similar sizes and equal gaps; right: the number leads, the period joins it, and the list follows after one clear gap | one strong contrast gives a quiet screen a point -->

## One family

A screen looks made by one hand when the same job has [the same look](https://www.nngroup.com/articles/gestalt-similarity/), and a different job has a different one.

1. List every different text size, weight, gray, gap, corner, edge, shadow, symbol style and control height you see.
2. Name the job of each value.
3. Give one job one value, because a look, once chosen, [holds throughout the design](https://developer.apple.com/design/human-interface-guidelines/design-principles). If two jobs look so alike that people [take them for one](https://www.nngroup.com/articles/gestalt-similarity/), separate them.
4. Repeat this beside a finished screen of the same product. Such [reviews](https://www.nngroup.com/articles/consistency-and-standards/) keep it consistent. [Beside a finished sample](../DESIGN.md#beside-a-finished-sample) has the steps.

**Bad:** a chat with round bubbles, sharp pictures, an outlined microphone and a filled camera. Icons need [one size, detail, line and perspective](https://developer.apple.com/design/human-interface-guidelines/icons).

## Optical correction

What measures equal does not always look equal, because things [differ in visual weight](https://atlassian.design/foundations/spacing). These are common cases:

| What you see | Why | Correction |
| --- | --- | --- |
| A play symbol seems off center | [Its weight](https://developer.apple.com/design/human-interface-guidelines/icons) lies to one side | Add space on one side until it looks centered |
| Two symbols of one size look unequal | One is [visually heavier](https://developer.apple.com/design/human-interface-guidelines/icons) | Adjust the size of the odd one, as in [Icons](icons.md) |
| A word sits too high or low in a button | Its line was centered, and [its box differs by font](https://developer.mozilla.org/en-US/docs/Web/CSS/text-box-trim) | Center from the top of a capital to the baseline. The web files do this. In SwiftUI, [a wider line height](typography.md#platform-considerations) can be the cause |
| Something alone in the middle of a screen seems to sink | When people halve an upright line by eye, they [tend to aim too high](https://www.cambridge.org/core/journals/journal-of-the-international-neuropsychological-society/article/agerelated-changes-in-the-allocation-of-vertical-attention/3B0E5DAB3F7695C3A5F2B6275C84CB6E). In graphic design, the [optical center](https://sites.math.duke.edu/education/ccp/resources/write/design/graphic7.html) of an area lies slightly above the measured one | Raise it by 1 to 2% of the height left free around it, in the screen, window, pane or sheet it stands in. Use the ratio and not a fixed distance, so that it fits every size. This holds for a symbol at the opening, a message without content and a sign-in in the middle. The amount is a decision of this guide |
| A large title starts further in than the rows | Its first letter carries empty space, and how much depends on the font and the letter | Draw a line up from the first stroke of the text below and move the title out until its own first stroke meets it. Try several first letters and set one shift as a share of the text size. The web files have such a share, set by eye. Check it again with another font |
| A round group looks narrower than the text above | Round corners seem to end earlier. In an experiment, ovals [looked narrower than rectangles](https://pmc.ncbi.nlm.nih.gov/articles/PMC12497920/) | Try a smaller corner |

<!-- pending: decision | whether the text of such a block in the middle is centered or starts on one line -->

Such corrections are [very small](https://developer.apple.com/design/human-interface-guidelines/icons). A gap that looks wider than its token is no case for this table. Usually something [adds to it](layout.md#one-owner-for-each-distance).

**Calculate, too.** Small differences, such as between two bars of nearly one height, are [hard to tell by eye](https://deardeer.github.io/pub/VIS21_LSD.pdf). So measure whether edges and gaps that should be equal are.

## Finish

Look at the states nobody drew:

- **Large text and long names.** Does the row [grow](https://developer.apple.com/design/human-interface-guidelines/layout) instead of cutting them off?
- **Nothing there yet.** Does the screen say [what to do next](https://developer.apple.com/design/human-interface-guidelines/writing)?
- **Something is loading.** Does [a placeholder](https://developer.apple.com/design/human-interface-guidelines/loading) stand there at once, and does nothing [jump](https://web.dev/articles/cls) when the content arrives?
- **Something failed.** Does the message stand [near its cause](https://developer.apple.com/design/human-interface-guidelines/writing)?
- **The keyboard.** Is what has the focus [never hidden](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html) under a bar?
- **Text over a picture.** Is there [enough contrast](https://developer.apple.com/design/human-interface-guidelines/image-views)?

## Critique your own work

A critique asks whether a design [meets its goals](https://www.nngroup.com/articles/design-critiques/), not whether someone likes it. Models asked for faults [report them on flawless screens too](https://arxiv.org/abs/2611.10234). Choosing between two pages, they [agreed with experts more often](https://arxiv.org/abs/2510.18560) than when scoring each alone, but from pictures only in about 60% of the pairs. So look in passes, and afterwards [hold the screen beside a finished sample](../DESIGN.md#beside-a-finished-sample). Each pass has one question and ends with something written down.

1. **Blurred.** [Blur the picture](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/) just until you can no longer read the words, and no further. The radius depends on the size of the picture. *What stands out, and which groups are left?* Compare both with the [plan](planning.md).
2. **Strong words only.** *Do they [say what is here](https://www.nngroup.com/articles/layer-cake-pattern-scanning/)?*
3. **Gaps.** *Which of the [five relationships](layout.md#group-with-space) is each?*
4. **Inventory.** *Which two values have [the same job](#one-family)?*
5. **Edges.** *Which ones almost share a line?* [Calculate this](https://arxiv.org/abs/2410.08885).
6. **Covered.** *What can go [without a loss](https://www.nngroup.com/articles/aesthetic-minimalist-design/)?*
7. **In use.** *Does [each press](https://developer.apple.com/design/human-interface-guidelines/buttons) get its answer?* A still picture cannot tell. [Motion](motion.md#check) says how to look.

Then correct the cause and leave what was not wrong as it is, which is a decision of this guide. Compare both versions and [discard what does not work](https://developer.apple.com/design/human-interface-guidelines/design-principles). A [choice](../DESIGN.md#level-and-choice) you would have made differently is no fault.

**Two versions are not two ideas.** [Planning](planning.md#offer-alternatives) says how to find real alternatives.

**From an impression to a cause:**

| It looks | Look for |
| --- | --- |
| Busy | Too much that [stands out at once](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/), [borders and backgrounds](https://www.nngroup.com/articles/common-region/) that space could replace, [decoration](https://www.nngroup.com/articles/aesthetic-minimalist-design/), a [second title or a summary](layout.md#keep-the-head-short), the same sign [in every row](layout.md#pairs-on-one-line) |
| Flat | Everything has [the same importance](https://atlassian.design/foundations/spacing). Look for the missing rank or group, and do not add [decoration](https://www.nngroup.com/articles/aesthetic-minimalist-design/) |
| Weak | Needed facts [with too little contrast](https://www.nngroup.com/articles/principles-visual-design/), a quiet group title where people [look for the group first](hierarchy.md#choose-the-title-of-a-group) |
| Loose | A gap that [two owners](layout.md#one-owner-for-each-distance) have added up, or one inside a group as large as between groups |
| Cramped | A button with [too little space](https://developer.apple.com/design/human-interface-guidelines/buttons) around it |
| Made by several hands | [Different looks](https://www.nngroup.com/articles/consistency-and-standards/) for the same job, symbols from [different sets](https://developer.apple.com/design/human-interface-guidelines/icons) |

Do not replace this with a score. In one study, a calculated symmetry followed people's ratings, but [a calculated balance did not](https://doi.org/10.14236/ewic/HCI2016.25).

<!-- figure: critique | left: a podcast episode page as first drawn, with numbered marks on two near-equal gaps, a doubled edge and an off-center play symbol; right: the same page after three single corrections | how an impression becomes three causes -->

## Platform considerations

- **iOS, iPadOS, macOS.** A product feels [at home on each platform](https://developer.apple.com/design/human-interface-guidelines/design-principles) it runs on, so follow the character of the system. On a Mac, use the large display for [more content at a comfortable density](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos). A stretched phone layout does not.
- **Web.** Repeat the optical corrections with the font people get. [The height of a line differs by font](https://developer.mozilla.org/en-US/docs/Web/CSS/text-box-trim).

## Check

- Can you name the one thing that leads, and is it what people came for?
- Does every gap have a name, and do gaps with one name look equal?
- Is every pair of sizes, grays and corners equal or clearly different?
- Does the same job look the same, also beside a neighboring screen?
- Do the longest, the shortest and the empty content look finished?

## Related

- [Layout](layout.md): distances and edges
- [Hierarchy](hierarchy.md): what is strong and what steps back
- [Color](color.md), [Shape and depth](shape-and-depth.md), [Icons](icons.md): the values that make one family
- Apple: [Design principles](https://developer.apple.com/design/human-interface-guidelines/design-principles)
