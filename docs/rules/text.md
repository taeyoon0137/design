<!-- chapters: typography, hierarchy, color, web-files, platforms, layout -->
# Text

Keep [type roles](../tokens.yaml) easy to scan. Preserve size, weight, line height and letter spacing. Use up to three sizes plus `caption` per screen. `body` adds line height to `label`.

| What people read, first match | Rule |
| --- | --- |
| The number people came for | Replace the screen title with it. Use `title` type and color once per pane. |
| A screen title | Use `title` type and color once per pane if needed. Use `body` in `muted` for the line below on a working screen. |
| A group title in a sheet | Hide a lone group's title. Use `text` color with strong `label` type. If the group has subheadings use `heading` instead. |
| A column name, dialog title, top bar title or empty state name | Use a strong `label` in `text`. |
| A title inside a group | Use strong `label` in `text`. Use strong `read` in articles and strong `caption` for time lanes. |
| A title above rows on a screen | Keep native headers. Hide the title for a lone or obvious group. If people seek a name first, use medium `caption` (500) in `pale` (`main.minor`). If they seek the group first, use `heading` in `muted`. |
| A sheet title or other group title on a screen | Use `heading` in `text`. Hide a lone group's title. |
| Several paragraphs read in a row | Use `read` in `text` and the `reading` gaps throughout the pane (`main.read` or a `.read` pane). |
| A field name or text on a time axis | Use `caption` in `text`. Entries cannot grow past their duration. See [schedule](schedule.md) for hours and personal entries. |
| A note below a name, a picture caption or a name above a value | Use `caption` in `pale`. Keep deciding facts in `text`. Check [color](color.md) on fills. |
| A sentence or text longer than two lines | Use `body` in `text`, or `muted` for the line below a title on a working screen. |
| Other text like rows, buttons and input | Use `label` in `text`. A value after a name takes `muted` unless people compare or decide by it. |

| What | Rule |
| --- | --- |
| Part of a line matters less | Make those words paler or lighter in weight, never smaller. Give small text its own line. A filled tag can use a different size because its fill sets it apart. |
| Emphasis | Use semibold (`strong`) for titles and a few words like the current choice. Bold only `title`. Never go below regular or rank by italics or capitals. Keep project weights if ranks stay clear when blurred. |
| Room for one line only, as in a dense table | End with `…` and let people open the full text. In file names and paths omit the middle. |
| Long titles, labels, errors, notices and rows | Let text wrap and containers grow. Never truncate. Balance the lengths of title lines. Let people select errors, addresses and order numbers. |
| Sentences | Limit line length in `body` and `read` to `measure` ({{measure}}). For WCAG AAA cap each line at 80 characters (40 for Korean, Chinese or Japanese). Align to the language's start. Never justify. |
| Numbers that change or are compared | Use `font-variant-numeric: tabular-nums` or `.monospacedDigit()`. In columns align right with matching decimal places. |
| An English range | Write `10–15`. Space the dash only if both ends give a date and time. |
| A number and unit | Keep both on one line at one size. Use a nonbreaking space where the language separates them. Attach [Korean](korean.md) counters. |
| Code, commands and keys | With Apple fonts set monospace at 90% of surrounding size, only once even for `code` inside `pre`. Keep line height and minima (11 pt iOS, 10 pt Mac). For other fonts find the scales that match the surrounding font’s x-height and line width for the same words. Try halfway between the smaller scale and 100%. |
| Enlarged text | Allow flexible heights. At step 6 test long translations at 200% without loss. Grow meaningful symbols. Limit growth only for bar titles and symbols people can enlarge by holding. Let bottom fields grow to fewer lines when needed to keep the question visible. |

For warnings keep the surrounding size. Add words, color and a symbol.

In articles use `gap-title` within the head. Leave `gap-part` before the text and later titles, `gap-group` between consecutive titles. An introduction stands `gap-item` above its list.

Keep `--design-font-family`. Never embed Apple fonts. Pretendard is fallback only. Check the top stroke of ㅊ to identify the font (level on Apple, upright in Pretendard). For a project font on `:root` check readability in all scripts, real regular, strong and bold weights, and equal-width digits. At step 6 check scaling and Bold Text. In CSS set `font-weight` after the `font` shorthand.

In SwiftUI use [system text styles](app-tokens.md) without naming fonts. Keep system line height before OS 26. If text sits high, lower it by half the added height in the role.

[Words](words.md) · [Typography](../guide/typography.md#choose-the-role)
