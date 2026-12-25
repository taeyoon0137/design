// Places what a figure says about a screen. Everything is measured on the real screen, so it still fits when the tokens change.
//   <b class="note" data-at="h1" data-side="right">title</b>     a name beside the screen, with a line to the part
//   <b class="step" data-at="h1" data-side="left">1</b>          the same with a number, for an order
//   <i class="gap" data-from="h1" data-to="h2">space-5</i>       the distance between two parts
//   <i class="area" data-at=".icon"></i>                         what a part covers, such as what can be pressed
//   <i class="guide" data-at="h1" data-edge="start"></i>         the line on which parts start or end
//   <i class="finger" data-at=".icon"></i>                       where the press is
//   data-in="#id" names the screen if the figure has several. <small> in a note is its remark.
//   <div class="crop"><iframe data-from="#part">                 a piece of a screen, from this part on
//   <div class="zoom" data-at=".icon" style="--zoom: 3"><iframe>  a part enlarged, around its middle
for (const symbol of document.querySelectorAll('svg[data-icon]')) sf(symbol, symbol.dataset.icon)
const shots = [...document.querySelectorAll('.shot')]
const inside = (screen, name) => screen.contentDocument.querySelector(name) ?? console.error(`${screen.src} has no ${name}`)
const words = /^(H\d|P|SPAN|SMALL|B|TH)$/

// Where a part is in the figure. Text is as wide as its letters, everything else as wide as its box.
const spot = (shot, screen, name) => {
  const part = inside(screen, name), box = part.getBoundingClientRect(), base = shot.getBoundingClientRect(), at = screen.getBoundingClientRect()
  let { left, right } = box
  if (words.test(part.tagName)) { const range = screen.contentDocument.createRange(); range.selectNodeContents(part); ({ left, right } = range.getBoundingClientRect()) }
  const x = at.left - base.left - shot.clientLeft, y = at.top - base.top
  return { left: x + left, right: x + right, top: y + box.top, bottom: y + box.bottom, edge: { left: x, right: x + at.width } }
}
const put = (element, left, top, width, height) => { for (const [name, value] of Object.entries({ left, top, width, height })) if (value !== undefined) element.style[name] = `${value}px` }

const mark = (shot, element) => {
  const { at, from, to, side = 'right', edge = 'start' } = element.dataset, screen = element.dataset.in ? document.querySelector(element.dataset.in) : shot.querySelector('iframe'), seen = screen.closest('.crop') ?? screen
  if (element.matches('.gap')) {
    const above = spot(shot, screen, from), below = spot(shot, screen, to), name = document.createElement('b')
    put(element, above.edge.left, above.bottom, above.edge.right - above.edge.left, below.top - above.bottom)
    name.append(...element.childNodes); element.append(name)
    return element.classList.add(side)
  }
  const part = spot(shot, screen, at)
  if (element.matches('.area')) return put(element, part.left, part.top, part.right - part.left, part.bottom - part.top)
  if (element.matches('.finger')) return put(element, (part.left + part.right) / 2, (part.top + part.bottom) / 2)
  if (element.matches('.guide')) return put(element, edge === 'start' ? part.left - 2 : part.right + 1, seen.getBoundingClientRect().top - shot.getBoundingClientRect().top, undefined, seen.clientHeight)
  // a name or a number: outside the screen, level with the first line of the part
  const line = document.createElement('i'), y = part.top + Math.min(part.bottom - part.top, words.test(inside(screen, at).tagName) ? 24 : 48) / 2, out = 20, air = 6
  line.className = 'line'; element.before(line); element.classList.add(side)
  if (side === 'right') { put(element, part.edge.right + out, y); put(line, part.right + air, y, part.edge.right + out - air - part.right - air) }
  else { element.style.right = `${shot.clientWidth - part.edge.left + out}px`; element.style.top = `${y}px`; put(line, part.edge.left - out + air, y, part.left - air - (part.edge.left - out + air)) }
}

