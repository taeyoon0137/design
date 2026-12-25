// How the site arrives, answers and goes from one page to the next. It only watches: search, About and the present section work without it, and so does every page.
{
  const root = document.documentElement, $ = (one, within = document) => within.querySelector(one), $$ = (all, within = document) => [...within.querySelectorAll(all)]
  const wide = () => matchMedia('(width >= 56rem)').matches, plainly = event => !event.button && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey
  // A movement of the tokens, for element.animate()
  const pace = name => { const [time, ...curve] = getComputedStyle(root).getPropertyValue(`--design-motion-${name}`).trim().split(/\s(?=linear|cubic|ease)/); return { duration: parseFloat(time) * (/^[\d.]+s/.test(time) ? 1000 : 1), easing: curve.join(' ') || 'ease-out' } }
  const once = key => { try { const been = sessionStorage.getItem(key); sessionStorage.setItem(key, 'true'); return !been } catch { return false } }

  const front = path => /^\/(ko\/?)?$/.test(path), language = path => /^\/ko(\/|$)/.test(path) // the first page of each language

  /* ---------- From one page to the next ---------- */

  // The names of the chapters that are in sight travel between the first page and the list beside the text.
  const chapters = () => $$('.names a:not(.part)', $('.chapters') ?? $('main.home') ?? root)
  let next = null
  const name = (element, title, kind) => { if (!element) return; element.style.viewTransitionName = title; element.style.viewTransitionClass = kind }
  // The sheet for a phone copies the names, and it may do so on the way. So look for all of them.
  const unname = () => { for (const element of $$('[style*="view-transition"]')) { element.style.viewTransitionName = ''; element.style.viewTransitionClass = '' } }
  const seen = (element, top = 0) => { const box = element?.getBoundingClientRect(); return box?.height && box.top >= top && box.bottom <= innerHeight }
  // In a narrow window the pressed name becomes the title of its chapter, and returns to its place.
  const open = (from, to) => {
    const [was, is] = [from, to].map(url => new URL(url)), home = $('main.home')
    if (was.origin !== is.origin || front(was.pathname) === front(is.pathname)) return ''
    const path = front(was.pathname) ? is.pathname : was.pathname
    const word = home ? $$(`a[href="${CSS.escape(path)}"] > span`, home).find(word => seen(word)) : [$('.read h1 .titled'), $('.read > .top b span')].find(word => seen(word) && getComputedStyle(word.closest('b, h1')).opacity > .5)
    name(word, 'title', '')
    return front(was.pathname) ? 'row' : 'back'
  }
  const turn = (from, to) => {
    unname()
    if (!from || !to || language(new URL(from).pathname) !== language(new URL(to).pathname)) return ''
    if (!wide()) return open(from, to)
    const rows = chapters(), book = row => row.getAttribute('href'), known = path => front(path) || rows.some(row => book(row) === path) || path === location.pathname
    const [was, is] = [from, to].map(url => new URL(url)), here = location.pathname
    if (was.origin !== is.origin || was.pathname === is.pathname || !known(was.pathname) || !known(is.pathname)) return ''
    const top = $('.chapters > .head')?.offsetHeight ?? 0
    // A name below the window travels too, because it comes in or leaves there. One under the field stays with the list.
    for (const row of rows) { const box = row.getBoundingClientRect(); if (box.height && box.top >= top - 8 && box.top < innerHeight * 3) name(row, `c${book(row).replaceAll('/', '-')}`, 'same') }
    const word = $('.site > .name, .chapters .head > .name')
    if (front(was.pathname) || front(is.pathname)) name(word, 'word', 'same')
    if (here === is.pathname && seen($('.read h1 .titled'))) name($('.read h1 .titled'), 'title', '')
    return front(was.pathname) ? 'open' : front(is.pathname) ? 'home' : 'chapter'
  }
  addEventListener('pageswap', event => {
    event.viewTransition?.ready.catch(() => {}) // the next page can do without it
    if (!event.viewTransition || !event.activation?.entry) return
    const to = event.activation.entry.url
    turn(event.activation.from?.url ?? location.href, to)
    if (next && next.pathname === new URL(to).pathname && seen(next)) name($('.titled', next), 'title', '')
    try { next ? sessionStorage.setItem('next', next.pathname) : sessionStorage.removeItem('next') } catch {}
  })
  addEventListener('pagereveal', event => {
    unname()
    event.viewTransition?.ready.catch(() => {})
    if (!event.viewTransition) return
    // The list would travel on its own, but here each name does.
    for (const move of $('.chapters .names')?.getAnimations() ?? []) move.cancel()
    let kind = turn(window.navigation?.activation?.from?.url, location.href), after = null
    try { after = sessionStorage.getItem('next') } catch {}
    if ((kind === 'chapter' || !wide()) && after === location.pathname && navigation.activation.navigationType === 'push') { kind = 'next'; name($('.read h1 .titled'), 'title', '') }
    if (!kind) return
    root.dataset.turn = kind
    root.classList.remove('arriving')
    event.viewTransition.finished.finally(() => { unname(); if (root.dataset.turn === kind) delete root.dataset.turn })
  })
  // A page that comes back as it was shows its own chapter again.
  addEventListener('pageshow', ({ persisted }) => { if (persisted) { unname(); next = null; choosing(location.pathname) } })
  const choosing = path => { const side = $('.chapters .names'); if (side) for (const row of $$('a:not(.part)', side)) row.getAttribute('href') === path ? row.setAttribute('aria-current', 'true') : row.removeAttribute('aria-current') }

  // On the same page, a picture of the window before and one of it afterwards
  const change = (kind, act) => {
    if (reduced() || !document.startViewTransition) return act()
    root.dataset.turn = kind
    const move = document.startViewTransition(act), over = () => { if (root.moving === move) delete root.dataset.turn }
    root.moving = move
    move.finished.then(over, over)
  }
  window.blend = act => change('blend', act)

  /* ---------- The first page, the first time ---------- */

  const came = performance.getEntriesByType('navigation')[0]?.type
  const arriving = front(location.pathname) && !location.hash && came !== 'back_forward' && !document.hidden && !reduced() && once('seen')
  if (arriving) root.classList.add('arriving')
  if (!front(location.pathname)) once('seen') // who has been inside does not need it any more

  addEventListener('DOMContentLoaded', () => {
    if (arriving) {
      const title = $('.home h1'), names = $('.home .names'), columns = new Map()
      // In each column, every name directly below the one before, from the place of the first title
      const all = $$('.list > a', names).map(row => ({ row, box: row.getBoundingClientRect() }))
      const top = names.getBoundingClientRect().top
      for (const { row, box } of all) {
        const y = columns.get(Math.round(box.left)) ?? top
        row.style.setProperty('--y', `${y - box.top}px`)
        columns.set(Math.round(box.left), y + box.height)
      }
      names.classList.add('even')
      read(title); title.classList.add('read-now')
      const part = () => { names.classList.add('parts'); names.classList.remove('even') }
      // Whoever begins to do something gets the page as it will be.
      const end = event => {
        for (const type of ['pointerdown', 'keydown', 'wheel', 'touchmove']) removeEventListener(type, end, true)
        timers.forEach(clearTimeout)
        root.classList.remove('arriving')
        names.classList.remove('even', 'parts')
        if (event) for (const move of title.getAnimations({ subtree: true })) move.finish()
        for (const { row } of all) row.style.removeProperty('--y')
      }
      const timers = [setTimeout(part, 560), setTimeout(end, 1360)] // the room opens while the last words of the sentence get sharp, so nothing stops in between
      for (const type of ['pointerdown', 'keydown', 'wheel', 'touchmove']) addEventListener(type, end, { capture: true, passive: true })
    }

    if ($('main.home') && !front(location.pathname) && !$('.samples') && came !== 'back_forward') read($('h1').parentElement) // a page that is not there

    /* ---------- The list beside the text ---------- */

    const list = $('.chapters .names')
    if (list) {
      let goal = null, late = 0
      const mark = () => {
        const part = goal ?? $('.part[aria-current]', list)
        if (part) { list.style.setProperty('--mark-at', `${part.offsetTop}px`); list.style.setProperty('--mark-tall', `${part.offsetHeight}px`) }
        if (part && !list.classList.contains('marked')) list.offsetWidth // it appears in its place and does not travel there from the top
        list.classList.toggle('marked', !!part)
      }
      // A pressed section has the mark at once and keeps it on the way, whatever passes.
      list.addEventListener('click', event => { const part = event.target.closest('.part'); if (!part || !plainly(event)) return; goal = part; mark(); clearTimeout(late); late = setTimeout(() => { goal = null; mark() }, 900) })
      new MutationObserver(mark).observe(list, { subtree: true, attributeFilter: ['aria-current', 'hidden'] })
      new ResizeObserver(mark).observe(list)
      mark()
      requestAnimationFrame(() => requestAnimationFrame(() => { list.classList.add('moving'); list.parentElement.classList.add('moving') })) // what is there from the start does not travel
      // The pressed chapter is the chosen one at once, while its page is on the way.
      list.addEventListener('click', event => { const row = event.target.closest('a:not(.part)'); if (row && plainly(event)) choosing(row.getAttribute('href')) })
    }
    addEventListener('click', event => { next = event.target.closest('a[rel="next"]') })

    /* ---------- To another place on the same page ---------- */

    // A place in sight is reached by scrolling, so people see which way it is. On a longer way the text would only rush past.
    addEventListener('click', event => {
      const link = event.target.closest('a[href*="#"]'), book = $('.read')
      if (!link || !book || !plainly(event) || event.defaultPrevented || link.closest('dialog, .here') || link.pathname !== location.pathname || reduced()) return
      const goal = document.getElementById(decodeURIComponent(link.hash.slice(1)))
      if (!goal) return
      if (Math.abs(goal.getBoundingClientRect().top) < innerHeight * 1.1) {
        root.style.scrollBehavior = 'smooth'
        clearTimeout(root.scrolling); root.scrolling = setTimeout(() => { root.style.scrollBehavior = '' }, 100) // it has begun by then, and a wheel takes over
        return
      }
      event.preventDefault()
      jumped = performance.now()
      change('jump', () => { if (link.hash === location.hash) goal.scrollIntoView(); else location.hash = link.hash })
    })

    /* ---------- Pictures ---------- */

    // A picture comes into focus when the page gets to it and it has loaded. Of two, the first one is first, because people compare them. Whoever rushes past or jumps finds it there.
    let jumped = 0, last = scrollY, fast = 0
    const figures = reduced() || !$('.read') ? [] : $$('.read .shots').filter(figure => figure.getBoundingClientRect().top > innerHeight)
    const show = (figure, still) => $$('img.waits', figure).forEach(async (image, n) => {
      try { await image.decode() } catch {}
      image.classList.remove('waits')
      if (!still) image.animate({ opacity: [0, 1], filter: ['blur(10px)', 'blur(0)'] }, { duration: 320, delay: n * 90, easing: 'ease-out', fill: 'backwards' })
    })
    const watch = new IntersectionObserver(all => { for (const { isIntersecting, target, boundingClientRect } of all) if (isIntersecting || boundingClientRect.bottom < 0) { watch.unobserve(target); show(target, boundingClientRect.top < 0 || performance.now() - Math.max(jumped, fast) < 250) } }, { rootMargin: '0px 0px -12% 0px' })
    for (const figure of figures) { for (const image of $$('img', figure)) image.classList.add('waits'); watch.observe(figure) }
    if (figures.length) addEventListener('scroll', () => { if (Math.abs(scrollY - last) > innerHeight * .6) fast = performance.now(); last = scrollY }, { passive: true })
    addEventListener('hashchange', () => { jumped = performance.now() })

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
      new MutationObserver(arrange).observe(home, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] })
    }

    // A link that is pressed and pulled is let go, like every other control. Nobody drags the name of a chapter somewhere.
    addEventListener('dragstart', event => { if (event.target.closest?.('.site a, .list > a, .panel > a, .here, .head > .name, a.main, .icon')) event.preventDefault() })
  })
}
