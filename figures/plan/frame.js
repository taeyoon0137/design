// Measures parts on the real screens of a figure and draws lines between them. It runs after figure.js.
//   place(shot, '#screen >> .list')   a part inside a screen
//   place(shot, '#name')              something in the figure itself
const place = (shot, name) => {
  const [first, inner] = name.split(' >> '), base = shot.getBoundingClientRect(), outer = shot.querySelector(first)
  const at = outer.getBoundingClientRect()
  if (!inner) return { left: at.left - base.left, right: at.right - base.left, top: at.top - base.top, bottom: at.bottom - base.top }
  const part = outer.contentDocument.querySelector(inner), by = at.width / outer.offsetWidth
  let box = part.getBoundingClientRect()
  const { top, bottom } = box
  if (/^(H\d|P|SPAN|SMALL|B)$/.test(part.tagName)) { const range = outer.contentDocument.createRange(); range.selectNodeContents(part); box = range.getBoundingClientRect() }
  const x = at.left - base.left, y = at.top - base.top
  return { left: x + box.left * by, right: x + box.right * by, top: y + top * by, bottom: y + bottom * by }
}
// A line through points, with corners a little round, and an arrow at its end if asked.
const line = (shot, points, arrow) => {
  let sheet = shot.querySelector('.ink')
  if (!sheet) { sheet = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); sheet.setAttribute('class', 'ink'); shot.append(sheet) }
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path'), away = (from, to, by) => { const far = Math.hypot(to[0] - from[0], to[1] - from[1]) || 1, part = Math.min(by, far / 2) / far; return [from[0] + (to[0] - from[0]) * part, from[1] + (to[1] - from[1]) * part] }
  let d = `M${points[0]}`
  for (let nr = 1; nr < points.length - 1; nr++) d += `L${away(points[nr], points[nr - 1], 6)}Q${points[nr]} ${away(points[nr], points[nr + 1], 6)}`
  const end = points.at(-1), before = points.at(-2)
  d += `L${end}`
  if (arrow) { const turn = Math.atan2(end[1] - before[1], end[0] - before[0]); for (const side of [-.6, .6]) d += `M${end}L${end[0] - 7 * Math.cos(turn + side)} ${end[1] - 7 * Math.sin(turn + side)}` }
  path.setAttribute('d', d); sheet.append(path)
}
const draw = work => { if (location.protocol !== 'file:') window.ready.then(work) }