const prepare = async () => {
  const screens = [...document.querySelectorAll('.shot iframe')]
  await Promise.all(screens.map(screen => screen.contentDocument?.readyState === 'complete' && screen.contentDocument.URL !== 'about:blank' || new Promise(done => screen.addEventListener('load', done))))
  await Promise.all([document, ...screens.map(screen => screen.contentDocument)].map(page => page.fonts.ready))
  for (const screen of screens) {
    const { from, press, time } = screen.dataset, zoom = screen.closest('.zoom')
    if (from) screen.style.marginTop = `${-inside(screen, from).getBoundingClientRect().top + parseFloat(getComputedStyle(screen.parentElement).getPropertyValue('--design-inset-edge')) * 1.4}px`
    if (press) await screen.contentWindow.film(press, +time)
    if (zoom) {
      const box = inside(screen, zoom.dataset.at).getBoundingClientRect(), by = +getComputedStyle(zoom).getPropertyValue('--zoom')
      screen.style.transform = `translate(${zoom.clientWidth / 2 - (box.left + box.width / 2) * by}px, ${zoom.clientHeight / 2 - (box.top + box.height / 2) * by}px) scale(${by})`
    }
  }
  for (const shot of shots) for (const element of shot.querySelectorAll('.note, .step, .gap, .area, .guide, .finger')) mark(shot, element)
}
// A page opened as a file may not look into its screens, so it shows the finished pictures instead. What people can try still works.
const stills = () => { for (const shot of shots) { const still = new Image(shot.offsetWidth); still.src = `../../guide/figures/${shot.dataset.name}${matchMedia('(prefers-color-scheme: dark)').matches ? '-dark' : ''}.png`; still.alt = shot.dataset.alt ?? ''; shot.replaceWith(still) } }
window.ready = location.protocol === 'file:' ? stills() : prepare()

// What shoot.mjs prints for a person to judge.
window.report = () => [...document.querySelectorAll('.shot iframe')].flatMap(screen => {
  const page = screen.contentDocument, says = [], starts = {}, name = `${screen.closest('.shot').dataset.name}: `, crop = screen.closest('.crop'), height = screen.closest('.zoom') ? Infinity : crop ? crop.clientHeight - parseFloat(getComputedStyle(screen).marginTop) : screen.clientHeight
  if (page.documentElement.scrollWidth > screen.clientWidth) says.push(`runs ${page.documentElement.scrollWidth - screen.clientWidth}px past the side`)
  if (screen.src.includes('touch') !== !screen.contentWindow.matchMedia('(hover: hover)').matches) says.push('is shot with the wrong device')
  for (const walk = page.createTreeWalker(page.body, NodeFilter.SHOW_TEXT); walk.nextNode();) {
    const text = walk.currentNode.data.trim(), owner = walk.currentNode.parentElement, range = page.createRange()
    if (!text || owner.closest('script, style') || !owner.checkVisibility({ visibilityProperty: true, opacityProperty: true })) continue
    range.selectNodeContents(walk.currentNode)
    const box = range.getBoundingClientRect()
    if (box.top < height - 1 && box.bottom > height + 1) says.push(`"${text}" is cut at the bottom`)
    if (owner.scrollWidth > owner.clientWidth + 1 && getComputedStyle(owner).textOverflow === 'ellipsis') says.push(`"${text}" ends with an ellipsis`)
    const x = Math.round(box.left); starts[x] = (starts[x] ?? 0) + 1
  }
  const lines = Object.entries(starts).filter(([, many]) => many > 1).map(([x, many]) => `${x} (${many})`).join(', ')
  return [...says.map(text => name + text), `${name}text starts at ${lines}`]
})

// What people can try: the buttons below it start the same screen again, slower or with reduced motion.
for (const live of document.querySelectorAll('.live')) live.addEventListener('click', event => {
  const button = event.target.closest('button'), screen = live.querySelector('iframe'), address = new URL(screen.src), { toggle } = button?.dataset ?? {}
  if (!button) return
  if (toggle) {
    const on = button.getAttribute('aria-pressed') !== 'true'
    button.setAttribute('aria-pressed', on)
    on ? address.searchParams.set(toggle, '') : address.searchParams.delete(toggle)
  }
  screen.src = address.href
})
