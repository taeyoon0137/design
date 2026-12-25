# Web files in full

A screen, a sheet, rows and the class for each part. [Web files](../DESIGN.md#web-files) has the rules, your [plan](planning.md) the parts and their order. Copy only how a control is written.

## A screen

All content stands in one `main`. Only `.bar`, `.float`, `.notice`, `dialog` and menus stand beside it.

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

A sheet stands beside `main`. A button with `aria-haspopup="dialog"` opens it with `fillings.showModal()`:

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

Copy the row that fits. A `small` holds what people read next, and the end stays empty unless the rows differ there:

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

**Read the comment above a class in `controls.css`** before you use it. There is none for a chart.

| To show | Write |
| --- | --- |
| Distances | `main`, `header`, `section`, `.group`, `.detail`, `.items`. [Layout](layout.md#group-with-space) says which |
| An article, long answers | `main.read`, or `.read` in `main.split` |
| Titles | `h1` for the screen, `h2` in a `section` for each part, `h3` for its groups. Titles above rows are large and gray. Where people look for a name first, `.minor` on `main` or on the `.group` makes all of them small and pale: [how to choose](hierarchy.md#choose-the-title-of-a-group). One that changes holds a `button` with `.more`. `.icon` buttons stand at its end, two arrows with `.arrow` |
| Rows to read or pick from | `.list`, as [above](#rows). A `.symbol` may stand before the name. To pick one, a `button aria-pressed` for each |
| An arrow at the end of a row | Comes by itself on `a href` and `button aria-haspopup="dialog"`: in a `.panel`, in a `.list` where other rows open nothing, or with `.lined`, which also puts a line between the rows. A row that first asks a question in a `dialog role="alertdialog"` gets none, and neither does one that adds something, with `.add` |
| What is done | `.done` on the row or the list. A row with a checked box steps back by itself |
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
| Time on an axis | `.axis` with `.hours` and a `.lane` for each, which holds `.entry`, `.entry.mine` and `button.gap`. An entry begins with its title and is a `button` only if it opens something for this person. Set `--now` all day, and start a gap that has begun at now |
| Things to compare | `table.compare`, from three on in a `div.scroll`. The name of a fact stands beside or above its values. The fact that decides is a first `tbody` with one row without a name. `aria-current="true"` on the `th` of the chosen thing fills its column. `td.out` for a value that rules it out, `td.unknown` for one that is missing |
| Things that share the width, such as four pictures or two cards | `.grid`, and `.half` or `.quarter` on what does not take all four columns. [Layout](layout.md#put-it-on-a-grid) says which |
| Groups side by side | `.columns` with a `section` for each |
| Short choices | `.choices`, `.days` for a week, `.segmented` for two to five views. A `small` holds a needed fact that differs. What has a length stands on an `.axis` |
| The number people came for | `.figure`, with the `h1` in it, as the head of the screen. Not a count or a summary of the rows |
| The way back, the main button | `.top` with `a.icon` and the title in `b`, `.bar` with `button.main`. The link goes back in the history of the tab, and its `href` is for people who came from elsewhere. Above an `h1`, the title in `b` comes when the large one has gone under the bar. For a `.top` that a script adds later, call `barTitle(bar)` |
| A button that floats | `button.float` beside `main`. With `.main.icon` it is a dark circle, where people add to the list they are filling. To start something, `button.main.new` in `.bar` |
| A text to send | `form.write` with a `textarea rows="1"` and `button.send`, in `.bar` if it stays in sight |
| The field of a conversation | `form.write.chat` in `.bar`: `button.icon` to add, `textarea rows="1"`, `button.send.stop` and `button.send`, `hidden` on the one that is off. What is added stands first in a `.added` |
| Before the first message | `.start` in `main.read`, below the `.top`: a `header`, a `.list` of examples and a `p` that says answers can be wrong. `hidden` once something is sent |
| One turn of a conversation | A `section` in `main.read`: `.said` with a `p` for each message, then the answer as bare text. `p.when` between two turns |
| Steps behind an answer | `details.work` with a `span` in its `summary` and an `ol`. `aria-busy="true"` while it works, `aria-current="step"` on the present step |
| Below an answer | `.after` with an `.icon` button for each action, `.next` with up to three `button.small`. `aria-busy="true"` on the `section` hides the actions while the answer grows |
| A file in a conversation | `.panel.files` with a row for each, in `.said` or in the answer |
| An answer that failed | `.detail` with `p.failed`, `p.remark` and a `button.small`. Below the message in `.said` if it was not sent |
| An approval in place of the field | `dialog.sheet` in `.bar`, opened with `show()`: `.top`, `h2`, `p`, a `dl` with what will be sent, a `div` around the entries of each group if there are two, and a `.bar` with the answers, the filled one first. They stand below each other, and in one line where the window is wide. Escape puts it off, and then a `button` with a `.symbol`, a `span` and a `.more` stands above the field and leads back |
| Other buttons | `button`, `.icon`, `.delete`, `.quiet` for Cancel, before the main button in the `.bar` of a sheet. `.small` in a row |
| The end of a sheet | A `.bar` with the main button, or with `.quiet` and the main one. If the sheet is longer than the screen, it stays in sight, as the `.top` does, and the content goes out of focus under both |
| Sheet, question, menu, offer to undo | `dialog.sheet`, `dialog`, `popover`, `.notice` with `offer()`: a `span`, the button that undoes, a `button.icon` that closes. First focus the row that changed |
| Movement | `choose()`, `refocus()` on the words that change, `refocus.place(page, change, was, now)` when [another tab](motion.md#from-one-tab-to-another) is chosen, `refocus.letters()` for a line that becomes its result, `count()`, `busy()`, and `room(row, true)` or `room(row, false)` for a row that comes or goes. `resize(element, change)` when its content changes its height. `drag(sheet)` lets people pull a sheet down |

## The grays

[Color](color.md#two-palettes-of-gray) says to choose one of the two palettes for the whole product. This is how the web files carry it out:

- **`data-design-gray="neutral"` on the root** gives the neutral grays. Without it they are faintly blue. It does nothing on a part of the page.
- **`--design-gray-1` to `--design-gray-20`** are the steps, counted from the ground: from white in the light theme, from black in the dark one. So a step keeps its distance from the ground when the theme changes. White and black themselves have no number. Take a role first, and a step only where no role fits.
- **An area of your own says what it is.** `fill`, `hover`, `chosen`, `disabled` and `track` are see-through and add their gray to the ground. Give an area in the color `surface` the attribute `data-design-on="surface"`, and one that floats `data-design-on="floating"`. Inside a fill of your own, what lies on it gets `data-design-on="surface"`, not the fill itself. The attribute belongs on the area or on `body`, not on the root. The parts in `controls.css` already have it.
- **A step does not change when people ask for more contrast.** The roles do. So text in step 15 needs a line of its own: `@media (prefers-contrast: more) { color: var(--design-text) }`.
- **`opacity` takes the blue out with the strength.** For a paler gray, take a paler role.

<!-- pending: decision | the shade and the shadows: accept the difference behind a sheet, or give them no hue -->

## Related

- [Layout](layout.md), [Controls](controls.md), [Motion](motion.md)
