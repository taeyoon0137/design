<!-- chapters: shape-and-depth, color, layout, web-files, accessibility, platforms -->
# Layers

Match corners by use. Shadows mark floating layers. Keep native shapes, materials and shadows. Prefer thicker material under small text. Use project shapes or rounded squares ([tokens](../tokens.yaml), `rounded`).

| What | Rule |
| --- | --- |
| Radios, switches, slider grips | Keep standard shapes. Custom grip shadows use `grip`. |
| Photos of people, initials or numeric badges | Use `full`. |
| A calendar day | Leave bare dates unframed. For selection, hover, press or focus use one `full` circle. If it includes the weekday use a rounded square. |
| A floating button, list filter or Send for a post or message | Use `full`, even for Close over a photo. Ordinary Close, Save, Submit, view switches and choices keep rounded squares. |
| Buttons side by side | Match adjacent system buttons. Resolve mixed shapes with rounded squares. Send stays round. |
| Selection, press or disabled state | Change the fill, edge or words. Keep the corners. |
| A corner touching the screen edge | Use the system curve. |
| Nested corners with equal gaps | For an even strip subtract the gap from the outer radius. If none remains use the item's usual radius. On square screens keep corners rounded with `ConcentricRectangle(corners: .concentric(minimum: Corner.md))`. |
| Menu, notice or focus ring around controls | Outer radius equals control radius plus gap. |
| A low button or segmented control | Below 40 px high for touch or 36 px for a mouse use `xs` so it differs from a filter. Time entries take `xs` too. |
| Other controls and groups | `sm` for buttons, choices, fields, menu rows and single filled rows. `md` for filled groups of several rows. `lg` for sheets and dialogs. Web tags use 7 px. |
| A dark floating button | Use `action` alone without shadow or line. |
| Other floating controls, notices, menus, dialogs, sheets | Use `floating`, its shadow and a 0.5 px `chosen` edge. In dark the lighter ground and edge remain even without the shadow. |
| Content on the page | Omit shadows except on movable cards and grips. |
| A custom sheet or dialog | Apply `shade` and `behind` blur to the view beneath. For reduced transparency use `shade-sharp` without blur. If people need both views, don't block either. |
| Secrets | Hide them from view, keyboard and screen readers. `behind` is too weak. |
| Pictures or tables scrolling into [side margins](../guide/layout.md#fade-and-blur-at-the-sides) | Ease both ends to avoid lines. Overlap masks as blur grows outward. Fade out before the edge. With less transparency just fade. Sharp at rest? Mid-scroll in both themes, do letters soften gradually without vertical lines? |
| Reduced transparency | Make bars and pinned columns opaque. |
| A wide control or row of navigation links | Fade scrolling text before the control or link text. |
| A custom top bar | No strip, line or shadow. Fade and blur (`top`) scrolling text from a line below. Stop mid-line in both themes. Letters stay equally visible to the edge. Repeat last at maximum text size. Keep pinned headings sharp. Show the small title only after the large one passes under. Over pictures give the title and each control separate surfaces. |
| Bottom bar or fixed footer | No lines or shadows. Fade to page color with `under` blur. Apply one Apple scroll edge effect per view or split pane. Long web sheets fade at both bars. |

Blur only what lies behind or [changes](motion.md), never for rank. Keep words people read sharp. Clip only inner elements so shadows and focus rings stay visible. Reserve Liquid Glass for controls and navigation.

Put `button.float` beside `main`.

**At the bottom of a [phone](phone.md)** let the toolbar set the gaps if possible. For custom bars and fields match side and bottom gaps from screen edges. Ignore the bottom safe area but respect the keyboard.

- Use page margins above keyboards, on square screens and always for approval cards. Move side and bottom gaps with the keyboard.
- When two bars with semicircular ends alternate in a round corner, keep end centers fixed. Subtract half the new height from the old center's distance to the edge, down to the minimum gap. Growing fields keep their one-line gap and corners.
- From iOS 27.1 query the window with `edgeInsets(for: .bar(onEdge: .bottom, extent: height))`. Add half the bar height to the returned gap to locate the round end’s center. Query again with an oversized height for the minimum gap. Earlier, save centers measured in app pictures by device and version. Report missing values. Never guess.
- If no bar alternates or its ends are not semicircles, move inward until the corner gap looks no narrower than the side gap. Check gestures, both screen shapes, height changes and keyboard travel.

[Sheet](sheet.md) · [Shape and depth](../guide/shape-and-depth.md#rounded-square-or-fully-round)
