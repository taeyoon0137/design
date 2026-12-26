<!-- chapters: desktop, controls, planning, writing, layout, color, aesthetics, web-files -->
# Settings

People set preferences once and rarely come back. Choose defaults that fit most people, ask little and show every current value without a press.

| What | Rule |
| --- | --- |
| A preference for one task, such as sorting | Put it on that task's screen. Reserve Settings for lasting choices a good default cannot settle. |
| A preference the system already asks about | Follow the system. Leave out a light or dark switch. |
| An on or off setting | Put a switch at the end of the row. Give it a name that makes sense with `on` or `off` after it, such as `Read receipts`. |
| A long list in predictable order | Use a picker near the field. For a very long set of options, replace the picker with a list or table. See [choose](choose.md). |
| Over five values or a default most want and rarely change | Use a [menu](menu.md) that shows the current value, unless the list calls for a picker. |
| Two to five alternatives | Use a segmented control in the row unless most people rarely change the default. Mark the selected segment. |
| A setting people type | Put the [field](form.md) outside the filled group. Put the field name above the field. |
| A short task, such as adding a category | Open a [sheet](sheet.md) from the row. Keep the current value visible in the row. Give only rows that open something an arrow. |
| A change that affects others or cannot be undone | Ask before applying it. |
| A value that works only as a whole, such as a server address | Wait for Return or a press on a button beside the field before applying the value. Check the whole value and say whether it worked. |
| An ordinary setting | Unless it needs confirmation or a complete value first, apply each change at once without **Save**. Check that the effect is visible before leaving the screen. |
| A setting whose name leaves a question open | Improve the name first. If needed, add one sentence below the name in [`caption`](text.md) saying what happens when the setting is on. Link to any setting you mention. |
| A pane or group of settings | Name what people change, such as `Notifications`. Keep native styling. In a custom sheet separate rows with lines and omit group fills. Elsewhere give each custom group one [`fill`](color.md) without lines or inner boxes. |
| A row showing a value | Use `text` for the name and `muted` for the value at the trailing end. Stack the name and value at large text sizes before either gets cut off. |
| A setting this person may not change | Show necessary facts as text. Otherwise hide it. |
| A setting that needs another one first | Disable the dependent control until the required setting is on. Keep necessary words readable. |
| A row that deletes something | Put it apart from harmless rows with its words in `alert`. For a permanent loss ask first and say what goes and how much. For a reversible deletion offer [Undo](delete.md). Ask before deleting even a recoverable item if deletion affects others. |

**Web.** Render saved values first. Supply `saveReminders` to save the setting locally and return true only on success.

```html
<section>
  <h2>Notifications</h2>
  <div class="panel">
    <label><span>Reminders <small>Sends a reminder every day at 9 PM.</small></span><input id="remind" type="checkbox" role="switch" checked></label>
  </div>
  <p class="error" id="saveError" role="alert"></p>
</section>
<script>
remind.onchange = () => {
  try {
    if (saveReminders(remind.checked) === true) {
      remind.defaultChecked = remind.checked
      saveError.textContent = ''
      return
    }
  } catch {}
  remind.checked = remind.defaultChecked
  saveError.textContent = 'Reminders could not be changed. Try again.'
}
</script>
```

In a sheet use `.list` instead of `.panel`. Use a `select` inside its `label` for a menu. For segments put a named `.segmented` radio group in a `.row`. Wrap each `input type="radio"` and its words in a `label`. Give radios in the same group one `name`. A `button aria-haspopup="dialog"` with spans for name and value gets an arrow. Use `refocus` on the value when it changes.

**[Mac](mac.md).** Open a separate `Settings` scene from the app menu and Command-comma. Leave Settings out of the app toolbar. For one pane omit the toolbar and title the window with the app name and Settings. For several use `TabView`, reopen the last pane and show its name in the title and its selection in the toolbar.

Use `Form` with `grouped` style. Align names at the start and controls at the end. Set window width to fit the longest name and its control plus margins. All panes have that width. Only the lower edge moves to fit the pane. Disable minimize and zoom.

[Desktop](../guide/desktop.md#settings).
