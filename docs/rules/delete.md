<!-- chapters: controls, writing, planning, layout, color, accessibility, web-files, motion -->
# Delete

People confirm routine questions without reading. Prefer Undo to a warning.

| What | Rule |
| --- | --- |
| A reversible deletion without payment, contract or signature | Delete at once without asking. Offer **Undo**. Keep deleted things recoverable for a while, as in Trash. |
| Permanently deleting a named item that holds a lot or is very hard to recreate | Say what goes and how much. Ask people to type its name. Keep **Delete** disabled until the name matches. |
| Any other permanent deletion | Ask first. Name what goes and how much. |
| Payment, contract, signature or permanent data edit | State any charge and when it falls due. Let people check and correct first (required). Name the result on the button, as in **Pay $42.00**. |
| A question before deletion | Title it with the action. Name what goes and how much. Add `This cannot be undone.` for permanent loss. Omit that warning if people can simply book again. Omit button instructions. |
| Canceling a booking or other commitment | Name both results, such as **Keep booking** and **Cancel booking**. Focus the button that keeps the commitment. Escape keeps the booking. |
| A question about losing work | Offer **Cancel** and the verb from the title, such as **Delete**. Focus **Cancel**. Escape cancels. |
| A button that deletes | Never give Delete the dark main button fill. If people pressed Delete to open the question, leave confirmation neutral. Use `destructive` on the original button and [`alert`](color.md) (`.delete.alert`) for unexpected loss, as when a window closes. Keep the `fill` background on press for readable red. |
| Delete beside other actions | Leave at least {{space.3}} between its target and any other. Put it last in a [menu](menu.md). If swiping deletes, offer another way too. |
| Delete replaces a button | Move it elsewhere or ignore taps, keys and screen reader presses for about 0.7 s so a second tap cannot delete. Guard a Delete button that appears on its own for the same time. Guard [Pay, Stop and approvals](buttons.md) too. |
| People stop work in progress | Say `Stopping…` at once, then replace it with `Stopped` in `muted` text. Say what stopping will cost before people stop. |
| A row is deleted | Focus the next row or where work continues. Fade the deleted row as others close the gap. After deleting an open item return to its list. |
| Undo after deletion | Name the actual item, as in **Fern deleted**, with **Undo** and Close. Keep the notice until either is pressed or another undoable change succeeds. Name that change in its place. Keep earlier steps recoverable. Press Undo. Check that the row returns to its old place in view, scrolling if needed. Update all counts and totals on deletion and undo. |
| A cancellation succeeded | Say so on the item itself. Where reversal is possible, offer it there too, such as `Ends Jan 4` with **Resume** in place of **Cancel subscription**. |

**Web.** `erase` deletes locally, updates the list and returns true on success. For a name check add a labeled field in `.fields` before the form. Check the match again on press.

```html
<button type="button" class="delete" onclick="confirmLoss()">Delete all records</button>
<dialog id="ask" role="alertdialog" aria-labelledby="what" aria-describedby="loss">
  <h2 id="what">Delete all records</h2>
  <p id="loss">128 expenses will be gone. This cannot be undone.</p>
  <p id="problem" class="error" role="alert"></p>
  <form method="dialog"><button autofocus>Cancel</button><button type="button" id="eraseAll">Delete</button></form>
</dialog>
<script>
function confirmLoss() {
  if (ask.open) return
  ask.showModal()
  eraseAll.ready = performance.now() + 700
}
eraseAll.onclick = () => {
  if (!ask.open || performance.now() < eraseAll.ready) return
  try {
    if (erase() === true) {
      problem.textContent = ''
      ask.close()
      return
    }
  } catch {}
  problem.textContent = 'Records could not be deleted. Try again.'
}
</script>
```

Keep Undo history separate from the notice. Reuse one notice and call `offer` only for successful undoable changes. Put `.notice` beside `main` with `role="status" inert`, a `span`, Undo and a named Close icon. After success focus the next row or where work continues before closing the gap.

```js
room(row, false)
offer(undo, 'Fern deleted', () => {
  restore()
  room(row, true)
  row.focus()
}, () => row.remove())
```

`undo` is the notice. `restore` updates data and counts. See [states](states.md) for failures.

**Apps.** Set `role: .destructive` on Delete and on confirmation of unexpected loss. Keep expected confirmation neutral. Put the Undo notice on a [`floating`](layers.md) background above the bottom bar with [`inset-edge`](page.md) side margins. Leave room to scroll the last row above it.

[Controls](../guide/controls.md#deleting-and-undoing).
