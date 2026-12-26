<!-- chapters: controls, desktop, writing, icons, planning, accessibility, web-files -->
# Menu

Keep the main action visible to save a press.

| What | Rule |
| --- | --- |
| A few actions for one thing | Consider visible buttons or switches for one or two actions. Group several short, less common actions in a menu. |
| A button for several actions | Label the menu button with a word or three dots. Give the dots a spoken name and pointer tooltip naming the item, as in `More for Budget 2027`. |
| A setting with many options or a usual answer | Use a menu for over five options or a default most want and rarely change. Check first whether the options call for a [picker or ordered list](choose.md). |
| A menu of values | Put the current value and a small arrow on the button. Mark the chosen item with a check. On selection update the button value and the checkmark at once. |
| Changing a menu value | Show the chosen value immediately. Save it with its form or order. Apply ordinary [settings](settings.md) immediately. Ask before applying a change that affects others or is permanent. |
| Actions in one menu | Group related actions and put the most used first. Put [Delete](delete.md) last, apart from other actions, with [`alert`](color.md) text. |
| The words of a menu action | Use a verb for what happens now, as in `Hide sidebar` or `Show sidebar`. Name the object if ambiguous (`Open file`). Name what Undo reverses (`Undo rename`). |
| A command that needs more input | End the command name with `…` if a question or more input follows. Omit it for immediate actions. |
| A group of menu items | Use [symbols](icons.md) sparingly for common actions, places or things. Give every item a symbol or leave them all out. Show states and warnings only where needed. |
| A context menu for one item | Give every row of that kind a context menu. Offer only likely actions. Usually limit the context menu to three groups. Omit shortcuts. Keep every action in the main interface too. Preserve the browser's own menu. |
| An unavailable context action | Omit it. On a Mac, Cut, Copy and Paste may stay dimmed. |
| Nothing in a regular menu works yet | Keep the menu button enabled. Start the menu with why and until when, such as `Available when the import is done`. Dim the items below. |
| An unavailable command in a regular menu | Keep it visible and dimmed. On the web set `disabled`. |
| A Mac app command | Include it in the menu bar even if it also has a button. Keep standard menus in order. Put commands that create items in File and those that change window appearance in View. See [Mac](mac.md) for custom menus. |
| A Mac shortcut | Preserve standard keys including Option-Command-F for the search field. Add shortcuts only for frequent commands. Use Command first, add Shift if needed and use Option rarely. Never use Control. |
| An open menu | Use arrow keys to move between items. Close on selection, Escape or an outside press. Return focus to the opener unless the action deletes the item. After deletion focus the next row or where work continues. |

**Web.** Use a `select` in a `label` for a setting. Put a title's popover beside `main`. Supply `showMonth` to switch months locally and return true only on success.

```html
<h1><button id="pickMonth" popovertarget="months"><span id="month">December</span><i class="more" aria-hidden="true"></i></button></h1>
<div popover id="months" role="group" aria-label="Month">
  <button autofocus aria-pressed="true">December</button>
  <button aria-pressed="false">November</button>
  <p class="error" id="monthError" role="alert"></p>
</div>
<script>
months.onbeforetoggle = e => {
  if (e.newState === 'closed') pickMonth.focus()
}
months.onkeydown = e => {
  const b = e.target
  if (!['ArrowDown','ArrowUp'].includes(e.key)) return
  e.preventDefault()
  const down = e.key === 'ArrowDown'
  const next = down ? b.nextElementSibling : b.previousElementSibling
  if (next?.matches('button')) next.focus()
}
months.onclick = e => {
  const b = e.target.closest('button')
  if (!b || !months.matches(':popover-open')) return
  try {
    if (showMonth(b.textContent) !== true) throw Error()
  } catch { return monthError.textContent = 'Month unavailable. Try again.' }
  monthError.textContent = ''
  choose(b)
  refocus(month, () => { month.textContent = b.textContent })
  months.hidePopover()
}
</script>
```

For an action popover with `id="more"` put `popovertarget="more" popovertargetaction="hide"` on the button that closes it. Use `class="delete"` for Delete.

Use system menus in apps. Apple menus use English title case and `role: .destructive` for Delete. Extend Mac menus with `CommandGroup` and assign keys with `keyboardShortcut`.

[Controls](../guide/controls.md#sheets-and-menus).
