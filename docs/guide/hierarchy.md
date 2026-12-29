# Hierarchy

Visual hierarchy guides reading order and defers secondary information until needed.

Position, size, weight, color and spacing [direct attention](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/) together. Titles alone cannot establish hierarchy.

Translate the first, second and third answers in the [plan](planning.md) into visual ranks. Terms in `code` denote roles from [Typography](typography.md#specifications) and [Color](color.md#specifications). *Components* are the ready-made elements in the [web files](../DESIGN.md#web-files).

## Best practices

**Make prominent text informative.** Users often [scan titles and skip the text below](https://www.nngroup.com/articles/layer-cake-pattern-scanning/). Write [specific](https://www.nngroup.com/articles/headings-pickup-lines/) titles that stand alone. `Status` and `Date` name categories, while `Due tomorrow` answers a question.

**Place key information first.** Users typically start reading [near the top on the leading side](https://developer.apple.com/design/human-interface-guidelines/layout), so position alone conveys priority.

**Limit emphasis.** [Emphasizing everything](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/) obscures priorities.

**Keep essential information visible.** Dim symbols among brighter ones were [detected later](https://ntrs.nasa.gov/api/citations/20040082236/downloads/20040082236.pdf). Lower contrast also [reduces readability](https://www.nngroup.com/articles/principles-visual-design/).

**Match emphasis to importance.** De-emphasize [occasionally consulted details](https://developer.apple.com/design/human-interface-guidelines/feedback). Surface loss warnings [in time to act](https://developer.apple.com/design/human-interface-guidelines/feedback).

**Style equal ranks consistently.** Keep titles at the same level visually identical. Similar size and appearance imply [equal importance and shared type](https://www.nngroup.com/articles/gestalt-similarity/).

**Use strong or bold titles.** Follow the sizes and weights in the [roles](typography.md#specifications). Only [quiet group titles](#choose-the-title-of-a-group) take less emphasis.

**Preserve [hierarchy](https://developer.apple.com/design/human-interface-guidelines/typography) at larger text sizes.** Keep key information near the top.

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
4. **Remove unnecessary text.** Every extra one [competes with those that matter](https://www.nngroup.com/articles/aesthetic-minimalist-design/).
5. **Give each rank a look** with the [table below](#give-each-rank-its-look).

Where a document settles what leads:

| Screen | Leads | Steps back |
| --- | --- | --- |
| A chart | [The data](https://developer.apple.com/design/human-interface-guidelines/charts) | Axes, names and descriptions |
| A document, a photo or a video in full screen | [The content](https://developer.apple.com/design/human-interface-guidelines/going-full-screen) | Bars and tools, hidden until people ask for them |
| A comparison | [The facts people care about](https://www.nngroup.com/articles/comparison-tables/) | Facts few people care about, which are left out |
| A form | [The question or the names of the fields](https://design-system.service.gov.uk/get-started/labels-legends-headings/) | Hints |

## Let each title do a job

**Hide each title temporarily.** If no meaning is lost, omit the visible title, including [redundant window titles](https://developer.apple.com/design/human-interface-guidelines/toolbars). Keep the group name [in code](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html) for screen readers.

**Avoid repeating a title below it.** Under `Unpaid`, omit that word from row labels and tags. Similarly, [shorten](https://developer.apple.com/design/human-interface-guidelines/carekit#Tasks) task descriptions when context makes the meaning clear.

**Avoid a second title or title-like summary below the screen title.** Counts and labels such as `Overview` repeat information in the title and rows. See [Layout](layout.md#keep-the-head-short) for permitted content.

**Define groups and their order independently of titles.** Follow [Layout](layout.md#decide-the-groups).

**Write informative titles.** Use [short](https://developer.apple.com/design/human-interface-guidelines/toolbars) noun phrases. Choose the first matching row.

| If | The title is | Example |
| --- | --- | --- |
| The screen asks for one thing only | [What it asks for](https://design-system.service.gov.uk/get-started/labels-legends-headings/), once and not again above the field | `Reason for the refund` |
| It stands above a chart | [What the chart says](https://developer.apple.com/design/human-interface-guidelines/charting-data) | `Light rain in the next hour` |
| The screen is one step or part of something larger | Its own name, with the larger unit [in a quiet line above](https://design-system.service.gov.uk/styles/headings/) | `Refunds`, above it `Order 1042` |
| None of these | [What the section holds](https://www.w3.org/WAI/WCAG22/Understanding/headings-and-labels.html) | `Contact` |

**Do not use the name of the app** as [the title of a window](https://developer.apple.com/design/human-interface-guidelines/toolbars). It does not say where people are.

**A title that is also a control** needs [a sign that it can be pressed](controls.md#specifications), because controls have to [differ from content](https://developer.apple.com/design/human-interface-guidelines/layout).

### Choose the title of a group

For groups of rows, determine whether users look for a group or an item name first. Apply the first matching row.

| If | The title is | Such as |
| --- | --- | --- |
| There is only one group, or its rows already show what kind they are | Not on the screen. Space is enough | One list, folders with a symbol above notes without one |
| People go to the group first and then look into it | Large: `heading` in `muted` | Deliveries by state, the months of a calendar |
| People look for a name, and the group only helps | Quiet: `caption` in medium and `pale` | A sidebar, search results, a long list of files |

**Use one title style per level.** Different styles suggest that one group contains the other.

**Check it with a real question,** such as *What is late?* or *Where is the note about taxes?* Answer it on the picture and notice what you read first, a title or a name. Then blur the picture: large titles appear before the names, quiet ones after them. If it is the other way around, take the other kind.

## Rank facts that contain each other

Give parent and child items different ranks. Examples include months, days and times, countries and cities, and orders and their items.

1. **Say what contains the others once,** at the place that holds them all. If every row repeats it, people read the same words again and again to find the part that differs.
2. **Let the place show the rank.** What belongs to a line above it is [indented](https://developer.apple.com/design/human-interface-guidelines/layout#Visual-hierarchy), and what belongs together stands [closer than what does not](layout.md#one-owner-for-each-distance). Size and weight only support this. A bigger word above a flat list is not a rank yet.
3. **Let the lowest rank carry only what is new in it.** Below a day, a row needs the time and not the date.

4. **Then let gray follow what people need, not what contains what.** Place has shown the structure, so [the grays](#rank-with-gray-first) are free to show the order of reading. In a list of events, people look for a name or the number of a day, so both are `text`. They read the month once, so it is `muted`, though it contains everything, and still strong, because it is a title. The time and the weekday only add to what they found, so they take `pale`. In a timetable people look for the time, so there the time is `text`.

If people choose one of the values, the chosen one can be the title of its group, as in `Wednesday, December 23` above a row of days. It then holds the month. Choosing a day and choosing a time stay two parts.

<!-- figure: hierarchy-contained | avoid: a list of events, each with its name and its whole date in the same look | prefer: the same events under the month and beside their day, with only the time in the row, all in one color | best: the same places, with the month in muted and the weekdays and times in the paler `pale`, so that names and days are read first | place shows what belongs together, and gray shows what to read first -->

## Rank with gray first

On every screen, determine when each text is needed before increasing size or weight. Uniform darkness forces users to read everything. Use [color alongside size and weight](https://developer.apple.com/design/human-interface-guidelines/typography) and lighter tones for [secondary and tertiary content](https://developer.apple.com/design/human-interface-guidelines/color).

| People | Such as | Color |
| --- | --- | --- |
| Look for it, or decide by it | A name, the title of the screen, a value they compare | `text` |
| Read it once, or right after the name | The large title of a group of rows, the line below the title of the screen, a hint below the title of a group, the value that belongs to a name | `muted` |
| Read it only as an addition, or no longer need it | The remark below a name, a caption, the quiet title of a group, what is done | [`pale`](color.md#choose-a-gray) |

- **A fact people need for a decision stays `text`.** If the deadline decides which order comes first, it does not belong in a pale remark.
- **The same kind of fact has the same gray in every row.** Only what is done steps back, and then the whole row does, the name too.
- **Then blur the screen,** or [squint](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/) from a step away. The title, the groups and the names should appear in this order, with [quiet titles](#choose-the-title-of-a-group) after the names. If you see one even gray, too much is `text`.

## Give each rank its look

**Assign `title` once per screen or split pane.** Reserve the [largest type](https://www.nngroup.com/articles/principles-visual-design/) for the most important content. When users primarily need a number such as monthly spending or temperature, make it the `title` and screen header. A row count does not qualify. Otherwise apply it to the screen title, unless [it adds no information](#let-each-title-do-a-job).

Use these component roles for the remaining text.

| Rank | Look |
| --- | --- |
| The title of a sheet, and of a group on a screen or in an article. In a sheet, the title of a group only if it has other titles below it | `heading`. Above rows, [large or quiet](#choose-the-title-of-a-group) |
| A title inside such a group, any other title of a group in a sheet, the name of an empty state above its sentence, the title of a dialog or a top bar, and the name of a column | `label`, strong |
| The content | `label`, `body` or `read`, as [Typography](typography.md#choose-the-role) says |
| A name and the value on the same line | `label` for both, the value in `muted`. If people compare the values, such as prices, they are `text` |
| The name of a field | `caption` |
| What only adds to a line, and the name above a single value or number | `caption` in `pale` |

- **Text on one line has one size.** If a part of it matters less, such as the `6 seats` after the name of a room, make it paler or lighter, never smaller. Small text stands only on a line of its own, such as a remark or the name of a field. A [tag](controls.md#a-tag-is-not-a-button) has a ground, so it is a mark beside the row and not a part of the line.
- **A title the table does not cover takes the role of the content right below it, in strong.** On [macOS](https://developer.apple.com/design/human-interface-guidelines/typography), too, a headline and body text differ only in weight. So the third level of an article is `read` in strong. On a time axis, where the content is a `caption`, the name of a lane is a strong `caption`.
- **Rank a button by its style,** [not by its size](https://developer.apple.com/design/human-interface-guidelines/buttons). [Color](color.md#the-dark-button) says how many stand out.

## Emphasize rarely

[Too much bold](https://www.gov.uk/guidance/style-guide/a-to-z) hides what people should pay attention to. In an experiment, one colored word was [skipped less often](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0210900). With three, the effect was gone.

**Use strong text for information users must find at a glance.** Always emphasize titles. Depending on the screen, also consider the current selection, primary button or user’s own entry. Read only the strong text. Return non-title text to regular weight if users can still find what they need.

**Keep warnings at the surrounding text size.** Distinguish them with color and an icon. [State the warning in words](https://developer.apple.com/design/human-interface-guidelines/color) as well.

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

A compact, dark icon can dominate its label. **Soften the icon color until the label stands out first. Keep its size unchanged.** Match [the label’s weight](https://developer.apple.com/design/human-interface-guidelines/icons). See [Icons](icons.md#lower-the-color) for steps and exceptions.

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
