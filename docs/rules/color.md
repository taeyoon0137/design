<!-- chapters: color, hierarchy, controls, web-files, platforms -->
# Color

Contrast guides the eye. Use numbered gray steps only if no [color role](../tokens.yaml) fits. Use black, white and faintly blue grays, or set `data-design-gray="neutral"` on `html`. Never mix palettes or fade text with opacity.

| What people read, first match | Rule |
| --- | --- |
| Words on `action` | Use `on-action`. |
| Disabled | Use `disabled` only for words nobody needs to read on disabled controls. On main buttons name missing input in `muted` with a 1 px `line` ring, no fill. Round Send keeps `fill`. |
| An error or deletion | Use `alert` text and say what went wrong or will be lost. Keep confirmation neutral if people pressed Delete. Use red for a surprise loss. |
| A completed row | Use regular weight and step 15 even for names. Use `muted` on `chosen` in either theme or on gray in dark sheets. |
| A fact people seek or decide by, like a deadline | Keep it `text` in every row. |
| A line below a title or a value read once after a name | Use `muted`. |
| An extra remark | Use step 15, the palest reading gray. Use `muted` on `chosen`, on gray in dark sheets or for long or important notes. |

| What | Rule |
| --- | --- |
| A predicted delay | Keep predicted delays gray (`.tag`) even with a number of minutes. |
| Late, overdue or failed | Use red (`.tag.alert`), as in `3 days late`. On a light `surface` page use a gray tag naming the failure for contrast. |
| A state and a value in one row | Say both together. If a button ends the row, put them below the name. In comparisons mark the value in place. Otherwise use one tag. |
| A state at the end of a row | Use one tag 24 px high with a strong `caption`, an English adjective or Korean state phrase. Give tags no hover or press response. For ordinary tags use `text` on `chosen`. For actual trouble except on light `surface` use `alert` on the page color tinted with 8% `alert` in light or 18% in dark, even in gray groups. If contrast falls below 4.5:1 reduce the tint. Never fade words. |
| Button, field, choice or group edges | Use `fill`. Avoid nested fills except tags and segmented tracks. Use `canvas` for pages. |
| A sidebar or menu | Use `surface` for sidebars and `floating` for menus. |
| A pointer over a control | Leave chosen and `action` fills alone. Use `hover` for rows and bare buttons, `chosen` for filled buttons. |
| A press or an open row | Use `chosen` for a web press or an open row. Keep the fill while the row is open. Apps dim the pressed control instead. Keep red deletions on `fill` when pressed so the words stay legible. |
| Rows or panes | Separate with `line` if needed. Use gray step 4 for repeated guides such as table rules and `line` at higher contrast. Neither `fill` nor `line` alone identifies a field or button. |
| The likely next action | Use `action` once if safe and available. Use no dark [button](buttons.md) if every row has one. A project may allow two dark buttons per view but never two in a toolbar. |
| A switch or checkbox is on | Use `action` and a knob position or checkmark. These show state and don't count as dark buttons. |
| A chart | Give the main series `text` or a meaningful color. See [compare](compare.md). |
| How full something is | Put the number beside a bar filled in `control` on `fill`. Reserve `progress` for running jobs. Only a bar needing attention may use `text` or color. Color categories only when they share one bar. |
| A category or state | Use a small area and soft tone, one meaning per color, plus a word or symbol in both themes. Reserve red for actual trouble, deletion and the current time line on a time axis. |
| Color seen before a name | Soften it or color less area. Never shrink [icons](icons.md). Explain any color removed. |
| Photos, flags and logos | Preserve colors. Back overlaid text with a layer or shadow. Keep branding off most controls. |
| A link in a sentence | Underline it in the sentence color. |
| Dark mode | Follow the system without a switch. Only viewers like film players may stay dark. Slightly dim white backgrounds in pictures. |

Measure contrast against the blended background. Require 4.5:1 for text, 3:1 for text from 24 px and 3:1 for essential edges, symbols and focus rings. Aim for 7:1 for custom text. Check grayscale and several devices in bright and dim light. At step 6 test high contrast and reduced transparency alone and together.

On the [web](web.md) set `data-design-on` to `surface` or `floating` on those custom backgrounds. At higher contrast use `text` in place of `muted`, `control` and step 15. For custom step 15 text on `canvas` write the override yourself.

```css
.note { color: var(--design-gray-15) }
@media (prefers-contrast: more) { .note { color: var(--design-text) } }
```

Keep system colors on native parts. Use the project palette for [app grays](app-tokens.md).

[Text](text.md) · [Color](../guide/color.md#choose-a-gray)
