# Arrangements

How to decide when two arrangements fit, and the rules for the two that need their own: time on an axis, and things side by side.

[Layout](layout.md#choose-an-arrangement) says when each is right. Its groups, distances and lines apply here too. Words in `code` are tokens, or roles from [Color](color.md#specifications) and [Typography](typography.md#specifications). *The parts* are the finished elements in the [web files](../DESIGN.md#web-files).

## When two arrangements fit

- **List or cards?** A list if people search or compare, because its facts stand at [predictable places](https://www.nngroup.com/articles/cards-component/). Cards if people browse things of different kinds.
- **List or grid?** A [list](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables) for text, a [collection](https://developer.apple.com/design/human-interface-guidelines/collections) for pictures.
- **Files as rows or as pictures?** Pictures if people look for something they were given, because they know its first page. Give all previews one ratio and a pale edge. Rows if they compare names, dates or sizes. This is a decision of this guide.
- **List or table?** A table with [columns people can sort](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables) if each thing has several facts that matter.
- **Table or chart?** A chart if it should [say something about the data](https://developer.apple.com/design/human-interface-guidelines/charting-data). If people only look up values, a list or a table.
- **Grid of times or axis?** The axis if lengths or gaps matter, because people read [length and position](https://www.nngroup.com/articles/dashboards-preattentive/) quickly and accurately. A grid of equal cells shows neither.
- **A small change to one entry?** A [popover](https://developer.apple.com/design/human-interface-guidelines/popovers) at the entry keeps the arrangement in sight, such as the date and time of an event in a calendar. In a narrow view, take [a sheet](https://developer.apple.com/design/human-interface-guidelines/popovers).

## Time on an axis

[Length and position](https://www.nngroup.com/articles/dashboards-preattentive/) carry the meaning, so an entry is as long as it lasts and never longer because of its words. In the part, hours run downward and lanes stand side by side.

- **Taken time is a block, free time is the ground.** The entries are [the most prominent](https://developer.apple.com/design/human-interface-guidelines/charts), everything else only gives context. [Color alone](https://developer.apple.com/design/human-interface-guidelines/charts) is not enough, so an entry has a `fill` and words: its title first, because a narrow lane cuts off the end and people [see the beginning](https://www.nngroup.com/articles/first-2-words-a-signal-for-scanning/), then whose it is. Below that, on a line of its own, stands the time from start to end, such as `2:00–3:30`, also in free time. If it does not fit on one line, leave it out, because the axis still shows it. The `aria-label` always has it.
- **Free time has no box.** It shows a thin line in [step 4](color.md#two-palettes-of-gray) at each full hour, quiet words such as **Free**, and a plus. They say it can be pressed, so [no edge is required](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html). The part hides free time that is over. If a free period has already begun, your code moves its start to now. Change where it begins on the axis, the time in its words and the start in the fields it opens, so nobody can [choose what is not possible](https://www.nngroup.com/articles/slips/).
- **A press on free time** opens a place to [set start and end](controls.md#choosing), with [a sensible default](https://developer.apple.com/design/human-interface-guidelines/entering-data), such as the usual length. The gap [limits what can be chosen](https://www.nngroup.com/articles/slips/).
- **The person's own entries** are the only strong areas on the axis: `action`, with words in `on-action`. This is a decision of this guide. **Mine** follows the title, or stands in the `aria-label`. What someone has no permission to change is [only to read](controls.md#when-the-button-cannot-work-yet).
- **Now** is a thin line across all lanes and in front of the entries, as in a calendar, with a dot and the time at its start. Its color has to show on the page, on a `fill` and on the person's own entries, so it is red and not `text`. The part draws it in `alert`. In free time, the words stand below it. This is a decision of this guide. <!-- pending: decision | the red of the line of now. It is a second meaning for red beside alert -->
- **Open at the start of the page.** If now is further down, scroll [only as far as needed](https://developer.apple.com/design/human-interface-guidelines/scroll-views) to show it. The web files say how.
- **Scale:** in the part, half an hour is as high as a control. If the shortest entry is shorter than that, make the whole scale larger. This is a decision of this guide. What people press stays [large enough](layout.md#platform-considerations).
- **Two in a row stay two.** An entry ends {{space.1}} early in the part. Touching areas need [a separation](https://developer.apple.com/design/human-interface-guidelines/charts).
- **Lanes** are as wide as their entries need. On a phone the part makes them narrower, so that three fit side by side and can be compared without a scroll. More of them scroll sideways, and the hours [stay](https://www.nngroup.com/articles/mobile-tables/).
- **Names:** the full hours stand beside the lanes in `muted` and start on the line of the title, the names of lanes above them in a strong `caption`. What adds to a name, such as `6 seats`, follows in [the same size](hierarchy.md#give-each-rank-its-look), regular and paler. Leave space between the names of the lanes and the line of the first hour, 20 px in the part. Closer, a name seems to sit on that line. This is a decision of this guide.
- **Say the most important thing in words** if the axis does not show it at a glance, such as **Free until 3:00** in [the title or the remark below it](https://developer.apple.com/design/human-interface-guidelines/charting-data). It never becomes [a second title](layout.md#keep-the-head-short). Nobody should have to [press](https://developer.apple.com/design/human-interface-guidelines/charts) for it.

**Bad:** the meetings of two people as cards of one height. Half an hour looks like two, and no gap can be seen. **Good:** one axis, each meeting as long as it lasts, and between them **Both free 2:00–3:30 PM**.

<!-- figure: layout-time-axis | left: cards of equal height under Morning and Afternoon; right: one axis with two lanes, a line for now, taken time with a fill, free time with only the lines of the hours; shows that length has to be drawn -->

## Things side by side

- **Few enough to weigh against each other.** People compare fact by fact [only when there are few alternatives](https://www.nngroup.com/articles/comparison-tables/). Five is the upper end, and if the facts are complex, even five can be too many. Try it with the real values. If there are more, let people filter them down first.
- **On a phone,** the number of columns follows from [the width each one needs to be read without zooming](https://www.nngroup.com/articles/mobile-tables/). Try the longest value with enlarged text and count from there: often two columns of words, more of short numbers. For up to four things, the part puts the name of each fact above its values, so all of them are in sight at once. Use short values, such as `1.04M`, and do not repeat the unit in each one if the name can say it. Let people [choose which things or facts](https://www.nngroup.com/articles/mobile-tables/) they see.
- **The names of the things stand on top** and [stay in sight](https://www.nngroup.com/articles/comparison-tables/) during a scroll.
- **The fact that decides stands right below the names, and is the largest,** such as the total and not the price before the extras. It takes `heading`, and what judges it, such as `Within budget`, stands small below it. This is a decision of this guide. The other facts follow [by importance](https://www.nngroup.com/articles/comparison-tables/). Leave out the ones that [do not help them decide](https://www.nngroup.com/articles/comparison-tables/), or let people hide those that are the same for all.
- **The name of a fact** stands [at the left of its row](https://www.nngroup.com/articles/comparison-tables/). On a phone it [stays there](https://www.nngroup.com/articles/mobile-tables/) while the values scroll. The part can also draw it above its values, as a `caption` in [step 15](color.md#choose-a-gray). The values then get all the width, but the table is [harder to scan](https://www.nngroup.com/articles/comparison-tables/). Above the first column alone, it looks like the title of that column. So a thin line in [step 4](color.md#two-palettes-of-gray) runs above it across the whole table, and the name reads as the name of the whole row. This is a decision of this guide.
- **The chosen one is one column with a single `fill`,** from its name down to its last value. This is a decision of this guide.
- **If not all things fit, let the next one be cut off** at the edge, because people have to see [that there is more](https://www.nngroup.com/articles/mobile-tables/). The part does this in a `div.scroll`.
- **Keep the values short** and [aligned the same way](https://www.nngroup.com/articles/comparison-tables/) in each column. No full sentences. A number never breaks into two lines and keeps its unit beside it, because half a number is another number. If it does not fit, write it shorter or show fewer columns. This is a decision of this guide.
- **Keep the rows apart** with [a line or space](https://www.nngroup.com/articles/comparison-tables/). In the part, a line in step 4 stands between two facts.
- **Give every thing the same facts.** If values are [missing or not comparable](https://www.nngroup.com/articles/comparison-tables/), the table is of little use. If one is missing, [say so in its place](https://analysisfunction.civilservice.gov.uk/policy-store/releasing-statistics-in-spreadsheets/), as [a word](writing.md#numbers-times-and-states) in `muted`.

If each thing is a row, the first column holds [the name people know it by](https://www.nngroup.com/articles/data-tables/) and stays in place. The other columns follow by importance, related ones beside each other. A press on the name of a column [sorts by it](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables), and numbers [end on one line](https://design-system.service.gov.uk/components/table/). Begin without lines between the rows. If the eye slips into another row on the way to the last column, first make the table narrower. If it still does, take [alternating row colors](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables) or a pale line, not both. This order is a decision of this guide. <!-- pending: open | height of a row that is only read. The spacing study did not cover it -->

## Check

- On an axis, is every entry and every gap as long as it lasts?
- Does the line of now run in front of every entry, and does it show on each of them?
- Is now in sight when today opens, and the title too, as long as both fit?
- Blurred, are the entries stronger than the free time between them?
- Without color, can you still tell taken from free?
- In a comparison, does the name of a fact read as the name of the whole row and not of the first column?
- On a phone, does every number stand on one line, with its unit?
- On a phone, do the names of the things and of the facts stay in sight during a scroll?
- Can people see that there is one more thing at the side?

## Related

- [Layout](layout.md): choosing an arrangement, groups, distances
- [Planning](planning.md): the facts each one has to show
- [Hierarchy](hierarchy.md): what leads in a comparison
- [Writing](writing.md#numbers-times-and-states): times, numbers and missing values
- Apple: [Charts](https://developer.apple.com/design/human-interface-guidelines/charts), [Charting data](https://developer.apple.com/design/human-interface-guidelines/charting-data), [Lists and tables](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables)
