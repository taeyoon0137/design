<!-- chapters: arrangements, layout, hierarchy, typography, color, web-files, planning, controls, accessibility -->
# Compare

Show the same facts in one view so nobody has to remember values.

| What people want | Rule |
| --- | --- |
| Find a picture or recognize a file by its first page | Use a grid with one aspect ratio and pale edges for all previews. Compare names, dates or sizes in rows. |
| Browse things of different kinds | Use cards. For names or one difference per item use a [list](list.md). |
| Scan many records with several important facts each | Give each record a row and each fact a sortable column. |
| Compare alternatives by the same facts | Show two to five columns, one per option. Above five options let people filter first, sooner for complex facts. |
| Look up exact amounts | Align amounts at the right in a table. Match decimal places. Use [equal-width digits](text.md). |
| See amounts or changes at a glance | Use bars for amounts and sums like daily steps. Consider starting the bar scale at zero. Use a line for a trend. For durations and gaps use a [time axis](schedule.md). |
| Read a chart | Title it with the finding. Make the data stand out more than axes and labels. Give screen readers a short description with the value it describes. Build charts with web tokens. |
| Follow several series | Use [`text`](color.md) or a meaningful color for the main series and `control` for the others. Add shapes or patterns and leave gaps between touching areas. |

**Side by side**

| What | Rule |
| --- | --- |
| The deciding fact | Put the deciding value below each name in [`heading`](text.md), the largest type among facts. For prices show the total with extras. Put a small remark like `Within budget` below. |
| Other facts people compare | Omit irrelevant facts. Put the rest in order of importance. Let people choose items and facts and hide identical facts. |
| The name of a fact | Put it at the start of its row. For up to four things on a phone put it above the values in `caption`, step 15, so the columns fit. |
| Facts compared side by side | Leave [`gap-group`](../tokens.yaml) between columns. Draw a thin gray step 4 line across the table between fact rows. Use `line` at higher contrast. |
| A missing value | Say so in place in `muted` (`td.unknown`), as in `No date yet`. |
| A value that rules an option out | Use `td.out` and say why. |
| A predicted or actual delay or failure | Mark the value in place with words, never a tag. Use `alert` for actual delay or failure and gray for forecasts. |
| The initial choice | Leave options unselected if the decision needs thought. Otherwise preselect what suits most people, never the costliest option. |
| A chosen option that is no longer possible | Clear and disable the choice, explain why and ask for another on the button. Keep other answers. Switch automatically only if the lost choice was an untouched default. |
| A chosen option | Give its column one `fill` from name to last value. If each option has a button, none is dark. |
| A long value | Align the values within each column the same way. Use `1.04M` or `Included`, never a sentence. Keep number and unit together. Say shared units once in the fact name. |
| More columns than fit | On phones count how many columns fit with the longest value. At the very end count again with enlarged text. Shorten values or show fewer columns. Never shrink text. Scroll within the table. Keep item and fact names visible. Show part of the next column. |

**One record per row**

- Pin the first column with the names people recognize. Blur values as they pass behind it and mark its edge with a pale line. For reduced transparency use an opaque column and a `line` divider. Check contrast.
- Order columns by importance and keep related ones together. Make each heading a button in strong `label`. A press sorts by that column.
- Mark only unusual states. Start without row lines. If eyes skip rows, narrow the table, then try alternating fills or pale lines, never both.
- For two or three short facts per row limit table width to 40rem. Stack facts below the name on narrow screens.

**Web.** Use a table with scoped headers. Side by side, mark the chosen `th` with `aria-current="true"`. Give the deciding fact its own first `tbody`. From three options wrap the table in `div.scroll`.

```html
<div class="scroll" tabindex="0" role="region" aria-label="Offers by total price">
  <table class="compare">
    <thead><tr><td></td><th scope="col">Hill</th><th scope="col">Bay</th><th scope="col">Lee</th></tr></thead>
    <tbody><tr><td></td><td>$25</td><td>$30</td><td>$35</td></tr></tbody>
    <tbody><tr><th scope="row">Pickup</th><td>June 1</td><td>June 2</td><td class="unknown">No date yet</td></tr></tbody>
  </table>
</div>
```

[Choose](choose.md) · [Wide](wide.md) · [Arrangements](../guide/arrangements.md#things-side-by-side)
