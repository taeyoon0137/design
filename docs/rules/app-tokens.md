<!-- chapters: platforms, color, typography, layout, motion -->
# Tokens in SwiftUI and Compose

Keep system controls, text styles and transitions so settings work. Apply tokens to what you draw or can tint.

| Situation | Rule |
| --- | --- |
| Starting an app | Use [`tokens.yaml`](../tokens.yaml) beside SKILL.md. Choose tokens by role. One token px means 1 Apple pt or 1 Android dp. |
| Custom grays | Use one project palette across light, dark and high contrast. Without one use the blue-gray scale. Never mix in system grays. |
| Higher contrast | Use the `text` color in place of `muted`, `control` and step 15. Set `line` and `track` to `#7d8086` in light, `#7c8088` in dark or `#808080` for neutral grays. |
| Done or short remark | Use `muted` on `chosen` in either theme or on gray in dark sheets. Otherwise use step 15, `#64676d` in light and `#868a92` in dark. For neutral grays use `#676767` in light and `#8a8a8a` in dark. Steps lie outside `tokens.yaml`. |
| Translucent colors on `surface`, a fill or dark `floating` | Use the `on-surface` variant of the color if present, such as `on-surface.fill`. Check contrast. |
| Custom stacks | Use `gap-` between children and `inset-` for inner margins. Apply `cursor` for mouse or trackpad and `reading` for continuous reading. |
| Native lists, forms and bars | Keep system spacing, lines and titles. Align a plain list’s title with the names even if their inset differs from `inset-edge`. |
| Apple text | Use system text styles without a font name. Keep at least 11 pt on iOS or 10 pt on Mac, even for code. Use `.monospacedDigit()` for changing or compared digits. |
| Sentences in SwiftUI | From OS version 26 set `.lineHeight(.multiple(factor:))` by [text role](text.md). On earlier versions keep the system line height. If words sit high, lower them in the shared style by half the added line height. |
| A tag for a delay | Use a gray tag for a possible delay. Once late, use `alert` except on light `surface` where the tag stays gray and names the failure. |
| A custom SwiftUI button | Use `Button` with a shared `ButtonStyle`. Match press feedback to the shape and actual fill. Never use `onTapGesture`. |

| Text and role | SwiftUI | Compose `MaterialTheme.typography` |
| --- | --- | --- |
| Screen title `title` | `.title.bold()` | `headlineMedium`, {{font.weight.bold}} |
| Sheet title `heading` | `.title3.weight(.semibold)` | `titleLarge`, {{font.weight.strong}} |
| Rows `label`, sentences `body`, articles `read` | `.body` or `.headline` for strong labels | `bodyLarge`, {{font.weight.regular}} or {{font.weight.strong}} for strong labels |
| Field name `caption` | `.subheadline` | `bodyMedium`, {{font.weight.regular}} |

Set all Material colors below. Disable dynamic colors to avoid wallpaper hues. Keep native shapes and press feedback.

| Use and token | SwiftUI | Compose `ColorScheme` |
| --- | --- | --- |
| Page `canvas` | Use system background. Give iPhone lists `.listStyle(.plain)` except in Settings. | `background`, `surface` |
| Names `text` | `.primary` | `onSurface` |
| Supporting words `muted` | `muted` | `onSurfaceVariant` |
| Sidebar `surface`, field `fill` | `surface`, `fill` | Supply both via `CompositionLocal` |
| Divider `line` | `line` | `outlineVariant` |
| Checkbox edge `control` | `control` | `outline` |
| Menu `floating` | Keep native menus and sheets. | `surfaceContainer` variants |
| Main action `action`, `on-action` | Use the prominent button style in system bars. | `primary`, `onPrimary` |
| Error or loss `alert` | Use `alert` for text. Use `role: .destructive` for [deletion](delete.md) except expected confirmation. | `error` |

| Change | Spring | Response, damping | Stiffness |
| --- | --- | --- | --- |
| Press and release | `press` | {{motion.press.response}}, {{motion.press.damping}} | 816 |
| New position or size after pressing | `move` | {{motion.move.response}}, {{motion.move.damping}} | 322 |
| Appearance | `enter` | {{motion.enter.response}}, {{motion.enter.damping}} | 439 |

Use `.spring(response:dampingFraction:)` or Compose `spring(dampingRatio, stiffness)` for mass 1. Use `Modifier.dropShadow` in Compose. Halve shadow blur only when the API expects a standard deviation.

Test custom Compose presses in both themes. Try a 10% black overlay on light controls or 20% white on dark controls. Except for rows or reduced motion, scale to `1 - 0.4 / √(longer side in dp)`. Use `size-` for drawings. Enlarge targets to at least 48 dp each way.

[Phone](phone.md) · [Mac](mac.md) · [Rows](list.md) · [Fields](form.md) · [States](states.md) · [Color](color.md) · [Text](text.md) · [Motion](motion.md) · [Platforms](../guide/platforms.md#use-them)
