# Tokens on each platform

What the tokens mean, and how to use them on the web, in SwiftUI, in Compose and everywhere else.

[DESIGN.md](../DESIGN.md#tokens) begins with the tokens most screens need. This page has the rest, and how each platform takes them.

## Read the tokens

Choose by what a thing does, never by the value. For colors, the comments at the start of DESIGN.md say it. For the others, the chapters do: [text](typography.md#specifications), [distances and sizes](layout.md#specifications), [corners](shape-and-depth.md#specifications).

- **Units.** 1 px is 1 CSS px, 1 pt on Apple platforms and 1 dp on Android. A line height is a multiple of the text size. The text sizes are for the web and for what has no system styles, see [below](#use-them).
- **Groups.** `light` and `dark` are faintly blue, `light-neutral` and `dark-neutral` neutral. [Take one pair for the whole product](color.md#two-palettes-of-gray). `cursor` is for a mouse or trackpad, `reading` for [a screen people read](layout.md#working-or-reading), `-more` for people who ask for more contrast. What a group leaves out stays as it is.
- **See-through colors.** `rgb(8 30 53 / 4.5%)` is red 8, green 30, blue 53 of 255 in sRGB and an opacity of 0.045. On `surface`, on a fill and on `floating` in dark, take the one in `on-surface` if there is one. So a part you build has to be told what it lies on.
- **`gray`** has the steps of the palette. Take one only where no role fits, such as [step 15](color.md#choose-a-gray) for a third gray people read. With more contrast, take `text` instead.

{{table rest}}

### The neutral grays

Set for the whole product, or not at all. The error color is the same in both sets.

{{table neutral}}

### More contrast

What changes when people ask for more contrast. Everything else stays as it is.

{{table contrast}}

### The steps

{{table gray}}

### Springs, dimmers and blurs

The stiffness is for a mass of 1. If you can read the size of a control, its scale follows [from that](motion.md#how-far-it-goes-in), and a [dimmer](motion.md#choose-the-sign) lies over it: start with 10% black, or 20% white on what is dark now, and [judge it by eye](motion.md#where-to-get-it). In CSS, the blur of a `blur-` token is [the standard deviation](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/filter-function/blur) itself, but that of a shadow is [twice as large](https://www.w3.org/TR/css-backgrounds-3/#shadow-blur). Halve it where an API asks for the deviation.

## Use them

Text styles, controls and transitions come from the system first, and what it draws keeps its look: a system list its lines, heights and titles, a system button its shape and its answer to a press. Tokens are for what you draw yourself, and for the colors a system lets you set.

- **Web.** The [web files](../DESIGN.md#web-files) have each token as a variable, such as `--design-text` and `--design-gap-item`, which follows the theme, the pointer and the person's settings.
- **SwiftUI.** Text takes [the system's styles](typography.md#specifications). Give each gray light, dark and high contrast variants in a [color set](https://developer.apple.com/documentation/uikit/supporting-dark-mode-in-your-interface). [Some colors](color.md#specifications) come from the system. On an iPhone, a `List` brings a gray ground of its own. Give it [`.listStyle(.plain)`](https://developer.apple.com/documentation/swiftui/liststyle/plain), so that the page stays `canvas`, except in settings. This is a decision of this guide. A spring is [`.spring(response:dampingFraction:)`](https://developer.apple.com/documentation/swiftui/animation/spring(response:dampingfraction:blendduration:)), a press [one `ButtonStyle`](motion.md#where-to-get-it).
- **Compose.** Text takes the styles of [`MaterialTheme`](https://developer.android.com/develop/ui/compose/designsystems/material3), the nearest in size: `headlineMedium` for `title`, `titleLarge` for `heading`, `bodyLarge` for `label`, `body` and `read`, `bodyMedium` for `caption`. The weights come from this guide. Its components count as the system's. Give them your colors by what [each name is for](https://developer.android.com/reference/kotlin/androidx/compose/material3/ColorScheme): `background` and `surface` are `canvas`, the `surfaceContainer` ones `floating`, `onSurface` is `text`, `onSurfaceVariant` `muted`, `primary` `action`, `onPrimary` `on-action`, `outline` `control`, `outlineVariant` `line`, `error` `alert`. What you leave out keeps a color of Material. Put what it has no name for, such as `surface` and `fill` of this guide, into [a `CompositionLocal`](https://developer.android.com/develop/ui/compose/designsystems/custom). To keep the colors of this guide, leave dynamic colors off. Those come from the wallpaper. A spring is [`spring(dampingRatio, stiffness)`](https://developer.android.com/develop/ui/compose/animation/customize), a shadow [`Modifier.dropShadow`](https://developer.android.com/develop/ui/compose/graphics/draw/shadows). What people touch is [at least 48 dp](https://developer.android.com/develop/ui/compose/accessibility/api-defaults) there. Draw it at its `size-` and enlarge only the area around it.
- **Anything else.** Read the values here, or from `tokens.json` in a [release](https://github.com/taeyoon0137/design/releases), with the same groups in [the DTCG format](https://www.designtokens.org/tr/2025.10/) for tools that write code.
