# Web files in full

Use these examples for control markup in screens, sheets and rows. Follow [Web files](../DESIGN.md#web-files) for the rules and your [plan](planning.md) for component selection and order.

## A screen

Place all content in one `main`. Its only siblings are `.bar`, `.float`, `.notice`, `dialog` and menus.

```html
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Order a cake</title>
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="controls.css">
<script src="moves.js"></script>

<main>
  <header>
    <div class="detail">
      <h1>Lemon cake</h1>
      <p>Serves 4 to 12</p>
    </div>
    <section>
      <h2>Size</h2>
      <div class="choices" role="group" aria-label="Size">
        <button aria-pressed="false" onclick="pick(this)">Mini</button>
        <button aria-pressed="false" onclick="pick(this)">Small</button>
        <button aria-pressed="false" onclick="pick(this)">Large</button>
      </div>
    </section>
  </header>
  <div class="fields">
    <label><span>Pick up at</span><input id="at" type="time" value="12:00" aria-errormessage="at-error" onchange="wrong(this)"></label>
    <p class="error" id="at-error" role="alert">Enter a time.</p>
    <label><span>Name</span><input id="who" autocomplete="name" aria-errormessage="who-error" onchange="wrong(this)"></label>
    <p class="error" id="who-error" role="alert">Enter your name.</p>
  </div>
</main>
<div class="bar">
  <p class="error" id="failed" role="alert"></p>
  <button class="main" id="order" disabled><span>Choose a size</span></button>
</div>

<script>
  const label = order.firstElementChild, sold = ['Small'] // sample data: sold meanwhile
  let size
  const say = text => refocus(label, () => { label.textContent = text })
  const wrong = field => field.ariaInvalid = !field.value.trim()
  const pick = button => { size = button; choose(size); failed.textContent = ''; order.disabled = false; say(`Order ${size.textContent}`) }
  const send = async () => { // your request
    size.focus() // before the button turns off
    order.disabled = true
    if (!sold.includes(size.textContent)) return say(`Ordered for ${at.value}`)
    failed.textContent = `${size.textContent} just sold out. Choose another size.`
    size.disabled = true
    size.ariaPressed = false
    say('Choose a size')
    size.parentElement.querySelector(':enabled')?.focus()
  }
  order.onclick = () => { const first = [at, who].filter(wrong)[0]; first ? first.focus() : busy(order, send) }
</script>
```

## A sheet

Place the sheet beside `main`. Open it by calling `fillings.showModal()` from a button with `aria-haspopup="dialog"`.

```html
<dialog class="sheet" id="fillings" closedby="any" aria-labelledby="fillings-title">
  <div class="top"><button class="icon" aria-label="Close" onclick="fillings.close()"><svg class="symbol" viewBox="0 0 256 256" fill="currentColor"><path d="M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z"/></svg></button></div>
  <h2 id="fillings-title" tabindex="-1" autofocus>Choose a filling</h2>
  <div class="list">
    <button aria-pressed="true" onclick="choose(this)"><span>Lemon curd <small>Contains egg</small></span><span>$4</span></button>
    <button aria-pressed="false" onclick="choose(this)"><span>Raspberry <small>Vegan</small></span><span>$3</span></button>
  </div>
</dialog>
<script>drag(fillings)</script>
```

## A conversation

```html
<main class="read" aria-live="polite">
  <div class="top">…</div>
  <section>
    <div class="said" role="group" aria-label="Your message"><p>Which of the two offers is better?</p></div>
    <details class="work"><summary><span>2 steps</span></summary><ol><li>Read offers.pdf</li><li>Compared the extra costs</li></ol></details>
    <p>The first one. The lift is part of its price.</p>
    <div class="after" role="group" aria-label="Answer"><button class="icon" type="button" aria-label="Copy">…</button></div>
  </section>
</main>
<div class="bar">
  <form class="write chat">
    <button class="icon" type="button" aria-label="Add a file">…</button>
    <textarea rows="1" aria-label="Message" placeholder="Message"></textarea>
    <button class="send stop" type="button" aria-label="Stop" hidden>…</button>
    <button class="send" aria-label="Send" disabled>…</button>
  </form>
</div>
```

[Conversation](conversation.md) says when each part appears. A page that works, with an approval and each failure, is `preview/conversation.html`.

## Rows

Copy the relevant row. Use `small` for secondary text. Reserve the trailing edge for information that varies by row.

```html
<div class="list">
  <!-- to read -->
  <div class="row"><span>Fern <small>Hallway, water weekly</small></span></div>
  <!-- opens a screen. A sheet: button aria-haspopup="dialog" -->
  <a href="#fern"><span>Fern <small>Hallway, water weekly</small></span></a>
  <!-- to check, with a button of its own. Without the button, the label is the row -->
  <div class="row">
    <label><input type="checkbox"><span>Fern <small class="beside">200 ml</small><small>Hallway</small></span></label>
    <button class="small">Skip</button>
  </div>
  <!-- a value people compare -->
  <div class="row"><span>Potting soil <small>Opened in May</small></span><span><b>3 kg</b></span></div>
  <!-- a state that is not the usual one -->
  <div class="row"><span>Orchid <small>Bedroom, water weekly</small></span><span class="tag alert">3 days late</span></div>
  <!-- one button -->
  <div class="row"><span>Basil <small>No reminder yet</small></span><button class="small">Remind me</button></div>
</div>
```

In a `ul.list`, put each of these in an `li`, or write `li` in place of `div class="row"`.

## Find the class

**Read the comment above each class in `controls.css` before use.** Charts have no predefined class.

| To show | Write |
| --- | --- |
| Distances | `main`, `header`, `section`, `.group`, `.detail`, `.items`. [Layout](layout.md#group-with-space) says which |
| An article, long answers | `main.read`, or `.read` in `main.split` |
| Titles | `h1` for the screen, `h2` in a `section` for each part, `h3` for its groups. Titles above rows are large and gray. Where people look for a name first, `.minor` on `main` or on the `.group` makes all of them small and pale: [how to choose](hierarchy.md#choose-the-title-of-a-group). One that changes holds a `button` with `.more`. `.icon` buttons stand at its end, two arrows with `.arrow` |
| Rows to read or pick from | `.list`, as [above](#rows). A `.symbol` may stand before the name. To pick one, a `button aria-pressed` for each |
| Trailing arrow | Automatic on `a href` and `button aria-haspopup="dialog"` in a `.panel`, in a `.list` where other rows open nothing, or with `.lined` (also adds dividers). Excludes rows that first ask a question in `dialog role="alertdialog"` or add items with `.add` |
| Completed items | Apply `.done` to the row or list. Checking a box automatically reduces emphasis on its row |
| A list beside the open item, no rows | `main.split` with `follow()`, `p.empty`. In a narrow window, the name of the row becomes the title of the item, and returns to its row. If the list only has names, such as the areas of the settings, `.minor` on it makes it narrower. A `.top` in the item is only for the narrow window, but one in a `.read` stays |
| Content that is still loading | The rows as they will be, with empty `span` and `small`, and `aria-busy="true"` on the `.list`, `.panel` or `header`. Bars stand in for the words |
| Places beside the open one, such as conversations | `nav.side` with an `id`, before `main.read`: a `.top` with a `b` for the narrow window, then a `section` with an `h2` and a `.list` of `a href="#…"` for each group, `aria-current="true"` on the open one. The `.top` of `main` starts with an `a.icon` to the `id` and a `button.icon aria-controls`. Call `side(nav)`. In a narrow window it is a screen of its own over the open one |
| Settings | `.panel`, or `.list` in a sheet: a `label` with a `span`, then a `select`, `input role="switch"` or `.segmented` |
| Fields, an amount, a search | `.fields` with a `label` for each, `label.amount`, `label.search`. To choose, a `.detail` with a `span` and `.choices` |
| An error | `p.error` after the `label` of the field with `aria-invalid="true"`, or above the button. In a `.bar`, a `p role="status"` says what went well |
| Filters for a list | `.filters` above it, with a `button aria-pressed` for each |
| A person | `img.person`, or `span.person` with initials, first in a row |
| A count | `span.count` with only the number, after its words or last |
| A state | `span.tag` with an adjective, at the end of a row or after a name. `.tag.alert` for what has gone wrong. One mark in a row: say a state and its value together, `3 days late` |
| A time people set themselves | A `label` in `.fields` with `input type="time"`. `.choices` for a few common times |
| Time axis | Use `.axis` with `.hours` and one `.lane` per subject. Each lane contains `.entry`, `.entry.mine` and `button.gap`. Start each entry with its title. Use a `button` only if the viewer can open it. Keep `--now` current all day. Show ongoing gaps from the current time |
| Things to compare | `table.compare`, from three on in a `div.scroll`. The name of a fact stands beside or above its values. The fact that decides is a first `tbody` with one row without a name. `aria-current="true"` on the `th` of the chosen thing fills its column. `td.out` for a value that rules it out, `td.unknown` for one that is missing |
| Four pictures or two cards sharing a row | Use `.grid`. For items spanning fewer than four columns, choose `.half` or `.quarter` per [Layout](layout.md#put-it-on-a-grid) |
| Groups side by side | `.columns` with a `section` for each |
| Short choices | `.choices`, `.days` for a week, `.segmented` for two to five views. A `small` holds a needed fact that differs. What has a length stands on an `.axis` |
| Primary value | Use `.figure` containing `h1` as the screen header. Exclude row counts and summaries |
| Back and primary action | Put `a.icon` and a title in `b` inside `.top`, and `button.main` in `.bar`. Back uses the tab history or `href` for direct arrivals. Above an `h1`, the `b` title appears as the large title scrolls under the bar. Call `barTitle(bar)` for each dynamically added `.top` |
| A button that floats | `button.float` beside `main`. With `.main.icon` it is a dark circle, where people add to the list they are filling. To start something, `button.main.new` in `.bar` |
| A text to send | `form.write` with a `textarea rows="1"` and `button.send`, in `.bar` if it stays in sight |
| Conversation field | In `.bar`, use `form.write.chat` with `button.icon` for attachments, `textarea rows="1"`, `button.send.stop` and `button.send`. Mark the inactive button `hidden`. Show attachments first in `.added` |
| Before the first message | Place `.start` in `main.read` below `.top`. Include a `header`, a `.list` of examples and a `p` warning that answers may be wrong. Set `hidden` after sending |
| One turn of a conversation | A `section` in `main.read`: `.said` with a `p` for each message, then the answer as bare text. `p.when` between two turns |
| Steps behind an answer | `details.work` with a `span` in its `summary` and an `ol`. `aria-busy="true"` while it works, `aria-current="step"` on the present step |
| Below an answer | `.after` with an `.icon` button for each action, `.next` with up to three `button.small`. `aria-busy="true"` on the `section` hides the actions while the answer grows |
| Conversation attachments | Use `.panel.files` in `.said` or in the answer, with one row per file |
| An answer that failed | `.detail` with `p.failed`, `p.remark` and a `button.small`. Below the message in `.said` if it was not sent |
| An approval in place of the field | `dialog.sheet` in `.bar`, opened with `show()`: `.top`, `h2`, `p`, a `dl` with what will be sent, a `div` around the entries of each group if there are two, and a `.bar` with the answers, the filled one first. They stand below each other, and in one line where the window is wide. Escape puts it off, and then a `button` with a `.symbol`, a `span` and a `.more` stands above the field and leads back |
| Other buttons | Use `button`, `.icon` or `.delete`. Use `.delete.alert` for unexpected loss. Place Cancel (`.quiet`) before the main button in a sheet’s `.bar`. Use `.small` in rows |
| Sheet footer | Use `.bar` with the primary button alone or preceded by `.quiet`. On sheets taller than the viewport, keep the footer and `.top` visible and blur content scrolling beneath them |
| Sheet, question, menu, offer to undo | `dialog.sheet`, `dialog`, `popover`, `.notice` with `offer()`: a `span`, the button that undoes, a `button.icon` that closes. First focus the row that changed |
| Motion | Use `choose()`, `refocus()` for changed text, `refocus.place(page, change, was, now)` for [tab changes](motion.md#from-one-tab-to-another), `refocus.letters()` for a line replaced by its result, `count()`, `busy()`, `room(row, true)` for row entry and `room(row, false)` for exit. Use `resize(element, change)` for content-driven height changes and `drag(sheet)` for pull-down sheets |

## The grays

Choose one palette for the entire product as described in [Color](color.md#two-palettes-of-gray). Apply it to the web files as follows.

- **Set `data-design-gray="neutral"` on the root for neutral grays.** The default is cool gray. The attribute has no effect on individual sections.
- **`--design-gray-000` to `--design-gray-100`** run from white to black. Use a role first. Only cool gray includes `002`, `007`, `086` and `092`.
- **Specify the background for custom regions.** The `hover`, `pressed` and `selection` overlays retain their palette colors. The tint of `disabled` depends on the background. Set `data-design-on="surface"` on a `surface` region and `data-design-on="floating"` on a floating region. For custom fills, apply `data-design-on="surface"` to the contents only. Set these attributes on the region or `body`, never the root. Components in `controls.css` already include them.
- **Only roles change with contrast.** For short notes use `--design-pale`. Use `--design-muted` on a selection. Check any raw steps yourself.
- **Reducing `opacity` also weakens the blue tint.** Use a paler role for a lighter gray.

<!-- pending: decision | the shade and the shadows: accept the difference behind a sheet, or give them no hue -->

## Related

- [Layout](layout.md), [Controls](controls.md), [Motion](motion.md)
