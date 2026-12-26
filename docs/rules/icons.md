<!-- chapters: icons, web-files -->
# Icons

A symbol helps if people recognize it before its word. Cover the words and ask what each symbol does. If people hesitate, add the word or use it alone. Omit needless drawings.

| What | Rule |
| --- | --- |
| A familiar action in a bar or at a row's end, like Close, Back, Search, Share or Copy | Use a symbol alone with a spoken name. If touch users need a tip, show words. |
| The main button | Use words. In English start with a verb. |
| An action no symbol shows well, like **Edit** | Use words. |
| A state | Name it in words. Add a symbol if helpful. |
| A tab bar | Give each tab a symbol and a word. |
| Several tools side by side, as in a photo editor | Put a symbol above each short label. |
| Rows of different kinds, such as folders and places | Put a familiar symbol before the word. Keep one column for symbols so names line up. |
| Rows of one kind, such as messages | Omit symbols or show each item's own picture. |
| A menu | Reserve symbols for common items. Use symbols for all commands in a group or none. If any match is unclear, omit them for that group. Mark warnings and states only where true. |
| Something done by AI | Name the result, such as **Summarize**. Never use sparkles anywhere. |
| A company or an agent | Use the published company or provider icon unchanged, including its colors. Without the file, write the name. |
| One action in several places | Use the same symbol everywhere. If one symbol has two meanings, give the actions different names. Hide a symbol from screen readers if it repeats a word. |
| A symbol without words | Give it a spoken name and a tooltip for pointers. |
| A new symbol | Match the set's perspective, detail and stroke width. Use words if no simple drawing fits. |
| A mark such as a check, plus, cross or arrow | Draw strokes. Inspect the symbol file before using it. If a mark or three dots come cut out of a square, take the bold version instead. |
| A saved or liked item | Use one symbol, outlined until saved or liked and filled afterward. Put both versions in `span.swap` inside the button. Set `aria-pressed="true"` when saved or liked. |
| An open, chosen or active item | Put a fill behind the symbol or add a checkmark. Check in grayscale. |
| An object such as a house or bell | Fill enclosed areas, even for a state. Keep outlines if the set has only those or the project uses them throughout. Avoid thin strokes. |

**Color.** Keep logos unchanged. Use the first match. Check that words lead in both themes. Keep needed symbols at least as strong as [`control`](color.md) and at least 3:1 against the background even on photos. Darken bright pictures under clear glass.

| What | Rule |
| --- | --- |
| Color that distinguishes kinds | Keep it and give each kind its own drawing. If color leads before words, soften it, then color less of the symbol if needed. Never shrink the symbol to make it quieter. |
| A pressed or disabled control, row under the pointer, dark button or labeled Delete | Match its text color. |
| A status shown alone | Use `alert` for errors, `muted` if nobody needs to act, otherwise `text`. |
| A symbol alone in a button | Use `text`, `muted` for quiet actions like Close or `alert` to start deletion. |
| A symbol beside a word | Use `muted` on chosen or open items and for strokes. Otherwise use `control` for filled objects. |

Start with a square {{size.symbol}} on each side. Make the pressable area larger than the drawing. Check the drawing beside real text. Adjust `--design-size-symbol` for the set, then individual symbols to look equal. Grow meaningful symbols with text. Center symbols by eye against the letters. Align the drawn edge with the title. Mirror Back and Forward for right-to-left reading, never clocks, checks or logos.

**Web.** Keep the project’s icon set or use an open set with filled symbols. Paste its SVG unchanged, add `class="symbol"` and ship its license. For strokes set `fill="none"` and `stroke="currentColor"` on the SVG.

Use this Close button inside a dialog with nothing to save.

```html
<button type="button" class="icon" aria-label="Close" title="Close" onclick="this.closest('dialog').close()"><svg class="symbol" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
```

**Apple apps.** Match standard SF Symbols to text style and weight. Apply `.symbolVariant(.fill)` to objects. Keep system tabs, borderless toolbar symbols, Back and Close. Keep Mac sidebar accents unless color has meaning. Never use SF Symbols in websites, logos or app icons.

[Buttons](buttons.md) · [Menu](menu.md) · [Icons](../guide/icons.md#decide-whether-you-need-one)
