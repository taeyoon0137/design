# Layout

Put each fact and control where its place shows what it belongs to and what it can be compared with.

[What stands close](https://www.nngroup.com/articles/gestalt-proximity/) and [looks alike](https://www.nngroup.com/articles/gestalt-similarity/) seems to belong together, and what shares a line [is taken as related](https://developer.apple.com/design/human-interface-guidelines/layout). If the places say something else, people [overlook what they need](https://www.nngroup.com/articles/closeness-of-actions-and-objects-gui/) or carry a number in their head across the screen. The [plan](planning.md) comes first and names the facts. Then decide in this order: arrangement, groups, distances, lines.

Words in `code` are tokens, or roles from [Color](color.md#specifications) and [Typography](typography.md#specifications). *The parts* are the finished elements in the [web files](../DESIGN.md#web-files).

## Best practices

**Choose the arrangement by what people want to see.** The same holds for [the marks of a chart](https://developer.apple.com/design/human-interface-guidelines/charts). People compare [length and position](https://www.nngroup.com/articles/dashboards-preattentive/) quickly and accurately. A grid of start times shows neither how long something lasts nor how long a gap is.

**Keep what people compare in one view.** If they have to [remember a value](https://www.nngroup.com/articles/data-tables/) while they scroll, switch or open something, the arrangement works against them.

**Put the most important first.** Place it [near the top and at the leading side](https://developer.apple.com/design/human-interface-guidelines/layout), because people usually read from there. In a right-to-left language, [mirror the layout](https://developer.apple.com/design/human-interface-guidelines/right-to-left).

**Group what is related.** [Space, a container or a line](https://developer.apple.com/design/human-interface-guidelines/layout) can show which things belong together and which do not. A distance can only say it if you know the groups, so this chapter decides them first.

**A group is what people see as one.** Neither a box nor its absence is the goal. What counts is whether the picture shows it. This is a decision of this guide.

**Choose a relationship, never a number.** The [five relationships](#group-with-space) lead to a token, which is a decision of this guide. Tokens keep a product [consistent](https://atlassian.design/foundations/spacing).

**Use as few signs as show the group clearly.** Often [space alone](https://www.nngroup.com/articles/common-region/) is enough. If the things still do not hold together, add [a container or a line](#when-space-is-not-enough). Avoid [a box inside a box](https://developer.apple.com/design/human-interface-guidelines/boxes).

**Keep the same functions at every width.** Extra width may [show more at once](https://developer.apple.com/design/human-interface-guidelines/layout), but what people can do stays the same.

## Choose an arrangement

Take the row that fits what people want to do:

| People want to | Arrangement |
| --- | --- |
| See when things happen and how long they last | [One time axis](arrangements.md#time-on-an-axis). [Length and position](https://www.nngroup.com/articles/dashboards-preattentive/) are what people read best |
| Set a date or a time | A [date picker](https://developer.apple.com/design/human-interface-guidelines/pickers). If exact minutes do not matter, offer steps such as a quarter of an hour |
| Pick one of several | [Controls](controls.md#choosing) says which control |
| Look up or copy the facts of one thing, such as an account or an order | A [summary list](https://design-system.service.gov.uk/components/summary-list/) of names and values, in [groups](#decide-the-groups) |
| Compare things by the same facts | A few [side by side](arrangements.md#things-side-by-side), five at most. With more, let people [filter them down](https://www.nngroup.com/articles/comparison-tables/) first |
| Compare amounts | A table with the numbers [aligned at the end](https://design-system.service.gov.uk/components/table/). To compare them at a glance, [bars](https://developer.apple.com/design/human-interface-guidelines/charts), which often work well from zero |
| See a change over time | A line for [the trend](https://developer.apple.com/design/human-interface-guidelines/charts), bars if each one is a sum, such as the steps of a day |
| Find one of many by its name | A [list](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables). Positions are [predictable](https://www.nngroup.com/articles/cards-component/), so it is quicker to search than cards. If search matters, give it [a primary position](https://developer.apple.com/design/human-interface-guidelines/searching). [Search](search.md#choose-the-place) says where |
| Find one of many by its picture | A [collection](https://developer.apple.com/design/human-interface-guidelines/collections) in a plain row or grid |
| Open one item after another, such as mail | A [list with the open item beside it](https://developer.android.com/develop/ui/compose/layouts/adaptive/canonical-layouts), or [in its place](#narrow-and-wide) on a narrow screen |
| Keep an eye on several things, such as what is overdue and who is free | One [group](#decide-the-groups) for each, [the most important first](https://developer.apple.com/design/human-interface-guidelines/layout). In a wide window [side by side](#narrow-and-wide) |
| Work on one thing, such as a text or a photo | The thing takes the most space, with what only supports it in [a pane beside it](https://developer.android.com/develop/ui/compose/layouts/adaptive/canonical-layouts) |
| Talk | [One column by time](conversation.md#give-it-a-rhythm). New messages are added [at the end only](https://www.w3.org/TR/wai-aria-1.2/#log) |
| Fill something in | One column of [fields](https://developer.apple.com/design/human-interface-guidelines/text-fields), stacked and of the same width |
| Change a setting | Rows in [groups with a title](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables). An option that belongs to one task stands [on the screen of that task](https://developer.apple.com/design/human-interface-guidelines/settings) |
| Follow steps | The steps [in the order people need them](https://design-system.service.gov.uk/patterns/step-by-step-navigation/), each with [its state](https://design-system.service.gov.uk/components/task-list/) |

If two rows fit, [Arrangements](arrangements.md#when-two-arrangements-fit) helps to decide.

<!-- figure: layout-same-data | left: seven subscriptions as cards, the price at a different place in each; right: the same seven as rows with the prices in one column at the end; shows that the arrangement decides what can be compared -->

## Decide the groups

Do this in words, before you choose a distance, and write it into the `Groups` line of the [plan](planning.md#specifications). A group that stands directly on the screen is also called a part.

1. **Put together what people use together.** Things that belong to [the same flow or action](https://atlassian.design/foundations/spacing) stand close. A control stands [near what it acts on](https://www.nngroup.com/articles/closeness-of-actions-and-objects-gui/). What says which one it is, such as the address of a website, stands with its name, which is a decision of this guide.
2. **Give each group a name,** also if the screen does not show it. What people see as a group must be [a group in the code](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html) too, so that a screen reader can say it.
3. **Order the groups** [by importance](https://developer.apple.com/design/human-interface-guidelines/layout), the most important first.
4. **Show one thing once.** If the same thing stands in several groups, people read it again and again to find the difference. Take the form that says most, and drop a group that is empty. This is a decision of this guide.
5. **Finish with the button that ends the task,** as on a [question page](https://design-system.service.gov.uk/patterns/question-pages/). On a phone it can stand in a bar at the bottom, which is [easier to reach](https://developer.apple.com/design/human-interface-guidelines/designing-for-ios). In a wide window it follows the last group, because people overlook a button [far from what it acts on](https://www.nngroup.com/articles/closeness-of-actions-and-objects-gui/). From step to step, it [keeps its place](onboarding.md#hold-the-frame).

The distances give three levels. The values are a decision of this guide:

| Level | Holds | Between its members |
| --- | --- | --- |
| One thing | A name, its value and the button for it | `gap-detail` |
| A group | Things used together | `gap-group`. Items of one list `gap-item`, rows by their height |
| The screen | Groups | `gap-part`, with or without a title |

**Repeat inside, change between.** Equal distances inside a group say that its members [matter the same](https://atlassian.design/foundations/spacing), and a [wider one](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/) begins the next group. If all distances on the screen are equal, nothing shows what belongs together.

### Let every sign say the same

Distance, likeness and titles have to show the same groups. In [an experiment](https://vis.cs.ucdavis.edu/vis2014papers/TVCG/papers/1973_20tvcg12-bae-2346998.pdf), several signs that agreed told a structure best, and a container such as a box was the clearest single one.

- **Distance.** [More space](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/) between groups, less between a title and its content.
- **Likeness.** What shares a color, size or form [seems related](https://www.nngroup.com/articles/gestalt-similarity/), even far apart, and color most of all. Give one kind of thing one look, and [one color one meaning](https://developer.apple.com/design/human-interface-guidelines/color).
- **Strength.** All group titles of one level look the same. What people look for first decides [whether they are large or quiet](hierarchy.md#choose-the-title-of-a-group). The symbols in the rows are toned down to the rank of the words. This is a decision of this guide.
- **Alignment.** What stands on one line [seems related](https://developer.apple.com/design/human-interface-guidelines/layout), what is indented seems to belong to the line above. In the same experiment, alignment was the weakest sign and hard to use without another.

### Keep the head short

The head is the title of the screen and at most one remark that people need, such as a date. Then the content begins, because everything above it pushes down what people came for, and [every extra piece of information competes](https://www.nngroup.com/articles/aesthetic-minimalist-design/) with the rest. These rules are a decision of this guide.

1. **No second title and no summary.** Below `Today's deliveries`, a large `4 deliveries` only counts what the rows show.
2. **A number stands there only if it is the content,** such as what people spent this month. Then it is the head, and the [largest text](hierarchy.md#give-each-rank-its-look).
3. **The only group has no title.** Below `Compare movers`, a title `Comparison` says nothing new.
4. **What belongs to one group** stands with that group.

### Pairs on one line

- **A name stands close to its value.** [Fields](https://developer.apple.com/design/human-interface-guidelines/text-fields) always have their [name above](https://www.nngroup.com/articles/form-design-white-space/), nearer to them than to the field before.
- **In a row, a value stands below its name or at the far end.** On Apple platforms, the system has a cell for [each](https://developer.apple.com/documentation/uikit/uilistcontentconfiguration-swift.struct/subtitlecell()) of [the two](https://developer.apple.com/documentation/uikit/uilistcontentconfiguration-swift.struct/valuecell()). On a phone, a row that ends with a button has its value below the name, or right after it if it is as short as a quantity. Where a name and its value stand far apart, a line or a fill across the row [helps people join them](https://design-system.service.gov.uk/components/summary-list/).
- **The end of a row is usually empty.** Only a row that differs from the others has a mark there, only one, and only while it is true. A usual value goes into the remark. If a state and a value are both needed, say them as one: `45 min late`, not `Late` beside `Arrives 3:45`. In a row of two lines, the [tag](controls.md#a-tag-is-not-a-button) stands in the middle of its height. A folded group shows the most urgent mark inside it. A fact every row has can stand at the end only if people run down the list for it, such as who brings what. This is a decision of this guide.
- **What all rows share needs no sign in each.** If every row opens something, leave out the arrows and the lines and set the rows apart with space. Where the platform has its own habit, as in a list of settings, follow it. This is a decision of this guide.
- **In one list, the same kind of fact has the same place and look.** A value that only one row has gets neither the size nor the `text` color of the name, or it looks like the most important thing on the screen. If every row has the value, a row in another state still ends it on the same line: change its color, and put no tag around it, whose inner space moves the words. This is a decision of this guide.
- **A button for one value,** such as show or copy, stands in the row of that value. In the single column of a phone, the name and the value stand at the leading side and the button at the trailing end. This is a decision of this guide. On Apple platforms, the system's [grouped forms](https://developer.apple.com/documentation/swiftui/groupedformstyle) do the same. The [height of the row](#one-owner-for-each-distance) makes the distance to the next one. In a wide window, do not let the row grow so wide that the two drift apart: far from the value, people [overlook the button](https://www.nngroup.com/articles/closeness-of-actions-and-objects-gui/). Keep [the prominent style](https://developer.apple.com/design/human-interface-guidelines/buttons) for the main action.
- **Few buttons in the row of a phone.** Keep [few controls in sight](https://developer.apple.com/design/human-interface-guidelines/designing-for-ios), and make the secondary ones easy to find. Whether buttons fit beside the words depends on the room, not on their number. Try the longest name with the largest text. If the words get cut off or squeezed, put the buttons below them, at the trailing end. The part does this by itself for two buttons with words in a narrow row. Check a single button yourself.
- **A row says enough to recognize the thing.** A name such as `Passkey` is not enough alone. Add what people need to recognize or choose it: a symbol, and the one fact that differs now, such as the date it was created or how far it is. What repeats from row to row goes into the title of the group. If the order or that title already says when, leave out the time. This is a decision of this guide. Keep [the text short](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables).
- **A button that adds one more** stands in the group it extends. Among unrelated buttons, people [missed it](https://www.nngroup.com/articles/gestalt-proximity/).

<!-- pending: decision | groups on a detail screen: whether a fill, lines or space shows them, whether a fill has lines inside, and where an expiry date stands. Rules go here, as a section of their own -->

### Three screens

**One saved account.**

- **Weak:** the name of the website, then user name, password, code, address and a date, all `gap-group` apart. Nothing holds together as a block.
- **Better:** the address stands below the name of the website. User name, password and code follow after `gap-part`, as rows with a button to copy each at the end. Below come other ways to sign in and, last, what helps when signing in fails, both under a title, as rows that say [which one it is](#pairs-on-one-line).

**Editing it.**

- **Weak:** the names in one column, the values far to the right in another, six equal rows, and **Save** at the bottom of a wide window, [far from what it saves](https://www.nngroup.com/articles/closeness-of-actions-and-objects-gui/).
- **Better:** each name stands [above its field](https://www.nngroup.com/articles/form-design-white-space/), and related fields are [grouped under a title](https://www.nngroup.com/articles/form-design-white-space/). **Add website** ends the group of websites. In a wide window, **Save** follows the last group after `gap-part`.

**A list with favorites and the rest.**

- **Weak:** strongly colored symbols, which people see before the titles. Rows of one color [seem to belong together](https://www.nngroup.com/articles/gestalt-similarity/), across both groups.
- **Better:** the same distances, and the symbols keep their colors in [a softer tone](icons.md#lower-the-color). The two titles now show where a group begins, [large or quiet](hierarchy.md#choose-the-title-of-a-group).

<!-- figure: layout-groups-detail | left: one account with five facts at equal distances; right: the same facts in groups, with the address below the name; both also blurred; shows that a group is seen, not wrapped -->
<!-- figure: layout-groups-edit | Avoid: names and values in two distant columns; Prefer: names above fields in titled groups, Save after the last one; both also blurred -->
<!-- figure: layout-groups-list | left: quiet titles and strongly colored symbols; right: the same titles and distances, the symbols in a softer tone of the same colors; both also blurred -->

### Look at the groups

1. [Blur the picture](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/) until no word can be read, and see what still holds together. Compare the groups and their order with your `Groups` line. If one falls apart, give it a clearer sign.
2. Before you add a border, ask whether [more or less space](https://www.nngroup.com/articles/common-region/) would show the group as well.
3. Correct only the group. Do not take away a color or change its neighbors on the way. This is a decision of this guide.

## Group with space

These relationships and their values are a decision of this guide. The idea behind them is common: [related things stand closer](https://fluent2.microsoft.design/layout), [the same distance](https://carbondesignsystem.com/elements/spacing/overview/) means the same relationship, and [more space](https://atlassian.design/foundations/spacing) means more independence.

With the groups decided, take two neighbors, buttons included. If their place has a [fixed answer](#fixed-answers), use it. Otherwise go down the questions and stop at the first yes. On the web, the element in the last column brings the distance, so you write none. Inside a finished control or a row, keep what it brings.

| What are the two to each other? | Token | Such as | Put them in |
| --- | --- | --- | --- |
| They are in **different groups** | `gap-part` | The values for signing in and the dates below, a choice of day and a choice of time, a paragraph and the next title, an answer and the next question | `main` |
| The upper one is the title of a group (`h2`, `h3`), even if only one thing follows | `gap-title`, above [bare rows](#fixed-answers) about the distance between two rows | **Notifications** and its switches in a panel | `section` |
| **One** says too little without the other, or both are one tool | `gap-detail` | A field, its name and its error, a picture and its caption, a search and its filters, **AM** or **PM** and the times | `.detail`, `figure`, a `label` in `.fields` |
| They are items of **one list** and could change places or be left out | `gap-item` | Filters, bullets, messages one person sends in a row. Choices stand on [the grid](#put-it-on-a-grid), `gap-column` apart in both directions | `.items`, `.filters` |
| They are in **one group,** and each says enough alone | `gap-group` | Two fields, filters and the results, two paragraphs, a picture and the text around it | `header`, `.group`, `.fields` |

**Give a new element its place first.** No kind of thing has a distance of its own. A picture in an article stands under the same title as the paragraphs around it, so it gets the distance they have from each other. This is a decision of this guide.

**A group needs no title,** though one [can help](https://www.nngroup.com/articles/form-design-white-space/). On the web, an untitled group is a `.group` or a `.fields` that stands directly in `main`. The first one stands in the `header`.

**Then check that the outside is wider than the inside.** Look at the two single things that face each other, such as a field, a day or a paragraph. If people see a distance inside one of them that is as wide or wider, take `gap-group` instead of a smaller one. The inside of a filled shape does not count. This check is a decision of this guide. So these take `gap-group`, although the questions say less:

- two facts in a comparison, because a name and its value stand inside
- a title and a week of days, because a weekday and its number are far apart
- two texts of more than two lines, such as comments, or such a text and its remark (for reading `gap-title`), because of the space between the lines
- a question in a chat and an answer of several paragraphs

If `gap-group` is not enough either, change the groups. So groups inside a group stand `gap-group` apart only if their own things are closer together than that.

Sideways, the same questions apply: a picture, a symbol or a checkbox and its name `gap-detail`, the same in every list of a screen, what shares the width, such as two buttons or four choices, [`gap-column`](#put-it-on-a-grid), small things that only follow each other, such as filters, `gap-item`, columns people compare `gap-group`, two parts side by side `gap-part`. [Each pane has its own grid](#each-pane-has-its-own-grid) shows groups side by side.

### Fixed answers

These are decisions of this guide. Take the answer from here instead of asking the questions.

**These follow from the questions and the check above.** They are easy to miss:

- **The title of a working screen** names all of it, so the first content follows after the wider `gap-group`. Both stand in the `header`.
- **If that content is a group whose members are `gap-group` apart,** such as the fields of a form, it stands in `main`, and the first one still follows after `gap-group`. The next one follows after `gap-part`.
- **A remark on the title of the screen,** such as a date, follows after `gap-title`. The title is the largest text, so at `gap-detail` the remark would seem to stick to it. The two are one head, and the content follows as it would after the title alone.
- **Compare the gap between the head and content without a title with the margin at the side.** People see both at once, around the same corner. `gap-group` is close to `inset-edge`. A gap twice as wide tears the head off its content. This is a decision of this guide.
- **A list without a fill right below the head** follows one step further away, after {{space.6}}. Its words look like the remark above, so only distance tells them apart. A control or a panel shows its own edge and needs no more than `gap-group`. A group title there keeps [the distance above any group title](#measure-what-people-see).
- **Bare rows below a group title,** meaning rows without a fill, start about as far from it as two rows stand from each other: 0.75 to 1.2 times, measured from letters to letters. Nobody sees where such a row begins, so a title that is much closer seems to sit on the first row, and one that is further away leaves the list. Take the step of `space` that fits, and check it again when the rows change. A sentence, a field or a panel stays at `gap-title`. A remark between them stays with the title.
- **A remark on any other title,** such as an author, follows after `gap-detail`.
- **The title of a sheet or a dialog** is treated like that of a part. Above fields or choices with names of their own, it needs `gap-group`, or it reads as the name of the first one. A sentence below bare rows stands as far from the last one as two rows stand from each other.
- **In an article,** everything in the head stands `gap-title` apart, and the text follows after `gap-part`. A later title follows after `gap-part` too, unless it stands right below another title. A sentence that introduces a list belongs to all of its items, not only to the first. So it stands as far from the first item as the items stand from each other: `gap-item`.
- **A button of the screen,** such as close, begins nothing. What stands below follows after `gap-group`.

**These have another reason than belonging:**

- **The ends of the screen** are `gap-part` from the first and last thing, plus [the safe area](https://developer.apple.com/design/human-interface-guidelines/layout). A bar at an end brings its own distance.
- **The four sides of a sheet or a dialog** are decided together: `inset-edge` on each. If you draw one yourself, no side gets extra space of its own. [Controls](controls.md#sheets-and-menus) says how it meets the edge of the screen.
- **A button that closes, deletes or leaves** keeps at least {{space.3}} between its pressable area and any other, whatever the questions say. Controls with a visible shape need [about as much](https://developer.apple.com/design/human-interface-guidelines/accessibility) on every side. Actions with consequences belong [away from harmless ones](https://www.nngroup.com/articles/proximity-consequential-options/).

### Working or reading

This is a decision of this guide. If people read several paragraphs in a row, such as an article or [long answers in a chat](conversation.md#give-it-a-rhythm), it is a **reading screen**: `<main class="read">`. All others are **working screens**. The names stay the same, but most distances are wider for reading, because paragraphs have air between their lines. A screen uses one set, never both. In a split screen, each side counts as a screen.

### One owner for each distance

Distances add up. A part that brings its own space and a page that adds a margin make a gap nobody has chosen. So one element owns each distance, and a part [leaves the space around it to its parent](https://carbondesignsystem.com/elements/spacing/overview/). This is a decision of this guide.

- **The closest parent that holds both things owns the distance,** as its `gap`, or as the `spacing` of a stack in SwiftUI.
- **A part brings no space around itself.** Padding in a box without a fill or an edge counts as such space. What a part adds to enlarge its pressable area, it takes back, so that a tall button does not push a name and its value apart.
- **Two distances need two parents.** Wrap the closer pair. Never add a margin to a `gap`.
- **Only rows make their distance themselves,** by their height, in a `.list` as in a `.panel`. In a `.list` for touch, the words of two rows are already about `gap-part` apart, even with one line each. The next part would then look like one more row. So parts below each other take the next wider step of `space` on such a screen, {{space.8}}. The web file does this. What follows the head stands [nearer](#fixed-answers). If you change the height of the rows, measure from the words of one row to the words of the next, and check that the parts are still further apart than that.
- **In rows of two lines,** the distance from the remark to the next name is at least twice the one from a name to its own remark. If it is less, add space between the rows. Do not press the two lines together. This is a decision of this guide.

The [web files](../DESIGN.md#web-files) show a screen built this way.

### Measure what people see

- **Measure from drawn edge to drawn edge,** in text from the top of a capital in the first line to the baseline of the last. The box of a text is taller, and [how much differs by font](https://developer.mozilla.org/en-US/docs/Web/CSS/text-box-trim). The web files cut it to these edges. Korean letters reach slightly beyond them. Leave that.
- **What stands above a title is at least 1.4 times as far away as its own rows,** below the head too. The number is a decision of this guide. A title should be [closer to its own content](https://www.nngroup.com/articles/gestalt-proximity/) than to what comes before, and [1.5 times](https://designsystem.digital.gov/components/typography/) as much space above it is a good goal. If it is too little, widen the space above and not the space below. The check script compares the distances from edge to edge and from center to center. Two titles may stand nearer. The title of the screen may be as near to a button above it as to its content. <!-- pending: open | the distance between a button of the screen and the title of the screen. It has not been drawn -->

**Bad:** in a sheet, the close button and the title share a line, with folders right below. The button is taller, so the first folder stands closer to it than to the title. **Good:** the button has the first line to itself, and the title follows, close to its folders. **Also good,** above nothing but a list: the title starts the line and a small Close button ends it, in the corner. Then no button stands between the title and its rows.

<!-- figure: layout-sheet-head | left: close button and title on one line, the first row nearer to the button; right: the button above, the title close to its rows, both with distances and pressable areas drawn in; shows a fault that only another arrangement removes -->

### When space is not enough

Use a line or a fill where a group holds [several different kinds of things](https://www.nngroup.com/articles/common-region/) or where you cannot change the space. A shared boundary is a strong sign: it can [overpower distance and likeness](https://www.nngroup.com/articles/common-region/). So use few, because too many boxes and lines [only add clutter](https://www.nngroup.com/articles/common-region/). Keep a box [small beside what surrounds it](https://developer.apple.com/design/human-interface-guidelines/boxes), and inside it group with space and alignment.

The finished parts bring these signs, so do not add a second one. For other content, [look at the groups](#look-at-the-groups) in your own picture and choose the sign that makes them hold together. Draw lines at one level only, between the rows or between the groups. In one column, both look like the same border. This is a decision of this guide.

| Kind | Sign |
| --- | --- |
| Rows people read or pick from | [Space alone](#pairs-on-one-line). If they still run together, a 1 px `line` between two rows, from the start of the name to the end |
| Choices side by side | A `fill` for each, except the days of a calendar |
| Settings, or a single row that opens something | One `fill` for the group, without lines. In a sheet, rows with lines |
| Fields to type into | A `fill` for each, with its name above it. See [A field is a surface](controls.md#a-field-is-a-surface) |
| Text to read | Space alone. Only a quotation has a bar at its side |

<!-- pending: decision | the values of a detail screen are not settled by this table. See the mark under Pairs on one line -->

A sheet is already a container. Do not put its content into [another one](shape-and-depth.md#layers) that nobody needs, just as you would not put [a box into a box](https://developer.apple.com/design/human-interface-guidelines/boxes). This is a decision of this guide.

## Align

- **One starting line.** Aligned things are [easier to scan](https://developer.apple.com/design/human-interface-guidelines/layout). Titles, rows, fills and buttons start `inset-edge` inside the screen, a sheet or a dialog, and end as far from the other side. A button at the bottom is as far from the bottom. The values are a decision of this guide. What stands [alone in the middle](aesthetics.md#optical-correction) of a screen does not follow this line.
- **Text inside something starts further in:** `inset-edge` in a group with a fill, `inset-field` in a field. A finished part, such as an entry on a time axis, keeps what it brings. Bullets and quotations are indented by `inset-field`.
- **The fill of a chosen or pressed row reaches outward.** Its words stay on the line of the title and the other rows. This is a decision of this guide.
- **Words start on one line, numbers people compare** [end on one](https://design-system.service.gov.uk/components/table/).
- **Indent only what belongs to the row above,** such as a reply. [Indentation](https://developer.apple.com/design/human-interface-guidelines/layout) shows what is subordinate.
- **Small shifts.** Two starting lines are either the same or differ for a reason people can see, because [an indent says that something is subordinate](https://developer.apple.com/design/human-interface-guidelines/layout). If a shift has no meaning, remove it instead of making it larger. Only an [optical correction](aesthetics.md#optical-correction) may leave a small one. The check script finds some of these shifts, not all.
- **Align text by its language.** A paragraph of three lines or more follows [the direction of its own language](https://developer.apple.com/design/human-interface-guidelines/right-to-left), the rows of one list all follow the same.
- **Correct by eye last.** [Aesthetics](aesthetics.md#optical-correction) says what and how much.

## Put it on a grid

The starting line says where things begin at the edge. The grid says where they begin and end inside the width. [Columns, the gutters between them and the margins](https://www.nngroup.com/articles/using-grids-in-interface-designs/) make it up. The margin is `inset-edge`, the gutter is `gap-column`.

**Use four equal columns.** The number, the order below and the exceptions are decisions of this guide. [Four fit even the smallest screens](https://carbondesignsystem.com/elements/2x-grid/overview/). They can be cut in half and in half again: one thing takes all four columns, two things take two each, four things take one each. Every cut falls on an edge that is already there.

**Why it helps:** people [scan a screen more easily](https://www.nngroup.com/articles/using-grids-in-interface-designs/) when they can predict where the next thing begins. Without a grid, each group divides the width by itself. Two buttons, four times and three choices then have edges a few pixels apart, and the screen looks careless although each group is tidy.

Decide it in this order:

1. **Count what stands side by side** in each group. Most things in a phone app are alone in their row, such as a title, a field, a list or the main button. They take all four columns.
2. **Give each the same share:** two take a half, four take a quarter. Five to eight go on in the next row, at the same edges.
3. **If the words do not fit, take the next larger share,** never a smaller text. Quarters become halves, halves become a full row. Large text does the same.
4. **Three things** have no equal share here. Look at what they are first. Views to switch between are one [segmented control](controls.md#choosing), and it takes all four columns. Choices with long words go below each other. If one matters more, it takes two columns and the others one each.
5. **Fill the columns, not the gutters.** Content [stands in the columns](https://www.nngroup.com/articles/using-grids-in-interface-designs/). A gutter starts nothing and ends nothing.

**What does not follow the columns:**

- **Words and values in a row.** The name starts at the first column, and the value ends at the last one. Between them the length of the words decides.
- **What has a number of its own,** such as the seven days of a week or the hours of a day. It takes all four columns and divides them by its own number.
- **What moves under the finger,** such as a row of pictures people swipe. A picture that is cut off [shows that more follows](https://www.nngroup.com/articles/mobile-tables/).
- **What floats or stands alone in the middle,** such as a round button above a list or a symbol of an empty screen. It is as wide as its content.
- **What the system draws,** such as a tab bar or a keyboard.

A grid does not group anything. It aligns what the [distances](#group-with-space) have grouped already. Never draw it, and never stretch a thing only to fill a column.

On the web, `.choices`, the two buttons of a sheet and a comparison of four stand on the grid by themselves. For anything else, put the things into `.grid` and mark them `.half` or `.quarter`. In SwiftUI, a `LazyVGrid` with four flexible columns does the same, with `gap-column` as the spacing.

**Look at it:** lay four columns over the picture. Every edge of a fill, a picture or a button has to meet the edge of a column. If one does not, find the reason in the list above or move it.

<!-- figure: layout-grid | left: a sheet with four times, two buttons and a field, each dividing the width by itself; right: the same sheet on four columns, with the columns drawn behind the parts of both; shows that the edges of different groups meet -->

### Each pane has its own grid

A window can hold a sidebar, a list and an open item side by side. The grid belongs to one of these panes and never runs across the window. This is a decision of this guide. On Apple platforms, the frameworks [measure by the nearest container](https://developer.apple.com/documentation/swiftui/view/containerrelativeframe%28_:count:span:spacing:alignment:%29), which can be one column of a split view. [Side navigation and panels](https://atlassian.design/foundations/grid) stay out of the grid.

**Why:** the pane is the width people see the content in. The same window leaves much less of it once a sidebar opens. If the window decided, four things in a row would be squeezed beside the sidebar. If the pane decides, content of one width always looks the same, with a sidebar, without one, in a narrow window or on a phone.

**Let the width of the pane, without its margins, decide how many columns there are:**

| Content of the pane | Columns | What it holds |
| --- | --- | --- |
| Up to 40rem | 4 | One stream, as on a phone |
| Wider | 8 | Two groups side by side, four columns each |
| From 60rem | 12 | Three groups side by side, or something that needs the width, such as a picture or a table, on eight beside a group on four. Rows of names and values do not need it |

The steps, the gap between two groups and the list of panes below are decisions of this guide. One stream stops growing at [about 40rem](#narrow-and-wide), so more columns are worth something only beyond it. Near that width, a grid can go from [four to eight](https://carbondesignsystem.com/elements/2x-grid/overview/). On Apple platforms, read 40rem as 640 pt.

The middle and the quarters stay where they were when four becomes eight or twelve. So a half stays a half, and only what was too narrow for its words gets a smaller share. Four things that stood two by two on a phone now stand in one row.

**Two groups side by side** each begin at the edge of a column. The first one ends earlier, so that `gap-part` separates them and not only a gutter. Otherwise a value at the end of one group reads as part of the next.

**Which pane has a grid:**

- **A sidebar has none.** It is one list, and its rows take its width.
- **A list beside its item, and an inspector,** seldom get past four columns. Most of what they hold takes all four.
- **The open item or the main content** gets the steps of the table.
- **A sheet has a grid of its own,** inside its own edges and by its own width. It does not continue the columns behind it. A popover is [only as large as its content](https://developer.apple.com/design/human-interface-guidelines/popovers) and needs none.

**Do not derive the widths of the panes from the columns.** On a Mac, people [drag the divider](https://developer.apple.com/design/human-interface-guidelines/split-views#macOS), so set the smallest, the usual and the largest width [by the content](desktop.md#a-list-beside-what-is-open). Elsewhere, a split view brings [widths of its own](https://developer.apple.com/documentation/swiftui/view/navigationsplitviewcolumnwidth%28min:ideal:max:%29). Leave them unless the content is cut off.

**Before you add a pane, such as an inspector,** find the narrowest width in which people can still read the main one, and never take that away. If there is no room for all, the pane people need least steps back and returns by itself. This is a decision of this guide.

**When a sidebar opens or closes, ask where it goes:**

- **Beside the content:** the pane gets narrower. The margins and the gutters stay as they are, and the columns give way. If the pane ends up on another step of the table, arrange it anew once, for the width it will have, and not again and again on the way. The order stays the same. The number of columns may change, a decision of this guide, because the words have to fit first.
- **Over the content:** nothing behind it moves, because its width is the same.
- **It goes away because the window got narrow:** what is left is one pane, with the columns of its new width. [The system decides when](https://developer.apple.com/documentation/swiftui/navigationsplitview).

**By platform:**

| Platform | What differs |
| --- | --- |
| iPhone | One pane, four columns. On its side a phone gets wider but [stays low](#narrow-and-wide), so count the columns by its width and keep one pane. On iPhone Duo, an even number lets the grid [divide at the fold](https://developer.apple.com/design/human-interface-guidelines/designing-for-iphone-duo) |
| iPad | The window can have any width, and the sidebar comes and goes. The same screen passes through all three steps. Measure the pane: the size class [does not tell one step from the next](https://developer.apple.com/documentation/swiftui/environmentvalues/horizontalsizeclass) |
| Mac | The size class is [always regular](https://developer.apple.com/documentation/swiftui/environmentvalues/horizontalsizeclass) here, so measure the pane. A sidebar [folds away](https://developer.apple.com/design/human-interface-guidelines/sidebars#macOS) when the window gets narrow |
| Apple Vision Pro | The window [usually grows](https://developer.apple.com/design/human-interface-guidelines/sidebars) when a sidebar opens, and the content keeps its width |
| Apple TV | Use [Apple's grids](https://developer.apple.com/design/human-interface-guidelines/layout#tvOS) of two to nine columns, with their margins and distances |
| Apple Watch | No grid. At most [three symbols or two words](https://developer.apple.com/design/human-interface-guidelines/layout#watchOS) stand side by side |
| CarPlay | [The system lays it out](https://developer.apple.com/design/human-interface-guidelines/carplay) |
| Android | Choose the number of panes by the [window size class](https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes), and count the columns by the width each pane gets |
| Web | Measure the pane with a [container query](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries), not the window with a media query. `.columns` does this |

**Start at the margin of the system.** On Apple platforms, the title of a pane is drawn by the system, and [its margin](https://developer.apple.com/documentation/uikit/uiviewcontroller/systemminimumlayoutmargins) can differ between two panes of one window. Read it there. A fixed value leaves the first column beside the title and not below it.

**Look at it:** open the sidebar and close it, then make the window narrow. Lay the columns over each pane by itself. Does the first column begin below the title? Do words fit in every share?

<!-- figure: layout-grid-panes | one app on an iPad in three states, with the columns laid over each pane: sidebar open (eight), sidebar closed (twelve), and sidebar, list and item (four and four); shows that each pane counts for itself -->

## Narrow and wide

**Try the narrowest and the widest layout first.** That [makes testing quicker](https://developer.apple.com/design/human-interface-guidelines/layout). Then try the largest text, which needs more room too.

**Change the arrangement by the space there is,** not by [the kind of device](https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes) or its orientation. A window can be narrow on a large screen.

**Check the height too.** A phone on its side is wide enough for two panes but [too low for them](https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes). If the height runs out, as with the keyboard open, take away in this order: air, explanations that do not change the answer, buttons that can wait. The question, the field and one way to send it stay. The order is a decision of this guide.

On a narrow screen:

- **Stack** what stood side by side, and let rows [grow with their text](https://developer.apple.com/design/human-interface-guidelines/layout).
- **Keep few controls in sight,** and make the less important ones [easy to find](https://developer.apple.com/design/human-interface-guidelines/designing-for-ios).
- **Let a large table scroll sideways.** The column with the names [stays in place](https://www.nngroup.com/articles/mobile-tables/), and a cut-off column shows that more follows.
- **Never shrink the text** below [what people can read](https://developer.apple.com/design/human-interface-guidelines/typography).

In a wide window, show [more at once with fewer levels](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos). What that means depends on what the screen holds:

- **People open one item after another:** the list and the open item stand [side by side](https://developer.android.com/develop/ui/compose/layouts/adaptive/canonical-layouts). On a narrow screen, the item takes the place of the list, and going back shows the list again. Beside the open item, a name is usually enough in each row. Alone on the screen, a second line helps people recognize it. This last point is a decision of this guide.
- **One thing needs others for support,** such as a text and its comments: they stand in [a pane beside it](https://developer.android.com/develop/ui/compose/layouts/adaptive/canonical-layouts).
- **A path has several levels:** a [split view](https://developer.apple.com/design/human-interface-guidelines/split-views) shows them at once, and what is chosen in each stays marked.
- **A pane has nothing to show:** the message stands [in that pane](https://developer.apple.com/documentation/swiftui/navigationsplitview), such as `Select a department`. [Writing](writing.md#empty-screens) says what it says.
- **Several groups people look over together,** such as what is overdue, who is free and what is done: the part `.columns` puts the groups side by side, four columns for [each](#each-pane-has-its-own-grid), with its title. [The most important](https://developer.apple.com/design/human-interface-guidelines/layout) stands first.
- **Time on an axis, or a table of many columns:** the web files make the page wider by themselves.
- **Every row has the same two or three short facts,** such as author and date: give each fact [a column with a heading](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables) instead of a second line. More rows fit, and people can run down one fact. The table still stops at about 40rem, because wider its short words drift apart. On a narrow screen the facts go back below the name. This is a decision of this guide.
- **None of these,** such as a form, a list of names alone or a short comparison: one column that stops growing before a name, its value and its button drift apart. People [overlook a button far from what it acts on](https://www.nngroup.com/articles/closeness-of-actions-and-objects-gui/). The limit is about 40rem, which is a decision of this guide, and rows keep it in a wider page too. Check it with your shortest name and the button of its row. If they no longer read as one line, make the column narrower. Sentences have [a limit of their own](typography.md#line-length-and-wrapping).

Leave the rest empty. Do not widen the distances to fill it, and never add a summary, a chart or a picture for the sides. If one column is all there is, let the window [open the first time](https://developer.apple.com/documentation/swiftui/scene/defaultwindowplacement%28_:%29) about as wide as that column and its margins, and let people make it wider. In a browser the window is theirs. This is a decision of this guide.

<!-- figure: layout-widths | left: mail in a wide window, the list beside the open message; right: the same list on a phone with enlarged text, sender and date stacked; shows the same facts at every width -->

### Pages, windows and stacks

A website, a desktop app and a phone app hold their screens in different ways. [Structure](structure.md#how-the-structures-differ) says what one view holds and what going back does. For the layout, this follows:

- **If people have to compare, do not leave it to tabs or to a stack.** Put the things [side by side in one view](https://www.nngroup.com/articles/comparison-tables/). In a stack, people see [only the newest screen](https://developer.apple.com/documentation/swiftui/navigationstack).
- **When a wide layout gets narrow, its columns become a stack.** A split view on Apple platforms [does this by itself](https://developer.apple.com/documentation/swiftui/navigationsplitview).
- **A window works at every size.** People [resize it](https://developer.apple.com/design/human-interface-guidelines/windows) as they like, and on iPad they see [several of one app](https://developer.apple.com/design/human-interface-guidelines/multitasking) at once. If several are open, each needs [a title that tells them apart](https://developer.apple.com/design/human-interface-guidelines/toolbars).

## Scroll

- **Show that more follows.** Let something be [cut off at the edge](https://developer.apple.com/design/human-interface-guidelines/scroll-views). A large gap or a full line there [can look like the end](https://www.nngroup.com/articles/illusion-of-completeness/).
- **Never let content stop in the open.** Where people see no edge, words that end halfway look like a fault, because nothing explains where the rest went. So everything that scrolls goes somewhere people can see:
  - **behind a surface,** with an edge of its own, such as a sheet, a bar with a fill that differs from the screen, or the end of the screen itself
  - **into a soft transition,** in which it gets paler and out of focus until it is gone, as below the bars of iOS and macOS

  A bar with the same color as the screen is the usual cause. It hides what is behind it, but nobody sees the bar. Give it a visible surface, or take its color away and let the content fade under it. The same holds for controls: [no solid or half-solid color beneath them, but a scroll edge effect](https://developer.apple.com/design/human-interface-guidelines/layout#Visual-hierarchy). In SwiftUI, put the bar in [`safeAreaBar`](https://developer.apple.com/documentation/swiftui/view/safeareabar%28edge:alignment:spacing:content:%29-9hwgb), which brings the effect, and not in `safeAreaInset` with a background. In the web files, `.top` and `.bar` do it. [The bar at the top](#the-bar-at-the-top) has its own steps. That nothing may stop in the open is a decision of this guide.

  The fault is there even if nobody sees it yet, because short content does not reach the bar. So look at every edge with the longest content, with the largest text and halfway through a scroll.

<!-- figure: layout-no-cut | avoid: a list that ends in the middle of its letters above a button, on a ground of the same color; prefer: the same list going behind the button and fading below it | words end behind something people see, or they fade -->

  **Choose by what stays in place.** Neither way is better everywhere:

  | What stays | How the rest goes | Why |
  | --- | --- | --- |
  | A few controls that float over the content, such as a button or a title | It fades, without a line | There is no pane. A line would draw one and cut the screen in two |
  | A pane that people read together with what moves, such as the names in a table or the hours beside a day | It goes behind an edge | People have to see where the pane ends. Letters that only get paler look like a fault in the text |

  On Apple platforms, the system has both: [a soft one for a subtle boundary and a hard one for a clear line](https://developer.apple.com/documentation/swiftui/scrolledgeeffectstyle). [Pinned table headers](https://developer.apple.com/design/human-interface-guidelines/scroll-views) get the more solid one. Which one belongs to which case here is a decision of this guide.

  **Build the edge of a pane in steps.** This is a decision of this guide. A line alone is good: it says where the pane ends. The best edge also lets people see that the content goes on behind it:

  1. **A blur without a color of its own.** What went behind still shows, but cannot be read.
  2. **A ground that fades across the pane.** It is whole at the outer side and thinner toward the edge, so what lies behind never reaches the far side. At the edge it still covers enough that the shapes stay fainter than the pane's own words. Too thin, and they look like smudges. Too thick, and nothing shows, so only the line is left.
  3. **A very pale line at the edge.** Sharp beside blurred already separates the two, so the line only has to make the edge exact. Without the blur, as with reduced transparency, it has to do that alone and gets the color of the other lines.

  At rest nothing is behind the pane, so it shows none of this at its side. Check that the words of the pane keep [their contrast](accessibility.md) over everything that can pass behind them. In the web files, `.compare` and `.axis` do it.

<!-- figure: layout-pane-edge | avoid: a table scrolled sideways, where the values only get paler beside the names | prefer: a line at the end of the names | best: a very pale line, with the values going on behind it, blurred and faint | a line says where the names end, and the blur behind it that the values go on -->

- **What lies on top covers, and nothing is erased around it.** A line that goes on behind a card reaches the curve of its corner. Wiped out beside the corner, it looks cut off, and the card no longer seems to lie on it. This is a decision of this guide.
- **Treat an edge only where something stays in front of it.** A block with a fill of its own, such as a block of code, may simply cut its lines at its side, because people see the block end there. A blur or a fade there explains nothing. The head of the block does need it once it stays in place, because the lines go on behind its words. This is a decision of this guide.
- **Avoid one scroll inside another** [in the same direction](https://developer.apple.com/design/human-interface-guidelines/scroll-views). Across each other they are fine.
- **Keep little in place.** A bar that stays takes space from the content, so make it [small and clearly set apart](https://www.nngroup.com/articles/sticky-headers/). On Apple platforms, a [scroll edge effect](https://developer.apple.com/design/human-interface-guidelines/scroll-views) keeps its controls distinct from what passes under it. It must not [hide what has the focus](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html). A state that only accompanies the work folds into one line and steps back while people type. This is a decision of this guide.
- **New content never moves what people are reading.** They [lose their place or press the wrong thing](https://web.dev/articles/cls). Follow a text that is still being written only until its first line reaches the top. This is a decision of this guide. [Conversation](conversation.md#new-messages-and-the-scroll) goes through every case.
- **Scroll for people only as far as needed** to show [a result, a selection or the place they type](https://developer.apple.com/design/human-interface-guidelines/scroll-views).

### The bar at the top

It holds the way back, the title and one or two actions. On Apple platforms, take the bar of the system and leave out [a background of your own](https://developer.apple.com/design/human-interface-guidelines/toolbars#Best-practices). The system decides [how the edge looks](https://developer.apple.com/documentation/swiftui/scrolledgeeffectstyle). The rest is for a bar you draw yourself, such as on the web. Its look is a decision of this guide.

1. **The bar has no ground.** Only its words and symbols stand there. No strip, no line and no shadow lies behind them.
2. **What passes goes on behind it,** up to the edge of the screen, and people see it between the title and the buttons. If it is gone before it reaches the bar, the empty area left over looks like a strip, too.
3. **It gets paler and softer on the way up.** This starts about one line below the bar, so nobody can say where the bar begins. Most of it comes from paler. The blur stays weak enough that letters still look like letters. A strong blur turns lines into gray bands, and those are a ground again.
4. **It shows as much in dark as in light.** Judge that by eye, not by a number: on a dark screen, the same cover hides much more of the text, even where the contrast ratio is the same. So cover less there.
5. **The words of the bar come first.** They have the `text` color and the strong weight, and keep [their contrast](accessibility.md) over everything that can pass. If pictures or strong colors pass, give the title and each button a surface of its own, as the system does with [its material for controls](https://developer.apple.com/design/human-interface-guidelines/materials), and still none to the bar.
6. **At the top of the page, none of this shows.** Nothing has passed yet. The large title says where people are, and the small one [comes into the bar](https://developer.apple.com/design/human-interface-guidelines/toolbars#iOS) once the large one has gone under it. The effect behind the bar follows the scroll, and the small title [plays by itself](motion.md#follow-the-scroll-or-play).
7. **What stays right below the bar stays sharp.** If the names of a table stop there, the effect ends above them.

**Find the values on the screen.** Stop a long text halfway through a line, once in light and once in dark, and put the two side by side. Cover less until the lines behind the title can be seen, then more until the title is read first. Do it again with the largest text. In the web files, `.top` covers 72% in light and 35% in dark, and its blur grows to `blur-top`. Start there, and look again if your grays or your text are different.

**A bar with a wide control is another case,** such as the main button at the bottom or a search field over a list. Halves of words beside it or through it look like a fault. There, what passes is gone where the control starts. When people ask for less transparency, every bar [gets a full ground](https://developer.apple.com/documentation/swiftui/environmentvalues/accessibilityreducetransparency).

<!-- figure: layout-top-bar | avoid: a long text scrolled below a bar with a gray ground of its own; prefer: the same text going on behind the title, paler and softer up to the edge | the bar has no ground, and the text goes on behind its title -->

## Platform considerations

- **iOS, iPadOS.** What can be pressed is at least [44 × 44 pt](https://developer.apple.com/design/human-interface-guidelines/buttons). Decide by [size class](https://developer.apple.com/design/human-interface-guidelines/layout), not by device, and respect the safe areas. Controls in the middle or at the bottom are [easier to reach](https://developer.apple.com/design/human-interface-guidelines/designing-for-ios).
- **macOS.** Use the default of [28 × 28 pt](https://developer.apple.com/design/human-interface-guidelines/accessibility). Use a large display to [show more with fewer nested levels](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos). Keep what people need [away from the bottom edge](https://developer.apple.com/design/human-interface-guidelines/layout) of a window, which often hangs below the screen.
- **Web.** What can be pressed is at least [24 × 24 CSS px](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html), except a link in a sentence. At 320 CSS px, only what needs two directions, such as a table or a time axis, [scrolls sideways](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html).

On Apple platforms, system lists, forms and bars keep their own distances and heights. Use the tokens for what you stack yourself, then judge the picture. SwiftUI does not cut text to its letters, and nobody has measured the values there.

## Specifications

{{table gap}}

{{table inset}}

Only `inset-edge` and the heights change with a mouse. The names, how many there are and the values are a decision of this guide. The values were picked from the range measured in well-made products or from sizes this guide had, and no experiment says they are the best. What has to hold is their order: the distance inside a group is smaller than the one around it, and a title is [closer to its own content](https://www.nngroup.com/articles/gestalt-proximity/) than to what comes before. If a value no longer fits, change the token, check the whole order again and [blur the picture](#look-at-the-groups).

A control is at least this high and grows with its text. If less is drawn, enlarge [the pressable area](https://developer.apple.com/design/human-interface-guidelines/buttons), not the drawing:

{{table size}}

## Check

Answer from the picture. [Planning](planning.md#check) asks whether every fact is there and can be compared.

- Can you name one of the five relationships for every distance outside finished controls and rows?
- Is the nearest thing to every row its title or another row, never a button of the screen?
- Does the content begin right after the title and at most one remark, without a second title, a count or a summary?
- Is the first row about as far from its title as from the next row, and what stands above the title at least 1.4 times as far?
- Blurred, do you see the groups of your `Groups` line, in its order?
- Is each name nearest to its own value, and each button near what it acts on?
- Does each row say enough to recognize the thing without opening it?
- If a color appears in several groups, does it mean the same in each?
- On a phone, do the buttons of the rows stand at the trailing end? In one list, are most rows empty at the end, and does no row have two things there?
- In a wide window, do people scroll for a group that would have room beside another?
- Put the wide picture beside the one of the phone. If only the margins grew, which case under [Narrow and wide](#narrow-and-wide) did you rule out, and why?
- Scroll the longest content slowly past every bar and edge, with the largest text too. Does it go behind a surface people see, or fade? Does it stop in the open anywhere? Scroll every table and time axis sideways as well. Is there an edge beside the column that stays?
- Halfway through a long text, do lines still show behind the title of the bar at the top, about as much in dark as in light? Does no strip appear there?
- In a sheet you drew yourself, do the four sides belong together?
- Does everything start on one line, apart from what stands alone in the middle?
- With the columns laid over each pane by itself, does every fill, picture and button begin and end on the edge of a column?
- After the sidebar opens and after it closes, do the words still fit, and does the first column begin below the title?
- Is the page's own CSS free of margins, padding and gaps in px?
- If more follows, below or beside, is a part of it in sight?
- With pressable areas drawn in, is there room around each button that closes, deletes or leaves?
- Does the screen work at its narrowest, its widest and with the largest text, with the same functions?

## Related

- [Planning](planning.md): facts, order and the path of a visit
- [Arrangements](arrangements.md): a time axis, things side by side
- [Structure](structure.md): pages, windows and stacks
- [Hierarchy](hierarchy.md): what is read first
- [Shape and depth](shape-and-depth.md): corners and layers
- [Controls](controls.md): fields, sheets and menus
- Apple: [Layout](https://developer.apple.com/design/human-interface-guidelines/layout), [Lists and tables](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables), [Scroll views](https://developer.apple.com/design/human-interface-guidelines/scroll-views), [Split views](https://developer.apple.com/design/human-interface-guidelines/split-views), [Windows](https://developer.apple.com/design/human-interface-guidelines/windows)
