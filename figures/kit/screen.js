// First script of every product screen. It links the styles, puts in the icons and reads what the figure asks for:
//   ?touch        the values for a finger, on any device
//   ?only=avoid   keeps the elements with data-only="avoid" and takes the other side away. Several stand with a + between them
//   ?theme=dark   one theme, for figures that show both
//   ?calm         reduced motion      ?slow   everything at a fifth of its speed
//   ?film         time stands still, and film(press, ms) in here moves it
{
  const ask = new URLSearchParams(location.search), kit = new URL('.', document.currentScript.src).href
  const end = ask.has('touch') ? '.touch.css' : '.css', root = document.documentElement
  if (document.currentScript.hasAttribute('data-web')) {
    const styles = ask.has('touch') ? kit : '/dist/'
    document.write(`<link rel="stylesheet" href="${styles}tokens${end}"><link rel="stylesheet" href="${styles}controls${end}"><script src="/dist/moves.js"><\/script>`)
  } else document.write(`<link rel="stylesheet" href="${kit}styles/tokens${end}"><link rel="stylesheet" href="${kit}styles/controls${end}"><link rel="stylesheet" href="${kit}icons.css">${ask.has('calm') ? `<link rel="stylesheet" href="${kit}styles/calm.css">` : ''}<script src="${kit}icons.js"><\/script><script src="${kit}styles/moves.js"><\/script>`)
  if (ask.has('theme')) root.dataset.designTheme = ask.get('theme')

  document.addEventListener('DOMContentLoaded', () => {
    for (const part of document.querySelectorAll('[data-only]')) if (!(ask.get('only') ?? '').split(' ').includes(part.dataset.only)) part.remove()
    for (const symbol of document.querySelectorAll('[data-icon]')) icon(symbol, symbol.dataset.icon)
  })
  // The drawing comes from kit/icons.js, the size and color from .symbol.
  window.icon = (symbol, name) => { symbol.setAttribute('aria-hidden', 'true'); sf(symbol, name) }

  if (ask.has('calm')) { const real = matchMedia.bind(window); window.matchMedia = query => query.includes('reduced-motion') ? { matches: true, addEventListener() {} } : real(query) }

  const moves = () => document.getAnimations().filter(move => move.timeline === document.timeline)
  if (ask.has('slow')) {
    const now = performance.now.bind(performance), frame = requestAnimationFrame.bind(window)
    performance.now = () => now() / 5
    window.requestAnimationFrame = then => frame(time => then(time / 5))
    const brake = () => { for (const move of moves()) if (move.playbackRate === 1) move.updatePlaybackRate(.2); frame(brake) }
    frame(brake)
  }

  // The real screen at an exact moment: every transition and every counted number stands where it is ms after the press.
  if (ask.has('film')) {
    let now = 0, waiting = [], timers = []
    const born = new Map()
    performance.now = () => now
    window.requestAnimationFrame = then => waiting.push(then)
    window.cancelAnimationFrame = id => { waiting[id - 1] = null }
    window.setTimeout = (then, ms = 0) => timers.push({ then, at: now + ms }) // or an offer to undo would run out while the picture is taken
    window.clearTimeout = id => { if (timers[id - 1]) timers[id - 1].then = null }
    const place = () => { for (const move of moves()) {
      if (!born.has(move)) { born.set(move, now); move.pause() }
      const at = now - born.get(move)
      at >= move.effect.getComputedTiming().endTime ? move.finish() : move.currentTime = at
    } }
    window.film = async (press, ms) => {
      document.querySelector(press).click()
      place()
      while (now < ms) {
        now = Math.min(ms, now + 1000 / 60)
        const due = waiting; waiting = []
        for (const then of due) then?.(now)
        for (const timer of timers) if (timer.at <= now && timer.then) { const { then } = timer; timer.then = null; then() }
        place()
        await null
      }
    }
  }
}
