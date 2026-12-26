<!-- chapters: layout, structure, desktop, accessibility, web-files, planning -->
# Wide and narrow

Fit panes to windows. Add parent panes only for frequent switching. Give most room to what people read or use longest. Keep all facts and functions when narrow.

| What | Rule |
| --- | --- |
| Items people open one after another | In wide windows show [list](list.md) and item together. Mark the open row with [`chosen`](color.md) and `aria-current="true"`. When narrow, the item replaces the list. Back restores the same row. |
| Row names in a split view | A name usually suffices beside the open item. When the list stands alone, add a second line if needed. |
| Opening an item changes it, as with unread mail | Open nothing automatically. Say what to choose in one line in the empty pane. |
| Previewing leaves the item unchanged | Restore the last item. Open the first row on first use and the next after deletion. If loading takes time, show the title first. |
| A selected Mac row | When the list has keyboard focus, use light text throughout the row on the accent color. When another pane has focus, use `chosen` as the background and keep the usual text colors except for step 15. Replace step 15 with `muted` in that row. In inactive windows use a gray selection and dim the sidebar. Read `backgroundProminence`. |
| An item with supporting material | Put supporting material such as comments in a pane beside the work. Keep a trailing inspector closed until asked unless needed for every item. |
| Several levels open together | Beyond two levels put a list between sidebar and content. Keep each selection marked even after opening from search. |
| Several groups people look over together | Lead with the most important. Measure pane width without margins. Fit two groups across above 40rem and three from 60rem. Align titles and leave [`gap-part`](page.md) between groups. Put each `section` in `.columns`. |
| Two or three short facts in every row | Give each fact a column with a heading. Limit the columns together to 40rem. In narrow windows stack facts below the name. |
| A table, map or time axis | Give it more room if needed. Keep sideways scrolling inside it. At 320 CSS px the page scrolls one way only. |
| One stream such as a form | Stop at 40rem (640 pt), sooner if the shortest name and button drift apart. Start a single-column app window that wide plus margins. |
| Extra width | Limit line length to `measure` ({{measure}}). Keep margins even or leave clearly more on one side. Never fill space with larger gaps, summaries, charts or pictures. |
| Finishing a task in a wide window | Place the button below the last group. People overlook it at the window bottom. Leave [Mac](mac.md) toolbar commands in the toolbar. |
| No room for all panes | Protect the main pane's minimum readable width. Hide the least needed pane and restore it automatically when space returns. |

**Columns.** Use web container queries per pane. Give each group four columns in grids of 4, 8 or 12. A table or picture can take eight columns beside a group on four. Give each sheet its own grid. Skip grids in sidebars, popovers and watches. Split an even number of columns at the iPhone Duo fold. Vision Pro sidebars usually widen windows, preserving content width.

- Give three views one segmented control. Give three short choices a quarter each, or half to the important one. Stack long choices. Wrap five to eight choices after four. If labels do not fit, widen choices to half then full rows.
- Check fills, pictures and buttons against column edges below each title. Exempt row contents, weeks, hours, swipe strips, floating and lone centered items and system parts.
- Beside a sidebar keep margins and gutters. When the sidebar opens or closes, reflow once at the final width. Keep content still under overlays.

**Test.** Resize, turn or unfold while typing. Test long translations. At the very end test them at 200% text size. Keep the draft, cursor, scroll position, search and reading order. Stack instead of shrinking text. Keep one pane on a phone turned sideways. When short of height, remove space, then optional hints, then buttons that can wait. Keep the question, field and a way to send.

**Web.** Give `main.split` two children, a list of hash links and an item pane. Call `follow(main, fill)` once. In `fill(row, item)` put Back in `.top`, then `header > h1` and facts inside the pane. Call [barTitle](web.md) on the new bar. Scroll until it shows the title. It hides when wide except in `.read`. Keep failure and retry in the pane. Restore `p.empty` if no link matches. Test Back across visits.

**Apps.** Use `NavigationSplitView` for Apple panes and stacks. Choose panes by Mac width or iOS, iPadOS and Android size class. Keep system pane widths if the content fits. On Mac set `navigationSplitViewColumnWidth(min:ideal:max:)` by content.

[Navigation](navigation.md) · [Layout](../guide/layout.md#narrow-and-wide)
