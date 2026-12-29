// Looks at a page and measures it, because small distances are easy to misjudge in a picture.
//
//   node check.mjs page.html [folder for the pictures] [name=script ...]
//
// It opens the page without a window in the Chrome, Edge or Chromium you have, as a phone, in a wide window, in dark, at 320 px and with text at 200%, presses what opens its
// sheets, dialogs and menus, saves a picture of each (what it opened only as on a phone) and prints what it measured. A script brings the page into another state first, such as
//   node check.mjs page.html check "failed=document.querySelector('#save').click()"
// Beside the pictures it saves page-values.txt with the place, size and color of every text, shape, symbol, line and shadow. Run it before and after a change
// in two folders, and `diff` shows what really moved.
// Then it uses a page that is a file, as a phone and in a wide window: it presses the buttons, first with empty fields and then with filled ones, and tells what nobody sees, such as an error that stays 0 px high or an answer behind a bar, and what a press moves.
// Meanwhile nothing leaves the page: requests fail, and links, downloads and new windows do not open.
// It needs Node 22 and nothing else. Set CHROME if it finds no browser.
//
//   Fix    breaks a rule of the guide
//   Look   is a question that only the picture answers. Decide, and say why
// What it cannot measure at all, such as whether a title says something, it does not guess. It ends with those questions, and with what it cannot know: whether the page does what was asked.

