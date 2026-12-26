<!-- chapters: controls, planning, layout, shape-and-depth, web-files, onboarding -->
# Choose

Keep choices visible for comparison. For AI questions except dates, times and amounts see [assistant](assistant.md). For controls take the first match in the first table.

| What | Rule |
| --- | --- |
| Settings that turn on or off immediately | End the list row with a switch. Outside rows on iPhone and iPad use a toggle button. |
| Several filters on one list | Put round filter buttons above the list, [`gap-item`](../tokens.yaml) apart. Allow several at once. |
| Any number of answers or one option to tick | Start each row with a checkbox. |
| A time people enter freely | Use a time picker or a web `input type="time"` in `.fields`. Suggest a likely time they can change. Offer common times to prevent slips. If exact minutes don’t matter, offer times at fixed intervals. |
| A remembered date, short text or an exact amount | Use a [field](form.md). |
| A day near today | Use a week in a row or a calendar. |
| A booking slot | If durations or gaps matter use a [time axis](schedule.md). Otherwise put the chosen day's slots side by side. Give start and end when people compare with other plans. |
| A long list in predictable order | Use a picker by its field. For a very long set use a list or table. |
| More than five options or a default most want and rarely change | Use a [menu](menu.md) showing the current value. Keep long ordered sets in a picker or list. |
| Related views or [settings](settings.md) with few options | Use a segmented control with up to five parts on phones. Mark the chosen segment with a raised grip behind strong text. |
| One of two to five answers | Put short choices side by side. Stack long ones in rows. End each row with an empty circle that becomes a checkmark when chosen. |
| A quantity that changes in steps | Put minus and plus buttons around the quantity. If people may change it by many steps, make the quantity editable too. |
| An amount people try out | Show the effect as they drag a slider. Add a field for precision. |
| A start and end set by dragging | Give each a handle and a way to set it without dragging (required). |

| What | Rule |
| --- | --- |
| Defaults | For low stakes pick what most want. Leave choices needing thought unselected. Never preselect the costliest option. Doing so erodes trust. |
| A chosen option that is no longer possible | Clear and disable it. Say why. Ask again on the button, as in **Choose a courier** after an address change or **Choose a time** for a taken slot. Switch to another option automatically only if the lost choice was an untouched default. |
| One choice limits another | Keep both visible and keep valid answers. Start with the choice that rules out the most options. Show days above the chosen day's times, `gap-part` apart. |
| Unavailable options | Hide or disable them. Show taken slots disabled in `muted` text without fill. On a time axis instead fill the span they occupy. |
| Choices that may miss an answer | End with `None of the above` or **Something else**. Turn **Something else** into a field in place when chosen. |
| A calendar day | Make the whole cell pressable. Circle the chosen number with a 1.5 px ring in the `text` color. Start with a circle {{size.small}} wide. A mark enclosing the weekday too is a rounded square. On an unchosen day check that the weekday is closer to the number than to the title. |
| Choices side by side | Keep filters round and other choices square with rounded corners. Mark selections with strong text and a 1.5 px `text` ring. Make selection visible without color (required). |
| Short answers sharing a row | Leave `gap-column` between choices horizontally and vertically. Give two answers half each. For three to eight start with quarters. Of three, one that matters more takes half. If labels do not fit, widen choices to halves then whole rows. Never shrink text. |
| An order, booking or step | Mark the choice as soon as people select it. Never advance on selection (required). Wait for a [button](buttons.md) to proceed, order or book. Name the result, as in **Order Large**. |
| A view, filter or ordinary setting | Apply it at once. |

**Web.** `choose` sets `aria-pressed` to false on sibling buttons. Separate day and time groups. Put `small` weekdays and `span` dates in `.days` buttons. Use `.list` with `button aria-pressed` or labeled checkboxes. Give `.segmented` a label, `role="radiogroup"` and one radio `name`.

```html
<div class="choices" role="group" aria-label="Size">
  <button type="button" aria-pressed="true" onclick="choose(this)">Small</button>
  <button type="button" aria-pressed="false" onclick="choose(this)">Large</button>
</div>
```

In `.filters` toggle only the pressed button's `aria-pressed` and update the list. Use `select` for a setting menu and `input type="checkbox" role="switch"` for switches.

[Controls](../guide/controls.md#choosing).
