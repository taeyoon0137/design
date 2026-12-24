# Hierarchy

Hierarchy decides what people read first, what they read next and what waits until they need it.

It [guides the eye](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/) by place, size, weight, color and space. Titles alone do not do that.

The [plan](planning.md) names the first, second and third answer. This chapter turns that order into ranks. Words in `code` are roles from [Typography](typography.md#specifications) and [Color](color.md#specifications). *The parts* are the finished elements in the [web files](../DESIGN.md#web-files).

## Best practices

**Make the strongest text say something.** People who scan [read titles and skip the text below](https://www.nngroup.com/articles/layer-cake-pattern-scanning/), so a title has to make sense alone and be [specific](https://www.nngroup.com/articles/headings-pickup-lines/). `Status` or `Date` only names a kind of thing. `Due tomorrow` answers a question.

**Put the most important first.** People usually begin [near the top, at the side where reading starts](https://developer.apple.com/design/human-interface-guidelines/layout), so place already gives rank.

**Let only a few things stand out.** If [everything stands out](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/), nothing does.

**Be careful when you quiet a fact people need.** Among brighter ones, dim symbols on a display were [found later](https://ntrs.nasa.gov/api/citations/20040082236/downloads/20040082236.pdf), and less contrast makes it [harder to read](https://www.nngroup.com/articles/principles-visual-design/).

**Match the strength to the importance.** What [people only look at when they need it](https://developer.apple.com/design/human-interface-guidelines/feedback) stays quiet. What warns them of a loss [has to reach them in time](https://developer.apple.com/design/human-interface-guidelines/feedback).

**Give equal things an equal look.** Titles of one rank look the same. Things of one size and look seem [equally important and of one kind](https://www.nngroup.com/articles/gestalt-similarity/).

**Make titles strong or bold.** This is a decision of this guide. The [roles](typography.md#specifications) hold the sizes and weights. Only [the quiet title of a group](#choose-the-title-of-a-group) steps back.

**Keep the order when the text grows.** With larger text, the [ranks stay](https://developer.apple.com/design/human-interface-guidelines/typography) and the most important things stay near the top.

<!-- figure: hierarchy-kind-or-answer | left: a library page whose strong words are Status, Branch and Shelf, with the values in gray | right: the same facts with "On the shelf in Central" as the strong title | the strong words carry the answer, not the name of a kind -->

## Decide the ranks

1. **Take the first answer from the plan** and put it [first](https://developer.apple.com/design/human-interface-guidelines/writing).
2. **Sort every other text into one of three groups.** [Up to three](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/) steps are easy to tell apart.

   | The text | Its rank |
   | --- | --- |
   | Answers the first question, or is what people decide now | Leads |
   | Is needed for that decision, or is what people read and edit | Content |
   | Only frames, explains or adds | Supports |

3. **Look for more than one leader.** [No more than two](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/) things should be large on one screen.
4. **Remove a text that nobody needs.** Every extra one [competes with those that matter](https://www.nngroup.com/articles/aesthetic-minimalist-design/).
5. **Give each rank a look** with the [table below](#give-each-rank-its-look).

Where a document settles what leads:

| Screen | Leads | Steps back |
| --- | --- | --- |
| A chart | [The data](https://developer.apple.com/design/human-interface-guidelines/charts) | Axes, names and descriptions |
| A document, a photo or a video in full screen | [The content](https://developer.apple.com/design/human-interface-guidelines/going-full-screen) | Bars and tools, hidden until people ask for them |
| A comparison | [The facts people care about](https://www.nngroup.com/articles/comparison-tables/) | Facts few people care about, which are left out |
| A form | [The question or the names of the fields](https://design-system.service.gov.uk/get-started/labels-legends-headings/) | Hints |

## Let each title do a job

**Cover each title** and ask what gets lost. If nothing does, you can take it off the screen, also in [a window whose title seems redundant](https://developer.apple.com/design/human-interface-guidelines/toolbars). Keep it [in the code](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html) as the name of the group for screen readers.

**What the title says, nothing below it needs to repeat.** Below `Unpaid`, a row leaves it out, in words and as a tag. The words of a task are an example: where the context makes their meaning clear, [use fewer](https://developer.apple.com/design/human-interface-guidelines/carekit#Tasks).

**Put no second title below the title of the screen,** and no summary that looks like one. A count or a word such as `Overview` only repeats what the title and the rows say. [Layout](layout.md#keep-the-head-short) says what may stand there. This is a decision of this guide.

**A title is not what makes a group.** This is a decision of this guide. [Layout](layout.md#decide-the-groups) decides the groups and their order.

**Then let it say something.** Titles are nouns, not sentences, which is a decision of this guide. Keep them [short](https://developer.apple.com/design/human-interface-guidelines/toolbars). Take the first row that fits:

| If | The title is | Example |
| --- | --- | --- |
| The screen asks for one thing only | [What it asks for](https://design-system.service.gov.uk/get-started/labels-legends-headings/), once and not again above the field | `Reason for the refund` |
| It stands above a chart | [What the chart says](https://developer.apple.com/design/human-interface-guidelines/charting-data) | `Light rain in the next hour` |
| The screen is one step or part of something larger | Its own name, with the larger unit [in a quiet line above](https://design-system.service.gov.uk/styles/headings/) | `Refunds`, above it `Order 1042` |
| None of these | [What the section holds](https://www.w3.org/WAI/WCAG22/Understanding/headings-and-labels.html) | `Contact` |

**Do not use the name of the app** as [the title of a window](https://developer.apple.com/design/human-interface-guidelines/toolbars). It does not say where people are.

**A title that is also a control** needs [a sign that it can be pressed](controls.md#specifications), because controls have to [differ from content](https://developer.apple.com/design/human-interface-guidelines/layout).

### Choose the title of a group

This is for groups of rows. Ask: *Do people look for the group first, or for a name?* Take the first row that fits:

| If | The title is | Such as |
| --- | --- | --- |
| There is only one group, or its rows already show what kind they are | Not on the screen. Space is enough | One list, folders with a symbol above notes without one |
| People go to the group first and then look into it | Large: `heading` in `muted` | Deliveries by state, the months of a calendar |
| People look for a name, and the group only helps | Quiet: `caption` in medium and step 15 | A sidebar, search results, a long list of files |

**One level of a screen has one kind.** Two kinds would say that one group contains the other.

**Check it with a real question,** such as *What is late?* or *Where is the note about taxes?* Answer it on the picture and notice what you read first, a title or a name. Then blur the picture: large titles appear before the names, quiet ones after them. If it is the other way around, take the other kind.

This section is a decision of this guide.

## Rank facts that contain each other

A month contains days, and a day contains times. So a month, a day and a time do not have the same rank, and neither do a country and its cities, or an order and its items. The four steps are a decision of this guide.

1. **Say what contains the others once,** at the place that holds them all. If every row repeats it, people read the same words again and again to find the part that differs.
2. **Let the place show the rank.** What belongs to a line above it is [indented](https://developer.apple.com/design/human-interface-guidelines/layout#Visual-hierarchy), and what belongs together stands [closer than what does not](layout.md#one-owner-for-each-distance). Size and weight only support this. A bigger word above a flat list is not a rank yet.
3. **Let the lowest rank carry only what is new in it.** Below a day, a row needs the time and not the date.

4. **Then let gray follow what people need, not what contains what.** Place has shown the structure, so [the grays](#rank-with-gray-first) are free to show the order of reading. In a list of events, people look for a name or the number of a day, so both are `text`. They read the month once, so it is `muted`, though it contains everything, and still strong, because it is a title. The time and the weekday only add to what they found, so they take step 15. In a timetable people look for the time, so there the time is `text`.

If people choose one of the values, the chosen one can be the title of its group, as in `Wednesday, December 23` above a row of days. It then holds the month. Choosing a day and choosing a time stay two parts.

<!-- figure: hierarchy-contained | avoid: a list of events, each with its name and its whole date in the same look | prefer: the same events under the month and beside their day, with only the time in the row, all in one color | best: the same places, with the month in muted and the weekdays and times in the paler step 15, so that names and days are read first | place shows what belongs together, and gray shows what to read first -->

## Rank with gray first

Do this on every screen, before you make anything larger or bolder. If all text is equally dark, people have to read all of it. Use [color beside size and weight](https://developer.apple.com/design/human-interface-guidelines/typography) to show the order, with paler steps for [secondary and tertiary content](https://developer.apple.com/design/human-interface-guidelines/color). Ask of each text when people need it:

| People | Such as | Color |
| --- | --- | --- |
| Look for it, or decide by it | A name, the title of the screen, a value they compare | `text` |
| Read it once, or right after the name | The large title of a group of rows, the line below the title of the screen, a hint below the title of a group, the value that belongs to a name | `muted` |
| Read it only as an addition, or no longer need it | The remark below a name, a caption, the quiet title of a group, what is done | [Step 15](color.md#choose-a-gray) |

- **A fact people need for a decision stays `text`.** If the deadline decides which order comes first, it does not belong in a pale remark.
- **The same kind of fact has the same gray in every row.** Only what is done steps back, and then the whole row does, the name too.
- **Then blur the screen,** or [squint](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/) from a step away. The title, the groups and the names should appear in this order, with [quiet titles](#choose-the-title-of-a-group) after the names. If you see one even gray, too much is `text`.

The table and these rules are a decision of this guide.

## Give each rank its look

**First decide what takes `title`.** The role is made for one thing on a screen, or for one on each side of a split screen: the [largest text](https://www.nngroup.com/articles/principles-visual-design/) belongs to the most important thing. If a number is what people came for, such as what they spent this month or a temperature, the number is the `title` and the head of the screen. A count of the rows below it is not. Otherwise the title of the screen is, unless [nothing is lost without it](#let-each-title-do-a-job).

Then give every other text its look. The parts use the roles like this:

| Rank | Look |
| --- | --- |
| The title of a sheet, and of a group on a screen or in an article. In a sheet, the title of a group only if it has other titles below it | `heading`. Above rows, [large or quiet](#choose-the-title-of-a-group) |
| A title inside such a group, any other title of a group in a sheet, the name of an empty state above its sentence, the title of a dialog or a top bar, and the name of a column | `label`, strong |
| The content | `label`, `body` or `read`, as [Typography](typography.md#choose-the-role) says |
| A name and the value on the same line | `label` for both, the value in `muted`. If people compare the values, such as prices, they are `text` |
| The name of a field | `caption` |
| What only adds to a line, and the name above a single value or number | `caption` in step 15 |

- **Text on one line has one size.** If a part of it matters less, such as the `6 seats` after the name of a room, make it paler or lighter, never smaller. Small text stands only on a line of its own, such as a remark or the name of a field. A [tag](controls.md#a-tag-is-not-a-button) has a ground, so it is a mark beside the row and not a part of the line. This is a decision of this guide.
- **A title the table does not cover takes the role of the content right below it, in strong.** On [macOS](https://developer.apple.com/design/human-interface-guidelines/typography), too, a headline and body text differ only in weight. So the third level of an article is `read` in strong. On a time axis, where the content is a `caption`, the name of a lane is a strong `caption`.
- **Rank a button by its style,** [not by its size](https://developer.apple.com/design/human-interface-guidelines/buttons). [Color](color.md#the-dark-button) says how many stand out.

## Emphasize rarely

[Too much bold](https://www.gov.uk/guidance/style-guide/a-to-z) hides what people should pay attention to. In an experiment, one colored word was [skipped less often](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0210900). With three, the effect was gone.

**Keep strong text for what people have to find without reading the rest.** Titles are strong anyway. Beside them, that may be the current choice, the main button or the person's own entry. What qualifies depends on the screen. Read only the strong words. If one that is not a title can turn regular and people still find what they came for, make it regular.

**A warning keeps the size of the text around it.** A color and a symbol set it apart, not larger text. This is a decision of this guide. Its words [say it, too](https://developer.apple.com/design/human-interface-guidelines/color).

<!-- pending: decision | the color of a warning, and from when an expiry becomes one. See the same mark in color.md -->

**To lower a text:**

1. [Leave it out](https://developer.apple.com/design/human-interface-guidelines/writing) if the screen works without it.
2. Show it [only when people ask for it](https://www.nngroup.com/articles/progressive-disclosure/), if few need it.
3. Move it behind [what matters more](https://developer.apple.com/design/human-interface-guidelines/layout).
4. Give it a [paler gray](#rank-with-gray-first), and the role `caption` if it only adds to a line.

Pale text still has to be [readable](color.md#contrast).

<!-- figure: hierarchy-quiet-first | left: a budget screen where the amount left grew larger while the names of five amounts stay strong | right: the amount in its normal role and those names in muted | the number leads because its neighbors step back -->

## Numbers and their units

**Show units [in a consistent way](https://analysisfunction.civilservice.gov.uk/policy-store/releasing-statistics-in-spreadsheets/).** Where two numbers have different units, each says its own: `2 boxes, 16 cups`.

**Say a shared unit once.** Where a chart has little room, `km` can stand in [the title](https://developer.apple.com/design/human-interface-guidelines/charts) instead of beside every number.

## Balance symbols and words

A symbol is a compact dark shape, so it can outrank its word. **Lower the color of the symbol until the word comes first, never its size.** This is a decision of this guide. Both keep [the same weight](https://developer.apple.com/design/human-interface-guidelines/icons). [Icons](icons.md#lower-the-color) has the rule, the steps and the exceptions.

## Example: a book in a library

Can someone pick up this book today?

- **Weak.** `Book details` is the title. Below it stand `Author`, `Status`, `Branch` and `Shelf` in strong text, with gray values. Every name leads and no answer does.
- **Better.** The name of the book is the `title`, with the author in `muted` below. The first part is called `On the shelf in Central` and gives the shelf number in `text`. `Other branches` follows, with a row for each. **Reserve in Central** is the main button.

## Check

- Read only the strong words. Do they say [what this screen is for](https://www.nngroup.com/articles/layer-cake-pattern-scanning/)?
- [Blurred](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/), do the title, the groups and the names still appear in this order, or the names first if the titles are quiet?
- Does the content begin right after the title and at most one remark?
- Does every line of text have one size?
- Cover each title. Is something lost every time?
- Do titles of one rank look the same, and is each strong or bold, unless it is the quiet title of a group?
- Read only the quiet words. Are they still easy to read?
- Does what warns of a loss [reach people in time](#best-practices)?
- Name what people look for on this screen. Is it darker than everything they read once or only afterward?
- Do you read each word before its symbol?

## Related

[Planning](planning.md) · [Layout](layout.md) · [Typography](typography.md) · [Color](color.md) · [Icons](icons.md) · [Writing](writing.md) · Apple's [Layout](https://developer.apple.com/design/human-interface-guidelines/layout) and [Typography](https://developer.apple.com/design/human-interface-guidelines/typography)
