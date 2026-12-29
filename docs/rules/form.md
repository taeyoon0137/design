<!-- chapters: controls, writing, planning, layout, web-files, aesthetics, accessibility, color -->
# Form

Use one column so people can answer in order. Ask only for what you cannot know.

| What | Rule |
| --- | --- |
| A long form | Start with one question per page. Keep what people compare together. |
| An answer the system knows or people already gave | Reuse it in this process (required). Never fill in a password. Make likely defaults visible and editable. |
| Short text, an exact amount or a remembered date | Use a field. Let people [choose](choose.md) fixed answers. To set any time, use a picker or a web time field. |
| Search or a message | Put the prompt inside the field and give the field a spoken name. |
| A field outside search or chat | Keep the label and its requirements visible above the field while typing, as in `Password, 12 characters or more`. Use [`caption`](text.md) with [`text` color](color.md). For a single question use its title as the label via `aria-labelledby`. Keep hints visible. Only examples or formats go in placeholders. |
| A password or code for another service | Say above it where it goes, what it allows and who cannot see it. |
| An optional field | If most fields are required, add `optional` after each optional field's name. |
| A field for typing | Give it its own `compact-fill` outside filled groups. Start text at the leading edge. Match field width to the column or expected answer. A pale fill alone cannot identify a field. |
| A field without an error | Show focus with the caret. Add a 1 px `control` border only for more contrast. Before claiming WCAG compliance, have a person check whether borderless fields are identifiable. |
| Entering an answer | Match keyboard, autofill and unit to the answer. Accept spaces, hyphens and different formats. Let the system format numbers. Tab follows the questions. |
| A photo or file | Show a button labeled **Add file** or **Add photo**. Attach the same file three ways to check the button, drop and paste. |
| Checking a field | If the project checks only on send, do so everywhere. Otherwise check a new username or password while typing and other fields when focus leaves them. Give people time to answer first. |
| A wrong answer | Give the field a 2 px `alert` border. Below it, name the field and say how to fix the error (required). State the input limits. For a conflict offer a way out, as in `This name is taken. Choose another one.` Clear the error when the cause goes. |
| A missing answer | Unless the web project keeps the button enabled, disable it and name the next step on it, such as **Enter your name**. |
| Payment, contract, signature or permanent edit | Show any charge and when it falls due. Let people check and correct before committing (required). |
| Several fields to save | Save all together with one [button](buttons.md) naming the result. Never save some immediately. |
| Sending failed | Keep every entry. Keep the reason and remedy by the button until the cause goes away. Check an unknown outcome before resending. |

Leave [`gap-group`](../tokens.yaml) between fields and `gap-part` between groups. Before the first field allow {{space.7}} after the screen heading or `gap-group` after a group or [sheet](sheet.md) title so the title doesn’t read as a field name. Keep field, name and button above the phone or tablet keyboard.

**Web.** Use `aria-describedby` for hints. For whole amounts put the unit and `input inputmode="numeric"` in `label.amount`. Call `separate(input)` to group digits. Have `checkOrOrder` look up a pending order before sending anything again. Send a new order only if the old one definitely failed. Return true only on confirmed success.

```html
<form class="fields" id="entry" novalidate>
  <label><span>Name</span><input id="who" required autocomplete="name" aria-errormessage="err"></label>
  <p class="error" id="err" role="alert">Enter your name.</p>
</form>
<div class="bar">
  <p class="error" id="failed" role="alert"></p>
  <button class="main" form="entry" id="order" disabled><span id="m">Enter your name</span></button>
</div>
<script>
who.oninput=()=>{
  let ok=!!who.value.trim()
  if(ok)who.ariaInvalid=false
  if(ok==order.disabled) refocus(m,()=>m.textContent=ok?'Order cake':'Enter your name')
  order.disabled=!ok
}
who.onblur=()=>who.ariaInvalid=!who.value.trim()
who.oninput()
entry.onsubmit = e => {
  e.preventDefault()
  if (!who.value.trim() || who.readOnly) return
  who.readOnly = true
  busy(order, async () => {
    try {
      if (await checkOrOrder(who.value) === true) {
        failed.textContent = ''
        location.replace('ordered.html')
        return
      }
    } catch {}
    who.readOnly = false
    failed.textContent = 'Order unconfirmed. Check your orders before retrying.'
  })
}
</script>
```

Use native labeled fields and a prominent submit button. [Controls](../guide/controls.md#fields).
