<!-- chapters: layout, hierarchy, web-files, platforms -->
# Page

Group related items. Space similar pairs equally. Put controls by what they change. Omit repeats and empty groups. Put the first answer where reading starts. Mirror the layout for right-to-left languages.

| What | Rule |
| --- | --- |
| A number people came for, such as what they spent | Replace the screen title with it. Use [`title`](text.md), the largest text. |
| The top of the screen | Show at most one title and one needed remark. Then show content without a second title, count or summary. |
| A screen title | Name the answer, such as `Wednesday, December 23`, never just `Date` or the app. For one step of a larger task put the task name quietly above the step title. |
| A group of rows | Hide the title for a lone or obvious group. If people look for the group first, use `heading` in `muted`. If they seek a name first, use medium `caption` in [gray step 15](color.md) (`main.minor`). Match titles of equal rank. |
| A group title | Cover the group title in the picture. If nothing is lost, hide it but name the group in code. Mark a pressable title with `button` and `.more`. |
| Groups on the page | Blur the picture until the words are unreadable. Check groups against the plan. Separate groups with space first. Mixed groups or fixed gaps may need a fill or line. Draw lines between rows or between groups, never both. See [settings](settings.md). |
| Titles, rows and controls | Keep native list and pane margins. Otherwise use [`inset-edge`](../tokens.yaml) on both sides except for lone centered items. Indent only what belongs to the row above. |
| Text inside a fill | Start `inset-edge` inside a group, `inset-field` inside a field. Extend a row's selection outward so words stay aligned. |
| Grid items sharing a row | Use `gap-column` between them. Give two items half each or four a quarter each. Give three short choices a quarter each. Stack long ones. Widen items to halves then whole rows if words do not fit. Never shrink text. See [wide](wide.md) for exceptions. |
| A single column | Limit column width to 40rem (640 pt). |
| Final button | Place the button after the last group or within reach in a phone’s bottom bar. Keep its place across steps. If Continue becomes Pay, [prevent double presses](buttons.md). |

Leave at least {{space.3}} between the pressable area of Close, Delete or Leave and any other.

**Distances.** Keep native gaps. 1 px means 1 Apple pt or 1 Android dp. Group close pairs under one parent. The nearest shared parent sets each custom gap once (`spacing: Gap.part` in SwiftUI). Use [web](web.md) parts’ own gaps and [reading gaps](text.md) in reading panes.

| Neighbors, first match | Distance |
| --- | --- |
| First or last item | Leave `gap-part` inside the safe area unless a bar supplies the gap. |
| A screen button above content | Leave `gap-group` below it. The screen title can sit equally close to that button and its content. |
| A screen title and its remark | Leave `gap-title` between them (`header > .detail`). |
| First content without its own title | Leave `gap-group` after the screen title or remark so the gap is close in size to the side margin. Allow {{space.7}} for fields so names don't look like remarks, {{space.6}} for similar text in bare rows, tables, sideways rows or time axes. |
| Different groups, such as day and time | Use `gap-part` in `main`. On touch screens with bare lists leave {{space.8}} vertically to exceed row spacing. |
| A group, sheet or dialog title | Use `gap-title` below it (`section`), `gap-detail` for its remark or `gap-group` for fields, days, named choices or another title. For bare [rows](list.md) start at {{space.6}}. |
| One tool or a pair that needs both parts, like a field and its name | Use `gap-detail` (`label`, `.detail`). |
| Items of one list such as filters | Use `gap-item` (`.items`, `.filters`). Rows set their own spacing by height. |
| Independent things used together, such as fields | Use `gap-group` (`header`, `.group`, `.fields`). |

Measure visible gaps from edge to edge, from baseline to next capital for text. Above a group title allow at least 1.4 times the gap to its rows, aiming for 1.5. Adjacent titles may use `gap-group`. Compare center distances too. Widen the gap above until the title is nearer its rows than the item above.

Keep the gap between neighbors wider than the gaps inside either one. Ignore padding inside fills. If the outer gap fails this test and is smaller than `gap-group`, use `gap-group`. Regroup if it still fails.

Preserve reading position. Hint at more content by showing part of the next item. Scroll just enough to show results, choices or typing. Fold supporting status to one quiet line while typing. Avoid nested scrolling in one direction. Scroll behind a visible edge or fade under [bars](layers.md). In SwiftUI use `safeAreaBar` without a background.

[Layout](../guide/layout.md#group-with-space)
