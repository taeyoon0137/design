<!-- chapters: structure, planning, controls, motion, web-files, accessibility, icons -->
# Navigation

Back retraces a step. Close lets people leave a question unanswered. Show where they are, even on a direct visit. Title the page with the words they pressed.

**Where to open it.** Take the first match.

| Step | Place |
| --- | --- |
| Several short actions on one thing | Offer a [menu](menu.md). Consider visible buttons for just one or two. |
| Repeated changes while watching the result | Keep the result usable beside a Mac panel or behind a nonblocking iPhone or iPad sheet. |
| Opening a list item | In a phone app push the item onto the navigation stack. In a [wide window](wide.md) open it beside the list and keep the row marked. On the web use the same tab and give each item an address. |
| A long or complex task, or one needing a second sheet | Give it a screen of its own. |
| A small edit in a wide window | Open a popover at the item so it stays in sight. |
| One short task tied to this screen | Use a [sheet](sheet.md) only if interrupting helps. Give it a way out besides confirming. |

| Situation | Rule |
| --- | --- |
| Closing a sheet | Keep edits or ask before losing them. Close defers a question. Offer refusal or Stop separately. Return focus to the opener or where work continues. |
| Back after paying | Show completion so nobody pays twice. |
| A completed order or request | Give next steps, a reference and a contact. |
| The open item was deleted | Return to the list. If the list stays beside the item, open the next item unless that changes data. |
| Back in an app | On iPhone keep toolbar Back and the back swipe after each push. Android uses only device Back. Both platforms reveal the previous screen. Mac goes up one level. Mirror arrows in right-to-left text. |
| Returning to a place or tab | Restore the item, reading position, filters and draft even after restart. Test Back at each step. |
| A second [Mac](mac.md) window | Offer **Open in New Window** in the context menu only for parallel work or to keep one item in sight. Bring the window for that item forward if open. Everything must work in one window. |
| Many areas or areas with their own items | Use a sidebar where it fits. Put a third level in its own list pane between sidebar and content. Mark the choice in every pane. |
| A few areas on a phone | Use tabs for places. Keep actions like **New** out. Give each tab a word and a [symbol](icons.md). Hide the bar only under a modal view. |
| Switching tabs by keyboard | Use Tab to reach the set and arrow keys inside it. |
| An empty or offline tab | Keep it available and explain what is missing. |

**Web**

| Situation | Rule |
| --- | --- |
| A link from elsewhere | Show the item. Without a previous page on this site, an in-page Back link uses its `href` to go up one level. |
| Web Back | Browser Back restores page and position. The first link in `.top` does the same unless framed or without known history, when it follows its `href`. Installed web apps may need a Back button. Recheck data and sign-in on return. |
| A change looks like a new page, even a layer | Give it an address and history entry so Back undoes it. |
| Links, even to other sites | Use a real link so people can open a new tab themselves. Stay in the same tab by default. Open a new tab automatically only if people need several sources at once. Show comparisons [together](compare.md). |
| A page or window title | Start with what differs, as in `Lemon tart, Recipes`. Use a recognizable favicon on the web. |
| Several tabs of one site | Save each tab’s draft when that tab becomes hidden. Try two orders at once. When people sign out, sign them out in every tab. |
| Navigation repeated across pages | Keep one bar with the same links, order, look and place. Only the current link is dark. Put local lists below it. Let keyboard users skip the bar. |
| A pane scrolling beside the page | Set `overflow: hidden auto; overscroll-behavior: auto contain` so sideways swipes still go Back. |

On Mac check [sidebar tint, opacity and divider drag](../guide/desktop.md#the-sidebar).

Put the **web sidebar** before `main.read`.

```html
<nav class="side" id="places" aria-label="Recipes" data-design-on="surface">
  <div class="top"><b>Recipes</b></div>
  <section><h2>Desserts</h2>
    <div class="list"><a href="#tart" aria-current="true"><span>Lemon tart</span></a></div>
  </section>
</nav>
```

Start the `.top` in `main` with `a.icon` to `#places` and `button.icon` with `aria-controls="places"`. Give each an `svg.symbol`, name and tooltip. Call `side(places)` once the sidebar and its controls exist. On load and `hashchange` show the linked item and move `aria-current`. Keep the item when `#places` covers it in narrow windows.

[Transitions](transitions.md) · [Structure](../guide/structure.md#how-the-structures-differ)
