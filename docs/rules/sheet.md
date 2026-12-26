<!-- chapters: controls, planning, layout, writing, accessibility, web-files, arrangements, color -->
# Sheet

A sheet interrupts work for one short task on this screen.

| What | Rule |
| --- | --- |
| Several quick actions on one item | Use a [menu](menu.md). |
| People still need the screen behind | Use a Mac panel or a nonblocking sheet on iPhone and iPad. |
| A small edit to one entry | Anchor the popover to the entry and size the popover to its contents. In narrow windows use a sheet. |
| A long, complex or nested task | Give it its own screen. Never open a second sheet. |
| Only choosing an option or place | Put the [`heading`](text.md) at the leading edge and Close at the trailing edge of the same row. Align the center of Close with the center of the adjacent corner’s curve. Mark the [choice](choose.md) immediately on selection. |
| A custom task sheet with more than choices | Put a small Close symbol alone at the top leading edge. Repeat the opening action as a `heading` below Close. |
| Dismissal | Reopen to check that edits remain. If closing would discard them, ask first. On iPhone and iPad allow pulling down and give Close at least 44 by 44 pt. |
| A missing answer | Disable confirmation and name the missing step on the button, as in **Choose a time**, unless the web project keeps it enabled. |
| Confirming a task | Offer Cancel or Back too. Use the verb alone on the confirmation button if the title names the object. On the web put the safe main action at the bottom. If it's dark, keep buttons behind the sheet quiet. |
| Rows in a sheet | Omit the box around the rows. The sheet groups them. Separate settings with lines. |
| A sheet longer than the screen | Keep Close and the main button in view above the keyboard. On the web fade and blur content passing under both bars. Use one scroll edge effect per Apple view or split pane. |
| A request for approval | For a one-time act offer just that act and refusal. Otherwise stack **Always allow**, **Allow once**, **Deny**. Make at most one answer dark. Put the dark answer first in a stack or last in a wide row of equal widths. If Approve replaces a button or appears alone, block [double taps](buttons.md). |
| What people approve | Show the full target and values. Let only those details scroll. With large text or little screen height the header may scroll too. Keep every answer visible. |
| A question that can wait | Close means later, never no. Keep Deny and Stop separate. Let people type replies. |
| A button that deletes | Never make it dark. Use [`alert`](color.md) text on Delete and on confirmation of unexpected loss. Keep an expected [confirmation](delete.md) neutral. |
| A modal sheet opens | Keep focus inside. Start at the first field or, without fields, the title without a ring. Never start at Close. On close return focus to the opener or, if gone, where work continues. |

Use a dialog only for permanent loss or urgent action. Title it with the action. Name outcomes on buttons. Offer Cancel unless the task itself is a cancellation. Escape dismisses the question without acting. Put the likely answer last on a line or first in a stack.

**Custom sheets.** Leave [`inset-edge`](../tokens.yaml) inside the safe area on all sides. After the title use `gap-group` for fields or choices, `gap-title` for a sentence. Leave at least {{space.3}} around targets that close, leave or delete.

**Web.** Put `dialog.sheet` beside `main`. For choices put `<h2 tabindex="-1" autofocus>` in `.top` before Close, then a `.list` of `button aria-pressed`. Supply `saveNote` to save locally and return true on success. See [form](form.md).

```html
<button aria-haspopup="dialog" onclick="note.showModal()">Add note</button>
<dialog class="sheet" id="note" closedby="any" aria-labelledby="task">
  <div class="top"><button class="icon" aria-label="Close" title="Close" onclick="note.close()"><svg class="symbol" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
  <h2 id="task">Add note</h2>
  <div class="fields"><label><input autofocus aria-labelledby="task" id="draft" oninput="let off=!value.trim();if(off!=save.disabled)refocus(msg,()=>msg.textContent=off?'Enter a note':'Add');save.disabled=off"></label></div>
  <div class="bar"><p class="error" role="alert" id="why"></p>
    <button class="main" id="save" disabled><span id="msg">Enter a note</span></button>
  </div>
</dialog>
<script>
drag(note)
save.onclick=()=>{
  if(!note.open||!draft.value.trim())return
  try{
    if(saveNote(draft.value)!==true)throw Error()
  }catch{return why.textContent='Could not save the note. Try again.'}
  note.close()
  why.textContent=draft.value=''
  draft.oninput()
}
</script>
```

**Apps.** Keep the system sheet. Put **Done** at the top trailing edge on iOS. Show a grabber if resizable. On Mac put Close with the content.

[Controls](../guide/controls.md#sheets-and-menus).