import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { basename, dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

/* ---------- What runs in the page ---------- */

const shown = element => element.checkVisibility({ opacityProperty: true, visibilityProperty: true, contentVisibilityAuto: true }) && !element.closest('[inert]')
const name = element => {
  const words = (element.ariaLabel || (element.innerText ?? element.textContent ?? '').trim() || element.labels?.[0]?.innerText || '').split('\n')[0].slice(0, 24), id = element.id ? `#${element.id}` : [...element.classList].filter(c => c !== 'refocus').map(c => `.${c}`).join('')
  return `${element.localName}${id}${words ? ` "${words}"` : ''}`
}
const nameless = element => element.computedName !== undefined ? !element.computedName.trim() : !(element.innerText?.trim() || element.ariaLabel || element.getAttribute('aria-labelledby') || element.labels?.length || element.title || element.placeholder) // the browser says what a screen reader would read
const inPage = (job, ...given) => `(() => { const shown = ${shown}, name = ${name}, nameless = ${nameless}; return (${job})(${given.map(value => JSON.stringify(value)).join(', ')}) })()`

const measure = async (web, where, large) => {
  const base = where ? document.querySelector(where) : document.body, found = [], cursor = matchMedia('(hover: hover) and (pointer: fine)').matches
  const say = (kind, text) => { if (!found.some(item => item.text === text)) found.push({ kind, text }) }
  const px = number => +number.toFixed(1), room = document.documentElement.clientWidth // on a phone, innerWidth grows with a page that is too wide
  const paint = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true }), painted = new Map()
  const read = color => { // oklch(), lab() and the like have to be painted before their red, green and blue can be read
    if (!painted.has(color)) { paint.fillStyle = color.replace(/ \/ [\d.%e-]+\)$/, ')'); paint.fillRect(0, 0, 1, 1); const alpha = color.match(/ \/ ([\d.e-]+)(%?)\)$/); painted.set(color, [...paint.getImageData(0, 0, 1, 1).data.slice(0, 3), alpha ? alpha[1] / (alpha[2] ? 100 : 1) : 1]) }
    return painted.get(color)
  }
  const ink = (color, under = [255, 255, 255]) => { // a color as people see it on top of another one
    const plain = /^(rgba?|color\(srgb )/.test(color), [r, g, b, a = 1] = plain ? color.match(/[\d.]+(e-?\d+)?/g).map(Number) : /^[a-z]+\(/.test(color) ? read(color) : [0, 0, 0, 0], scale = color.startsWith('color(srgb ') ? 255 : 1
    return { seen: [r, g, b].map((value, n) => value * scale * a + under[n] * (1 - a)), alpha: a }
  }
  const light = ([r, g, b]) => [r, g, b].map(value => (value /= 255) <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4).reduce((sum, value, n) => sum + value * [.2126, .7152, .0722][n], 0)
  const contrast = (a, b) => { const [dark, bright] = [light(a), light(b)].sort((x, y) => x - y); return (bright + .05) / (dark + .05) }
  const ground = element => { const parents = []; for (let e = element; e; e = e.parentElement) parents.unshift(e); return parents.reduce((under, e) => { const { backgroundColor, backgroundImage, backgroundSize } = getComputedStyle(e), flat = backgroundSize === 'auto' && backgroundImage.match(/^linear-gradient\((\w+\([^()]*\)) [^(]*, \1 [^(]*\)$/), on = ink(backgroundColor, under).seen; return flat ? ink(flat[1], on).seen : on }, ink(getComputedStyle(document.documentElement).colorScheme === 'dark' ? 'rgb(0 0 0)' : 'rgb(255 255 255)').seen) }
  const dim = element => { let left = 1; for (let e = element; e; e = e.parentElement) left *= +getComputedStyle(e).opacity; return left }
  const see = (color, element, under) => { const { seen, alpha } = ink(color, under), left = dim(element); return { seen: seen.map((value, n) => value * left + under[n] * (1 - left)), alpha: alpha * left } }

  /* What people see: letters from the top of a capital to the baseline, and everything with an edge. */
  const pen = document.createElement('canvas').getContext('2d'), range = document.createRange(), texts = [], shapes = [], broken = new Map()
  const walker = document.createTreeWalker(base, NodeFilter.SHOW_TEXT)
  for (let node; node = walker.nextNode();) {
    const element = node.parentElement
    if (!node.data.trim() || !shown(element) || element.closest('script, style, select, textarea')) continue
    if (!where && element.closest('dialog, [popover]')) continue
    range.selectNodeContents(node)
    const style = getComputedStyle(element), size = parseFloat(style.fontSize)
    pen.font = `${style.fontWeight} ${size}px ${style.fontFamily}`
    const { fontBoundingBoxAscent: up, fontBoundingBoxDescent: down } = pen.measureText('H'), capital = pen.measureText('H').actualBoundingBoxAscent
    for (const box of range.getClientRects()) {
      if (box.width < 2 || box.height < 2) continue
      if (style.webkitLineClamp !== 'none' && box.top > element.getBoundingClientRect().bottom - 2) continue // after the ellipsis
      const bottom = box.top + box.height * up / (up + down)
      texts.push({ element, left: box.left, right: box.right, top: bottom - capital, bottom, high: box.top, low: box.bottom, size, weight: +style.fontWeight, color: style.color, start: ['start', 'left', '-webkit-auto'].includes(style.textAlign), words: node.data.trim(), data: node.data })
    }
    for (const { 0: word, index } of node.data.matchAll(/[^\s\-\u2010-\u2014/·\u00ad\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]{2,}/gu)) { // a word that goes on in the next line
      range.setStart(node, index); range.setEnd(node, index + word.length)
      const lines = new Set([...range.getClientRects()].filter(box => box.width > 1).map(box => Math.round(box.top))).size
      if (lines > 1) broken.set(element, { word, lines })
    }
  }
  for (const element of base.querySelectorAll('input:not([type="checkbox"], [type="radio"], [type="range"], [type="color"], [type="hidden"], [type="file"]), textarea, select')) { // text in a field is not a node of its own
    if (!shown(element) || !where && element.closest('dialog, [popover]')) continue
    const style = getComputedStyle(element), box = element.getBoundingClientRect(), size = parseFloat(style.fontSize), words = element.localName === 'select' ? element.selectedOptions[0]?.text : element.value || element.placeholder
    if (!words || box.width < 2) continue
    pen.font = `${style.fontWeight} ${size}px ${style.fontFamily}`
    const capital = pen.measureText('H').actualBoundingBoxAscent, inner = [box.left + parseFloat(style.paddingLeft) + parseFloat(style.borderLeftWidth), box.right - parseFloat(style.paddingRight) - parseFloat(style.borderRightWidth)], wide = Math.min(pen.measureText(words).width, inner[1] - inner[0])
    const left = ['right', 'end'].includes(style.textAlign) ? inner[1] - wide : style.textAlign === 'center' ? (inner[0] + inner[1] - wide) / 2 : inner[0], middle = element.localName === 'textarea' ? box.top + parseFloat(style.paddingTop) + parseFloat(style.lineHeight || size * 1.2) / 2 : box.top + box.height / 2
    texts.push({ element, left, right: left + wide, top: middle - capital / 2, bottom: middle + capital / 2, size, weight: +style.fontWeight, color: getComputedStyle(element, element.value ? null : '::placeholder').color, start: ['start', 'left', '-webkit-auto'].includes(style.textAlign) })
  }
  for (const element of base.querySelectorAll('*')) {
    if (element.closest('svg') && element.localName !== 'svg' || !shown(element) || !where && element.closest('dialog, [popover]')) continue
    const style = getComputedStyle(element), box = element.getBoundingClientRect()
    if (box.width < 4 || box.height < 4) continue
    const under = ground(element.parentElement), fill = contrast(ink(style.backgroundColor, under).seen, under) > 1.03
    const line = ['Top', 'Left'].every(side => parseFloat(style[`border${side}Width`]) > 0 && style[`border${side}Style`] !== 'none' && ink(style[`border${side}Color`]).alpha > 0) || / 0px 0px 0px [1-9.]+px inset/.test(style.boxShadow)
    if (!fill && !line) continue
    const round = Math.min(parseFloat(style.borderTopLeftRadius) * (style.borderTopLeftRadius.endsWith('%') ? box.width / 100 : 1) || 0, box.height / 2, box.width / 2)
    shapes.push({ element, fill, line, round, left: box.left, right: box.right, top: box.top, bottom: box.bottom, width: box.width, height: box.height })
  }
  const control = 'button, a, input, select, textarea, label, summary, progress, meter, code, kbd, mark, img, svg, video, .segmented, .symbol', floating = 'dialog, [popover], [role="dialog"], [role="menu"]'
  const seen = [...texts, ...shapes.filter(shape => !shape.element.matches('main, body, .bar'))]
  const sheet = where && base.matches('dialog, [role="dialog"]') ? base.getBoundingClientRect() : null, way = sheet && shapes.filter(shape => shape.element.matches('button') && shape.top - sheet.top < 40 && shape.width < 60).sort((a, b) => a.top - b.top)[0] // the button that closes it

  /* What gets lost when there is less room. With text at 200% only this is asked, because the distances stay and the lines between texts grow. */
  const inside = element => { for (let e = element; e && e !== base; e = e.parentElement) if (['auto', 'scroll'].includes(getComputedStyle(e).overflowX)) return true } // in what scrolls sideways by itself
  const fits = () => {
    const loose = element => !!element.closest('.bar, .top, .notice') || [element, ...['th', 'tr', 'thead'].map(part => element.closest(part))].some(part => part && (['fixed', 'sticky'].includes(getComputedStyle(part).position) || part.getAnimations().some(move => !(move.timeline instanceof DocumentTimeline)))) // the names of a table stay while its rows pass
    for (const text of texts) {
      const shape = shapes.filter(shape => shape.element.contains(text.element)).at(-1), out = shape && Math.max(text.right - shape.right, shape.left - text.left, text.bottom - shape.bottom, shape.top - text.top)
      if (out > 1 && !['auto', 'scroll'].includes(getComputedStyle(shape.element).overflowX) && !['auto', 'scroll'].includes(getComputedStyle(shape.element).overflowY)) say('Fix', `${name(text.element)} runs ${px(out)} px out of ${name(shape.element).split(' ')[0]}`)
      if (shape && out <= 1 && shape.element.matches('button, a, [role="button"]') && texts.some(other => other.element === text.element && Math.abs(other.bottom - text.bottom) > 2) && Math.max(text.low - shape.bottom, shape.top - text.high) > 1) say('Fix', `${name(text.element)} has several lines and fills ${name(shape.element).split(' ')[0]} up to its edge. The button grows with its lines and keeps the space above and below them`)
      const other = texts.find(other => other.element !== text.element && Math.min(text.right, other.right) - Math.max(text.left, other.left) > 3 && Math.min(text.bottom, other.bottom) - Math.max(text.top, other.top) > 3)
      if (other && !loose(text.element) && !loose(other.element)) say('Fix', `${name(text.element)} and ${name(other.element)} stand on top of each other`)
    }
    for (const element of new Set(texts.map(text => text.element))) {
      const style = getComputedStyle(element), clips = side => ['hidden', 'clip'].includes(style[side]), dots = style.textOverflow === 'ellipsis' || style.webkitLineClamp !== 'none'
      if (!element.clientWidth || element.matches('input, textarea') || !(clips('overflowX') && element.scrollWidth > element.clientWidth + 1 || clips('overflowY') && element.scrollHeight > element.clientHeight + parseFloat(style.fontSize) / 2)) continue
      if (dots && element.closest('h1, h2, h3, h4, h5, h6, .error, .notice, [role="alert"], .fields > label')) say('Fix', `${name(element)} is cut off with dots. A title, the name of a field, an error and a notice wrap`)
      else say(dots ? 'Look' : 'Fix', `${name(element)} is cut off${dots ? ' with dots. Does its full text show elsewhere?' : ''}`)
    }
    if (!where && document.documentElement.scrollWidth > room + 1) say('Fix', `The page scrolls sideways: ${document.documentElement.scrollWidth} px wide in a window of ${room} px`)
    if (where) { // a sheet or a menu can hide what does not fit
      const outer = base.getBoundingClientRect(), { paddingLeft, paddingRight } = getComputedStyle(base), box = { left: outer.left + parseFloat(paddingLeft), right: outer.right - parseFloat(paddingRight) }, wide = texts.find(text => !inside(text.element) && (text.right > box.right + 1 || text.left < box.left - Math.max(1, text.size * .03)) && getComputedStyle(text.element).overflowX === 'visible')
      if (wide) say('Fix', `${name(wide.element)} reaches ${px(Math.max(wide.right - box.right, box.left - wide.left))} px into the space that ${name(base)} keeps free at its side`)
    }
  }
  const breaks = () => { for (const [element, { word, lines }] of broken) say(word.length > 20 ? 'Look' : 'Fix', `${name(element)} breaks "${word.slice(0, 24)}" over ${lines} lines. ${getComputedStyle(element).wordBreak === 'keep-all' || !/\p{Script=Hangul}/u.test(word) ? 'Give it more room, use fewer words or leave it out' : 'Korean wraps between words: word-break: keep-all'}`) }
  if (large) { breaks(); fits(); return { cursor, values: [], outline: [], found } }

  /* 1. Rank. The outline of the page with the look of each title. */
  const probe = document.createElement('i'); document.body.append(probe)
  const styled = property => { probe.style = `display: block; position: fixed; ${property}`; const { color, fontSize, width, backgroundColor } = getComputedStyle(probe); return { color, size: parseFloat(fontSize), width: parseFloat(width) || 0, backgroundColor } }
  const token = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim(), sizes = Object.fromEntries(['title', 'heading', 'read', 'label', 'body', 'caption'].filter(name => token(`--design-type-${name}`)).map(name => [name, styled(`font: var(--design-type-${name})`).size]))
  const role = size => Object.values(sizes).some(one => Math.abs(one - size) < .1) // the steps between the roles are the guide's own
  const colors = new Map(getComputedStyle(probe).getPropertyValue('--design-text') ? ['--design-disabled', '--design-muted', '--design-text'].map(name => [styled(`color: var(${name})`).color, name.replace('--design-', '')]) : [])
  const look = element => { // a title and the number it names are one title, and the larger of the two counts
    const text = texts.filter(text => (element.closest('hgroup, .figure') ?? element).contains(text.element)).sort((a, b) => b.size - a.size || b.weight - a.weight)[0]
    return text && `${text.size} px, ${text.weight}, ${colors.get(text.color) ?? text.color}`
  }
  const titles = [...base.querySelectorAll('h1, h2, h3, h4, h5, h6')].filter(title => shown(title) && look(title) && (where || !title.closest('dialog, [popover]')))
  const outline = titles.map(title => ({ title, rank: +title.localName[1], look: look(title), words: title.innerText.trim().replace(/\s+/g, ' ').slice(0, 40) }))
  for (const rank of new Set(outline.map(item => item.rank))) {
    const looks = [...new Set(outline.filter(item => item.rank === rank && !item.title.closest('.top')).map(item => item.look))]
    if (looks.length > 1) say('Fix', `Titles of one rank (h${rank}) look different: ${looks.join(' and ')}`)
  }
  outline.forEach((item, n) => { const above = outline.slice(0, n).findLast(other => other.rank < item.rank); if (above && above.look === item.look) say('Fix', `"${item.words}" belongs to "${above.words}" but looks the same (${item.look})`) })
  outline.forEach((item, n) => { // asks when only a small step in size tells two ranks apart
    const above = outline.slice(0, n).findLast(other => other.rank < item.rank), [a, b] = [above, item].map(item => item?.look.match(/^([\d.]+) px, (.*)$/))
    if (a && above.look !== item.look && a[2] === b[2] && a[1] / b[1] < 1.2 && !(role(a[1]) && role(b[1]))) say('Look', `"${item.words}" belongs to "${above.words}" but looks nearly the same (${item.look} and ${above.look}). Can people tell the two apart?`)
  })
  const rowed = text => text.element.closest('.list, .panel, .days, .choices, .axis, table, ul, ol, .row') ?? [...function* () { for (let e = text.element; e && e !== base; e = e.parentElement) yield e }()].find(e => !e.matches('p, h1, h2, h3, h4, h5, h6, section, .group, .items, .items > *') && [e.previousElementSibling, e.nextElementSibling].some(other => other?.localName === e.localName && other.className === e.className)) // one of several things of one kind
  // Above rows a title is large and muted, or quiet: a caption in medium. Any other title is strong or bold and as dark as text. Whether a smaller or paler one still leads is a question for the picture. The name of a main number is no title, the number is.
  const strong = +getComputedStyle(document.documentElement).getPropertyValue('--design-font-weight-strong') || 600
  const above = new Set() // the looks of the titles above rows. One level has one look, so a title beside them has it, too, whatever stands below it
  const leads = ({ title, rank, look: mine, words }, n, ask) => {
    if (title.closest('.top, .figure, hgroup')) return
    const own = texts.filter(text => title.contains(text.element)).sort((a, b) => b.size - a.size || b.weight - a.weight)[0], end = outline[n + 1] && texts.find(text => outline[n + 1].title.contains(text.element))?.top || Infinity, column = title.parentElement.getBoundingClientRect()
    const below = texts.filter(text => text.top >= own.bottom - 1 && text.bottom <= end && text.left < column.right && text.right > column.left && !text.element.closest('h1, h2, h3, h4, h5, h6, small, .top, .bar, .notice, .float, .figure, .amount')), size = Math.max(...below.map(text => text.size))
    if (!below.length) return
    if (rowed(below.sort((a, b) => a.top - b.top)[0])) above.add(`${rank} ${mine}`)
    if (!ask) return
    const rows = above.has(`${rank} ${mine}`), quiet = rows && own.weight >= 500 && Math.abs(own.size - sizes.caption) < .1
    const shade = text => contrast(see(text.color, text.element, ground(text.element)).seen, ground(text.element)), palest = rows ? 0 : Math.max(...below.map(shade), colors.size ? contrast(read(styled('color: var(--design-text)').color), ground(own.element)) : 0) * .8 // the line below a title can be as muted as a pale title, so text itself is asked, too, and the tolerance keeps two dark grays apart from a pale title
    if (own.size < size - .1 && !quiet) say('Look', `"${words}" is smaller (${own.size} px) than what stands below it (${size} px). Does it still read as the title?`)
    if (own.weight < strong && !quiet) say('Fix', `"${words}" has the weight ${own.weight}, so it does not read as a title. A title is strong or bold, and only the quiet one above rows is a caption in medium`)
    if (shade(own) < palest) say('Look', `"${words}" is paler than ${Math.max(...below.map(shade)) * .8 > shade(own) ? 'what stands below it' : 'text, and only a title above rows is'}. Does it still read as the title?`)
  }
  for (const ask of [false, true]) outline.forEach((item, n) => leads(item, n, ask))
  // Two or more titles that share a place, such as morning and afternoon, are the parts of one answer.
  for (const { title, words, look: mine } of outline) {
    const family = outline.filter(item => item.title.parentElement === title.parentElement && item.look === mine), others = outline.filter(item => item.look === mine && item.title.parentElement !== title.parentElement && !title.parentElement.contains(item.title))
    if (family.length > 1 && others.length && others.length < family.length && title === family[0].title) say('Look', `${family.map(item => `"${item.words}"`).join(' and ')} stand together in one group, and ${others.map(item => `"${item.words}"`).join(' and ')} outside it looks the same. Is that one rank? If not, name the group with an h2 and make its parts h3`)
  }
  if (sizes.title > sizes.heading) for (const side of base.querySelector('.split') ? base.querySelectorAll('.split > *') : [base]) { // one thing leads
    const leaders = [...new Set(texts.filter(text => side.contains(text.element) && Math.abs(text.size - sizes.title) < .1).map(text => text.element.closest('h1, h2, h3, h4, hgroup, .figure, .amount, p, li, td') ?? text.element))]
    if (leaders.length > 1) say('Look', `${leaders.map(name).join(' and ')} have the size of the title, which is made for one thing on a screen. Which one answers first?`)
  }
  const unit = /^([₩$€£¥%°]|원|만원|명|개|건|분|시간|일|km|m|cm|mm|kg|g|mi|ft|lb|min|h|MB|GB|AM|PM|오전|오후)$/i
  for (const number of texts.filter(text => /^[-+]?\d[\d.,:]*$/.test(text.words ?? ''))) { // a number and its unit are one text
    const mate = texts.find(text => unit.test(text.words ?? '') && Math.min(text.bottom, number.bottom) > Math.max(text.top, number.top) && Math.max(text.left - number.right, number.left - text.right) < number.size * .6 && !number.element.closest('table, .axis'))
    if (mate && (Math.abs(mate.size - number.size) > .5 || mate.weight !== number.weight || mate.color !== number.color)) say('Look', `"${number.words}" and its unit "${mate.words}" look different (${number.size} px, ${number.weight} and ${mate.size} px, ${mate.weight}${mate.color === number.color ? '' : ', another color'}). They have one size and one look`)
  }

  const row = 'li, .row, .list > *, .panel > *, tr, td, th, p, h1, h2, h3, h4, h5, h6, dt, dd, label, small, span, b, strong, em', odd = new Map()
  for (const [n, one] of texts.entries()) for (const other of texts.slice(n + 1)) { // a line of text has one size. What has a ground of its own, such as a tag, is a mark beside the line
    if (one.element === other.element || Math.abs(one.size - other.size) < .5 || Math.abs(one.bottom - other.bottom) > 1.5 || !one.words || !other.words) continue
    let line = one.element; while (!line.contains(other.element)) line = line.parentElement
    if ([one, other].some(text => text.element.closest('sup, sub, svg, code, kbd, .axis, .days, .symbol') || line !== text.element && text.element.closest('button, a, label:has(input)') && !text.element.closest('button, a, label:has(input)').contains(line))) continue
    if (shapes.some(shape => shape.element !== line && line.contains(shape.element) && shape.element.contains(one.element) !== shape.element.contains(other.element))) continue
    const alone = texts.filter(text => line.contains(text.element)).every(text => Math.abs(text.bottom - one.bottom) < 1.5) // columns that only happen to meet at one height have more lines
    if (!line.matches(row) && !alone || unit.test(one.words) || unit.test(other.words)) continue
    const whole = line.closest('li, .row, .list > *, .panel > *, tr') ?? line, rows = odd.get(whole.parentElement) ?? []
    if (!rows.some(item => item.whole === whole)) odd.set(whole.parentElement, [...rows, { whole, one, other }])
  }
  for (const [, [{ one, other }, ...more]] of odd) say('Fix', `"${one.words.slice(0, 24)}" (${px(one.size)} px) and "${other.words.slice(0, 24)}" (${px(other.size)} px) stand on one line${more.length ? `, and it is the same on ${more.length} more beside it` : ''}. Text on one line has one size: make the lesser part paler, not smaller`)

  // The head is the title of the screen and at most one remark. A second title below it, or a count of the rows, says nothing new.
  for (const { title, words } of outline.filter(item => item.title.localName === 'h1' && !item.title.closest('.top, hgroup'))) {
    const own = texts.filter(text => title.contains(text.element)), box = title.parentElement.getBoundingClientRect(), after = texts.filter(text => text.top >= Math.max(...own.map(text => text.bottom)) - 1 && text.left < box.right && text.right > box.left).sort((a, b) => a.top - b.top)[0]
    if (!after || after.element.closest(`button, a, input, select, textarea, label, li, table, svg, .figure, .amount, .list, .panel, .axis, .notice, .error, [role="alert"]`) || shapes.some(shape => shape.element.contains(after.element) && !shape.element.contains(title))) continue
    const whole = (after.element.closest('p, h2, h3, h4, small, div') ?? after.element).innerText.trim().replace(/\s+/g, ' '), count = +whole.match(/^(\d{1,3}) ?\p{L}+( \p{L}+)?$/u)?.[1], rows = [...base.querySelectorAll('.list > *, .panel > *, li, tbody > tr')].filter(row => shown(row) && !row.closest('nav, dialog, [popover], .axis, .days') && !row.querySelector('li')).length
    if (count > 1 && count === rows) say('Look', `"${whole}" below "${words}" counts the ${rows} rows that people see anyway. Is anything lost without it? If not, leave it out`)
    else if (sizes.heading && !after.element.closest('h2, h3, h4, h5, h6') && !/\d/.test(whole) && after.weight >= strong && after.size >= sizes.heading - .1) say('Look', `"${whole.slice(0, 40)}" looks like a second title below "${words}". The head is the title and at most one remark. Leave it out, or make it a remark`)
  }

  const titled = new Map() // the rows under each title, without the words of the buttons in them
  for (const list of base.querySelectorAll('.list, .panel, .items, ul, ol')) {
    const title = !list.closest('.axis, nav, [popover]') && shown(list) && outline.findLast(item => item.title.compareDocumentPosition(list) & 4)
    if (!title || !title.title.closest('section, .group, main, dialog, article')?.contains(list)) continue
    const word = (row, text) => { const own = text.element.closest('button, a'); return text.words && row.contains(text.element) && (!own || own === row || !row.contains(own)) }
    const rows = [...list.children].filter(shown).map(row => new Set(texts.filter(text => word(row, text)).flatMap(text => text.words.split(/\s*[·|\n]\s*|,\s+/)).map(part => part.replace(/\s+/g, ' ').trim()).filter(Boolean)))
    titled.set(title, [...(titled.get(title) ?? []), ...rows.filter(row => row.size)])
  }
  for (const [{ words }, rows] of titled) { // what the title says holds for every row, so the rows need not repeat it
    const every = rows.length > 1 ? [...rows[0]].filter(part => /\p{L}{2}/u.test(part) && rows.every(row => row.has(part))) : [], safe = part => part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    const said = every.find(part => RegExp(`(^|[\\s(])${safe(part)}(?![a-z]{2})`, 'iu').test(words)), known = words.split(/\s+/)
    if (said) say('Look', `All ${rows.length} rows under "${words}" say "${said}" again. The title says it once for all of them. Is the row clear without it? Then leave it out`)
    else { const same = rows.length > 3 && every.find(part => part.split(' ').some(word => word.length > 1 && known.includes(word))); if (same) say('Look', `All ${rows.length} rows under "${words}" say "${same}". What is the same in every row tells none of them apart. Can the title say it once?`) }
  }
  const glued = new Map()
  for (const one of texts) { // two texts in one row that touch read as one word
    if (!one.words || /\s$/.test(one.data) || !/[\p{L}\p{N}]$/u.test(one.words) || !one.element.closest('li, .row, .list > *, .panel > *, td, th, button, label')) continue
    const other = texts.find(other => other.element !== one.element && other.words && !other.element.contains(one.element) && Math.abs(other.left - one.right) < one.size * .12 && Math.min(one.low, other.low) - Math.max(one.high, other.high) > Math.min(one.size, other.size) / 2)
    if (!other || /^\s/.test(other.data) || !/^[\p{L}\p{N}]/u.test(other.words) || other.element.matches('b, strong, em, i, u, mark, a, code, sup, sub, abbr, time') || unit.test(other.words) || Math.abs(one.size - other.size) < .5 && one.color === other.color) continue
    const mine = one.element.closest('li, .row, .list > *, .panel > *, td, th, button, label')
    if (mine.contains(other.element)) glued.set(mine.parentElement, [...(glued.get(mine.parentElement) ?? []), { one, other, mine }])
  }
  for (const [, [{ one, other, mine }, ...more]] of glued) say('Fix', `"${one.words.slice(-24)}" and "${other.words.slice(0, 24)}" touch in ${name(mine).split(' "')[0]}${more.length ? `, and so do ${more.length} more pairs beside it` : ''}, so two texts read as one. Put the second on its own line or a space between them${mine.matches('.list > div:not(.row), .panel > div:not(.row)') ? '. A row that people cannot press is a div with the class row' : ''}`)

  /* 2. Grouping. A title stands closer to its own rows than to what is above it. The gap above is at least 1.4 times the one below. Half the height of each text is in the distance between the centers, which makes that ratio smaller, so there the title only has to be nearer to its rows. The center of a tall thing is far away, so there only the gap counts. */
  const middle = item => (item.top + item.bottom) / 2
  const drawnLine = element => element.localName === 'hr' || ['Top', 'Bottom'].some(side => { const style = getComputedStyle(element); return parseFloat(style[`border${side}Width`]) && style[`border${side}Style`] !== 'none' && ink(style[`border${side}Color`]).alpha > 0 })
  for (const { title, words } of outline) {
    if (title.closest('.top, .axis') || title.localName === 'h1') continue // on an axis the time says where a thing stands
    const own = texts.filter(text => title.contains(text.element)).sort((a, b) => a.top - b.top), [first, last] = [own[0], own.at(-1)]
    const column = title.parentElement.getBoundingClientRect() // what stands in the next column has nothing to do with it
    const rest = seen.filter(item => item.left < column.right && item.right > column.left && !title.contains(item.element) && !item.element.contains(title) && !item.element.closest('.bar, .notice, .float') && !(way && item.top < way.bottom && item.element !== way.element))
    const before = rest.filter(item => item.bottom <= first.top + 1).sort((a, b) => b.bottom - a.bottom)[0], next = rest.filter(item => item.top >= last.bottom - 1).sort((a, b) => a.top - b.top)[0]
    if (!before || !next || before.element.closest('h1, h2, h3, h4, h5, h6, hgroup')) continue // what stands above names it
    const [over, under] = [first.top - before.bottom, next.top - last.bottom], tall = [before, next].some(item => item.bottom - item.top > 30), centers = [middle(first) - middle(before), middle(next) - middle(last)]
    if (over < under) say('Fix', `"${words}" stands ${px(over)} px below what comes before it, but ${px(under)} px above its own rows, so it seems to belong to the wrong ones`)
    else if (over < under * 1.36) say('Look', `"${words}" may seem to belong to what stands above it, which is ${px(over)} px away, and its own rows are ${px(under)} px away. Bring its rows closer, or make the first distance 1.4 times the second`)
    else if (!tall && centers[0] < centers[1]) say('Look', `"${words}" may seem to belong to what stands above it. From middle to middle that is ${px(centers[0])} px away, and its own rows are ${px(centers[1])} px away. Bring its rows closer, or make the first distance larger`)
  }
  for (const { title, words } of outline) { // where nobody sees a row begin, the first one stands about as far from its title as from the next row
    const own = texts.filter(text => title.contains(text.element)), from = Math.max(...own.map(text => text.bottom)), column = title.parentElement.getBoundingClientRect()
    const first = texts.filter(text => text.top >= from - 1 && text.left < column.right && text.right > column.left && !title.contains(text.element)).sort((a, b) => a.top - b.top)[0], list = first && title.compareDocumentPosition(first.element) & 4 && first.element.closest('.list, ul, ol')
    if (!list || title.localName === 'h1' || list.closest('.axis, .items, nav, .read') || !list.matches('.list') && getComputedStyle(list).listStyleType !== 'none' || shapes.some(shape => shape.element.contains(list) && !shape.element.contains(title))) continue
    const rows = [...list.children].filter(shown), edged = rows.some(row => drawnLine(row) || shapes.some(shape => shape.element === row || shape.element.parentElement === row && shape.width > row.clientWidth * .9))
    const lines = rows.map(row => texts.filter(text => row.contains(text.element))).filter(own => own.length).map(own => [Math.min(...own.map(text => text.top)), Math.max(...own.map(text => text.bottom))]), steps = lines.slice(1).map(([top], n) => top - lines[n][1]).sort((a, b) => a - b), step = steps[steps.length >> 1], start = lines[0]?.[0] - from
    if (edged || !(step > 0) || start >= step * .72 && start <= step * 1.24) continue
    say('Look', `The first row stands ${px(start)} px below "${words}", and the rows stand ${px(step)} px apart, so ${start < step ? 'the title seems to sit on that row' : 'the title leaves its list'}. Make the first distance 0.75 to 1.2 times the second`)
  }
  for (const { title, words } of outline) { // parts that stand side by side start on one line
    if (title.closest('.axis')) continue // the height of what stands there is its length
    const part = title.parentElement, next = part.nextElementSibling, start = part => outline.find(item => item.title.parentElement === part), mate = next && start(next)
    if (!mate || start(part).title !== title) continue
    const [a, b] = [part, next].map(element => element.getBoundingClientRect()), [here, there] = [title, mate.title].map(title => Math.min(...texts.filter(text => title.contains(text.element)).map(text => text.top)))
    if (b.left >= a.right - 1 && b.top < a.bottom && a.top < b.bottom && Math.abs(here - there) > .6 && Math.abs(here - there) < 7) say('Look', `"${words}" and "${mate.words}" stand side by side, and one is ${px(Math.abs(here - there))} px lower. Is that on purpose?`)
    if (b.left < a.right - 1) continue
    const rows = part => new Map([...part.querySelectorAll('button, a, label, .row, tr')].filter(shown).map(row => [row, texts.find(text => row.contains(text.element))]).filter(([, text]) => text).map(([row, text]) => [text.element.textContent.trim(), row.getBoundingClientRect()]))
    const [mine, theirs] = [rows(part), rows(next)], off = [...mine].filter(([name, box]) => theirs.has(name) && Math.abs(box.top + box.height / 2 - theirs.get(name).top - theirs.get(name).height / 2) > 1)
    const shared = [...mine.keys()].filter(name => theirs.has(name)).length > 2, step = off.length && Math.abs(off[0][1].top + off[0][1].height / 2 - theirs.get(off[0][0]).top - theirs.get(off[0][0]).height / 2)
    if (shared && step && step < 7) say('Look', `"${off[0][0]}" stands ${px(step)} px higher or lower in "${mate.words}" than in "${words}". Is that on purpose?`)
    else if (shared && step && [...mine.keys()].join('\n') !== [...theirs.keys()].join('\n')) say('Look', `"${words}" and "${mate.words}" have different rows, so "${off[0][0]}" stands at two heights. Do people compare the two? Then a row that one of them lacks says so in its place`)
  }
  outline.forEach(({ title, rank, words }, n) => { // and the rows of a group stand closer to each other than to the next group
    const next = outline[n + 1]
    if (rank === 1 || title.closest('.top, .axis') || !next || next.rank > rank) return
    const from = Math.max(...texts.filter(text => title.contains(text.element)).map(text => text.bottom)), names = texts.filter(text => next.title.contains(text.element))
    let group = title; while (group !== base && !group.parentElement.contains(next.title)) group = group.parentElement // the largest thing that holds this title and not the next
    const whole = item => { const taken = item.size && item.element.closest(':disabled'); if (!taken || taken.matches('.list > *, .panel > *')) return item; const { top, bottom } = taken.getBoundingClientRect(); return { ...item, top, bottom } } // a choice that is taken has no fill, but keeps its place
    const column = (group === title ? title.parentElement : group).getBoundingClientRect(), level = item => item.left < column.right - 1 && item.right > column.left + 1 // what stands in the next column is not below it
    const last = names.some(level) ? Math.min(...names.map(text => text.top)) : Infinity
    const below = seen.map(whole).filter(item => !item.element.closest('.bar, .notice, .float') && item.top >= from - 1 && item.bottom <= last + 1 && level(item)).sort((a, b) => a.top - b.top), own = below.filter(item => group.contains(item.element)), rows = own.length ? own : below
    const after = own.length && below.find(item => !group.contains(item.element) && !item.element.contains(title) && item.top >= Math.max(...own.map(item => item.bottom)) - 1), to = after ? after.top : last // a group without a title can stand between the two
    if (to === Infinity) return
    let end = rows[0]?.bottom, inside = 0, most = 0, list
    for (const row of rows) { // the rows of one list hold together, so between them only a difference that people can see counts
      const own = row.element.closest('.list, .panel, table'), gap = row.top - end
      inside = Math.max(inside, gap); most = Math.max(most, own && own === list ? gap / 1.04 : gap); list = own; end = Math.max(end, row.bottom)
    }
    const apart = to - end, who = after ? name(after.element) : 'the next title'
    if (most > apart - .5) say('Fix', `Under "${words}" things stand up to ${px(inside)} px apart, and ${who} only ${px(apart)} px below them, so two groups look like one. The distance outside is wider than any inside`)
  })
  // Groups without a title. What stands between two things is wider than what people see inside either of them. A fill, a line or a row holds its own content together, so there nothing counts.
  const pane = '.bar, .notice, .float, .top, dialog, [popover], svg'
  const known = new Map(), holds = element => { if (!known.has(element)) known.set(element, held(element)); return known.get(element) }
  const held = element => element.matches('.list, .panel, .axis, .days, .choices, table, ul, ol') && !element.matches('.items') || shapes.some(shape => shape.element === element) || [...element.children].filter(child => shown(child) && drawnLine(child)).length > 1
  const layers = element => { // what is drawn in it, from top to bottom
    const whole = [element, ...element.querySelectorAll('*')].filter(e => shown(e) && holds(e)), tops = whole.filter(e => !whole.some(other => other !== e && other.contains(e)))
    const items = [...tops.map(e => e.matches('table') ? [e.getBoundingClientRect()] : seen.filter(item => e.contains(item.element))), ...[...element.querySelectorAll('button, a')].filter(e => shown(e) && e.querySelector('svg') && !e.textContent.trim() && !tops.some(top => top.contains(e))).map(e => [e.querySelector('svg').getBoundingClientRect()]), // a table counts whole, as its names may have moved with the page, and a button with only a symbol is something to see
      ...[...new Set(texts.filter(text => element.contains(text.element) && !tops.some(e => e.contains(text.element))).map(text => text.element))].flatMap(e => { const own = texts.filter(text => text.element === e); return new Set(own.map(text => Math.round(text.bottom))).size > 2 ? own.map(text => [text]) : [own] }), ...[element, ...element.querySelectorAll('*')].filter(e => shown(e) && parseFloat(getComputedStyle(e).borderBottomWidth) && drawnLine(e) && !tops.some(top => top.contains(e))).map(e => { const { bottom, left, right } = e.getBoundingClientRect(); return [{ top: bottom - 1, bottom, left, right }] })] // the line under a field belongs to it
    const merged = []
    for (const band of items.filter(list => list.length).map(list => ({ top: Math.min(...list.map(item => item.top)), bottom: Math.max(...list.map(item => item.bottom)), left: Math.min(...list.map(item => item.left)), right: Math.max(...list.map(item => item.right)) })).sort((a, b) => a.top - b.top)) { const last = merged.at(-1); last && band.top < last.bottom ? Object.assign(last, { bottom: Math.max(last.bottom, band.bottom), left: Math.min(last.left, band.left), right: Math.max(last.right, band.right) }) : merged.push(band) }
    return merged
  }
  const widest = list => Math.max(0, ...list.slice(1).map((band, n) => band.top - list[n].bottom)), headed = element => element.matches('h1, h2, h3, h4, h5, h6, hgroup, thead') || !!element.firstElementChild && headed(element.firstElementChild)
  for (const parent of [base, ...base.querySelectorAll('*')]) {
    if (parent.closest(pane) !== (where ? base.closest(pane) : null) || parent.closest('table, .axis, .list, .panel, .days, p, label, button, a') || !shown(parent)) continue
    const parts = [...parent.children].filter(child => shown(child) && !child.matches(pane) && !['absolute', 'fixed'].includes(getComputedStyle(child).position)).map(element => ({ element, bands: layers(element) })).filter(part => part.bands.length), gaps = []
    for (let n = 1; n < parts.length; n++) {
      const [one, two] = [parts[n - 1], parts[n]], [end, start] = [one.bands.at(-1), two.bands[0]], apart = start.top - Math.max(...one.bands.map(band => band.bottom))
      if (apart < 0 || end.left >= start.right || end.right <= start.left) continue
      gaps[n] = apart
      if ([one, two].some(part => part.element.matches('h1, h2, h3, h4, h5, h6, hgroup')) || headed(two.element) || one.element.matches('.when')) continue // a title is measured above, and the time of a conversation heads what follows it
      const within = Math.max(widest(one.bands), widest(two.bands))
      const ends = two.element.matches('button, a.main') && apart > within - .5 // the button that ends a group may stand as far away as the members of the group do
      if (within && apart < within + .5 && !ends) say('Fix', `${name(two.element)} stands ${px(apart)} px below ${name(one.element)}, and inside them things are up to ${px(within)} px apart, so nothing shows which belong together. The distance outside is wider than any inside`)
    }
    const fact = ({ element }) => !holds(element) && !headed(element) && (new Set(texts.filter(text => element.contains(text.element)).map(text => text.element)).size > 1 || element.querySelector('input, select, textarea'))
    if (holds(parent) || parent.matches('ul, ol, .items')) continue
    for (let n = 0, run = []; n <= parts.length; n++) { // what stands above them, such as the title of the screen, does not count
      if (run.length && n < parts.length && fact(parts[n]) && gaps[n] !== undefined && (run.length < 2 || Math.abs(gaps[n] - gaps[n - 1]) < 1)) { run.push(n); continue }
      if (run.length > 4) say('Look', `${run.length} things in ${name(parent).split(' ')[0]}, starting with ${name(parts[run[0]].element)}, all stand ${px(gaps[run[1]])} px apart, so nothing shows which of them people use together. Are they one group?`)
      run = n < parts.length && fact(parts[n]) ? [n] : []
    }
  }
  if (room < 600) for (const button of base.querySelectorAll('button, [role="button"], a[href]')) { // in one column the button for a value stands at the end of its row
    if (!shown(button) || !where && button.closest('dialog, [popover]') || button.closest('.bar, .notice, .float, .top, [popover], h1, h2, h3, h4, h5, h6, p, table, .axis, .segmented, .choices, .days, .filters, dialog > form') || button.localName === 'a' && !button.querySelector('svg') && !shapes.some(shape => shape.element === button)) continue
    const box = button.getBoundingClientRect(), level = item => Math.min(item.bottom, box.bottom) - Math.max(item.top, box.top) > 2, before = texts.filter(text => level(text) && text.right <= box.left + 1 && !text.element.closest('button, a, [role="button"]'))
    let row = button.parentElement; while (row !== base && !before.some(text => row.contains(text.element))) row = row.parentElement
    if (row === base || !before.length) continue
    while (row !== base && row.getBoundingClientRect().width < base.getBoundingClientRect().width * .6) row = row.parentElement
    const { paddingRight } = getComputedStyle(row), free = row.getBoundingClientRect().right - parseFloat(paddingRight) - box.right, more = [...base.querySelectorAll('button, a, input, select')].some(other => other !== button && shown(other) && row.contains(other) && other.getBoundingClientRect().left >= box.right - 1 && level(other.getBoundingClientRect()))
    if (free >= 7 && !more && !texts.some(text => level(text) && text.left >= box.right - 1 && row.contains(text.element))) say('Fix', `${name(button)} stops ${px(free)} px before the end of its row. On a phone the name and the value stand at the start and the button at the end`)
  }

  /* 3. One line. Edges that almost meet look like a mistake. A line starts at the right where people read from there. */
  const back = getComputedStyle(base.querySelector('main') ?? base).direction === 'rtl', from = box => back ? room - box.right : box.left, to = box => back ? room - box.left : box.right
  const firsts = seen.filter(item => !item.element.closest('.bar, .notice, .float, .top, [popover]') && (item.start !== false) && !item.element.closest(control)?.matches('button:not(.list > *, .panel > *, .row > *), .segmented') && !seen.some(other => other !== item && to(other) <= from(item) + 1 && other.top < item.bottom && other.bottom > item.top && (other.size || !other.element.contains(item.element))))
  const ended = item => item.size && firsts.some(other => other.size === item.size && Math.abs(to(other) - to(item)) <= .5 && Math.abs(from(other) - from(item)) > .5) // amounts that end on one line start where their length says
  const trailing = item => item.round !== undefined && !item.size && ['end', 'flex-end', 'flow-end', 'self-end'].includes(getComputedStyle(item.element.parentElement).alignItems) // what stands at the end of its column starts where its width says
  const holder = item => shapes.findLast(shape => shape !== item && (item.size || shape.element !== item.element) && shape.element.contains(item.element)) // text in a shape belongs to that shape
  for (const place of new Set(firsts.map(holder))) {
    const lines = new Map()
    for (const item of firsts) if (holder(item) === place && !ended(item) && !trailing(item)) { const at = Math.round(from(item) * 2) / 2; lines.set(at, [...(lines.get(at) ?? []), item]) }
    const edges = [...lines].sort((a, b) => a[0] - b[0])
    for (let n = 1; n < edges.length; n++) {
      const [[a, first], [b, second]] = [edges[n - 1], edges[n]], apart = b - a, [few, many] = first.length <= second.length ? [first, second] : [second, first]
      // Things of one kind start at the same place. Between a large and a small text, or a round shape and a text, a small step may be there to look even.
      const alike = (a, b) => (a.size ?? 0) === (b.size ?? 0) && (a.round ?? 0) === (b.round ?? 0), step = item => item.round ? Math.min(2, item.round * .1) : (item.size ?? 0) * .03
      const allowed = item => many.some(other => alike(item, other)) ? .5 : Math.min(...many.map(other => Math.max(step(item), step(other), .5))) + .5
      const odd = apart < 7 && few.find(item => apart > allowed(item))
      if (odd) say('Fix', `${name(odd.element)} starts ${px(apart)} px beside the line of ${name(many.find(other => alike(odd, other))?.element ?? many[0].element)}`)
    }
  }
  const symbols = [...base.querySelectorAll('svg')].filter(svg => shown(svg) && (where || !svg.closest('dialog, [popover]'))).map(element => { const parts = [...element.querySelectorAll('path, circle, rect, line, polyline, polygon, ellipse, use')].map(part => part.getBoundingClientRect()), edge = (side, pick) => pick(...parts.map(part => part[side])); return { element, left: edge('left', Math.min), right: edge('right', Math.max), top: edge('top', Math.min), bottom: edge('bottom', Math.max) } }).filter(item => isFinite(item.left))
  for (const { title, words, rank } of outline) { // rows stand on the line of their title
    const own = texts.filter(text => title.contains(text.element)), line = Math.min(...own.map(from)), under = Math.max(...own.map(text => text.bottom))
    const below = seen.filter(item => !title.contains(item.element) && item.top >= under - 1 && to(item) > line && !item.element.closest('.bar, .notice, .float, h1, h2, h3, h4, h5, h6') && (rank > 1 || item.size)).sort((a, b) => a.top - b.top)[0]
    if (!below || !own.length || title.closest('.top, .axis')) continue
    const row = [...seen, ...symbols].filter(item => item.top < below.bottom && item.bottom > below.top && to(item) > line - 24 && !title.contains(item.element)), first = row.reduce((a, b) => from(b) < from(a) ? b : a)
    const button = first.element.closest('button, a, label')?.getBoundingClientRect(), centered = button && Math.abs(first.left - button.left - (button.right - first.right)) < 2
    const item = first.element.closest('li'), bare = item && !item.querySelector('img') && !(getComputedStyle(item).display === 'list-item' && getComputedStyle(item).listStyleType !== 'none') // the browser moves a list in to make room for bullets
    if (!centered && !first.element.closest('.hours') /* times end on one line, so 9:00 starts further in than 10:00 */ && from(first) - line >= 7 && from(first) - line < (bare ? 64 : 24) && holder(first) === holder(own[0])) say('Fix', `What stands under "${words}" starts ${px(from(first) - line)} px further in. A row without a fill starts on the line of its title`)
  }

  const unnamed = row => row.cells?.length > 1 && !row.cells[0].innerText.trim() && !row.cells[0].querySelector('svg, img, input') // the corner of a table whose first column holds the names
  for (const list of new Set(texts.map(text => text.element.closest('li, tr, .row, [class*="row"], .item, .items > *, .list > *')?.parentElement).filter(Boolean))) { // rows of one list start their text at one place
    const rows = [...list.children].filter(row => !unnamed(row)).map(row => texts.filter(text => row.contains(text.element) && getComputedStyle(text.element.closest('button, a') ?? text.element).justifyContent !== 'center')).filter(row => row.length).map(row => { const high = row.reduce((a, b) => b.top < a.top ? b : a); return row.filter(text => text.top < high.bottom).sort((a, b) => from(a) - from(b))[0] }) // buttons below the words do not start the row
    const alike = rows.filter(text => text.size === rows[0].size), starts = alike.map(from), columns = new Set([...list.children].map(row => Math.round(row.getBoundingClientRect().left))).size > 1
    if (!columns && alike.length > 1 && Math.max(...starts) - Math.min(...starts) > 1) say('Fix', `The rows of ${name(list).split(' ')[0]} start their text at different places, from ${px(Math.min(...starts))} to ${px(Math.max(...starts))} px. ${name(alike[0].element)} is the first`)
    for (const text of rows) { // a name in the middle of its row
      const row = [...list.children].find(row => row.contains(text.element)), side = from(row.getBoundingClientRect()), first = Math.min(from(text), ...shapes.filter(shape => shape.element !== row && row.contains(shape.element) && !shape.element.contains(text.element)).map(from), ...[...row.querySelectorAll('svg, img')].map(image => from(image.getBoundingClientRect())))
      if (!columns && getComputedStyle(text.element).position !== 'sticky' && row.getBoundingClientRect().width > 200 && first - side > 48) say('Look', `${name(text.element)} starts ${px(first - side)} px into its row and nothing stands before it. Text in a row starts at its side`)
    }
  }
  for (const first of base.querySelectorAll(':first-child, * + *')) { // equal things stand equally far apart
    const kind = element => `${element?.localName}.${element?.className}`
    if (kind(first.previousElementSibling) === kind(first) || kind(first.nextElementSibling) !== kind(first) || first.closest('svg, table, .axis')) continue // on an axis the time says where a thing stands
    const family = []; for (let one = first; kind(one) === kind(first); one = one.nextElementSibling) if (shown(one)) family.push(one.getBoundingClientRect())
    for (const [same, from, to] of [['top', 'left', 'right'], ['left', 'top', 'bottom']]) for (const at of new Set(family.map(box => Math.round(box[same])))) {
      const line = family.filter(box => Math.round(box[same]) === at).sort((a, b) => a[from] - b[from]), gaps = line.slice(1).map((box, n) => box[from] - line[n][to]), [least, most] = [Math.min(...gaps), Math.max(...gaps)]
      if (gaps.length > 1 && least >= 0 && most - least > Math.max(.5, most * .04)) say('Look', `Things of one kind, starting with ${name(first)}, stand ${px(least)} to ${px(most)} px apart. Is one of the gaps wider on purpose?`)
    }
  }

  for (const table of base.querySelectorAll('table:not(.compare)')) { // numbers people compare end on one line
    if (!shown(table) || !where && table.closest('dialog, [popover]')) continue
    const columns = new Map()
    for (const row of table.querySelectorAll('tbody tr')) [...row.cells].forEach((cell, n) => { const text = texts.filter(text => cell.contains(text.element)); if (text.length && !cell.hasAttribute('colspan')) columns.set(n, [...(columns.get(n) ?? []), { words: cell.innerText.trim(), right: Math.max(...text.map(item => item.right)) }]) })
    for (const cells of columns.values()) {
      if (cells.length < 3 || !cells.every(({ words }) => /^[-+]?[₩$€£¥]?\s?[-+]?\d[\d,]*(\.\d+)?\s?(%|\p{L}{1,3})?$/u.test(words)) || new Set(cells.map(({ words }) => words.replace(/[\d.,\s+-]/g, ''))).size > 1) continue
      const ends = cells.map(cell => cell.right), decimals = new Set(cells.map(({ words }) => words.match(/\.(\d+)/)?.[1].length ?? 0))
      if (Math.max(...ends) - Math.min(...ends) > 1) say('Fix', `The numbers "${cells[0].words}" and "${cells[1].words}" in one column of ${name(table).split(' ')[0]} end at different places. Numbers people compare end on one line`)
      if (decimals.size > 1) say('Fix', `The numbers in one column of ${name(table).split(' ')[0]} have ${[...decimals].sort().join(' and ')} decimals. Give all of them the same number`)
    }
  }

  /* 4. Corners. The strip between two curves is as wide in the corner as beside it. */
  for (const inner of shapes.filter(shape => shape.round > 3)) {
    const outer = [...shapes].reverse().find(shape => shape !== inner && shape.element.contains(inner.element) && shape.round > 3) ?? (where && base.matches(floating) ? (() => { const box = base.getBoundingClientRect(); return { element: base, round: parseFloat(getComputedStyle(base).borderTopLeftRadius), left: box.left, right: box.right, top: box.top, bottom: box.bottom } })() : null)
    if (!outer || inner.element.matches('input, .row > .segmented') || inner.element.closest('.segmented') && !inner.element.matches('.segmented')) continue
    for (const [side, edge] of [['left', 'top'], ['right', 'top'], ['left', 'bottom'], ['right', 'bottom']].filter(([side, edge], n, all) => side === 'left' || Math.abs(inner.right - outer.right) < Math.abs(inner.left - outer.left) - 1)) {
      const x = Math.abs(inner[side] - outer[side]), y = Math.abs(inner[edge] - outer[edge])
      if (x > outer.round || y > outer.round || !x || !y) continue
      const strip = 1.414 * x - .414 * (outer.round - inner.round), small = inner.element.matches('.segmented') || inner.height < 40 && inner.width < outer.right - outer.left - 60
      if (Math.abs(x - y) > Math.max(1, x * .08)) say('Look', `${name(inner.element)} is ${px(x)} px from the side and ${px(y)} px from the ${edge} of ${name(outer.element).split(' ')[0]}, so their corners do not stand on one diagonal`)
      else if (!small && Math.abs(strip - x) > x * .05 + .1) say('Look', `Around ${name(inner.element)} the strip is ${px(strip)} px wide in the corner and ${px(x)} px beside it. The corner of ${name(outer.element).split(' ')[0]} would fit at ${px(inner.round + x)} px`)
    }
  }

  /* 5. Round groups. Text keeps clear of the curve, and a round shape looks narrower than one with small corners. */
  const edge = styled(`width: var(--design-inset-edge)`).width
  if (edge) for (const group of shapes.filter(shape => shape.fill && shape.round >= 12 && shape.width > 160 && !shape.element.matches(`${floating}, ${control}, .entry, .said > p`) && !shape.element.closest(`.bar, .axis, .notice, ${control}`))) {
    const near = Math.min(...texts.filter(text => group.element.contains(text.element) && text.start && getComputedStyle(text.element.closest('button') ?? text.element).justifyContent !== 'center' && !text.element.closest('.segmented, .count, .person')).map(text => text.left)) - group.left
    if (near < edge - 1) say('Fix', `The text of ${name(group.element)} starts ${px(near)} px inside its fill. In a group with a fill it starts ${px(edge)} px inside`)
  }
  const lost = shape => .17 * shape.round ** 2 / shape.height, bands = [] // an estimate of how much further in a side with round corners seems to stand, see docs/measuring.md
  for (const shape of shapes.filter(shape => !shape.element.closest('.bar, .top, .notice, [popover]') && !shapes.some(other => other !== shape && other.element.contains(shape.element) && !other.element.matches(`main, ${floating}`))).sort((a, b) => a.top - b.top)) {
    const beside = bands.find(band => shape.top < band.bottom - 2 && shape.bottom > band.top + 2)
    if (beside) { if (shape.left < beside.left) Object.assign(beside, { left: shape.left, first: shape }); if (shape.right > beside.right) Object.assign(beside, { right: shape.right }) } else bands.push({ first: shape, left: shape.left, right: shape.right, top: shape.top, bottom: shape.bottom })
  }
  const ends = shape => shape.round >= shape.height * .4 // round on the whole side, which people see as one shape
  for (let n = 1; n < bands.length; n++) {
    const pair = [bands[n - 1], bands[n]], apart = pair[0].left + lost(pair[0].first) - pair[1].left - lost(pair[1].first), [slim, full] = apart > 0 ? pair : [pair[1], pair[0]]
    if (Math.abs(pair[0].left - pair[1].left) > 6 || Math.abs(pair[0].right - pair[1].right) > 6 || pair.some(({ first }) => ends(first)) || Math.abs(slim.first.round - full.first.round) < 3) continue
    if (Math.abs(apart) >= 1) say('Look', `${name(slim.first.element)} may seem about ${px(Math.abs(apart))} px narrower on each side than ${name(full.first.element)}, because their corners differ. If you see it, try a smaller corner first`)
  }

  /* Fully round are only a few things. Everything else is a rounded square, and what stands in one line has one shape. */
  const pressed = 'button, a, [role="button"], select, textarea, summary, .segmented, .notice, input:not([type="radio"], [type="checkbox"], [type="range"], [type="color"])', few = '.filters > *, .float, .send, .bar > .new, .count, .person', full = shape => shape.round >= Math.min(shape.height, shape.width) * .45
  for (const element of base.querySelectorAll(few)) { // read from the element, because white on white is no shape above
    const { width, height } = element.getBoundingClientRect(), corner = parseFloat(getComputedStyle(element).borderTopLeftRadius)
    if (shown(element) && (where || !element.closest('dialog, [popover]')) && !getComputedStyle(element).borderTopLeftRadius.endsWith('%') && corner < Math.min(width, height) * .45) say('Fix', `${name(element)} has a corner of ${px(corner)} px. This part is always fully round: --design-radius-full`)
  }
  for (const shape of shapes) {
    const { element, round, height } = shape
    if (element.matches(few)) continue
    if (!element.matches(pressed) || element.closest('.days') || height < 24) continue
    if (full(shape)) { if (!/^\d{1,2}$/.test(element.innerText?.trim() ?? '')) say('Look', `${name(element)} is fully round. Is it a filter, does it float over what scrolls, or does it send what was written? If not, give it ${height < (cursor ? 35.5 : 39.5) ? '--design-radius-xs' : '--design-radius-sm'}`) }
    else if (height < 40 && round > height * .34) say('Fix', `${name(element)} is ${px(height)} px high with a corner of ${px(round)} px, so it looks nearly fully round, like a filter. Give it --design-radius-xs`)
  }
  const buttons = shapes.filter(({ element }) => element.matches('button, a, [role="button"], [role="tab"]') && !element.closest('.days, .axis, .float') && getComputedStyle(element).position !== 'fixed')
  for (const one of buttons) for (const other of buttons) {
    const apart = other.left - one.right
    if (apart < -1 || apart > 24 || Math.min(one.bottom, other.bottom) - Math.max(one.top, other.top) < Math.min(one.height, other.height) / 2) continue
    if (full(one) !== full(other) || Math.abs(one.height - other.height) < 1 && Math.abs(one.round - other.round) > 1) say('Fix', `${name(one.element)} and ${name(other.element)} stand side by side with different corners (${px(one.round)} and ${px(other.round)} px). Buttons in one line have one shape`)
  }
  for (const chosen of base.querySelectorAll(':is([aria-pressed="true"], [aria-selected="true"], [aria-checked="true"], [aria-current]:not([aria-current="false"]))')) { // a choice changes its edge, not its shape
    const mate = [...chosen.parentElement.children].find(other => other !== chosen && other.localName === chosen.localName && other.className === chosen.className && ['aria-pressed', 'aria-selected', 'aria-checked', 'aria-current'].every(state => (other.getAttribute(state) ?? 'false') === 'false')), corner = element => getComputedStyle(element).borderRadius
    if (mate && shown(chosen) && shown(mate) && corner(chosen) !== corner(mate)) say('Fix', `${name(chosen)} is chosen and has another corner (${corner(chosen)}) than ${name(mate)} (${corner(mate)}). Choosing changes the fill, the edge or the text, never the shape`)
  }
  /* What closes, deletes or leaves keeps 12 px from the next button. */
  const exits = [...base.querySelectorAll('button, a.main, a.quiet')].filter(element => shown(element) && (where || !element.closest('dialog, [popover]')) && !element.closest('.list, .panel, [popover], .top, .axis')).map(element => ({ element, box: element.getBoundingClientRect(), leaves: element.matches('.delete, form[method="dialog"] > button') }))
  for (const [n, one] of exits.entries()) for (const other of exits.slice(n + 1)) {
    if (!one.leaves && !other.leaves) continue
    const x = Math.max(one.box.left, other.box.left) - Math.min(one.box.right, other.box.right), y = Math.max(one.box.top, other.box.top) - Math.min(one.box.bottom, other.box.bottom), gap = Math.max(x, y)
    if (gap > -1 && Math.min(x, y) < 0 && gap < 11.5) say('Fix', `${name(one.element)} and ${name(other.element)} are ${px(gap)} px apart, and one of them closes or deletes. Keep 12 px between them`)
  }
  for (const shape of shapes) { // a round end belongs to one line
    const lines = new Set(texts.filter(text => shape.element.contains(text.element) && !text.element.closest('.days')).map(text => Math.round(text.bottom / 4))).size
    if (lines > 1 && shape.height > 48 && shape.width > shape.height * 1.5 && shape.round >= shape.height * .45) say('Look', `${name(shape.element)} holds several lines and has round ends (${px(shape.round)} px on ${px(shape.height)} px). Is it one of the few things that are fully round? If not, give it a corner such as --design-radius-md`)
  }

  /* 6. One sign. A container in a container, and a fill with an edge, are asked about. */
  for (const shape of shapes) {
    if (shape.element.closest(control) || shape.element.matches(`${floating}, body, main`) || shape.height < 24) continue
    if (shape.element.matches('.person, .count') || !shape.element.querySelector(control) && new Set(texts.filter(text => shape.element.contains(text.element)).map(text => text.element)).size < 2) continue // a bar of a chart, a swatch or a tag holds nothing
    const outer = shapes.find(other => other !== shape && other.element.contains(shape.element) && !other.element.matches(`${floating}, body, main`))
    if (outer) say('Look', `${name(shape.element)} is a container in a container (${name(outer.element).split(' ')[0]}). Would space or alignment show the group as well?`)
    else if (sheet && !shape.element.matches('.choices > *, .days > *, .axis *, .fields > *, label')) say('Look', `${name(shape.element)} is a container in a sheet, which is one already. Would space or a line between the rows do?`)
    if (shape.fill && shape.line) say('Look', `${name(shape.element)} has a fill and a border. Would one sign be enough?`)
  }

  /* The four sides of a sheet or a dialog are decided together. */
  if (where && base.matches('dialog, [role="dialog"]') && base.scrollHeight <= base.clientHeight + 1) {
    const outer = base.getBoundingClientRect(), blocks = shapes.filter(shape => shape.element !== base && shape.width > 32 && !shapes.some(other => other !== shape && other.element !== base && other.element.contains(shape.element)) && shape.left - outer.left > 1), last = blocks.toSorted((a, b) => b.bottom - a.bottom)[0], drawnEnd = Math.max(...seen.filter(item => item.element !== base).map(item => item.bottom))
    if (last && last.bottom >= drawnEnd - 1) {
      const line = blocks.filter(shape => shape.top < last.bottom && shape.bottom > last.top), side = Math.min(...line.flatMap(shape => [shape.left - outer.left, outer.right - shape.right])), under = outer.bottom - last.bottom
      if (Math.abs(side - under) > 1) say('Fix', `${name(last.element)} stands ${px(under)} px above the bottom of ${name(base).split(' ')[0]} and ${px(side)} px from its side. The four sides of a sheet belong together`)
    }
  }

  /* 7. The head of a sheet. Its button closes everything, so what comes next keeps two distances: one people see and one between what they can press. */
  if (way) {
    const over = way.top - sheet.top, beside = Math.min(way.left - sheet.left, sheet.right - way.right), below = [...seen, ...symbols].filter(item => item.top >= way.bottom - 1 && !way.element.contains(item.element)).sort((a, b) => a.top - b.top)[0]
    const press = [...base.querySelectorAll('button, a[href], input, select, textarea, label')].filter(element => shown(element) && !element.closest('.top')).map(element => ({ element, gap: element.getBoundingClientRect().top - way.bottom })).filter(item => item.gap > -1).sort((a, b) => a.gap - b.gap)[0]
    const next = below && below.top - way.bottom, title = outline[0] && texts.filter(text => outline[0].title.contains(text.element)), rows = title?.length && seen.filter(item => !outline[0].title.contains(item.element) && item.top >= title.at(-1).bottom - 1).sort((a, b) => a.top - b.top)[0]
    if (document.activeElement === way.element) say('Fix', `The focus goes to the button that closes the sheet as soon as it opens, so closing looks like the next step. Give the title tabindex="-1" and autofocus, or autofocus to the first field`)
    say('Note', `Head of the sheet: edge to button ${px(over)}, button to ${below ? name(below.element) : 'nothing'} ${px(next ?? 0)}${rows ? `, title to ${name(rows.element)} ${px(rows.top - title.at(-1).bottom)}` : ''}, button to what can be pressed next ${press ? `${px(press.gap)} px` : 'nothing'}`)
    if (press && press.gap < 11.5) say('Fix', `${name(press.element)} can be pressed ${px(press.gap)} px below the button that closes the sheet, so a slip closes it or chooses something. Keep 12 px between them`)
    if (next < 23.5) say('Fix', `${name(below.element)} stands ${px(next)} px below the button that closes the sheet and seems to belong to it. Keep 24 px`)
    if (texts.some(text => text.element.closest('.top') && !text.element.closest('button, a') && text.top < way.bottom)) say('Look', `The title of ${name(base).split(' ')[0]} stands beside its button, so its distance to the rows hangs on the height of the button. Is it still close to its rows? In the web files it is an h2 below the .top`)
    for (const shape of shapes) if (shape.width > sheet.width * .6 && !shapes.some(other => other !== shape && other.element.contains(shape.element)) && shape.left - sheet.left > beside * 1.4) say('Fix', `${name(shape.element)} stands ${px(shape.left - sheet.left)} px from the side of the sheet, and the button of the bar only ${px(beside)} px. The spaces of two parents add up. Keep one of them`)
  }

  /* 8. Text that breaks inside a word, leaves its shape, runs into other text or is cut off. */
  breaks()
  fits()
  const longest = parseFloat(token('--design-measure')) // in em
  if (longest) for (const element of new Set(texts.map(text => text.element.closest('p, li, blockquote, dd')).filter(Boolean))) {
    const own = texts.filter(text => element.contains(text.element)), widest = Math.max(...own.map(text => text.right)) - Math.min(...own.map(text => text.left)), size = parseFloat(getComputedStyle(element).fontSize)
    if (Math.abs(size - sizes.caption) > .1 && new Set(own.map(text => Math.round(text.bottom))).size > 1 && widest > longest * size + 1) say('Fix', `The lines of ${name(element)} are ${px(widest)} px long. Sentences are at most --design-measure wide, here ${px(longest * size)} px`)
  }

  /* A time axis. What is over cannot be chosen, and an entry is a button only if it opens something this person may do. */
  for (const axis of base.querySelectorAll('.axis')) {
    const at = (element, side) => parseFloat(getComputedStyle(element).getPropertyValue(side)), now = at(axis, '--now'), begun = [...axis.querySelectorAll('.gap')].find(gap => shown(gap) && !gap.disabled && at(gap, '--from') < now - .1 && at(gap, '--to') > now)
    if (begun) say('Fix', `${name(begun)} has begun ${Math.round((now - at(begun, '--from')) * 60)} minutes ago and still starts there, so people can choose time that is over. Start it at now: its --from, its words and what it opens`)
    const other = axis.querySelector('.entry.mine') && [...axis.querySelectorAll('button.entry:not(.mine, :disabled)')].find(shown)
    if (other) say('Look', `${name(other)} can be pressed and is not marked as the person's own. Does it open something that this person can do? If it only shows facts, write it as a div`)
  }

  /* 9. Values, contrast and what can be pressed. */
  const root = getComputedStyle(document.documentElement), measured = Object.values(sizes)
  if (root.getPropertyValue('--design-type-body')) for (const text of texts) {
    if (!role(text.size)) say('Fix', `${name(text.element)} has a text size of its own (${text.size} px). Use a role: ${[...new Set(measured)].join(', ')}`)
    const weights = ['--design-font-weight-regular', '--design-font-weight-strong', '--design-font-weight-bold'].map(name => +root.getPropertyValue(name))
    const quiet = text.weight === 500 && Math.abs(text.size - sizes.caption) < .1 && text.element.closest('h2, h3, h4, h5, h6') // the quiet title of a group
    if (!weights.includes(text.weight) && !quiet) say('Fix', `${name(text.element)} has a weight of its own (${text.weight}). Use ${weights.join(', ')}`)
    else if (text.weight === weights[2] && Math.abs(text.size - sizes.title) > .1) say('Fix', `${name(text.element)} is bold. Only the title is, and what else stands out is strong (${weights[1]})`)
  }
  const spaced = texts.find(text => !text.element.matches('input, textarea, select') && parseFloat(getComputedStyle(text.element).letterSpacing))
  if (spaced) say('Fix', `${name(spaced.element)} has a letter spacing of its own (${getComputedStyle(spaced.element).letterSpacing}). Leave it to the font`)
  const airs = ['body', 'read', 'caption'].map(name => +token(`--design-type-${name}`).match(/\/([\d.]+)/)?.[1]).filter(Boolean), [least, most] = airs.length ? [Math.min(...airs), Math.max(...airs)] : [1.4, 1.6] // the roles for sentences. Without them, the range of the typography chapter
  for (const element of new Set(texts.map(text => text.element))) { // a text of three lines or more
    if (element.closest('h1, h2, h3, h4, h5, h6, button, a, label, .list, .panel, table, .axis, .notice, svg')) continue
    const own = texts.filter(text => text.element === element), lines = [...new Set(own.map(text => Math.round(text.bottom * 2) / 2))].sort((a, b) => a - b), air = lines.length > 2 && (lines.at(-1) - lines[0]) / (lines.length - 1) / own[0].size
    if (air && (air < least - .03 || air > most + .03)) say('Fix', `The lines of ${name(element)} stand ${Math.round(air * 100)}% of their size apart. A text of three lines or more takes ${Math.round(least * 100)} to ${Math.round(most * 100)}%, as in --design-type-body`)
  }
  const steps = [...new Set(texts.map(text => text.size))].sort((a, b) => a - b)
  steps.forEach((size, n) => { if (n && size / steps[n - 1] < 1.1 && !(role(size) && role(steps[n - 1]))) say('Look', `Texts of ${px(steps[n - 1])} and ${px(size)} px look like one size that went wrong. Are they meant to differ?`) })
  for (const text of texts) {
    if (text.element.closest(':disabled, [aria-disabled="true"], [aria-busy="true"]')) continue
    const under = ground(text.element), ratio = contrast(see(text.color, text.element, under).seen, under)
    if (Math.round(ratio * 10) / 10 < (text.size >= 24 ? 3 : 4.5)) say('Fix', `${name(text.element)} has a contrast of ${ratio.toFixed(4)}:1`)
  }
  /* A warning stands out by its color and its symbol, not by larger text. */
  const alert = token('--design-alert') && styled('color: var(--design-alert)').color
  for (const text of texts) {
    const { seen } = ink(text.color), told = text.color === alert || text.element.closest('.error, [role="alert"]')
    if (!told && Math.max(...seen) - Math.min(...seen) < 60 || text.element.closest('button, a, [role="button"], h1, h2, h3, h4, h5, h6, .figure, .amount')) continue
    let place = text.element, around = []
    for (; place !== base && !around.length; around = texts.filter(other => place.contains(other.element) && !text.element.contains(other.element) && other.color !== text.color)) place = place.parentElement
    const size = Math.max(...around.map(other => other.size))
    if (around.length && text.size > size + .5) say(told ? 'Fix' : 'Look', `${name(text.element)} has a color of its own and is larger (${text.size} px) than the text around it (${size} px). ${told ? 'A' : 'Is it a warning? Then the color and a symbol set it apart, because a'} warning keeps the size of the text around it`)
  }
  /* One dark button, and grays of one palette. */
  const action = token('--design-action') && styled('background-color: var(--design-action)').backgroundColor, dark = shapes.filter(({ element, fill }) => fill && element.matches('button, a, [role="button"], input[type="submit"]') && !element.matches('[aria-pressed], [aria-checked], [aria-selected], [aria-current], [role="switch"]') && (action ? getComputedStyle(element).backgroundColor === action : contrast(ink(getComputedStyle(element).backgroundColor).seen, ground(element.parentElement)) > 7))
  if (dark.length > 1) say(action ? 'Fix' : 'Look', `${dark.slice(0, 3).map(shape => name(shape.element)).join(' and ')}${dark.length > 3 ? ` and ${dark.length - 3} more` : ''} are dark buttons. One is, the most likely next step. If more than two are equally likely, none is`)
  const grays = { blue: [], plain: [], warm: [] }, strange = [], spread = seen => Math.max(...seen) - Math.min(...seen), hue = ([r, g, b]) => [r - g, b - g]
  const listed = name => [...web.matchAll(RegExp(`--design-(?:${name}): (#[0-9a-f]{6});`, 'g'))].map(([, color]) => ink(styled(`color: ${color}`).color).seen), tint = name => Math.max(0, ...listed(name).map(spread))
  /* With the tokens, every fill, line, text and symbol in gray has the hue that the palette of its theme has at that lightness. Half of that is what rounding may take. */
  const keys = [...getComputedStyle(document.documentElement)].filter(name => /^--design[-]gray-\d{3}$/.test(name))
  const hues = keys.length >= 2, palettes = new Map(), palette = element => {
    const area = element.closest('[data-design-theme]') ?? document.documentElement
    if (!palettes.has(area)) {
      const styles = getComputedStyle(area)
      palettes.set(area, keys.map(key => styles.getPropertyValue(key).trim()).filter(Boolean).map(color => ink(styled(`color: ${color}`).color).seen).sort((a, b) => a[1] - b[1]))
    }
    return palettes.get(area)
  }
  const strays = (seen, element) => { // whether a gray has another hue than its palette, between two steps in proportion
    const steps = palette(element), n = Math.max(1, steps.findIndex(step => step[1] >= seen[1])), [low, high] = [steps[n - 1], steps[n]], part = (seen[1] - low[1]) / (high[1] - low[1] || 1)
    const wanted = hue(low).map((step, i) => step + (hue(high)[i] - step) * part), slack = Math.max(.6, Math.min(1.5, Math.max(...wanted.map(Math.abs)) / 2))
    return hue(seen).some((step, i) => Math.abs(step - wanted[i]) > slack)
  }
  const deepest = [] // text and buttons near black or white, which may be the color of a brand
  const sort = (color, element, under, what) => {
    const { seen, alpha } = ink(color, under), [r, g, b] = seen, tint = b - (r + g) / 2, most = Math.max(r, g, b), least = Math.min(r, g, b), strong = contrast(seen, under) > 7
    if (!alpha || most - least > 24 || least > 250 || most < 16 || !hues && strong && (most <= 40 || least >= 230)) return // a color, or black and white
    const told = `${what} of ${name(element)} (${[r, g, b].map(Math.round).join(', ')})`
    if (hues) { if (strays(seen, element)) (strong && (most <= 40 || least >= 230) ? deepest : strange).push(told); return }
    const family = tint >= 1 ? 'blue' : tint <= -1 ? 'warm' : Math.abs(tint) < .5 && most - least < .5 ? 'plain' : null
    if (family) grays[family].push(told)
  }
  for (const shape of shapes) if (shape.fill) sort(getComputedStyle(shape.element).backgroundColor, shape.element, ground(shape.element.parentElement), 'the fill')
  for (const text of texts) sort(text.color, text.element, ground(text.element), 'the text')
  for (const element of base.querySelectorAll('*')) if (shown(element) && !element.closest('svg') && (where || !element.closest('dialog, [popover]')) && drawnLine(element)) sort(getComputedStyle(element)[parseFloat(getComputedStyle(element).borderTopWidth) ? 'borderTopColor' : 'borderBottomColor'], element, ground(element.parentElement), 'the line')
  const placed = document.querySelector('body [data-design-gray], head [data-design-gray]'), asked = document.documentElement.dataset.designGray
  if (placed) say('Fix', `${name(placed)} has data-design-gray, which only works on the root. One product has one palette of gray`)
  if (asked !== undefined && !web.includes(`[data-design-gray="${asked}"]`)) say('Fix', `data-design-gray="${asked}" does not exist. "neutral" does, and without the attribute the grays are faintly blue`)
  if (/--design-canvas: #/.test(web)) { // white and black carry no color. As much as the tokens have is let through
    /* The variables themselves, because a page can override one that shows only later, such as the focus ring, what is pressed or the shade behind a sheet. A dialog is asked for its own. */
    const own = getComputedStyle(base), value = name => { const said = own.getPropertyValue(`--design-${name}`).trim(), color = name.startsWith('shadow-') ? said.match(/#[0-9a-f]{3,8}\b|\b[a-z-]+\((?:[^()]|\([^()]*\))*\)/i)?.[0] : said; return color && CSS.supports('color', color) ? styled(`color: ${color}`).color : null }
    const seen = (name, under) => { const color = value(name); return color && ink(color, under).seen }, told = list => list.map(([name, seen]) => `--design-${name} (${seen.map(Math.round).join(', ')})`).join(', ')
    const page = seen('canvas') ?? [255, 255, 255], bright = Math.min(...page) > 230, plain = ([, middle]) => [middle, middle, middle] // a tinted white is told once, not again with every gray on it
    const grounds = { canvas: plain(page), surface: seen('surface', page) ?? page, floating: bright ? plain(seen('floating', page) ?? page) : seen('floating', page) ?? page }, on = base.matches('dialog, [popover]') ? 'floating' : base.closest('[data-design-on]')?.dataset.designOn
    const tinted = ['canvas', ...(bright ? ['floating'] : []), 'on-action'].map(name => [name, seen(name, page)]).filter(([name, seen]) => seen && spread(seen) > tint('on-action|canvas') + .5 && spread(seen) < 60) // more than that is a color someone chose, not a tint
    if (tinted.length) say('Fix', `White and black carry no color, but these variables are tinted: ${told(tinted)}. Leave them as the tokens have them. An area in gray takes --design-surface`)
    const veiled = ['disabled'], other = hues ? [
      ...['fill', 'chosen', 'track', 'title', 'pale', 'symbol', 'filled', 'strong-fill', 'surface', 'text', 'focus', 'action', 'muted', 'control', 'grip', 'shade', 'shade-sharp', 'shadow-floating', 'shadow-grip', ...(bright ? [] : ['floating'])].map(name => [name, grounds.canvas]),
      ...veiled.flatMap(name => [[name, grounds[on] ?? grounds.canvas], [`${name}-on-surface`, grounds.surface], [`${name}-on-floating`, grounds.floating]]),
    ].filter(([name]) => value(name) && !/^rgba?\((0, 0, 0|255, 255, 255)\b/.test(value(name))).map(([name, under]) => [name, seen(name, under)]).filter(([, seen]) => Math.min(...seen) <= 250 && Math.max(...seen) >= 16 && strays(seen, base)) : []
    if (other.length) say('Fix', `Two palettes of gray stand in the variables: ${told(other.slice(0, 3))}${other.length > 3 ? ` and ${other.length - 3} more` : ''} beside the others. All grays of a product are one palette. Override none of them alone. data-design-gray="neutral" on the root makes all of them neutral`)
    const floor = ground(document.querySelector('main') ?? document.body), pale = Math.min(...floor) > 230, deep = Math.max(...floor) < 40
    const areas = ['surface', 'floating'].map(name => ink(styled(`color: var(--design-${name})`).color).seen), area = areas.some(seen => seen.every((part, n) => Math.abs(part - floor[n]) < 1)) // a page may stand on a gray area
    if (!where && !area && (pale || deep) && spread(floor) > tint('canvas') + .5) say('Fix', `The ${pale ? 'white' : 'black'} of the page is tinted (${floor.map(Math.round).join(', ')}). White and black carry no color, only the grays between them may`)
    if (deepest.length) say('Look', `${deepest[0]}${deepest.length > 1 ? ` and ${deepest.length - 1} more` : ''} does not have the hue of the palette. Is that on purpose, such as for a brand?`)
  }
  const beside = new Map(), symbol = styled('width: var(--design-size-symbol)').width || 20
  for (const svg of base.querySelectorAll('svg')) {
    if (!shown(svg) || !where && svg.closest('dialog, [popover]') || svg.closest(':disabled, [aria-disabled="true"]')) continue
    const place = svg.closest('button, a, label, [role="button"], .row'), used = document.getElementById(svg.querySelector('use')?.getAttribute('href')?.slice(1) ?? ''), parts = [...(used ?? svg).querySelectorAll('path, circle, rect, line, polyline, polygon, ellipse')]
    // A drawing that is used from elsewhere takes its color from the svg, unless the symbol sets its own.
    const paints = parts.map(part => { const { stroke, fill } = getComputedStyle(part), own = side => part.closest(`symbol[${side}], symbol [${side}]`); return { stroke: used && !own('stroke') ? getComputedStyle(svg).stroke : stroke === 'none' ? stroke : used ? getComputedStyle(svg).color : stroke, fill: used && !own('fill') ? getComputedStyle(svg).fill : fill === 'none' ? fill : used ? getComputedStyle(svg).color : fill } }).filter(({ stroke, fill }) => stroke !== 'none' || fill !== 'none')
    const paint = paints[0], label = svg.ariaLabel || place?.ariaLabel || '', words = place?.innerText?.trim()
    if (/sparkle|magic|wand/i.test([svg.id, svg.getAttribute('class'), svg.dataset.icon, used?.id].join(' '))) say('Fix', `${name(place ?? svg)} has a sparkle or a wand. Name what it does, and leave the symbol out`)
    if (!paint) continue
    const color = paint.fill === 'none' ? paint.stroke : paint.fill, under = ground(svg), ratio = contrast(see(color, svg, under).seen, under)
    if (Math.round(ratio * 10) / 10 < 3 && svg.getBoundingClientRect().height <= symbol * 2) say('Fix', `The symbol in ${name(place ?? svg)} has a contrast of ${ratio.toFixed(4)}:1. ${!words || label ? 'It needs 3:1' : 'No symbol is fainter than --design-control, which has 3:1'}`)
    if (svg.getBoundingClientRect().height <= symbol * 2) for (const { stroke, fill } of paints) for (const [side, color] of [['stroke', stroke], ['fill', fill]]) if (CSS.supports('color', color)) sort(color, place ?? svg, under, `the ${side} of the symbol`)
    if (!words || !place || svg.getBoundingClientRect().height > symbol * 2 || svg.closest('.main, [aria-pressed="true"], [aria-current="true"], .icon')) continue
    const text = texts.find(text => place.contains(text.element))
    if (text && contrast(ink(color).seen, ink(text.color).seen) < 1.1) say('Look', `The symbol in ${name(place)} is as strong as its text. Is the word read first? If not, use --design-control for a filled symbol and --design-muted for a stroke`)
    const group = place.parentElement; beside.set(group, [...(beside.get(group) ?? []), { place, line: paints.every(({ fill }) => fill === 'none') }])
  }
  const mixed = Object.values(grays).filter(list => list.length).sort((a, b) => a.length - b.length)
  if (strange.length) say('Fix', `Two palettes of gray stand on one screen: ${strange[0]}${strange.length > 1 ? ` and ${strange.length - 1} more` : ''} beside the palette of the page. All grays of a product are one palette, so take each from the tokens`)
  if (mixed.length > 1) say('Fix', `Two palettes of gray stand on one screen: ${mixed[0][0]} beside ${mixed.at(-1)[0]}. All grays of a product are one palette, so take each from the tokens`)
  for (const [group, list] of beside) if (new Set(list.map(item => item.line)).size > 1) say('Look', `${name(group).split(' ')[0]} has filled symbols and strokes. Only marks without an area, such as a cross or an arrow, stay strokes`)
  for (const element of base.querySelectorAll('*')) { // a shadow is for what lies over other content
    const { boxShadow, position } = getComputedStyle(element)
    if (boxShadow === 'none' || element.matches(`${floating}, .notice, input`) || ['fixed', 'absolute', 'sticky'].includes(position) || !shown(element)) continue
    if (/ \d+px (?!0px)[\d.]+px [\d.-]+px(?! inset)/.test(boxShadow)) say('Look', `${name(element)} has a shadow and does not float. Does it lie over other content, or can people move it? If not, space, a line or a fill divides it from the rest`)
  }
  for (const { element, fill, line } of shapes) { // an edge that alone says where to press or type
    if (fill || !line || !element.matches('button, input, select, textarea') || element.closest(':disabled')) continue
    const style = getComputedStyle(element), under = ground(element.parentElement), edge = parseFloat(style.borderTopWidth) ? style.borderTopColor : style.boxShadow.match(/^[a-z]+\([^)]*\)/)?.[0], ratio = edge && contrast(see(edge, element, under).seen, under)
    if (Math.round(ratio * 10) / 10 < 3) say('Fix', `The edge of ${name(element)} has a contrast of ${ratio.toFixed(4)}:1 and is all that shows it. It needs 3:1`)
  }
  for (const element of base.querySelectorAll('button, a[href], input, select, textarea, [role="button"]')) {
    if (!shown(element) || element.closest('p, li p') || !where && element.closest('dialog, [popover]')) continue
    const target = element.closest('label') ?? element, middle = () => { const box = target.getBoundingClientRect(); return [box.left + box.width / 2, box.top + box.height / 2] }
    if (middle()[1] < 0 || middle()[1] > innerHeight) target.scrollIntoView({ block: 'center', behavior: 'instant' })
    let [x, y] = middle()
    const hits = (dx, dy) => { const top = document.elementFromPoint(x + dx, y + dy); return !top || target.contains(top) }
    const small = () => !hits(-11, 0) || !hits(11, 0) || !hits(0, -11) || !hits(0, 11)
    if (small()) { target.scrollIntoView({ block: 'center', behavior: 'instant' }); [x, y] = middle() } // a bar may cover a part of it
    if (nameless(element)) say('Fix', `${name(element)} has no name for people who cannot see it`)
    if (!hits(0, 0)) continue // something else is in front of it
    if (small()) say('Fix', `${name(element)} can only be pressed on less than 24 x 24 px`)
  }

  if (!where) { // what people set for themselves, and the order a screen reader follows
    if (!document.documentElement.lang) say('Fix', 'The page does not say its language. Set lang on html')
    if (/user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0+)?\s*(,|$)/i.test(document.querySelector('meta[name="viewport"]')?.content ?? '')) say('Fix', 'The page forbids zoom. People have to be able to enlarge it')
    for (const element of base.querySelectorAll('[tabindex]')) if (element.tabIndex > 0) say('Fix', `${name(element)} has a tabindex above 0. Change the order in the code instead`)
    const ranks = [...base.querySelectorAll('h1, h2, h3, h4, h5, h6')].filter(title => title.checkVisibility() && !title.closest('dialog, [popover]'))
    ranks.forEach((title, n) => { const above = ranks[n - 1]; if (+title.localName[1] > (above ? +above.localName[1] : 1) + 1) say('Fix', `${name(title)} ${above ? `follows an ${above.localName}` : 'is the first title'}, so a level is missing for people who go from title to title`) })
  }

  /* 10. What shows where to press and where to type. */
  const drawnBy = element => [null, '::before', '::after'].some(part => { // a fill, an edge, a line or a picture of its own
    const style = getComputedStyle(element, part), under = ground(element.parentElement)
    if (part && (style.content === 'none' || style.display === 'none' || +style.opacity === 0)) return false
    return style.backgroundImage !== 'none' || style.maskImage !== 'none' || style.boxShadow !== 'none' || contrast(ink(style.backgroundColor, under).seen, under) > 1.03 || part && !/^(""|normal)$/.test(style.content) || ['Top', 'Right', 'Bottom', 'Left'].some(side => parseFloat(style[`border${side}Width`]) && style[`border${side}Style`] !== 'none' && ink(style[`border${side}Color`]).alpha > 0)
  })
  const lined = element => { // an edge all around it
    const style = getComputedStyle(element), sides = ['Top', 'Right', 'Bottom', 'Left'].filter(side => parseFloat(style[`border${side}Width`]) && style[`border${side}Style`] !== 'none' && ink(style[`border${side}Color`]).alpha > 0)
    return sides.length === 4 || /\b0px 0px 0px [\d.]+px/.test(style.boxShadow)
  }
  const gray = color => { const [red, green, blue] = read(color); return Math.max(red, green, blue) - Math.min(red, green, blue) < 20 } // a lighter or darker gray ranks a text and does not say that it can be pressed
  for (const element of base.querySelectorAll('button, [role="button"]')) { // the word of a button that looks like any other word
    if (!shown(element) || !where && element.closest('dialog, [popover]') || element.disabled || [...element.parentElement.children].some(other => other !== element && other.matches('button')) || element.closest('h1, h2, h3, h4, h5, h6, li, .list, .panel, .days, .axis, .segmented, [popover], table, [role="tablist"], [role="menu"]') || element.matches('[aria-pressed], [aria-checked], [aria-selected], [aria-current]') || element.querySelector('svg, img, canvas, video, input')) continue
    const own = texts.filter(text => element.contains(text.element)), twin = own.length && texts.find(text => !text.element.closest('button, a, [role="button"], h1, h2, h3, h4, h5, h6') && (text.color === own[0].color || gray(text.color) && gray(own[0].color)) && text.weight === own[0].weight && Math.abs(text.size - own[0].size) < .5)
    if (twin && ![element, ...element.querySelectorAll('*')].some(part => drawnBy(part) || getComputedStyle(part).textDecorationLine !== 'none')) say('Fix', `${name(element)} can be pressed and looks like ${name(twin.element)}, which cannot. Nothing says that it is a button: give it a fill or an edge`)
  }
  const blank = new Map()
  for (const element of base.querySelectorAll('button, [role="button"], a[href]')) {
    if (!shown(element) || !where && element.closest('dialog, [popover]') || element.disabled || texts.some(text => element.contains(text.element)) || element.querySelector('svg, img, canvas, video, input') || nameless(element)) continue
    if (['::before', '::after'].some(part => { const style = getComputedStyle(element, part); return !/^(none|normal|"")$/.test(style.content) || style.content === '""' && (style.backgroundImage !== 'none' || style.maskImage !== 'none') }) || getComputedStyle(element).backgroundImage !== 'none') continue
    blank.set(element.className, [...(blank.get(element.className) ?? []), element])
  }
  for (const [, [first, ...more]] of blank) say('Look', `${name(first)}${more.length ? ` and ${more.length} more like it` : ''} can be pressed but shows no word or symbol. Is it clear what pressing does?`)
  const typed = [...base.querySelectorAll('input:not([type="checkbox"], [type="radio"], [type="range"], [type="color"], [type="hidden"], [type="file"], [type="submit"], [type="button"], [type="reset"], [type="image"]), textarea')].filter(field => shown(field) && (where || !field.closest('dialog, [popover]')))
  for (const field of typed) {
    if (field.disabled || field.readOnly) continue
    const at = field.getBoundingClientRect(), named = texts.some(text => text.element !== field && !text.element.closest('.error, [role="alert"]') && ([...field.labels ?? []].some(label => label.contains(text.element)) || (field.getAttribute('aria-labelledby') ?? '').split(/\s+/).some(id => id && document.getElementById(id)?.contains(text.element)) || !text.element.closest('h1, h2, h3, h4, h5, h6, label') && text.bottom <= at.top + 1 && at.top - text.bottom < 24 && Math.abs(text.left - at.left) < 24))
    if (typed.length > 1 && !named && !field.closest('search, [role="search"], .search, .amount, .write, table') && field.type !== 'search' && field.role !== 'searchbox') say('Fix', `${name(field)}${field.placeholder ? ` shows its name only as the example "${field.placeholder.slice(0, 24)}", which goes away with the first letter` : ' shows no name'}. A field has its name above it`)
    const mine = text => text.element === field || [...field.labels ?? []].some(label => label.contains(text.element)) || text.element.closest('.error, [role="alert"]'), words = field.value || field.placeholder || /^(date|time|month|week|datetime-local)$/.test(field.type)
    let box = field, edge = false, row = field, around = false // everything around the field that holds nothing but the field and its name
    for (; box && box !== base && texts.every(text => !box.contains(text.element) || mine(text)) && box.querySelectorAll('button, input, select, textarea, a').length < 2; box = box.parentElement) { row = box; edge ||= drawnBy(box); around ||= lined(box) }
    if (field.closest('.panel, .list') && !drawnBy(field)) { say('Fix', `${name(field)} takes text in a row and has no fill of its own, so it looks like a value to read. A field has a fill, also when it holds a text`); continue }
    if (around && field.ariaInvalid !== 'true' && !matchMedia('(prefers-contrast: more), (forced-colors: active)').matches) say('Look', `${name(field)} has a line around it. A field is a soft fill, and a line comes only with an error or with more contrast`)
    if (field.closest('.panel')) say('Look', `${name(field)} is a fill on the fill of its group, so its place is hard to see. What people type stands in .fields, on the ground`)
    if (edge) continue
    const place = row.getBoundingClientRect(), twin = [...row.parentElement.children].find(other => other !== row && shown(other) && !other.matches('h1, h2, h3, h4, h5, h6, p, .error, [role="alert"], .top') && !other.querySelector('button, input, select, textarea, a') && !other.matches('button, a') && Math.abs(other.getBoundingClientRect().width - place.width) < 2 && texts.some(text => other.contains(text.element)))
    const like = twin ? `the row ${name(twin)}, which nobody can change` : ''
    if (!words) say('Fix', `${name(field)} is empty and has no fill and no example, so nothing shows where to type${twin ? `. It looks like ${like}` : ''}`)
    else if (twin) say('Look', `${name(field)} has no fill of its own and stands beside ${like}. Can people tell which one takes text?`)
  }

  const still = document.createElement('style'); still.textContent = '*, *::before, *::after { transition: none !important; animation: none !important }'; document.head.append(still)
  const drawn = element => [element, ...element.querySelectorAll('*'), ...(element.matches('input') && element.nextElementSibling ? [element.nextElementSibling] : [])].flatMap(e => [null, '::before', '::after'].map(part => { const s = getComputedStyle(e, part); return [s.backgroundColor, s.color, s.borderColor, s.boxShadow, s.opacity, s.visibility, s.display, s.scale, s.transform, s.translate, s.backgroundImage, s.backgroundPosition, s.content, s.fill, s.stroke, s.fontWeight].join() })).join()
  for (const element of base.querySelectorAll('[aria-pressed], [aria-checked], input[type="checkbox"], input[type="radio"]')) {
    if (!shown(element) || !where && element.closest('dialog, [popover]') || element.localName === 'input' && getComputedStyle(element).appearance !== 'none') continue
    const before = drawn(element), state = ['aria-pressed', 'aria-checked'].find(state => element.hasAttribute(state)), turn = () => state && element.localName !== 'input' ? element.setAttribute(state, element.getAttribute(state) !== 'true') : element.checked = !element.checked
    turn(); const after = drawn(element); turn()
    if (before !== after) continue
    if (location.protocol !== 'file:') { say('Look', `${name(element)} looks the same with ${state ?? 'checked'} on and off. Does something else show it?`); continue }
    const box = element.getBoundingClientRect(), now = () => element.isConnected ? element : document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2)?.closest(element.localName)
    const press = async () => { now()?.click(); await new Promise(done => setTimeout(done, 200)) } // the page may draw the state in its own way
    await press(); if (now() && drawn(now()) === before) say('Fix', `${name(element)} looks the same on and off`)
    await press()
  }
  still.remove(); probe.remove()

  /* 11. What the page's own CSS says: values that belong in a variable, and names that mean nothing. */
  const own = [], all = [], given = [], files = new CSSStyleSheet(), open = (list, into) => { for (const rule of list) { if (rule.cssRules?.length) open(rule.cssRules, into); if (rule.selectorText) { const text = `${rule.selectorText} { ${rule.style.cssText} }`; into.forEach(list => list.push(text)) } } }
  files.replaceSync(web); open(files.cssRules, [given])
  for (const sheet of document.styleSheets) { try { open(sheet.cssRules, /(tokens|controls)\.css$/.test(sheet.href ?? '') ? [all] : [all, own]) } catch { say('Look', 'A style sheet from another address could not be read') } }
  for (const element of base.querySelectorAll('[style]')) { const text = `${name(element)} { ${element.getAttribute('style')} }`; all.push(text); own.push(text) }
  const css = all.join('\n'), script = [...document.scripts].map(s => s.textContent).join('\n')
  if (root.getPropertyValue('--design-type-body')) for (const text of own.filter(text => !given.includes(text))) for (const [what, pattern] of [['a color', /(?<!-)\b(rgba?|hsla?)\([\d. ,%/]+\)|#[0-9a-f]{3,8}\b/i], ['a text size', /font-size: *(?!1em)[^; ][^;]*|font: *[^;]*\d(px|rem|em)[^;]*/], ['letter spacing', /letter-spacing\b/], ['a corner', /radius:[^;]*[1-9]\d*px/], ['a font', /font-family: *(?!var\(|inherit|[^;]*mono)[^;\s][^;]*/i], ['a distance', /(?<![\w-])(margin|padding|(row-|column-)?gap)(-[a-z-]+)?: *[^;]*(?<![\d.])([2-9]|\d{2,}|\d*\.\d+)(\.\d+)?(px|rem)\b[^;]*/]]) {
    const typed = text.replace(/--design-[\w-]+:[^;]*;/g, '').match(pattern) // a variable of this guide may hold a value
    if (typed) say('Fix', `${text.split(' {')[0].slice(0, 60)} types ${what} (${typed[0].slice(0, 40)}). ${what === 'letter spacing' ? 'Leave it to the font' : 'Use a variable'}`)
  }
  for (const [, variable] of css.matchAll(/var\((--design-[\w-]+)/g)) if (!root.getPropertyValue(variable)) say('Fix', `${variable} does not exist, so everything that uses it is dropped`)
  for (const element of base.querySelectorAll('[class]')) for (const c of element.classList) if (!['refocus', 'away'].includes(c) && !css.includes(`.${CSS.escape(c)}`) && !script.includes(`.${c}`)) say('Look', `The class "${c}" has no rule`)

  if (!where && matchMedia('(prefers-color-scheme: dark)').matches && light(ground(document.querySelector('main') ?? document.body)) > .4) say('Fix', 'The page stays light in the dark theme')
  scrollTo({ top: 0, behavior: 'instant' })
  const hex = color => `#${ink(color).seen.map(value => Math.round(value).toString(16).padStart(2, '0')).join('')}`, half = number => Math.round(number * 2) / 2, box = item => `${half(item.left)},${half(item.top)} ${half(item.right - item.left)}x${half(item.bottom - item.top)}`
  const values = [...shapes.map(item => `${name(item.element)}  ${box(item)}  fill ${item.fill ? hex(getComputedStyle(item.element).backgroundColor) : 'none'}, corner ${half(item.round)}`), ...texts.map(item => `  ${name(item.element)}  ${box(item)}  ${item.size}/${item.weight} ${hex(item.color)}`)]
  const told = new Set(shapes.map(item => item.element)) // and what is neither a fill nor a text: symbols, pictures, lines and shadows
  for (const element of base.querySelectorAll('*')) {
    if (element.closest('svg') !== null && element.localName !== 'svg' || !shown(element)) continue
    const style = getComputedStyle(element), sides = ['Top', 'Right', 'Bottom', 'Left'].filter(side => parseFloat(style[`border${side}Width`]) && style[`border${side}Style`] !== 'none').map(side => `${side.toLowerCase()} ${style[`border${side}Width`]} ${hex(style[`border${side}Color`])}`)
    const more = [...(/^(svg|img|video|canvas)$/.test(element.localName) ? [`color ${hex(style.color)}`] : []), ...(told.has(element) && !sides.length ? [] : sides), ...(style.boxShadow === 'none' ? [] : [`shadow ${style.boxShadow}`]), ...(style.backgroundImage === 'none' ? [] : [`drawn ${style.backgroundImage.slice(0, 120)}`])]
    if (more.length) values.push(`    ${name(element)}  ${box(element.getBoundingClientRect())}  ${more.join(', ')}`)
  }
  /* What makes a screen hard to use although every distance is right. */
  if (!large) {
    const hour = /\d{1,2}(:\d\d|시(?!간))/, plain = text => text.trim().replace(/\s+/g, ' ')
    for (const title of base.querySelectorAll('h1, h2, h3')) {
      if (!shown(title) || !where && title.closest('dialog, [popover]')) continue
      const own = plain(title.innerText), other = own.length > 2 && texts.find(text => !title.contains(text.element) && !text.element.closest('h1, h2, h3, nav, .top, button, a, label') && plain(text.element.innerText) === own)
      if (other) say('Look', `The title "${own.slice(0, 40)}" stands on the screen a second time, in ${name(other.element)}. Say it once`)
    }
    for (const list of base.querySelectorAll('.list, .panel, ul, ol')) { // times in the middle of a line, each at another place
      const at = [...list.children].filter(shown).map(row => {
        for (const text of texts) if (row.contains(text.element) && hour.test(text.words)) for (const node of text.element.childNodes) {
          const found = node.nodeType === 3 && !/[.!?。]\s*$/.test(node.data) && !text.element.closest('.read') && node.data.match(hour) // a sentence may name a time anywhere
          if (found) { range.setStart(node, found.index); range.setEnd(node, found.index + found[0].length); return { left: range.getBoundingClientRect().left, inside: node.data.slice(0, found.index).trim().length > 0, dots: (node.data.match(/ · /g) ?? []).length } }
        }
      }).filter(Boolean), lefts = at.map(item => item.left)
      if (at.length > 2 && (at.some(item => item.inside) && Math.max(...lefts) - Math.min(...lefts) > 8 || at.filter(item => item.dots > 1).length > 2)) say('Look', `The rows of ${name(list).split(' "')[0]} hold their times inside a line of text, so one fact stands at another place in each row. Give the fact people compare a span at the end of the row, or a column of its own`)
    }
    if (room > 350) for (const element of new Set(texts.map(text => text.element))) {
      const own = texts.filter(text => text.element === element), low = Math.max(...own.map(text => text.bottom)), last = own.filter(text => low - text.bottom < 2), above = own.filter(text => low - text.bottom >= 2)
      const width = list => Math.max(...list.map(text => text.right)) - Math.min(...list.map(text => text.left))
      if (above.length && !element.closest('table, p, figcaption') && width(last) < last[0].size * 3.2 && width(above) > width(last) * 4) say('Look', `The last line of ${name(element)} holds only a word or two. text-wrap: balance or fewer words keep them together`)
    }
    for (const group of new Set([...base.querySelectorAll('button[aria-pressed]')].filter(shown).map(button => button.parentElement))) {
      const times = [...group.children].filter(child => child.matches('button')), root = where ? base : group.closest('main') ?? base
      if (times.length > 2 && times.length < 7 && times.every(time => /^(오전 |오후 )?\d{1,2}(:\d\d|시)( ?\d{1,2}분)?( ?[ap]m)?$/i.test(plain(time.innerText)) && !time.disabled) && !root.querySelector('input[type="time"], input[type="datetime-local"], select')) say('Look', `${name(group).split(' "')[0]} offers ${times.length} times and no other. If people decide the time themselves, add a field of type="time" and keep these as shortcuts`)
    }
  }
  return { cursor, values, outline: outline.map(({ rank, look, words }) => ({ rank, look, words })), found }
}

/* Text at twice its size, as people set it in the browser. What is typed in px stays. */
const enlarge = () => {
  const texts = [...document.querySelectorAll('body *')].filter(element => shown(element) && !element.closest('svg') && [...element.childNodes].some(node => node.nodeType === 3 && node.data.trim())), size = element => parseFloat(getComputedStyle(element).fontSize), before = texts.map(size)
  document.documentElement.style.fontSize = '200%'
  const stuck = texts.filter((element, n) => element.isConnected && size(element) < before[n] * 1.5)
  return stuck.length ? [{ kind: 'Fix', text: `${name(stuck[0])}${stuck.length > 1 ? ` and ${stuck.length - 1} more` : ''} keeps its size when people enlarge text in the browser. Use a role, or rem` }] : []
}

/* Presses one control after another until a dialog or a menu opens that was not seen yet. What nothing opens is shown as it is. */
const openNext = async seen => {
  const wait = time => new Promise(done => setTimeout(done, time)), dialogs = [...document.querySelectorAll('dialog, [popover]')]
  const opened = element => element.open || element.matches(':popover-open'), close = element => element.localName === 'dialog' ? element.close() : element.hidePopover()
  dialogs.forEach((dialog, n) => { dialog.id ||= `${dialog.localName === 'dialog' ? 'dialog' : 'menu'}-${n}` })
  const left = () => dialogs.filter(dialog => !seen.includes(dialog.id)), marked = '[aria-haspopup]:not([aria-haspopup="false"]), [commandfor], [popovertarget]', tried = window.tried ??= new WeakSet()
  for (const dialog of dialogs) if (opened(dialog)) close(dialog)
  if (!left().length) return
  // A page from a server is pressed only where it says that a dialog opens, because other buttons may change something there.
  for (const control of [...document.querySelectorAll(marked), ...(location.protocol === 'file:' ? document.querySelectorAll('button, [role="button"]') : [])]) {
    if (tried.has(control) || !control.isConnected || control.disabled || control.closest('dialog, [popover]') || !control.checkVisibility()) continue
    tried.add(control); control.click(); await wait(60)
    const open = dialogs.find(opened)
    if (open && !seen.includes(open.id)) { document.activeElement?.blur(); return open.id }
    for (const dialog of dialogs) if (opened(dialog)) close(dialog)
  }
  const [next] = left(); (window.forced ??= []).push(next.id)
  if (next.localName === 'dialog') next.showModal()
  else { const around = next.parentElement.closest('dialog'); if (around && !around.open) around.showModal(); next.showPopover({ source: document.querySelector(`[popovertarget="${CSS.escape(next.id)}"]`) ?? undefined }) }
  for (const line of next.querySelectorAll('p:empty:not(.error)')) line.style.display = 'none' // a script would have filled it, so its empty line says nothing about the distances
  document.activeElement?.blur()
  return next.id
}

/* Uses the page: presses what can be pressed, first with empty fields and then with filled ones, and watches what people see of it. Nothing leaves the page, see `shut` below. */
const use = async (time, again) => {
  const found = [], say = (kind, text) => { if (!found.some(item => item.text === text)) found.push({ kind, text }) }, wait = time => new Promise(done => setTimeout(done, time)), kept = new Set()
  let until = performance.now() + time
  const listeners = window.checkListeners, short = text => `"${text.length > 60 ? `${text.slice(0, 60)}…` : text}"`
  document.querySelectorAll('dialog, [popover]').forEach((dialog, n) => { dialog.id ||= `${dialog.localName === 'dialog' ? 'dialog' : 'menu'}-${n}` })
  const opened = new Set(), presses = [], bare = new Set()
  let away = 0, last = 'the page opened'

  /* What would leave the page, or stop it, only counts as an answer. */
  const answer = value => () => { away++; return value }
  Object.assign(window, { alert: answer(), confirm: answer(true), prompt: answer('Test'), print: answer(), open: answer(null) })
  for (const [owner, names, value] of [[navigator, ['sendBeacon', 'vibrate'], true], [navigator, ['share'], Promise.resolve()], [navigator.clipboard ?? {}, ['write', 'writeText'], Promise.resolve()], [history, ['back', 'forward', 'go']], [HTMLAnchorElement.prototype, ['click']]]) for (const name of names) try { Object.defineProperty(owner, name, { value: answer(value), configurable: true }) } catch {}
  for (const name of ['WebSocket', 'EventSource', 'Worker', 'SharedWorker', 'RTCPeerConnection']) window[name] = class extends EventTarget { constructor() { super(); setTimeout(() => { this.dispatchEvent(new Event('error')); this.onerror?.(new Event('error')) }) } close() {} send() {} postMessage() {} terminate() {} }
  navigation.addEventListener('navigate', event => { if (!event.destination.sameDocument) { away++; if (event.cancelable) event.preventDefault() } })
  addEventListener('invalid', () => away++, true) // the browser says so in a bubble of its own
  const broke = reason => { const text = `${reason?.message ?? reason}`; if (!/fetch|network|load failed/i.test(text)) say('Fix', `${last[0].toUpperCase()}${last.slice(1)} breaks the page: ${text.slice(0, 120)}`) }
  addEventListener('error', event => { if (event.message) broke(event.message) }); addEventListener('unhandledrejection', event => broke(event.reason))

  /* Sentences the page writes for people, and whether they arrive. */
  const loud = ['[role="alert"]', '[aria-live="assertive"]', '.error', ...[...document.querySelectorAll('[aria-errormessage]')].map(field => `#${CSS.escape(field.getAttribute('aria-errormessage'))}`)].join(), quiet = '[role="status"], [aria-live="polite"], output', said = new Map(), judged = new Map()
  const words = element => (element.textContent ?? '').trim().replace(/\s+/g, ' ')
  new MutationObserver(list => { for (const { target } of list) { const element = (target.nodeType === 1 ? target : target.parentElement)?.closest(`${loud}, ${quiet}`); if (element) words(element) ? said.set(element, last) : said.delete(element) } }).observe(document.body, { childList: true, characterData: true, subtree: true })
  const range = document.createRange()
  const arrives = element => { // how a sentence reaches people
    if (!element.isConnected) return 'gone'
    if (element.closest('dialog:not([open])')) return 'closed'
    if (!element.checkVisibility()) return 'none'
    const own = element.getBoundingClientRect()
    if (element.checkVisibility({ visibilityProperty: true }) && own.width <= 2 && own.height <= 2 && getComputedStyle(element).position === 'absolute') return 'spoken'
    range.selectNodeContents(element)
    let { left, right, top, bottom } = range.getBoundingClientRect()
    for (let e = element; e && e !== document.body; e = e.parentElement) { const style = getComputedStyle(e), box = e.getBoundingClientRect(); if (style.overflowX !== 'visible') { left = Math.max(left, box.left); right = Math.min(right, box.right) } if (style.overflowY !== 'visible') { top = Math.max(top, box.top); bottom = Math.min(bottom, box.bottom) } }
    if (!element.checkVisibility({ opacityProperty: true, visibilityProperty: true }) || right - left < 4 || bottom - top < 6) return 'hidden'
    const modal = [...document.querySelectorAll('dialog:modal')].at(-1)
    if (modal && !modal.contains(element) && !element.closest(':popover-open')) return 'behind'
    const over = hides(element, { left, right, top, bottom })
    return over ? over === true ? 'outside' : 'covered' : 'shown'
  }
  const hides = (element, { left, right, top, bottom }) => { // what lies on the middle of it, or true outside the window
    const x = (left + right) / 2, y = (top + bottom) / 2
    if (bottom <= 0 || top >= innerHeight) return true
    const solid = document.createElement('style'); solid.textContent = '* { pointer-events: auto !important }'; document.head.append(solid) // a bar lets presses through beside its button and still hides what lies below
    const over = x > 0 && x < innerWidth && document.elementFromPoint(x, Math.min(Math.max(y, 1), innerHeight - 1)); solid.remove()
    const front = over && !element.contains(over) && !over.contains(element) && pinned(over)
    if (front && !front.contains(element) && (over !== front || !clear(front) || Math.min(y - front.getBoundingClientRect().top, front.getBoundingClientRect().bottom - y) > (bottom - top) * .7)) return front
    return y <= 0 || y >= innerHeight
  }
  const listen = async () => {
    for (const [element, by] of [...said]) {
      said.delete(element)
      const text = words(element)
      let way = arrives(element)
      for (let n = 0; n < 9 && !/^(shown|spoken|gone)$/.test(way) && words(element) === text; n++) { await wait(100); way = arrives(element) }
      if (!text || words(element) !== text || way === 'gone') continue
      const elsewhere = [...document.querySelectorAll('body *')].some(other => !element.contains(other) && !other.contains(element) && !other.children.length && words(other) === text && arrives(other) === 'shown')
      const alarm = element.matches(loud), who = name(element).split(' "')[0], what = `After ${by} the page writes ${short(text)} in ${who}`
      judged.set(element, way)
      if (elsewhere || way === 'shown' || found.some(item => item.text.startsWith(`After ${by} `) && item.text.includes('in sight says what happened'))) continue
      if (way === 'hidden') say(alarm ? 'Fix' : 'Look', `${what}, but it stays invisible (${Math.round(element.getBoundingClientRect().height)} px high, ${getComputedStyle(element).visibility}, opacity ${getComputedStyle(element).opacity})`)
      else if (alarm) say('Look', `${what}, ${{ none: 'which is not displayed', closed: 'which is in a closed dialog', behind: 'which is behind the open dialog', outside: 'which is outside the window', covered: 'which lies behind what stays in place', spoken: 'which only a screen reader gets' }[way]}. Do people learn of it?`)
    }
  }

  /* What people see, as text, to tell whether anything changed. */
  const sight = () => [scrollX, scrollY, location.href, document.title, away, document.querySelectorAll('dialog[open], :popover-open').length, ...[...document.body.querySelectorAll('*')].filter(e => (!e.closest('svg') || e.localName === 'svg' || e.localName === 'use') && e.checkVisibility({ opacityProperty: true, visibilityProperty: true })).map(e => {
    const box = e.getBoundingClientRect()
    return [box.x, box.y, box.width, box.height].map(Math.round).join() + (e.scrollTop | 0) + (e.value ?? '') + (e.checked ?? '') + (e.getAttribute('href') ?? '') + [...e.childNodes].filter(node => node.nodeType === 3).map(node => node.data).join('') + [null, '::before', '::after'].map(part => { const s = getComputedStyle(e, part); return [s.content, s.backgroundColor, s.color, s.borderColor, s.boxShadow, s.opacity, s.scale, s.translate, s.transform, s.fill, s.stroke, s.fontWeight, s.outlineStyle, s.backgroundImage].join() }).join()
  })].join('\n')
  /* Every text and where it stands, to tell what a press brought, covered or moved. */
  const lay = () => {
    const root = top(), found = [], walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    for (let node; node = walker.nextNode();) {
      const element = node.parentElement, text = node.data.trim().replace(/\s+/g, ' ')
      if (!text || element.closest('script, style, svg, select, textarea') || !shown(element)) continue
      range.selectNodeContents(node); const box = range.getBoundingClientRect()
      if (box.width > 2 && box.height > 2) found.push({ element, text, box })
    }
    const lists = new Map([...document.querySelectorAll('.list, .panel, ul, ol, tbody')].filter(list => shown(list) && !list.closest('.axis')).map(list => { const from = list.getBoundingClientRect().top; return [path(list), { rows: [...list.children].filter(shown).map(row => { const { top, height } = row.getBoundingClientRect(); return { row, text: words(row), top: top - from, height, parts: row.querySelectorAll('button, a, input, select, textarea').length } }) }] }))
    return { root, texts: found, lists }
  }
  const clear = element => /^(rgba\(.*, 0\)|.*\/ 0\))$/.test(getComputedStyle(element).backgroundColor)
  const pinned = element => { for (let e = element; e && e !== document.body; e = e.parentElement) if (/fixed|sticky/.test(getComputedStyle(e).position)) return e }
  const compare = (before, folds, pressed) => { // pressed: the button itself or something beside it answers
    const after = lay(), old = new Set(before.texts.map(item => item.text)), fresh = after.texts.filter(item => !old.has(item.text)), what = `After ${last}`
    for (const { element, text, box } of fresh) { // words that came up and do not fit where they stand
      const ink = box.height * .2; let shape = element; while (shape && shape !== document.body && clear(shape) && getComputedStyle(shape).boxShadow === 'none') { if (/auto|scroll|hidden|clip/.test(getComputedStyle(shape).overflow)) { shape = null; break } shape = shape.parentElement }
      if (!shape || shape === document.body || getComputedStyle(shape).overflow !== 'visible' || shape.closest('.axis')) continue
      const edge = shape.getBoundingClientRect(), out = Math.max(box.right - edge.right, edge.left - box.left, box.bottom - ink - edge.bottom, edge.top - box.top - ink)
      if (out > 1) say('Fix', `${what} ${short(text)} runs ${Math.round(out)} px out of ${name(shape).split(' "')[0]}. It has to grow with its words, or the words get shorter`)
    }
    if (after.root === document.body) { // what the press brought lies behind a notice or a bar
      const known = new Set([...before.lists.values()].flatMap(({ rows }) => rows.map(row => row.text))), changed = [...after.lists.values()].flatMap(({ rows }) => rows).filter(({ text, row }) => text && !known.has(text) && before.lists.size && !fresh.some(item => row.contains(item.element))).map(({ row, text }) => ({ element: row, text, box: row.getBoundingClientRect() })) // a row that the press changed or brought from elsewhere counts, although each of its words was there before
      const covers = new Map(), missed = []
      for (const { element, text, box } of [...fresh, ...changed]) {
        if (pinned(element)) continue
        const front = hides(element, box)
        if (front) missed.push(text)
        if (front && front !== true) covers.set(front, [...(covers.get(front) ?? []), text])
      }
      if (missed.length && missed.length === fresh.length + changed.length && !pressed) { say('Fix', `${what} ${missed.slice(0, 2).map(text => text.replace(/\s+/g, ' ')).map(short).join(' and ')} come${missed.length > 1 ? '' : 's'} up ${covers.size ? `behind ${name([...covers.keys()][0]).split(' "')[0]}` : 'outside the window'}, and nothing in sight says what happened. Show the answer where people pressed, or scroll to it`); covers.clear() }
      for (const [front, list] of covers) say('Look', `${what} ${list.slice(0, 2).map(short).join(' and ')} come${list.length > 1 ? '' : 's'} up behind ${name(front).split(' "')[0]}. Do people see what the press did? Show it where they pressed, or scroll it into sight`)
    }
    if (after.root === before.root) for (const [path, { rows }] of after.lists) { // a row that has nothing to do with the press keeps its place
      const was = before.lists.get(path)?.rows
      if (folds || !was || was.length !== rows.length || rows.length < 2) continue
      const grown = rows.findIndex((row, n) => Math.abs(row.height - was[n].height) > 1), moved = rows.findIndex((row, n) => row.text === was[n].text && Math.abs(row.top - was[n].top) > 1)
      if (grown < 0 || moved < 0 || rows.some((row, n) => row.parts > was[n].parts || row.text !== was[n].text && rows.some(other => other.text === was[n].text))) continue // a row that opened, or rows that changed places
      say('Fix', `${what} ${name(rows[grown].row)} gets ${Math.round(Math.abs(rows[grown].height - was[grown].height))} px ${rows[grown].height > was[grown].height ? 'higher' : 'lower'} and moves ${name(rows[moved].row)}, which has nothing to do with it. Keep the place for what a state adds, or write it where the other state stood`)
    }
    return after
  }
  const bring = element => { // from the top, no further than people have to scroll to see the button, or what they chose before they press one that stays in sight. In the middle of the window every answer would show
    const root = top(), goal = !pinned(element) || root !== document.body ? element : [...root.querySelectorAll(buttons)].find(other => chosen(other) && shown(other) && !pinned(other) && !other.closest('dialog, [popover]'))
    root === document.body ? scrollTo({ top: 0, behavior: 'instant' }) : root.scrollTo({ top: 0, behavior: 'instant' })
    if (!goal) return
    goal.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' })
    const { left, right, bottom } = goal.getBoundingClientRect(), front = hides(goal, { left, right, top: bottom - 4, bottom })
    if (front && front !== true && root === document.body) scrollBy({ top: bottom - front.getBoundingClientRect().top + 8, behavior: 'instant' })
  }
  const press = async (element, idle) => { // true once people see that something happened
    last = `pressing ${name(element)}`
    bring(element)
    let before = sight()
    for (let n = 0; n < 12; n++) { await wait(60); const now = sight(); if (now === before) break; before = now } // what still moves from the last press is not an answer to this one
    const picks = ['aria-pressed', 'aria-selected', 'aria-checked'].find(state => element.hasAttribute(state)), was = picks && element.getAttribute(picks), corner = getComputedStyle(element).borderRadius
    const head = [...top().querySelectorAll('h1, h2, h3')].find(shown), stand = head?.getBoundingClientRect().top
    const errors = () => [...document.querySelectorAll(loud)].filter(e => words(e) && /^(shown|covered)$/.test(arrives(e))).length, stood = [errors(), element.getBoundingClientRect().top]
    const drawing = element => { const { color, backgroundColor, opacity } = getComputedStyle(element); return [words(element), element.disabled, element.ariaPressed, element.ariaChecked, element.ariaExpanded, color, backgroundColor, opacity].join() }, drew = drawing(element), laid = lay(), folds = element.hasAttribute('aria-expanded') || element.localName === 'summary'
    const address = [location.href, away, words(head ?? document.body)].join(), focus = document.activeElement, options = { bubbles: true, cancelable: true, composed: true, button: 0, pointerId: 1, isPrimary: true }
    for (const type of ['pointerdown', 'mousedown', 'pointerup', 'mouseup']) element.dispatchEvent(new (type.startsWith('p') ? PointerEvent : MouseEvent)(type, options))
    element.click()
    let done = false
    for (let n = 0; n < (idle ? 4 : 12) && !done; n++) { await wait(n < 4 ? 40 : 110); done = sight() !== before || document.activeElement !== focus && document.activeElement !== document.body && document.activeElement !== element }
    for (let n = 0; n < 30 && document.querySelector('[aria-busy="true"]'); n++) await wait(100)
    if (done) await wait(120)
    if (done && errors() > stood[0] && element.isConnected && shown(element)) { // an error came up: is the button still where the finger is?
      await wait(400); const moved = Math.abs(element.getBoundingClientRect().top - stood[1])
      if (moved > 8) say('Look', `After ${last} an error appears and moves the button by ${Math.round(moved)} px. Keep a place free for the error, or put it where nothing has to make room`)
      const lift = head?.isConnected && shown(head) && head.closest('dialog') ? Math.abs(head.getBoundingClientRect().top - stand) : 0
      if (lift > 1) say('Look', `After ${last} an error appears and moves "${words(head).slice(0, 40)}", which stands above it, by ${Math.round(lift)} px. Keep a place free for the error`)
    }
    for (let n = 0; done && n < 8 && document.getAnimations().some(move => move.playState === 'running' && move.effect?.getTiming().iterations !== Infinity); n++) await wait(80) // until it has arrived
    if (done && !document.querySelector('dialog[open], :popover-open')) for (const other of document.querySelectorAll('button, a[href], input')) { // what came up must not lie on what people press next, unless they can scroll it away
      if (!shown(other) || other.closest('dialog, [popover]')) continue
      let stuck = false; for (let e = other; e; e = e.parentElement) stuck ||= /fixed|sticky/.test(getComputedStyle(e).position)
      const box = other.getBoundingClientRect(), x = box.x + box.width / 2, y = box.y + box.height / 2, over = stuck && y > 0 && y < innerHeight && x > 0 && x < innerWidth && document.elementFromPoint(x, y)
      if (!over || other.contains(over) || over.contains(other)) continue
      let front = over; while (front && getComputedStyle(front).position !== 'fixed') front = front.parentElement
      if (front && !front.contains(other)) say('Fix', `After ${last} ${name(front).split(' "')[0]} lies on ${name(other).split(' "')[0]}, which people can neither read nor press until they close it`)
    }
    for (let n = 0, at; done && n < 12 && at !== scrollY; n++) { at = scrollY; await wait(80) } // and until the page has scrolled to it
    if (done) {
      const after = compare(laid, folds, !element.isConnected || drawing(element) !== drew), fresh = after.texts.filter(item => !laid.texts.some(old => old.text === item.text))
      if (after.root !== laid.root && after.root !== document.body && !after.root.matches('[role="alertdialog"]') && element.matches(':is(.list, .panel, li, ul, ol) > *, :is(.list, .panel) > .row > :has(> span)') && !picks && element.isConnected && !element.matches('.delete')) { // a row that leads to a screen or a sheet says so at its end. A question about the row leads nowhere
        const box = element.getBoundingClientRect(), back = getComputedStyle(element).direction === 'rtl', atEnd = (left, right) => ((left + right) / 2 - box.x - box.width / 2) * (back ? -1 : 1) > box.width * .2 // a picture before the words is no arrow
        const arrow = ['::before', '::after'].some(part => { const { content, display, maskImage, backgroundImage, position, left, right, order } = getComputedStyle(element, part), ends = position === 'absolute' ? atEnd(box.x + parseFloat(left), box.right - parseFloat(right)) : part === '::after' ? +order >= 0 : +order > 0; return ends && display !== 'none' && !/^(none|normal)$/.test(content) && (content !== '""' || maskImage !== 'none' || backgroundImage !== 'none') }) || [...element.querySelectorAll('svg, img')].some(mark => { const { left, right } = mark.getBoundingClientRect(); return shown(mark) && atEnd(left, right) })
        const list = element.closest('.list, .panel, ul, ol'), mixed = !list || list.matches('.panel') || [...list.children].some(row => shown(row) && !row.contains(element) && !row.matches('a, button') && !row.querySelector('a, button')) // where every row opens something, an arrow on each says nothing
        if (mixed && !arrow && laid.texts.filter(item => element.contains(item.element)).length > 1 && !bare.has(element.parentElement.className + after.root.id)) say('Fix', `Pressing ${name(element)} opens ${name(after.root).split(' "')[0]}, but the row has no arrow at its end, so it looks like a row to read. aria-haspopup="dialog" on the rows of its list draws one`)
        if (!arrow) bare.add(element.parentElement.className + after.root.id)
      }
      const mark = element.isConnected && element.matches(':is(.list, .panel) > *, :is(.list, .panel) > :is(.row, li) > *') && getComputedStyle(element, '::after'), go = mark && mark.display !== 'none' && !/^(none|normal)$/.test(mark.content) && /viewBox='0 0 7 12'/.test(mark.maskImage)
      if (go && after.root === laid.root && address === [location.href, away, words(head ?? document.body)].join() && shown(element) && !element.ariaExpanded && !element.hasAttribute('aria-current')) say('Look', `${name(element)} has an arrow at its end, as if it led to another screen, and pressing it changes something here. Is the arrow true?`)
      if (presses.length < 40 && !presses.some(item => item.name === last.slice(9))) presses.push({ name: last.slice(9), brought: after.root !== laid.root && after.root !== document.body ? `opens ${name(after.root).split(' "')[0]}` : fresh.length ? `brings ${[...new Set(fresh.map(item => short(item.text)))].slice(0, 2).join(' and ')}` : after.root !== laid.root ? `closes ${name(laid.root).split(' "')[0]}` : 'changes only the look' })
    }
    if (done) await puts(laid)
    if (picks && element.isConnected && element.getAttribute(picks) !== was && getComputedStyle(element).borderRadius !== corner) say('Fix', `${name(element)} changes its corner from ${corner} to ${getComputedStyle(element).borderRadius} when it is chosen. Choosing changes the fill, the edge or the text, never the shape`)
    await listen()
    return done
  }
  const puts = async before => { // a notice that a press brought either goes by itself or has a button that closes it
    const note = [...document.querySelectorAll('.notice, [role="status"], [role="alert"], [aria-live]:not([aria-live="off"])')].map(live => live.closest('.notice') ?? pinned(live)).find(box => box && !kept.has(box) && !box.matches('.bar, .top') && !box.closest('dialog, [popover]') && shown(box) && words(box) && !before.texts.some(item => box.contains(item.element)))
    if (!note || before.root !== top()) return // a sheet that closes only shows again what was there
    kept.add(note)
    const ways = [...note.querySelectorAll('button, [role="button"], a[href]')].filter(shown), closes = way => !words(way) || /close|dismiss|hide|got it|^ok$|닫기|치우기|숨기기|확인/i.test(`${way.ariaLabel ?? ''} ${words(way)}`.trim())
    if (ways.some(closes)) return
    const text = words(note), began = performance.now()
    while (performance.now() - began < 10000) { await wait(200); if (!note.isConnected || !shown(note) || words(note) !== text) { until += performance.now() - began; return } }
    until += performance.now() - began
    say(note.matches('.notice') ? 'Fix' : 'Look', `After ${last} ${name(note).split(' "')[0]} stays, and ${ways.length ? `its only way out is ${ways.map(way => short(words(way))).join(' or ')}` : 'nothing in it can be pressed'}, so people cannot put it away and it keeps covering what lies below. Give it a button that closes it`)
  }
  const fill = root => { // like typing, so that the page notices
    for (const field of root.querySelectorAll('input, textarea, select')) {
      if (field.disabled || field.readOnly || !field.checkVisibility() || field.matches('[type="checkbox"], [type="radio"], [type="file"], [type="range"], [type="color"], [type="hidden"]')) continue
      if (field.localName === 'select') { if (!field.value) field.selectedIndex = [...field.options].findIndex(option => option.value && !option.disabled) }
      else if (!field.value) {
        const now = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString(), text = { number: field.min || '1', email: 'name@example.com', url: 'https://example.com', tel: '010-0000-0000', date: field.min || now.slice(0, 10), time: '10:00', month: now.slice(0, 7), 'datetime-local': now.slice(0, 16) }[field.type] ?? (/numeric|decimal/.test(field.inputMode) ? '1' : 'Test')
        Object.getOwnPropertyDescriptor(Object.getPrototypeOf(field), 'value').set.call(field, text)
      }
      for (const type of ['input', 'change']) field.dispatchEvent(new Event(type, { bubbles: true }))
    }
  }
  const top = () => [...document.querySelectorAll('dialog[open], :popover-open')].at(-1) ?? document.body, buttons = 'button, [role="button"], summary, input[type="submit"], input[type="button"]'
  const free = element => shown(element) && !element.disabled && element.ariaDisabled !== 'true' && !element.closest('fieldset:disabled') && !element.querySelector(':scope > a[href]')
  const chosen = element => ['aria-pressed', 'aria-selected', 'aria-checked', 'aria-current'].some(state => element.hasAttribute(state) && element.getAttribute(state) !== 'false')
  const path = element => { const steps = []; for (let e = element; e && e !== document.body; e = e.parentElement) steps.unshift(`:nth-child(${[...e.parentElement.children].indexOf(e) + 1})`); return ['body', ...steps].join(' > ') }
  const store = () => { try { return JSON.stringify([{ ...localStorage }, { ...sessionStorage }]) } catch { return '' } }

  if (again) { // The same press once more, after someone else was faster: what the page keeps in the browser already holds the result.
    const at = ([path, called]) => { const element = document.querySelector(path); return element && name(element) === called && free(element) ? element : null }, opener = at(again.opener)
    if (!opener) return { found }
    await press(opener); await wait(300)
    const root = top(), button = at(again.button)
    if (root === document.body || !button) return { found }
    if (again.filled) fill(root)
    const [local, session] = JSON.parse(again.stored)
    Object.assign(localStorage, local); Object.assign(sessionStorage, session)
    const mark = judged.size
    await press(button)
    return { found: found.map(item => ({ ...item, text: item.text.replace('After ', 'When someone else was faster, after ') })), alarm: judged.size > mark, spoke: [...judged.keys()].filter(element => element.isConnected).map(path) }
  }

  const tried = new Map(), filled = new Set(), way = new Map(), closes = new Set(), still = [], replays = []
  const kind = (root, element) => [root.id, filled.has(root), element.localName, element.id, element.className, element.type, element.id ? '' : element.parentElement.className, chosen(element), [...element.parentElement.children].filter(other => other.localName === element.localName && other.className === element.className).length > 3 || element.closest('li, tr') ? '' : name(element)].join('|')
  const next = root => [...root.querySelectorAll(buttons)].find(element => free(element) && (root !== document.body || !element.closest('dialog, [popover]')) && (tried.get(kind(root, element)) ?? 0) < (chosen(element) ? 1 : 2) && !(tried.get(element)?.has(filled.has(root))) && !(filled.has(root) && closes.has(element)))
  const reopened = new Map()
  while (performance.now() < until) {
    const root = top()
    if (root !== document.body && filled.has(root)) { fill(root); await wait(30) }
    let element = next(root)
    if (!element && root !== document.body) {
      if (!filled.has(root) && root.querySelector('input:not([type="checkbox"], [type="radio"], [type="hidden"]), textarea, select')) { filled.add(root); continue }
      root.localName === 'dialog' ? root.close() : root.hidePopover(); await wait(250); continue
    }
    if (!element) { // a dialog that closed before everything in it was pressed
      const left = [...way].find(([dialog, opener]) => (reopened.get(dialog) ?? 0) < 6 && opener.isConnected && free(opener) && ([...dialog.querySelectorAll(buttons)].some(button => !button.disabled && !tried.has(button)) || !filled.has(dialog) && dialog.querySelector('input:not([type="checkbox"], [type="radio"]), textarea')))
      if (!left) break
      reopened.set(left[0], (reopened.get(left[0]) ?? 0) + 1)
      if (![...left[0].querySelectorAll(buttons)].some(button => !button.disabled && !tried.has(button))) filled.add(left[0])
      element = left[1]
    } else { const key = kind(root, element); tried.set(key, (tried.get(key) ?? 0) + 1); tried.set(element, (tried.get(element) ?? new Set()).add(filled.has(root))) }
    const idle = chosen(element), stored = store(), spot = [path(element), name(element)], done = await press(element, idle), now = top()
    if (now !== document.body) opened.add(now.id)
    if (now !== root && now !== document.body && root === document.body) { way.set(now, element); now.spot = spot }
    if (!done && !idle) still.push([element, root])
    if (root !== document.body && now !== root && !filled.has(root)) closes.add(element)
    if (root.spot && !root.open && store() !== stored && replays.length < 3 && !replays.some(replay => replay.id === root.id)) replays.push({ id: root.id, opener: root.spot, button: spot, filled: filled.has(root), stored: store() })
    for (const button of now.querySelectorAll(buttons)) if (shown(button) && (now !== document.body || !button.closest('dialog, [popover]')) && nameless(button)) say('Fix', `${name(button)} has no name for people who cannot see it`)
  }
  const cut = performance.now() >= until

  /* What did nothing gets a second chance now that the page is in another state. */
  for (const [element, root] of still.slice(0, 12)) {
    if (found.some(item => item.text.includes(`${name(element)} breaks the page`))) continue // said already
    if (top() !== root) { if (root !== document.body) { if (root.showModal && !root.open) { root.showModal(); await wait(250) } else continue } else for (const open of document.querySelectorAll('dialog[open]')) { open.close(); await wait(250) } }
    if (!element.isConnected || !free(element) || await press(element)) continue
    const heard = listeners && [element, ...element.querySelectorAll('*')].concat((() => { const up = []; for (let e = element.parentNode; e; e = e.parentNode) up.push(e); return [...up, window] })()).some(e => Object.keys(listeners(e)).some(type => /^(click|mouse|pointer|touch|key|submit|toggle)/.test(type) && !(e === window && type === 'error')))
    const works = element.form && element.type !== 'button' || element.hasAttribute('commandfor') || element.hasAttribute('popovertarget') || element.localName === 'summary'
    if (listeners && !heard && !works) say('Fix', `Pressing ${name(element)} does nothing. No script listens to it`)
    else say('Look', `Pressing ${name(element)} changes nothing that people can see. Say why nothing happens, or turn it off while there is nothing to do`)
  }

  /* An empty place for an error is tried with a sentence, because pressing alone rarely makes everything fail. */
  const asks = [], open = new Set(), silent = [...document.querySelectorAll(loud)].filter(element => !words(element) && !element.children.length && !judged.has(element)).map(path) // open: the places that open by themselves
  for (const element of document.querySelectorAll(loud)) {
    if (words(element) || element.children.length || found.some(item => item.text.includes(name(element)))) continue
    const root = element.closest('dialog') ?? document.body
    for (const other of document.querySelectorAll('dialog[open]')) if (other !== root) other.close()
    if (root.showModal && !root.open) root.showModal()
    const fields = [...root.querySelectorAll('input, textarea, select')].filter(field => field.ariaInvalid !== 'true' && (root !== document.body || !field.closest('dialog'))), hid = [], left = element.classList.contains('leave')
    const sees = async () => { await wait(500); return !/none|hidden/.test(arrives(element)) }
    element.textContent = 'Test'
    let ok = await sees()
    if (!ok) { for (let e = element; e && e !== root; e = e.parentElement) if (e.hidden) { hid.push(e); e.hidden = false } element.classList.remove('leave'); if (hid.length || left) ok = await sees() }
    if (ok) open.add(root)
    if (!ok && fields.length) { for (const field of fields) field.ariaInvalid = 'true'; if (await sees()) { ok = true; asks.push([root, element]) } for (const field of fields) field.removeAttribute('aria-invalid') }
    if (!ok && arrives(element) === 'hidden' && !/^(shown|outside|covered)$/.test(judged.get(element))) say('Look', `${name(element).split(' "')[0]} stays invisible with a sentence in it. What makes it appear when something fails?`)
    element.textContent = ''; for (const e of hid) e.hidden = true; element.classList.toggle('leave', left)
    if (!left && !element.classList.length) element.removeAttribute('class')
    said.delete(element)
  }
  for (const [root, element] of asks) if (!open.has(root)) say('Look', `${name(element).split(' "')[0]} stays invisible with a sentence in it until a field has aria-invalid="true", and nothing else here can say that the action failed. Put a place for that sentence above the button`)
  return { found, replays, cut, opened: [...opened], presses, silent }
}

/* ---------- A browser without a window ---------- */

const places = [process.env.CHROME, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Chromium.app/Contents/MacOS/Chromium', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/microsoft-edge', 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe']

const start = async () => {
  const program = places.find(path => path && existsSync(path))
  if (!program) throw new Error('No browser found. Set CHROME to the path of Chrome, Chromium or Edge.')
  const profile = mkdtempSync(join(tmpdir(), 'check-')), errors = []
  const chrome = spawn(program, ['--headless=new', '--no-first-run', '--use-mock-keychain', '--mute-audio', '--enable-blink-features=ComputedAccessibilityInfo', '--allow-file-access-from-files', `--user-data-dir=${profile}`, '--remote-debugging-port=0', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] })
  const port = await new Promise((done, fail) => { let log = ''; chrome.once('exit', () => fail(new Error(`The browser did not start.\n${log}`))); chrome.stderr.on('data', data => { const at = (log += data).match(/127\.0\.0\.1:(\d+)/); if (at) done(at[1]) }) })
  const ask = async path => (await fetch(`http://127.0.0.1:${port}/json${path}`)).json(), wait = time => new Promise(done => setTimeout(done, time))
  const connect = async (address, hear = () => {}) => { // sends what is asked of one page, or of the whole browser
    const socket = new WebSocket(address), waiting = new Map()
    let id = 0
    await new Promise((done, fail) => { socket.onopen = done; socket.onerror = () => fail(new Error('The browser does not answer')) })
    socket.onmessage = ({ data }) => { const message = JSON.parse(data); if (message.id) { waiting.get(message.id)?.(message); waiting.delete(message.id) } else hear(message) }
    return { socket, send: (method, params = {}) => new Promise(done => { waiting.set(++id, done); socket.send(JSON.stringify({ id, method, params })) }) }
  }
  const whole = await connect((await ask('/version')).webSocketDebuggerUrl)
  const tab = async (id, context = {}) => {
    let shut = false
    const { socket, send } = await connect(`ws://127.0.0.1:${port}/devtools/page/${id}`, message => {
      if (message.method === 'Fetch.requestPaused') send('Fetch.failRequest', { requestId: message.params.requestId, errorReason: 'InternetDisconnected' })
      else if (shut) return // what breaks while the page is used is told with the press that broke it
      else if (message.method === 'Runtime.exceptionThrown') errors.push((message.params.exceptionDetails.exception?.description ?? message.params.exceptionDetails.text).split('\n').slice(0, 2).join(' '))
      else if (message.method === 'Log.entryAdded' && message.params.entry.level === 'error') errors.push(`${message.params.entry.text} ${message.params.entry.url ?? ''}`)
    })
    for (const area of ['Page', 'Runtime', 'Log']) await send(`${area}.enable`)
    await send('Emulation.setScrollbarsHidden', { hidden: true })
    await send('Emulation.setFocusEmulationEnabled', { enabled: true }) // two windows cannot both be in front
    const run = async code => { const { result } = await send('Runtime.evaluate', { expression: code, returnByValue: true, awaitPromise: true, userGesture: true }); if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description ?? result.exceptionDetails.text); return result.result.value }
    return {
      socket, run,
      async use(time, again) { // with every way out of the page closed
        shut = true
        await send('Fetch.enable', { patterns: ['http*', 'ws*'].map(urlPattern => ({ urlPattern })) })
        await whole.send('Browser.setDownloadBehavior', { behavior: 'deny', ...context })
        await send('Runtime.evaluate', { expression: 'window.checkListeners = getEventListeners; 0', includeCommandLineAPI: true })
        try { return await run(inPage(use, time, again)) } catch (error) { return { found: [], failed: error.message } } finally { await send('Fetch.disable'); shut = false }
      },
      async show(url, { width, height, touch, dark }) {
        await run('try { localStorage.clear(); sessionStorage.clear() } catch {}') // each view starts as a new visitor
        await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 2, mobile: touch })
        await send('Emulation.setTouchEmulationEnabled', { enabled: touch, maxTouchPoints: 5 })
        await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: dark ? 'dark' : 'light' }] })
        await send('Page.navigate', { url })
        for (let n = 0; n < 100; n++) { await wait(50); if (await run('document.readyState === "complete"')) break }
        await run('document.fonts.ready.then(() => 0)'); await wait(600)
      },
      async picture(file) { writeFileSync(file, Buffer.from((await send('Page.captureScreenshot')).result.data, 'base64')) },
    }
  }
  const first = await tab((await ask('')).find(target => target.type === 'page').id), tabs = [first]
  return {
    ...first, errors, wait,
    async another() { // a second page with a storage of its own, so that the two do not meet
      const { browserContextId } = (await whole.send('Target.createBrowserContext')).result, { targetId } = (await whole.send('Target.createTarget', { url: 'about:blank', browserContextId })).result
      tabs.push(await tab(targetId, { browserContextId }))
      return tabs.at(-1)
    },
    async close() { const gone = new Promise(done => chrome.once('exit', done)), late = setTimeout(() => chrome.kill(), 4000); whole.send('Browser.close'); await gone; clearTimeout(late); for (const { socket } of [...tabs, whole]) socket.close(); rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }) },
  }
}

