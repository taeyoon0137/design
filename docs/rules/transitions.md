<!-- chapters: motion, cases/about, web-files, structure -->
# Transitions

Show destination and return path. Carry one thing across. Keep shared controls still. Fade between unrelated screens. Never delay work or input.

Keep native pushes, sheets, search and zoom. Avoid covering iPad screens. Use `moves.js` within one page.

| Change | What people see |
| --- | --- |
| The first page of a web visit | Lay everything out first. Sharpen the title with `read(title)`. Overlap the groups in time, each with its heading. Finish in about 1 s. |
| Another page of the site | A view transition changes only text. Blur old words without fading. Sharpen new ones over them. No title travels. Keep the list still with its own `view-transition-name`. |
| A detail opens beside a list | Mark the row at once. Change only the detail through a blur with `refocus()` or `follow()`. |
| A text row opens a screen | On iPhone push the new screen in `NavigationStack`. In narrow [`main.split`](wide.md), `follow(main, fill)` carries the name to the title with `travel`. The detail moves with it. |
| A large picture or card opens | Resize its surface with `move`. Fade text and bars. For iOS zoom pair `.matchedTransitionSource(id:in:)` with `.navigationTransition(.zoom(sourceID:in:))`. Mac lacks zoom. Return to the current photo even after a swipe. |
| A web picture travels | Preload the picture before `document.startViewTransition()`. Name only the pressed picture with `view-transition-name`. Skip the transition for native swipes, drags, quick repeats or lack of support. View transitions cannot reverse. |
| A button opens a small panel | Grow a `popover` from it with `enter` and fade in the words. A short task gets a [sheet](sheet.md) from its edge. |
| A button opens search | Grow it into the field. |
| Steps of a task | Keep the frame and main button still. Use `move` for shared parts and `refocus()` for the question. Fade out the last step as shared parts settle into the product. |
| A picture becomes a control | Move related shapes only. Scale corners too. Show one copy. Keep the destination usable but hidden until arrival. Split symbols only in [one-time scenes](../guide/motion.md#between-a-picture-and-a-control) with matching parts. Measure destinations in the actual layout. Move each part along one curve. |
| Switching app tabs | Keep bar and ground still. Preserve each scroll position. Blur and fade the old view away from the new tab. Sharpen the new view from that tab’s side, even vertically or right to left. Slow to rest over 0.2 s with 10 pt peak blur and about 20 pt shift. |
| Web app tabs | Move the mark with `choose(newTab)`. Use `refocus.place(area, change, oldTab, newTab)`. |
| SwiftUI tabs | Switch `TabView` at once. With motion on, shift, blur and fade the old snapshot over the new view. Hide the snapshot from touch and speech. Try three fast switches. The last tab must work immediately. |

**Automatic scenes.** Read aloud in each language. Set pauses by the slowest reading. Keep work running during pauses. Never delay input. Wait for device messages. Switch as the first screen clears space. Each screen works alone.

**Slow work.** Build behind the old screen’s last still line. Fade live video to the page color before stopping it. After a late frame resume from what people last saw. Finish work after exit.

**Back** (button, swipe, Escape) reverses the transition even halfway. Restore choices, drafts and scroll after restart. Ask before losing edits. Return focus to the opener or where work continues. Show paid status to avoid repeat payment. With reduced motion disable view transitions and fade together.

For **short text** like About that people seldom open and read from the start, replace the title in place. Give it an address for sharing or Back. Put title `#line` and text `#told` (`inert tabindex="-1"`) in `.layers`. Give `button#about` (`type="button" aria-label="About"`) a `.swap` with About and Close spans.

```js
const turn = open => {
  if (open !== told.inert) return
  about.firstElementChild.classList.toggle('on', open)
  about.ariaLabel = open ? 'Close' : 'About'
  open ? giveWay(line, told) : giveWay(told, line, true)
  ;(open ? told : about).focus({preventScroll:true})
}
about.onclick = () => turn(told.inert)
addEventListener('keydown', e => { if (e.key === 'Escape') turn(false) })
addEventListener('click', e => { if (!e.target.closest('p,a,button')) turn(false) })
```

Center title and text just above midheight. Keep lines short and all else still. Open each paragraph with one strong sentence in [`text`](color.md), then use `muted`. Blur the title as one. Sharpen words in reading order ahead of the reader and rejoin them for speech. Avoid blank frames or two readable texts. In low windows let text scroll and fade at the edges.

[Navigation](navigation.md) · [Motion](motion.md)
