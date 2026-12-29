# Arrangements

Choose between suitable layouts and apply the specific rules for timelines and side-by-side comparisons.

Follow [Layout](layout.md#choose-an-arrangement) for arrangement, grouping, spacing and lines. Terms in `code` denote tokens or roles from [Color](color.md#specifications) and [Typography](typography.md#specifications). *Components* are the ready-made elements in the [web files](../DESIGN.md#web-files).

## When two arrangements fit

- **Use lists for search or comparison and cards for browsing.** Lists put facts in [predictable positions](https://www.nngroup.com/articles/cards-component/). Cards suit mixed content.
- **Choose a list or grid by content.** Use a [list](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables) for text and a [collection](https://developer.apple.com/design/human-interface-guidelines/collections) for pictures.
- **Choose file previews or rows by task.** Users can recognize a received document by its first page. Use previews with a consistent aspect ratio and pale border. Use rows to compare names, dates or sizes.
- **Use a table for multiple relevant attributes per item.** Provide [sortable columns](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables).
- **Use a chart to [interpret data](https://developer.apple.com/design/human-interface-guidelines/charting-data).** For value lookup alone, use a list or table.
- **Use a time axis to compare durations and gaps.** Users judge [length and position](https://www.nngroup.com/articles/dashboards-preattentive/) quickly and accurately. Equal grid cells obscure both.
- **Edit individual entries in context.** For small changes such as an event’s date or time, use a [popover](https://developer.apple.com/design/human-interface-guidelines/popovers) beside the entry so the calendar remains visible. In narrow views, use [a sheet](https://developer.apple.com/design/human-interface-guidelines/popovers).

## Time on an axis

Encode time through [length and position](https://www.nngroup.com/articles/dashboards-preattentive/). Keep each entry proportional to its duration even when the text does not fit. In the component, time runs downward and lanes sit side by side.

- **Show busy time as blocks and free time as background.** Give entries [visual priority](https://developer.apple.com/design/human-interface-guidelines/charts) over contextual information. [Color alone](https://developer.apple.com/design/human-interface-guidelines/charts) is insufficient. Pair `fill` with text, placing the title before the owner’s name so the [first words remain visible](https://www.nngroup.com/articles/first-2-words-a-signal-for-scanning/) in narrow lanes. For busy and free time, show the range, such as `2:00–3:30`, on a separate line. Omit it if it wraps, since the axis conveys time. Always include it in the `aria-label`.
- **Leave free time unboxed.** Use a thin [`guide`](color.md#two-palettes-of-gray) line on each hour, a quiet label such as **Free** and a plus sign. These cues indicate interactivity [without a border](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html). The component hides past free time. When a free period is underway, move its start to the current time on the axis, in the label and in the fields it opens. This [prevents invalid selections](https://www.nngroup.com/articles/slips/).
- **A press on free time** opens a place to [set start and end](controls.md#choosing), with [a sensible default](https://developer.apple.com/design/human-interface-guidelines/entering-data), such as the usual length. The gap [limits what can be chosen](https://www.nngroup.com/articles/slips/).
- **Reserve strong emphasis for the user’s own entries.** Use `action` with `on-action` text. Add **Mine** after the title or in the `aria-label`. Entries without edit permission are [read-only](controls.md#when-the-button-cannot-work-yet).
- **Now** is a thin line across all lanes and in front of the entries, as in a calendar, with a dot and the time at its start. Its color has to show on the page, on a `fill` and on the person's own entries, so it is red and not `text`. The part draws it in `alert`. In free time, the words stand below it. <!-- pending: decision | the red of the line of now. It is a second meaning for red beside alert -->
- **Open at the start of the page.** If now is further down, scroll [only as far as needed](https://developer.apple.com/design/human-interface-guidelines/scroll-views) to show it. The web files say how.
- **Scale:** in the part, half an hour is as high as a control. If the shortest entry is shorter than that, make the whole scale larger. What people press stays [large enough](layout.md#platform-considerations).
- **Separate consecutive entries.** The component shortens each block by {{space.1}} to [distinguish adjacent areas](https://developer.apple.com/design/human-interface-guidelines/charts).
- **Lanes** are as wide as their entries need. On a phone the part makes them narrower, so that three fit side by side and can be compared without a scroll. More of them scroll sideways, and the hours [stay](https://www.nngroup.com/articles/mobile-tables/).
- **Names:** the full hours stand beside the lanes in `muted` and start on the line of the title, the names of lanes above them in a strong `caption`. What adds to a name, such as `6 seats`, follows in [the same size](hierarchy.md#give-each-rank-its-look), regular and paler. Leave space between the names of the lanes and the line of the first hour, 20 px in the part. Closer, a name seems to sit on that line.
- **Say the most important thing in words** if the axis does not show it at a glance, such as **Free until 3:00** in [the title or the remark below it](https://developer.apple.com/design/human-interface-guidelines/charting-data). It never becomes [a second title](layout.md#keep-the-head-short). Nobody should have to [press](https://developer.apple.com/design/human-interface-guidelines/charts) for it.

**Bad:** the meetings of two people as cards of one height. Half an hour looks like two, and no gap can be seen. **Good:** one axis, each meeting as long as it lasts, and between them **Both free 2:00–3:30 PM**.

<!-- figure: layout-time-axis | left: cards of equal height under Morning and Afternoon; right: one axis with two lanes, a line for now, taken time with a fill, free time with only the lines of the hours; shows that length has to be drawn -->

## Things side by side

- **Limit comparisons to five alternatives.** Users compare individual attributes [only across a few options](https://www.nngroup.com/articles/comparison-tables/). Complex data may require fewer than five. Test actual values and let users filter larger sets before comparing.
- **On a phone,** the number of columns follows from [the width each one needs to be read without zooming](https://www.nngroup.com/articles/mobile-tables/). Try the longest value with enlarged text and count from there: often two columns of words, more of short numbers. For up to four things, the part puts the name of each fact above its values, so all of them are in sight at once. Use short values, such as `1.04M`, and do not repeat the unit in each one if the name can say it. Let people [choose which things or facts](https://www.nngroup.com/articles/mobile-tables/) they see.
- **Keep item names at the top and [visible while scrolling](https://www.nngroup.com/articles/comparison-tables/).**
- **Show the deciding value in the largest type just below each name.** For example, use the total including extras. Set it in `heading` with a smaller assessment such as `Within budget` below. Order other facts [by importance](https://www.nngroup.com/articles/comparison-tables/). Omit facts that [do not affect the decision](https://www.nngroup.com/articles/comparison-tables/) or let users hide identical values.
- **The name of a fact** stands [at the left of its row](https://www.nngroup.com/articles/comparison-tables/). On a phone it [stays there](https://www.nngroup.com/articles/mobile-tables/) while the values scroll. The part can also draw it above its values, as a `caption` in [`pale`](color.md#choose-a-gray). The values then get all the width, but the table is [harder to scan](https://www.nngroup.com/articles/comparison-tables/). Above the first column alone, it looks like the title of that column. So a thin line in [`guide`](color.md#two-palettes-of-gray) runs above it across the whole table, and the name reads as the name of the whole row.
- **Highlight the selected column with one continuous `fill` from its name to its last value.**
- **Show part of the next column** at the edge when space runs out to [signal more content](https://www.nngroup.com/articles/mobile-tables/). Use the component’s `div.scroll`.
- **Keep values short and [consistently aligned](https://www.nngroup.com/articles/comparison-tables/) within columns.** Avoid full sentences. Keep each number and its unit on one line to prevent misreading partial values. If necessary, shorten the format or show fewer columns.
- **Keep the rows apart** with [a line or space](https://www.nngroup.com/articles/comparison-tables/). In the part, a line in `guide` stands between two facts.
- **Use the same criteria for every item.** [Missing or incomparable values](https://www.nngroup.com/articles/comparison-tables/) limit the table’s usefulness. [Mark missing values in place](https://analysisfunction.civilservice.gov.uk/policy-store/releasing-statistics-in-spreadsheets/) with [a word](writing.md#numbers-times-and-states) in `muted`.

If each thing is a row, the first column holds [the name people know it by](https://www.nngroup.com/articles/data-tables/) and stays in place. The other columns follow by importance, related ones beside each other. A press on the name of a column [sorts by it](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables), and numbers [end on one line](https://design-system.service.gov.uk/components/table/). Begin without lines between the rows. If the eye slips into another row on the way to the last column, first make the table narrower. If it still does, take [alternating row colors](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables) or a pale line, not both. <!-- pending: open | height of a row that is only read. The spacing study did not cover it -->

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
