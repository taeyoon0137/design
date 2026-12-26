<!-- chapters: layout, hierarchy, color, controls, icons, web-files, desktop, platforms -->
# List

People scan for names or differences. Keep each kind of fact in the same place and gray across rows. Leave the end free for one mark, value or action.

| What | Rule |
| --- | --- |
| A completed row | Set all row text, including the name, in regular weight and gray step 15 (`.done`). Use `muted` on `chosen` in either theme or on gray in dark sheets. |
| An item's name | Use `text` and let it wrap. If needed add one distinguishing remark below the name in step 15 with the same background exceptions as completed rows. Deciding facts stay `text`. |
| Prices or other values people compare | Let names wrap. Keep each value and unit on one line in `text`. Align their ends for scanning. If a button needs that space, align values below names. |
| A value people don't compare | Put it below the name. Make details unique to one row smaller and paler than its name. Deciding facts stay `text`. |
| An expected delay | Keep forecasts gray (`.tag`), even with minutes. |
| Something already late, overdue or failed | Use `alert` red (`.tag.alert`). On a light `surface` page name the failure in a gray tag for [contrast](color.md). |
| A row in an unusual state | Combine state and value, such as `45 min late`. With a button at the end put the state and value below the name. For comparisons color the value in place without a tag. Otherwise center one tag vertically at the row end only while the state lasts. |
| A folded group | Show the most urgent state from its rows. |
| What every row shares | Say it once in the group title or, for one group, the screen title. Skip times clear from order or title. |
| A group title above rows | Hide it for one group or if rows show the kind. If people seek the group first, use [`heading`](text.md) in `muted`. If they seek a name first, use medium `caption` in step 15 (`main.minor`). |
| Rows to read or pick from | Separate rows with space alone. If rows still blend, draw a 1 px `line` divider from the name’s start to the row’s trailing edge. Keep native styling. |
| Rows that open | For one row use `fill` (`.panel`), or lines in a sheet. If every row in a longer list opens, omit arrows and lines. If only some open, give those arrows. Keep platform conventions ([settings](settings.md)). |
| A button in every row | Use small gray buttons (`.small`). Use no dark button anywhere. On phones put buttons last. Put the value below the name, or right after it for a short quantity. Test the longest name. If cramped, move buttons below the text at the trailing edge. At the very end repeat with enlarged text. Put rare actions in a [menu](menu.md). |
| Choosing just one row | End each row with an empty circle or a checkmark if chosen. Use a [button](choose.md) with `aria-pressed`. |
| Choosing several rows | Start each with a checkbox. Say how many are chosen and offer only what works for all. |
| A symbol before the name | Use one only to tell kinds apart. Use `control` for filled [symbols](icons.md), `muted` for strokes. Never shrink symbols to quiet them. For people use `img.person` or initials in `span.person`. |
| Adding to the list | Put Add in its group. Make Add dark only if people fill the list here and some rows lack buttons. Otherwise use a quiet button or symbol at the top. |

**Custom bare rows.** Start {{space.6}} below the screen head or group title. From group title to first row allow 0.75 to 1.2 times the gap between rows, letter to letter. Row height sets spacing. Increase row height until a remark is at least twice as far from the next name as from its own. Separate groups by {{space.8}} on touch screens, more than a row gap.

- For one action make the whole row a button or link. Keep extra controls as siblings. Keep plain facts noninteractive.
- In wide windows open the item beside the list. Keep the `chosen` fill and `aria-current="true"` on the open row. On Mac follow the focus rules on [wide](wide.md).
- Move rows apart to make room for a new row. Fade deletions as rows close up. Focus the next row or where work continues. Offer Undo for reversible loss. Ask first for permanent [deletion](delete.md). Update counts without repeating visible totals.

**Web.** Use `a` for links, `div.row` for facts.

```html
<div class="list">
<div class="row"><span>Soil</span><span><b>3 kg</b></span></div>
<label><input type="checkbox"><span>Mint <small>Shade</small></span></label>
</div>
```

**SwiftUI.** Keep `List` heights, lines and titles. Use `.listStyle(.plain)` on iPhone except settings. Align a title inside the list with the names. Outside the list match their actual leading margin.

[Details](details.md) · [Empty](states.md) · [Compare](compare.md) · [Layout](../guide/layout.md#pairs-on-one-line)
