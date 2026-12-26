<!-- chapters: shape-and-depth, color, layout, web-files, accessibility, platforms -->
# Layers

Match corners by use. Shadows mark floating layers. Keep native shapes, materials and shadows. Prefer thicker material under small text. Use project shapes or rounded squares ([tokens](../tokens.yaml), `rounded`).

| What | Rule |
| --- | --- |
| Radios, switches, slider grips | Keep the standard shapes of these controls. Use `grip` for custom grip shadows. |
| Photos of people, initials or numeric badges | Use the `full` corner radius. |
| A calendar day | Leave a bare number unframed. Use one `full` circle on selection, hover, press or focus. When the mark also encloses the weekday use a rounded square. |
| A floating button, list filter or Send for a post or message | Use `full`, even for Close over a photo. Ordinary Close, Save, Submit, view switches and choices keep rounded squares. |
| Buttons side by side | Match adjacent system buttons. Resolve mixed shapes with rounded squares. Send stays round. |
| Selection, press or disabled state | Change the fill, edge or words. Keep the corners. |
| A corner touching the screen edge | Use the system curve. |
| A nested corner with equal gaps | Subtract the gap from the outer radius for an even strip. If no radius remains use the normal radius for the item. On square screens keep corners rounded with `ConcentricRectangle(corners: .concentric(minimum: Corner.md))`. |
| Menu, notice or focus ring around controls | For the outer radius add the gap around the control to its corner radius. |
| A low button or segmented control | Below 40 px high for touch or 36 px for a mouse use `xs` so it differs from a filter. Time entries take `xs` too. |
| Other controls and groups | Use `sm` for buttons, choices, fields, menu rows and single filled rows. Use `md` for filled groups of several rows and `lg` for sheets and dialogs. Web tags have a 7 px corner radius. |
| A dark floating button | Use `action` alone without shadow or line. |
| Other floating controls, notices, menus, dialogs or sheets | Use the `floating` background and shadow with a 0.5 px edge in `chosen`. In dark mode the lighter ground and edge remain if the shadow disappears. |
| Content on the page | Omit shadows except on movable cards and grips. |
| A custom sheet or dialog | Cover the view behind the dialog or sheet with `shade` and apply the `behind` blur to that view. For reduced transparency use `shade-sharp` without blur. If people need both views, don't block either. |
| Content that must stay secret | Hide it from view, keyboard and screen readers. `behind` is too weak. |
| Reduced transparency | Make bars and pinned columns opaque. |
| A wide control or row of navigation links | Fade scrolling text before it reaches the control or link text. |
| A custom top bar | Use no strip, line or shadow. Start fading and blurring (`top`) scrolling text a line below the bar. Scroll halfway through a line and compare both themes. At the very end repeat at maximum text size. Keep the passing letters equally visible in both themes up to the edge. Keep pinned headings sharp. Show the small title only after the large one passes under the bar. Over pictures give the title and each control separate surfaces. |
| A bottom bar or fixed footer | Omit lines and shadows. Fade content to the page color with `under` blur. On Apple platforms apply one scroll edge effect per view or split pane. Long web sheets fade at both bars. |

Blur only what lies behind or [changes](motion.md), never for rank. Keep words people read sharp. Clip only inner elements so shadows and focus rings stay visible. Reserve Liquid Glass for controls and navigation.

Put `button.float` beside `main`.

**At the bottom of a [phone](phone.md)** let the toolbar set the gaps if possible. For custom bars and fields match side and bottom gaps from screen edges. Ignore the bottom safe area but respect the keyboard.

- Above a keyboard or on a square screen use the page margin. Move the side and bottom gaps with the keyboard. Approval cards always use page margins.
- When two bars with semicircular ends alternate in a round corner, keep end centers fixed. Subtract half the new height from the old center's distance to the edge, down to the minimum gap. Growing fields keep their one-line gap and corners.
- From iOS 27.1 query the window with `edgeInsets(for: .bar(onEdge: .bottom, extent: height))`. Add half the bar height to the returned gap to locate the round end’s center. Query again with an oversized height for the minimum gap. Earlier, save centers measured in app pictures by device and version. Report missing values. Never guess.
- If no bar alternates or its ends are not semicircles, move inward until the corner gap looks no narrower than the side gap. Check gestures, both screen shapes, height changes and keyboard travel.

[Sheet](sheet.md) · [Shape and depth](../guide/shape-and-depth.md#rounded-square-or-fully-round)