/* ---------- The report ---------- */

const [file, ...rest] = process.argv.slice(2), states = rest.filter(text => /^[\w-]+=/.test(text)).map(text => [text.slice(0, text.indexOf('=')), text.slice(text.indexOf('=') + 1)]), folder = rest.find(text => !/^[\w-]+=/.test(text)) ?? 'check'
if (!file) { console.log('node check.mjs page.html [folder for the pictures] [name=script ...]'); process.exit(2) }
const url = /^https?:/.test(file) ? file : pathToFileURL(resolve(file)).href, title = basename(file).replace(/\.\w+$/, '') || 'page', all = new Map(), pictures = []
const here = dirname(fileURLToPath(import.meta.url)), beside = name => [here, join(here, '../dist'), dirname(resolve(file))].map(place => join(place, name)).find(existsSync)
const web = ['tokens.css', 'controls.css'].map(beside).filter(Boolean).map(path => readFileSync(path, 'utf8')).join('\n') // to tell these files from the page's own CSS when they are pasted into it
mkdirSync(folder, { recursive: true })
const browser = await start()
let outline = [], unused, forced = [], silent = [], pressed = new Map()
const values = []
const note = (view, { found, values: lines }) => { // one line for what differs only in its numbers from view to view
  if (lines.length) values.push(`== ${view}`, ...lines)
  for (const { kind, text } of found) { const key = `${kind} ${kind === 'Note' ? text : text.replace(/[\d.]+/g, '#')}`; if (!all.has(key)) all.set(key, { kind, text, views: new Set() }); all.get(key).views.add(view) }
}
const take = async name => { const path = join(folder, `${title}-${name}.png`); await browser.picture(path); pictures.push(path) }
/* Last, the page is used, on a phone and at the same time in a wide window, where other things lie on each other. A page from a server may change something there, so only a file is used. */
const usage = async () => {
  if (!url.startsWith('file:')) return []
  const phone = { width: 390, height: 844, touch: true }, told = [], began = performance.now()
  const [first, wide] = await Promise.all([[browser, phone], [await browser.another(), { width: 1280, height: 800, touch: false }]].map(async ([tab, view]) => { await tab.show(url, view); return tab.use(20000) }))
  if (first.failed || first.cut) unused = first.failed ? `The page went away while it was used (${first.failed.slice(0, 80)})` : 'There was more to press than time'
  told.push(first, { ...wide, view: 'used, wide' })
  for (const replay of first.replays ?? []) {
    if (performance.now() - began > 40000) { unused ??= 'There was more to press than time'; break }
    await browser.show(url, phone)
    const again = await browser.use(6000, replay)
    told.push(again)
    if (again.alarm) await take(`late-${replay.id}`)
  }
  return told
}
try {
  for (const [view, settings] of [['phone', { width: 390, height: 844, touch: true }], ['wide', { width: 1280, height: 800, touch: false }], ['dark', { width: 390, height: 844, touch: true, dark: true }], ['narrow', { width: 320, height: 640, touch: true }], ['large', { width: 390, height: 844, touch: true }]]) {
    await browser.show(url, settings)
    const large = view === 'large'
    if (large) { note(view, { found: await browser.run(inPage(enlarge)), values: [] }); await browser.wait(300) }
    await take(view) // before measuring, which turns switches on and off
    if (view === 'phone') { await browser.run('document.documentElement.style.filter = "blur(8px)"'); await take('squint'); await browser.run('document.documentElement.style.filter = ""') }
    const page = await browser.run(inPage(measure, web, null, large))
    note(view, page)
    if (view === 'phone') outline = page.outline
    for (const seen = []; ;) {
      const id = await browser.run(`(${openNext})(${JSON.stringify(seen)})`)
      if (!id) { if (view === 'phone') forced = await browser.run('window.forced ?? []'); break }
      seen.push(id); await browser.wait(700)
      if (view === 'phone') await take(id)
      note(`${view}, ${id}`, await browser.run(inPage(measure, web, `[id=${JSON.stringify(id)}]`, large)))
    }
  }
  for (const [name, script] of states) {
    await browser.show(url, { width: 390, height: 844, touch: true })
    await browser.run(`(async () => { ${script} })()`); await browser.wait(900)
    const open = await browser.run(`{ const dialog = [...document.querySelectorAll('dialog[open]')].at(-1); if (dialog) dialog.id ||= 'dialog-open'; dialog?.id }`)
    await take(name); note(name, await browser.run(inPage(measure, web, ...(open ? [`[id=${JSON.stringify(open)}]`] : []))))
  }
  const used = await usage()
  for (const { presses } of used) for (const { name, brought } of presses ?? []) if (!pressed.has(name)) pressed.set(name, brought)
  silent = (used[0]?.silent ?? []).filter(place => !used.some(({ spoke }) => spoke?.includes(place)))
  for (const { found, view = 'used' } of used) note(view, { found, values: [] })
  if (!unused && used.some(({ view, failed, cut }) => view && (failed || cut))) unused = 'In the wide window there was more to press than time'
  if (used.length && !unused) for (const id of forced) if (!used.some(({ opened }) => opened?.includes(id))) note('used', { found: [{ kind: 'Look', text: `No button opened #${id}, so this script opened it, perhaps without its content. What opens it, and does that work now, at this time of day and with this data` + '?' }], values: [] })
  for (const [key, { text }] of all) { const [place, asks] = text.split(' stays invisible with'); if (asks && [...all.values()].some(item => item.text.includes(` in ${place}, but it stays`))) all.delete(key) } // seen for certain, so there is nothing left to ask
} finally { await browser.close() }
writeFileSync(join(folder, `${title}-values.txt`), `${values.join('\n')}\n`)

