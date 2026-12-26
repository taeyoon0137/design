<!-- chapters: search, web-files, hierarchy, controls, accessibility -->
# Search

Predict the best hit for a name, half a name, a content word, a typo and a missing item. Test all five. Can people recognize it without scrolling?

| What | Rule |
| --- | --- |
| A word in open text | Use Find (Edit, Command-F on Mac). |
| A second search | Add one only for a distinct list. Put it above that list on phones or atop the sidebar it filters. |
| Searching from any tab | For browsing give the phone search tab content of its own. On wide screens give search a sidebar item. For speed use a phone tab like a button that opens the keyboard and returns to the last tab. On Mac or wide iPad use the toolbar or [quick search](mac.md). |
| The app searches one list | Put the phone field above the keyboard at the bottom. Move it up only if it hides key content or there's no bottom toolbar. Use the toolbar's trailing end on Mac and wide iPad. On narrow iPad put it above the list. Let people open the iPad keyboard themselves. |
| Search on a website | Show a field wide enough for usual queries on the home page and all but very simple pages. Use `search > label.search` with `svg.symbol` and `input[type=search]`. |
| An empty field | Name the search scope in the placeholder and for speech, as in `Recipes and ingredients`. Skip a label above. |
| Before typing | Omit private history. Otherwise show history under a quiet Recent searches or Recently opened and let people clear it. Use the [`text` color](color.md) for names. Without history keep the list or explain the tab's scope. |
| Changing the query | Show letters and local hits at once. Delay costly queries or run them on Return. Cancel stale searches and announcements. Ignore replies that no longer match the field. Keep matching rows still without animation. |
| A source is pending | Keep matching results. After a moment show progress until all finish. Append late hits or group them separately. Leave focus where it is as results arrive. Reorder only when the query changes. Test by delaying one source 2 s with no local hits. Type fast. Never show or say No results while waiting. |
| A source failed | Below available results name what failed and offer Try again. Test offline. |
| All sources succeeded without a match | Keep the query in the field. Repeat the query in the results, as in `No recipe with "lemongras"`. Skip jokes. Offer one way to continue. Lift a limit with Search all, group near matches under a title or offer to add the item. If none fits offer Clear search. |
| Narrowing results | Start broad. Show limits beside results with one press to search all. |
| Ordering hits | Ignore case, accents and Korean spaces. Prefer matches at the start of names, then later word starts, then elsewhere in names, then content. Break ties by recent use. Group only different kinds under quiet [titles](text.md). Apply the same ranking within each group. Lead with the best hit's group. |
| A matching line | Set found letters (`<mark>`) to `text` without yellow and the rest to `muted`. Keep one size and weight. Only with higher contrast make hits strong too. Add only distinguishing facts. Below the name in `text` show a content excerpt starting just before the match. |
| Completions | Suggest completions only if they give good results. Emphasize untyped letters. |
| Result counts | Show counts only for several pages after typing stops. Always announce counts on pause. Say No results only if all sources succeeded without hits. |
| Phone results | Cover the list. Put the best first. Allow two lines per result. At large text fit one whole result above the keyboard and let the last scroll above it. Let system lists dismiss the keyboard on scroll. Put Close by the field. |
| Mac lists and results panels | Arrows select while typing stays in the field. On Mac update detail beside the list. Put distinguishing facts last on one line if possible. For a web panel keep focus in the combobox and set `aria-activedescendant` to the active row ID. Tab to links in `main`. |
| Return | Ignore web keys during composition (`isComposing` or `keyCode` 229). Test Return while composing Korean. If search waits for Return, start the search without opening a result. For live hits, onscreen Return hides the keyboard but marks no row. Hardware Return opens the selected hit or else the first. Mark that hit `chosen`. |
| Back from a result | Restore the query, results and scroll position. Give web searches addresses. |
| Leaving search | Escape closes the panel and keeps the query. A second Escape may clear the query. On clear or exit restore the old position. Cancel stale work and speech. |

Use SwiftUI `searchable` with `prompt` and `task(id:)` keyed by query. Keep Spotlight current, including deletions.

[List](list.md) · [States](states.md) · [Search](../guide/search.md#the-moments-of-a-search)
