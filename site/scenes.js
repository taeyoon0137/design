// On entry, use the first language the browser and the guide share.
// Keep a direct link to Korean and remember only a choice made on the site.
{
  const key = 'design-language'
  const korean = document.querySelector('link[rel="alternate"][hreflang="ko"]')
  if (korean && document.documentElement.lang === 'en' && !document.referrer.startsWith(`${location.origin}/`)) {
    let language
    try { language = localStorage.getItem(key) } catch {}
    const languages = navigator.languages?.length ? navigator.languages : [navigator.language]
    language ||= languages.map(tag => tag.toLowerCase().split('-')[0]).find(tag => tag === 'en' || tag === 'ko')
    if (language === 'ko') location.replace(new URL(korean.href).pathname + location.search + location.hash)
  }
  addEventListener('click', event => {
    const link = event.target.closest?.('[data-language]')
    if (!link || event.defaultPrevented) return
    link.search = location.search
    link.hash = location.hash
    try { localStorage.setItem(key, link.hreflang) } catch {}
  })
}

// How the site answers. The rest only watches: search, About and the present section work without it, and so does every page.
{
  const root = document.documentElement, $ = (one, within = document) => within.querySelector(one), $$ = (all, within = document) => [...within.querySelectorAll(all)]
  const wide = () => matchMedia('(width >= 56rem)').matches, plainly = event => !event.button && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey
  // A movement of the tokens, for element.animate()
  const pace = name => { const [time, ...curve] = getComputedStyle(root).getPropertyValue(`--design-motion-${name}`).trim().split(/\s(?=linear|cubic|ease)/); return { duration: parseFloat(time) * (/^[\d.]+s/.test(time) ? 1000 : 1), easing: curve.join(' ') || 'ease-out' } }

  // Who comes from outside or loads the page anew. Between two pages of the site, scenes.css changes the text.
  // Everything has its place from the start and gets sharp there: the title first, then one group after the other in the order of reading, each with its heading. In a tab nobody sees yet, it waits.
  const from = document.referrer.startsWith(`${location.origin}/`), came = performance.getEntriesByType('navigation')[0]?.type
  const arrives = !reduced() && (came === 'reload' || came === 'navigate' && !from) && location.hash !== '#about'
  if (arrives) {
    root.classList.add('arriving')
    const begin = () => {
      const title = $('main.home:not(.samples) h1')
      root.classList.add('arrives')
      if (title) read(title, 0, 40)
      // What is in sight, in its order. The bar and the list beside the text are there with the first of it.
      const groups = $$(title ? '.home .find, .home .names section, .home .names > .list, .foot' : '.home h1, .home header p, .shelf > section, .read > header > *, .read > :not(header), .foot').filter(group => { const box = group.getBoundingClientRect(); return box.height && box.top < innerHeight && box.bottom > 0 })
      const pause = Math.min(45, 360 / groups.length)
      groups.forEach((group, n) => { group.classList.add('comes'); group.style.setProperty('--turn', `${(title ? 160 : 0) + n * pause}ms`) })
      Promise.allSettled(document.getAnimations().filter(move => move.animationName === 'come').map(move => move.finished)).then(() => { root.classList.remove('arriving', 'arrives'); for (const group of groups) { group.classList.remove('comes'); group.style.removeProperty('--turn') } })
    }
    addEventListener('DOMContentLoaded', () => document.hidden ? document.addEventListener('visibilitychange', begin, { once: true }) : begin())
  }

  // Open the next outline while the previous one folds. Measure the destination
  // without the outgoing rows so the selected chapter comes to rest below search.
  window.unfold = (side, row, links) => {
    for (const old of $$('.outline[inert]', side)) old.remove()
    const previous = $('.outline', side), outline = document.createElement('div')
    outline.className = 'list outline'
    for (const link of links) { const part = link.cloneNode(true); part.className = 'part'; outline.append(part) }
    row.after(outline)
    const height = previous?.offsetHeight, next = outline.offsetHeight
    const top = row.getBoundingClientRect().top - $('.head', side).getBoundingClientRect().bottom
    const to = side.scrollTop + top - (previous?.compareDocumentPosition(row) & Node.DOCUMENT_POSITION_FOLLOWING ? height : 0)
    if (reduced() || !row.offsetHeight) previous?.remove()
    else {
      const timing = pace('move')
      if (previous) {
        previous.inert = true
        previous.animate({ height: [height + 'px', '0px'] }, timing).finished.then(() => previous.remove())
      }
      if (next) outline.animate({ height: ['0px', next + 'px'] }, timing)
    }
    if (row.offsetHeight) side.scrollTo({ top: to, behavior: reduced() ? 'instant' : 'smooth' })
  }

  // On the same page, a picture of the window before and one of it afterwards
  const change = (kind, act) => {
    if (reduced() || !document.startViewTransition) return act()
    root.dataset.turn = kind
    const move = document.startViewTransition(act), over = () => { if (root.moving === move) delete root.dataset.turn }
    root.moving = move
    move.finished.then(over, over)
  }
  window.blend = act => change('blend', act)

  window.watchLists = () => {
    /* ---------- The list beside the text ---------- */

    const list = $('.chapters .names')
    if (list) {
      let goal = null, late = 0
      const mark = () => {
        const part = goal?.isConnected && !goal.closest('[inert]') ? goal : $('.outline:not([inert]) .part[aria-current]', list)
        if (part) {
          const box = part.getBoundingClientRect()
          list.style.setProperty('--mark-at', `${box.top - list.getBoundingClientRect().top}px`)
          list.style.setProperty('--mark-tall', `${box.height}px`)
        }
        if (part && !list.classList.contains('marked')) list.offsetWidth // it appears in its place and does not travel there from the top
        list.classList.toggle('marked', !!part)
      }
      // A pressed section has the mark at once and keeps it on the way, whatever passes.
      list.addEventListener('click', event => { const part = event.target.closest('.part'); if (!part || !plainly(event)) return; goal = part; mark(); clearTimeout(late); late = setTimeout(() => { goal = null; mark() }, 900) })
      new MutationObserver(mark).observe(list, { subtree: true, attributeFilter: ['aria-current', 'hidden'] })
      new ResizeObserver(mark).observe(list)
      mark()
      requestAnimationFrame(() => requestAnimationFrame(() => { list.classList.add('moving'); list.parentElement.classList.add('moving') })) // what is there from the start does not travel
    }

    /* ---------- Search ---------- */

    // From letter to letter, what is still found goes to its new place if that is near. Whatever would cross the page or another row appears in its place instead, because people type faster than they watch and read the first result at once.
    for (const input of $$('.find input')) {
      const home = input.closest('.chapters, #finder, .layer, main'), results = $('.results', home), names = $('.names', home), key = row => row.getAttribute('href')
      let were = new Map() // where each row is: its place, and what is left of its way there
      const places = () => { const all = new Map(); for (const row of $$('a:not(.part)', results.hidden ? names : results).slice(0, 60)) { const box = row.getBoundingClientRect(); if (box.height && box.bottom > 0 && box.top < innerHeight && !all.has(key(row))) all.set(key(row), { x: box.x, y: box.y }) } return all }
      const from = place => { const left = place.move ? 1 - (place.move.effect.getComputedTiming().progress ?? 1) : 0; return { x: place.x + left * (place.dx ?? 0), y: place.y + left * (place.dy ?? 0) } }
      const arrange = () => {
        if (reduced()) return
        const rows = $$('a:not(.part)', results.hidden ? names : results), begins = were.size > 0, next = new Map(), move = { ...pace('move'), duration: 260 }
        let above = -Infinity
        const now = new Map(rows.slice(0, 60).map(row => [row, row.getBoundingClientRect()]))
        for (const [row, box] of now) {
          if (!box.height || box.top > innerHeight || next.has(key(row))) continue
          const place = { x: box.x, y: box.y }, was = were.get(key(row))
          next.set(key(row), place)
          const start = was && from(was), dx = start?.x - box.x, dy = start?.y - box.y
          if (was && Math.abs(dx) < 1 && Math.abs(dy) < 160 && start.y >= above) {
            above = start.y + box.height
            if (Math.abs(dy) > 1) Object.assign(place, { dx, dy, move: row.animate({ translate: [`${dx}px ${dy}px`, '0 0'] }, move) })
          } else if (begins) row.animate({ opacity: [0, 1] }, { duration: 140, delay: next.size > 1 ? 80 : 0, easing: 'ease-out', fill: 'backwards' })
        }
        were = next
        if (!rows.length && results.firstElementChild && !results.dataset.empty) results.animate({ opacity: [0, 1], filter: ['blur(6px)', 'blur(0)'] }, { duration: 250, easing: 'ease-out' })
        rows.length ? delete results.dataset.empty : results.dataset.empty = ''
      }
      const note = () => { were = places() }
      input.addEventListener('beforeinput', note)
      input.addEventListener('focus', note)
      // This runs before the browser draws what has changed.
      new MutationObserver(arrange).observe(results, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] })
    }

  }

  addEventListener('DOMContentLoaded', () => {
    watchLists()
    /* ---------- To another place on the same page ---------- */

    // A place in sight is reached by scrolling, so people see which way it is. Any other is there at once.
    addEventListener('click', event => {
      const link = event.target.closest('a[href*="#"]')
      if (!link || !$('.read') || !plainly(event) || event.defaultPrevented || link.closest('dialog, .here') || link.pathname !== location.pathname || reduced()) return
      const goal = document.getElementById(decodeURIComponent(link.hash.slice(1)))
      if (!goal || Math.abs(goal.getBoundingClientRect().top) >= innerHeight * 1.1) return
      root.style.scrollBehavior = 'smooth'
      clearTimeout(root.scrolling); root.scrolling = setTimeout(() => { root.style.scrollBehavior = '' }, 100) // it has begun by then, and a wheel takes over
    })

    // A link that is pressed and pulled is let go, like every other control. Nobody drags the name of a chapter somewhere.
    addEventListener('dragstart', event => { if (event.target.closest?.('.site a, .list > a, .panel > a, .here, a.main, .icon')) event.preventDefault() })
  })
}