console.log('Outline. Titles of one rank look the same. Read only these lines: do they say what the screen is for?')
console.log(outline.length ? outline.map(item => `${'  '.repeat(item.rank)}${item.words}  (${item.look})`).join('\n') : '  No titles')
const errors = [...new Set(browser.errors)]
if (errors.length) console.log(`\nErrors. The page is broken until these are gone.\n${errors.map(error => `  ${error}`).join('\n')}`)
for (const [kind, line] of [['Fix', 'Fix'], ['Look', 'Look at the picture and decide'], ['Note', 'Measured. Judge it yourself']]) {
  const items = [...all.values()].filter(item => item.kind === kind)
  if (items.length) console.log(`\n${line}\n${items.map(({ text, views }) => `  ${text}${/[?!]$/.test(text) ? '' : '.'} [${[...views].join('; ')}]`).join('\n')}`)
}
if (unused) console.log(`\n${unused}, so some buttons were not tried.`)
if (!errors.length && ![...all.values()].some(item => item.kind !== 'Note')) console.log('\nNothing that this script measures breaks a rule. It does not know what was asked, so the work ends with the last part below, not here.')
console.log(`\nPictures. Look at each one, again after every change. This script sees broken rules, not whether the screen makes sense.\n${pictures.map(path => `  ${path}`).join('\n')}`)
console.log(`\nNot measured. Answer from the pictures.\n${['Blurred, are there as many groups as in the plan, in its order?', 'Is each name nearest to its own value, and each button near what it acts on?', 'Do you read each word before its symbol and its color?', 'Can you see how to do the most frequent action without touching anything?', 'Does everything on the screen belong to one job?', 'Can people easily read every fact they decide by, and does what warns of a loss reach them in time?'].map(text => `  ${text}`).join('\n')}`)
console.log(`\nNot done yet: the request. ${pressed.size ? `This script pressed ${pressed.size === 1 ? 'one button' : `${pressed.size} buttons`} with made-up entries, without knowing what each is for:\n${[...pressed].slice(0, 16).map(([name, brought]) => `  ${name} ${brought}`).join('\n')}${pressed.size > 16 ? `\n  and ${pressed.size - 16} more` : ''}` : 'This script pressed nothing that answered.'}${silent.length ? `\n${silent.length === 1 ? 'One place for an error' : `${silent.length} places for errors`} stayed empty whatever it pressed. Which press fills ${silent.length === 1 ? 'it' : 'each'}? If none does, nobody can see that failure: let one thing in the sample data change meanwhile.` : ''}
Read the request again, one sentence at a time. For each thing people can do in it, and each thing that can go wrong, press the way there yourself and look at the picture:
  node check.mjs ${basename(file)} ${folder} "done=document.querySelector('#save').click()" "failed=..."
Then write one line for each: the words of the request, what you pressed, what the screen showed. A sentence without a line is not built.`)
process.exit(errors.length || [...all.values()].some(item => item.kind === 'Fix') ? 1 : 0)
