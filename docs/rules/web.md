<!-- chapters: web-files, layout, color, motion -->
# Web files

People expect a control to work alike across pages. Use 14 CSS px for desktop body text and 16 CSS px for mobile. Preserve the separate reading size in articles and conversations. Reuse shared parts. Check class, token and function names in the files. Invented names silently lose styles.

| Situation | Rule |
| --- | --- |
| The project has components | Take only `tokens.css`. Add missing variants to the shared component. Supply the behavior yourself, including press feedback on iPhone. |
| One file must work alone | Inline all of `tokens.css` in `style`. For guide controls add all of `controls.css` after it and all of `moves.js` in `script`. |
| Plain HTML with guide controls | Link three files from one [release](https://github.com/taeyoon0137/design/releases) in order, `tokens.css`, `controls.css` and `moves.js`. Include `moves.js` even without animations so iPhone presses show. |
| A script alongside `moves.js` | Rename conflicting globals or put them in another scope. Redeclaring `read`, `side` or `count` can stop your script. Preserve what both scripts do. |

```html
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Lemon cake, Orders</title>
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="controls.css">
<script src="moves.js"></script>
```

| Situation | Rule |
| --- | --- |
| Starting a page | Set `lang` on `html` to the page language. Allow zoom. Keep content in one `main`. Only `.bar`, `.float`, `.notice`, `nav.side`, `dialog` and menus stand beside it. |
| A title above scrolling content | Put `.top` before the `h1` or its `header`. Repeat the title in `b aria-hidden="true"` inside the bar. If a script adds the bar later call `barTitle(bar)`. See [navigation](navigation.md) for Back. |
| A control or layout the files cover | Read the comment above the class in `controls.css`. For example, find `.axis` with `grep -n '\.axis' controls.css`. Write no CSS for what it covers. |
| Space between things | Let the closest shared parent set the gap. Use [page](page.md) to choose `main`, `section` or `.detail`. Never set margins, padding or gaps in px. |
| A captioned picture | Use `figure` with `figcaption`. |
| Pictures or cards across a row | Use `.grid` with `.half` or `.quarter` on each. Give pictures one aspect ratio per row. Widen grid items if longer text does not fit. |
| Bullets or numbered steps in an article | Put a plain `ul` or `ol` in `main.read`. |
| A symbol | Use `svg.symbol`, with `fill="none"` on stroked SVGs. Symbols without words need accessible names and pointer tooltips. |
| A tag for a delay or failure | In rows ending in a button use [words](list.md) below the name. Otherwise use gray `span.tag` for an expected delay or red `.tag.alert` when already late or failed. On a light `surface` page keep tags gray for contrast and spell out the failure. |
| Progress through work | For known totals use dark `progress` with `value` for work done and `max` for the total. Otherwise show a spinner. |
| How full something is | Color the filled part of the bar with `--design-control` and the rest with `--design-fill`. Show the number beside the bar. Only emphasize a [bar](color.md) that needs attention. |
| A chart or part without a class | Distinguish chart series by shape or pattern too. Use variables like `--design-canvas`, `--design-line`, `--design-radius-sm` and `--design-type-body`. |
| A custom gray area | Pair `background: var(--design-surface)` with `data-design-on="surface"` on the area or `body`. For floating areas use `var(--design-floating)` and `data-design-on="floating"`. For a `fill` put `data-design-on="surface"` on its contents so translucent grays adapt. |
| Neutral grays | Set `data-design-gray="neutral"` on `html` for the whole product. Otherwise the grays are faintly blue. |
| A custom gray for reading | Use `--design-text`, `--design-muted` or `--design-pale`. Keep full opacity. Check both themes and high contrast. |

**Changes inside a page** follow reduced motion in `moves.js`.

- For a change of height call `resize(element, change)`. For typing call `resize(element)` once before typing and again on every input.
- For single selection call `choose(button)`. It deselects sibling buttons so give each [set](choose.md) its own parent.
- After inserting a row call `room(row, true)` then `row.scrollIntoView({ block: 'nearest' })`. For undo restore focus to the row too.
- See [motion](motion.md) for changing words and numbers and [buttons](buttons.md) for `busy(button, work)` and failures.

For the final web check, `node check.mjs page.html` from the release measures the page including 200% text. Use Node 22 and Chrome, Chromium or Edge.

[Web files](../guide/web-files.md#find-the-class)
