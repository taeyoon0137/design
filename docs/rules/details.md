<!-- chapters: layout, hierarchy, color, controls, typography, planning, writing, web-files, accessibility, shape-and-depth -->
# Details

Lead with the fact people came for, such as what it costs. Show the facts people act on. Put less used details one step away under a clear name. Omit the rest.

| What | Rule |
| --- | --- |
| A number people came for, such as what they paid | Replace the screen title with the number. Use [`title`](text.md), the largest text. Put the number’s name above it in `caption` and gray step 15. |
| An item opened by name | Use that name as `title`. Allow one identifying remark below it in `body` and `muted`, such as the author or address. Skip summaries and counts. |
| Several groups of facts | Put the group with the first answer first. Put each fact in one group only. Separate groups with space. |
| A group title above rows | Hide the title for a lone or obvious group. If people seek a name first, follow [list](list.md). Otherwise make the group title the answer in `heading` with `muted` text, such as `On the shelf in Central`. |
| A value with a button such as **Copy** | Put the value below its name and the small gray button at the end of the value’s row. On phones a short quantity can follow its name. If crowded, move buttons below, at the trailing end. |
| Copying a value | Omit Copy for missing values. Include the item's name in each Copy button's spoken name. Show success on Copy only after the value is copied. If it fails, explain beside Copy and keep the value selectable. |
| A value nobody knows yet | Say `No date yet` or the equivalent in `muted` in its place. |
| A name far from its value | Narrow a wide column. If the pair still looks separate, run a line (`.list.lined`) or a background fill across the row. |
| Amounts in a receipt | Use the `text` color for amounts. Align their ends with equal-width digits and matching decimal places. |
| A name and its value | Use `label` for both on one line if they fit. Put the value last in `muted`, or `text` if people compare or decide by it, as with a deadline. |
| A delay that is still a forecast | Keep the forecast tag gray (`.tag`) even if it gives a delay in minutes. |
| Something already late, overdue or failed | Use red (`.tag.alert`). On a light `surface` page name the failure in a gray tag for [contrast](color.md). |
| A state with a value | Say both together, as in `9 days late`. In comparisons color the value in place without a tag. With a button at the row end put the state and value below the name. Otherwise end with one tag. |
| A value people can only read | Give it no fill of its own or it looks like a field. Open a [form](form.md) to edit. |
| How much of a budget is used | Put the amount beside a bar filled in `control` on `fill`. Reserve `progress` for running jobs. If spending exceeds the budget, say by how much. |
| A person | Use a round photo or initials (`img.person`, `span.person`). Use rounded squares for products and companies unless the published icon differs. |
| A button replaces another in the same spot | If Continue becomes Pay, move Pay or ignore taps, keys and screen reader activation for about 0.7 s so a double press cannot pay. Do the same whenever a payment, approval, stop or deletion appears alone or replaces a button. |
| The last step | End with at most one dark [button](buttons.md) for a likely safe action. Use no dark button if every row has a button. On phones a bottom bar keeps the main button in reach. |

**Distances.** Leave [`gap-title`](../tokens.yaml) between the screen title and its remark. Start bare rows {{space.6}} below their title. For bare rows aim for 0.75 to 1.2 times the gap between rows from group title to first row, measured letter to letter. Leave at least 1.4 times the title-to-row gap above the group title, except between titles (`gap-group`). Keep native spacing.

- Wrap addresses and order numbers and let people select them. Spell out months, as in `June 12`.
- After each press, update all dependent facts or mark them unknown. After canceling a subscription, show `Ends January 4`. Replace **Cancel** with **Resume** until then. If cancellation fails, keep the renewal date and offer retry beside the reason. If the outcome is unclear, check whether cancellation succeeded before retrying.
- Show what follows an order or request, a reference and a contact. Say when a reply is pending. Return to the list after [deletion](delete.md).

**Web.** In a row `b` keeps the deciding value in `text`.

```html
<header><div class="figure"><h1>Paid on June 12</h1><b>$128.50</b></div></header>
<div class="list">
  <div class="row"><span>Delivery</span><span><b>$8.50</b></span></div>
  <div class="row"><span>Goods</span><span><b>$120.00</b></span></div>
</div>
```

[Wide](wide.md) · [Layout](../guide/layout.md#pairs-on-one-line)
