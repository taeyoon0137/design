// Search, About, the present section, copying and the examples. How things arrive and move is in scenes.js. Every page can be read without the two.
{
  const root = document.documentElement, $ = (one, within = document) => within.querySelector(one), $$ = (all, within = document) => [...within.querySelectorAll(all)]
  root.classList.add('scripting')
  // The words of this file. Those of the pages are in ko.json.
  const korean = root.lang === 'ko', base = korean ? '/ko' : '', t = (text, ...parts) => (korean && {
    'Search inside the chapters is not available.': '지금은 장의 본문을 검색할 수 없습니다.', 'Try again': '다시 시도', 'There is more. Add a word to narrow it down.': '결과가 더 있습니다. 낱말을 더해 좁혀 보세요.',
    'Nothing with “{0}”.': '‘{0}’ 검색 결과가 없습니다.', 'Similar names': '비슷한 이름', 'Clear search': '검색어 지우기', '{0} results': '결과 {0}개', 'No results': '결과 없음', 'About': '소개', 'Close': '닫기',
    'Copied': '복사됨', 'Could not copy': '복사하지 못함', 'Could not copy.': '복사하지 못했습니다.', '{0} in light, {1} in dark': '라이트 {0}, 다크 {1}', 'Step {0}': '{0}단계',
  }[text] || text).replace(/\{(\d)\}/g, (_, n) => parts[n])
  const store = { get: key => { try { return JSON.parse(sessionStorage.getItem(key)) } catch { return null } }, set: (key, value) => { try { value === null ? sessionStorage.removeItem(key) : sessionStorage.setItem(key, JSON.stringify(value)) } catch {} } }
  const wide = () => matchMedia('(width >= 56rem)').matches
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, came = performance.getEntriesByType('navigation')[0]?.type

  /* ---------- Search ---------- */

  // The names come first and are searched at once. The text of the chapters follows.
  let guide = null, asking = null, reading = null
  const load = address => fetch(address).then(answer => { if (!answer.ok) throw answer; return answer.json() }), entry = ([kind, name, page, hash, text]) => ({ kind, name, page, hash, text, low: even(name), all: even(text) })
  const ask = () => asking ??= load(document.body.dataset.index).then(({ pages, found }) => { guide = { pages, found: found.map(entry), whole: false } }).catch(() => { asking = null; throw 0 })
  const askText = () => reading ??= Promise.all([load(document.body.dataset.text), ask()]).then(([{ texts, found }]) => {
    texts.forEach((text, n) => { if (text) { guide.found[n].text = text; guide.found[n].all = even(text) } })
    guide.found.push(...found.map(entry)); guide.whole = true
  }).catch(() => { reading = null; throw 0 })
  const even = text => text.toLowerCase().replace(/[-\u2013]/g, ' ').replace(/[\u2018\u2019]/g, "'").normalize('NFC') // the same length, so a place in one is a place in the other
  const safe = text => text.replace(/[&<>"]/g, sign => `&#${sign.charCodeAt()};`)
  const lit = (text, words) => { // the found letters stay dark
    const low = even(text), marks = []
    for (const word of words) for (let at = low.indexOf(word); at >= 0; at = low.indexOf(word, at + word.length)) marks.push([at, at + word.length])
    marks.sort((a, b) => a[0] - b[0])
    let html = '', end = 0
    for (const [from, to] of marks) { if (to <= end) continue; const start = Math.max(from, end); html += safe(text.slice(end, start)) + `<mark>${safe(text.slice(start, to))}</mark>`; end = to }
    return html + safe(text.slice(end))
  }
  const close = text => text.replace(/\s/g, ''), hangul = /[\uac00-\ud7a3]/
  const rank = (entry, words, whole) => {
    const how = place(entry, words, whole)
    if (how >= 0 || !hangul.test(whole)) return how
    // In Korean, spaces make no difference.
    const one = close(whole)
    return one.length < 2 ? -1 : (entry.low_ ??= close(entry.low)).includes(one) ? 3 : close(entry.all).includes(one) ? 5 : -1
  }
  const place = (entry, words, whole) => {
    if (words.every(word => entry.low.includes(word))) {
      if (entry.low.startsWith(whole)) return 0
      if (words.every(word => (` ${entry.low}`).includes(` ${word}`))) return entry.low.includes(whole) ? 1 : 2
      return 3
    }
    if (entry.all.includes(whole)) return 4
    const both = `${entry.low} ${entry.all}`
    return words.every(word => both.includes(word)) ? 5 : -1
  }
  const apart = (a, b) => { // how many letters differ
    let row = [...Array(b.length + 1).keys()]
    for (let i = 1; i <= a.length; i++) { const next = [i]; for (let j = 1; j <= b.length; j++) next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] !== b[j - 1])); row = next }
    return row[b.length]
  }
  const link = ({ kind, name, page, hash, text }, words, how) => {
    const [id, title] = guide.pages[page], to = `${base}/${id}${hash ? `#${hash}` : ''}`, open = to === location.pathname + location.hash ? ' aria-current="true"' : ''
    const inside = how >= 4 && words.some(word => even(text).includes(word)) ? (() => { const low = even(text), at = Math.min(...words.map(word => low.indexOf(word)).filter(place => place >= 0)), from = at < 36 ? 0 : text.lastIndexOf(' ', at - 24) + 1; return `${from ? '… ' : ''}${lit(text.slice(from, from + 130).replace(/\s\S*$/, end => from + 130 < text.length ? ' …' : end), words)}` })() : ''
    return `<a href="${to}"${open}${how < 4 ? ' class="named"' : ''}><span>${how < 4 ? lit(name, words) : safe(name)}${kind || inside ? `<small>${kind && name !== title ? safe(title) : ''}${kind && name !== title && inside ? ': ' : ''}${inside}</small>` : ''}</span></a>`
  }
  // What people type, and what the guide calls it
  const same = [[/(터치|탭|누르는|클릭) ?(영역|크기)/, '44 × 44'], [/드롭 ?다운/, '메뉴'], [/토스트|스낵 ?바/, '알림'], [/네비게이션/, '내비게이션'], [/(폰트|글씨|글꼴) ?크기/, '글자 크기'], [/폰트|글꼴/, '서체'], [/패딩/, '안쪽 여백'], [/마진/, '간격'], [/모달|팝업/, '시트'], [/애니메이션/, '모션'], [/컬러|색상/, '색'], [/다크 ?모드/, '다크'], [/그레이/, '회색'], [/라운딩|라디우스/, '모서리'], [/탭 ?막대/, '탭 바'], [/\b(minimum |min )?(touch|tap|click|hit) (target|area)s?( size)?\b/, '44 × 44'], [/\bdrop ?downs?\b/, 'menu'], [/\b(toast|snackbar)s?\b/, 'notice'], [/\ba11y\b/, 'accessibility'], [/\bnpm\b|\binstall\b/, 'web files'], [/\bgrey\b/, 'gray'], [/\bcolour(s?)\b/, 'color$1'], [/\bfont sizes?\b/, 'type '], [/\bpaddings?\b/, 'inset'], [/\bmargins?\b/, 'gap'], [/\b(modal|popup)s?\b/, 'sheet'], [/\banimations?\b/, 'motion'], [/\bborder radius\b/, 'radius'], [/\bdark mode\b/, 'dark']]
  const small = new Set(['a', 'an', 'the', 'of', 'in', 'on', 'to', 'for', 'and', 'or', 'under', 'with', 'is'])
  // The name of a token as it stands in code: var(--design-canvas), --design-canvas or design-canvas
  const asked = text => even(text.trim().toLowerCase().replace(/var\(\s*|\s*\)/g, '').replace(/(^|\s)-{0,2}design-(?=[a-z])/g, '$1').replace(/(^|\s)--(?=[a-z])/g, '$1')).replace(/\s+/g, ' ').trim()
  const search = (words, whole) => {
    const seen = new Set(), all = []
    const other = same.reduce((text, [from, to]) => text.replace(from, to), whole), ways = [[words, whole]]
    if (other !== whole) ways.push([other.trim().split(' '), other])
    ways.forEach(([words, whole], way) => { for (const entry of guide.found) { const how = rank(entry, words, whole); if (how >= 0) all.push([entry.kind === 3 && entry.low === whole.trim() ? -1 : how + way * .5, entry, words]) } })
    // Few places have every word, so those with most of them follow.
    const main = [...new Set(ways.flatMap(([words]) => words))].filter(word => !small.has(word) && word.length > 1)
    if (all.length < 5 && main.length > 1) for (const entry of guide.found) {
      const inName = main.filter(word => entry.low.includes(word)).length, inText = main.filter(word => entry.all.includes(word) || entry.low.includes(word)).length
      if (inName && inText * 2 >= Math.min(main.length, words.length)) all.push([9 - inText - inName / 2 + 3, entry, main])
    }
    all.sort((a, b) => a[0] - b[0] || a[1].kind - b[1].kind)
    return all.filter(([how, { page, hash, kind }]) => { const key = `${page}#${hash}${kind === 4 ? how : ''}`; if (seen.has(key) || seen.has(`${page}#${hash}`)) return false; seen.add(key); return true })
  }
  const near = whole => {
    const best = guide.found.filter(({ kind }) => kind < 2).map(entry => [Math.min(...entry.low.split(' ').map(word => apart(word, whole))), entry]).filter(([far]) => far <= Math.min(2, Math.floor(whole.length / 4))).sort((a, b) => a[0] - b[0] || a[1].kind - b[1].kind)
    return best.slice(0, 5).map(([, entry]) => entry)
  }

  const equip = find => {
    const input = $('input', find), status = $('[role="status"]', find), home = find.closest('.chapters, #finder, .layer, main'), results = $('.results', home), names = $('.names', home)
    let pause
    const clear = () => { input.value = ''; show(); input.focus() }
    const show = failed => {
      const text = input.value.trim(), whole = asked(text), words = whole.split(' ').filter(Boolean)
            names.hidden = !!text
      results.hidden = !text
      clearTimeout(pause)
      if (!text) { results.replaceChildren(); status.textContent = ''; return }
      if (!guide && !failed) { // the names of the chapters are known at once
        const rows = $$('.names a:not(.part)', home).filter(row => even(row.textContent).includes(whole))
        results.innerHTML = rows.length ? `<div class="list">${rows.map(row => `<a class="named" href="${row.getAttribute('href')}"><span>${lit(row.textContent, words)}</span></a>`).join('')}</div>` : ''
        ask().then(() => show(), () => show(true))
        return
      }
      if (guide && !guide.whole && failed !== 'text') askText().then(() => { if (input.value.trim() === text) show() }, () => { if (input.value.trim() === text) show('text') })
      const all = guide ? search(words, whole) : [], list = rows => `<div class="list">${rows.join('')}</div>`, some = all.slice(0, 40)
      if (!guide) results.insertAdjacentHTML('beforeend', '<p>' + t('Search inside the chapters is not available.') + '</p><button type="button" class="again">' + t('Try again') + '</button>')
      else if (all.length) results.innerHTML = list(some.map(([how, entry, words]) => link(entry, words, how))) + (all.length > 40 ? `<p>${t('There is more. Add a word to narrow it down.')}</p>` : '')
      else if (!guide.whole && !failed) results.innerHTML = '' // nothing is said before the text has been searched
      else {
        const like = near(whole)
        results.innerHTML = `<p>${t('Nothing with “{0}”.', safe(text))}</p>${like.length ? `<section class="minor"><h3>${t('Similar names')}</h3>${list(like.map(entry => link(entry, [], 0).replace(' class="named"', '')))}</section>` : `<button type="button" class="clear">${t('Clear search')}</button>`}`
      }
      if (failed === 'text') results.insertAdjacentHTML('beforeend', '<p>' + t('Search inside the chapters is not available.') + '</p><button type="button" class="again">' + t('Try again') + '</button>')
      $('.again', results)?.addEventListener('click', () => { input.focus(); show() })
      $('.clear', results)?.addEventListener('click', clear)
      history.replaceState({ ...history.state, search: text }, '')
      if (guide?.whole) pause = setTimeout(() => { status.textContent = all.length ? t('{0} results', all.length) : t('No results') }, 700)
    }
    input.addEventListener('focus', () => askText().catch(() => {}), { once: true })
    input.addEventListener('input', () => { show(); if (home.matches('.chapters')) home.scrollTop = 0; if (home.matches('dialog')) home.scrollTop = 0 })
    home.addEventListener('keydown', event => {
      const rows = $$(results.hidden ? '.names a' : '.results a', home).filter(row => row.offsetParent), at = rows.indexOf(document.activeElement)
      if (event.isComposing || event.keyCode === 229) return
      if (event.key === 'Enter' && document.activeElement === input && input.value.trim()) { event.preventDefault(); if (matchMedia('(hover: hover)').matches) rows[0]?.click(); else input.blur() }
      else if ((event.key === 'ArrowDown' || event.key === 'ArrowUp') && (at >= 0 || document.activeElement === input)) {
        event.preventDefault()
        const to = at + (event.key === 'ArrowDown' ? 1 : -1)
        if (to < 0) input.focus(); else rows[Math.min(to, rows.length - 1)]?.focus()
      }
      else if (event.key === 'Escape' && input.value) { event.preventDefault(); event.stopPropagation(); clear() }
    })
    // Back shows the same words and the same results.
    return { input, show, names, results }
  }

  /* ---------- The chapters beside the text ---------- */

  const side = $('.chapters')
  if (side) {
    const finder = equip($('.find', side)), kept = store.get('search'), place = store.get('chapters'), row = $('[aria-current="true"]', side)
    // The results stay beside the text for who opened one of them, and for who comes back to them. Any other way leads to the chapters.
    const here = () => location.pathname + location.hash, open = kept?.text && (kept.to === here() || came === 'back_forward' && history.state?.search === kept.text)
    const point = () => { for (const row of $$('a', finder.results)) row.getAttribute('href') === here() ? row.setAttribute('aria-current', 'true') : row.removeAttribute('aria-current') }
    if (open) { finder.input.value = kept.text; finder.results.innerHTML = kept.html; finder.results.hidden = false; finder.names.hidden = true; point(); side.scrollTop = kept.top }
    else {
      store.set('search', null)
      if (row) {
        const from = place?.to === location.pathname ? place.at : null
        if (from !== null) side.scrollTop = row.offsetTop - from; else if (place) side.scrollTop = place.top
        const box = row.getBoundingClientRect(), high = $('.head', side).offsetHeight
        if (box.top < high + 8 || box.bottom > innerHeight - 40) side.scrollTop = row.offsetTop - innerHeight / 3
        // Near the top the list cannot scroll far enough to keep the row under the pointer, so the list travels from there to its place.
        const way = from === null ? 0 : from - (row.offsetTop - side.scrollTop)
        if (Math.abs(way) > 2 && !calm && wide()) { const [time, ...curve] = getComputedStyle(root).getPropertyValue('--design-motion-move').trim().split(/\s(?=linear|cubic|ease)/); finder.names.animate({ translate: [`0 ${way}px`, '0 0'] }, { duration: parseFloat(time) * (/^[\d.]+s/.test(time) ? 1000 : 1), easing: curve.join(' ') || 'ease-out' }) }
      }
    }
    finder.results.addEventListener('click', event => { const to = event.target.closest('a')?.getAttribute('href'); if (to) store.set('search', { text: finder.input.value.trim(), html: finder.results.innerHTML, to, top: side.scrollTop }) })
    addEventListener('hashchange', () => { if (!finder.input.value) return; if (store.get('search')?.to === here()) point(); else if (document.activeElement !== finder.input) { finder.input.value = ''; finder.show(); store.set('search', null) } })
    side.addEventListener('click', event => { const to = event.target.closest('.names a:not(.part)'); if (to) store.set('chapters', { to: to.pathname, at: to.offsetTop - side.scrollTop, top: side.scrollTop }) })
    addEventListener('pagehide', () => { const last = store.get('chapters'); store.set('chapters', { ...(last?.to && last.at !== undefined ? last : {}), top: side.scrollTop }) })
  }

  /* ---------- When the page is there ---------- */

  addEventListener('DOMContentLoaded', () => {
    const text = $('#reading')

    // The section people read, beside the text and in the sheet
    const parts = $$('.chapters .part, #sections a'), heads = $$('.read > h2[id]')
    let present = null, waiting = false, jumped = true // a link has led here, and the page can be too short to bring its section up
    const mark = () => {
      waiting = false
      const end = innerHeight + scrollY >= root.scrollHeight - 4, now = end && scrollY > 0 ? heads.at(-1)?.id : heads.findLast(head => head.getBoundingClientRect().top < innerHeight * .28)?.id
      const aimed = end && jumped && heads.find(head => head.id === location.hash.slice(1).split('--')[0])?.id
      if ((aimed || now) === present) return
      present = aimed || now
      for (const part of parts) part.hash.slice(1) === present ? part.setAttribute('aria-current', part.matches('.part') ? 'location' : 'true') : part.removeAttribute('aria-current')
      const row = side && $('.part[aria-current]', side)
      if (row && wide()) { const box = row.getBoundingClientRect(), high = $('.head', side).offsetHeight; if (box.top < high + 8) side.scrollTop -= high + 60 - box.top; else if (box.bottom > innerHeight - 24) side.scrollTop += box.bottom - innerHeight + 90 }
    }
    for (const type of ['wheel', 'touchmove', 'keydown']) addEventListener(type, () => { jumped = false }, { passive: true })
    addEventListener('hashchange', () => { jumped = true; mark() })
    if (heads.length) { addEventListener('scroll', () => { if (!waiting) { waiting = true; requestAnimationFrame(mark) } }, { passive: true }); mark() }

    // A rule that is gone leads to its section, and a section that is gone to the beginning.
    const aim = () => {
      const id = decodeURIComponent(location.hash.slice(1))
      if (!id || document.getElementById(id) || id === 'about') return
      const section = id.split('--')[0]
      history.replaceState(history.state, '', document.getElementById(section) ? `#${section}` : location.pathname)
      document.getElementById(section)?.scrollIntoView()
    }
    aim(); addEventListener('hashchange', aim)

    // The sheets of a phone
    const sections = $('#sections'), finder = $('#finder')
    if (sections) {
      drag(sections)
      sections.addEventListener('click', event => { if (event.target.closest('a')) sections.close() })
      sections.addEventListener('toggle', () => $('[aria-current]', sections)?.scrollIntoView({ block: 'nearest' }))
    }
    if (finder) {
      drag(finder)
      $('.names', finder).append(...$$('.chapters .names > .list').map(list => { const copy = list.cloneNode(true); for (const part of $$('.part', copy)) part.remove(); return copy }))
      const { input } = equip($('.find', finder))
      $('[data-search]').addEventListener('click', () => { finder.showModal(); input.focus() })
      finder.addEventListener('click', event => { if (event.target.closest('a')) finder.close() })
    }
    const first = $('main.home .find')
    if (first) {
      const { input, show } = equip(first), back = came === 'back_forward'
      input.addEventListener('focus', () => { if (!wide() && matchMedia('(pointer: coarse)').matches) setTimeout(() => $('main.home .find').scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' }), 100) })
      store.set('search', null); store.set('chapters', null)
      if (back && history.state?.search) { input.value = history.state.search; const place = scrollY; ask().then(() => { show(); scrollTo(0, place) }, () => show(true)) }
    }
    const field = () => { if (first) return $('input', first); if (side && wide()) return $('.find input', side); if (finder && !finder.open) finder.showModal(); return finder && $('input', finder) }
    addEventListener('keydown', event => { if (event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey) && !event.shiftKey && !event.altKey) { const input = field(); if (input) { event.preventDefault(); if (location.hash === '#about') history.back(); input.focus(); input.select() } } })

    /* ---------- About ---------- */

    const button = $('a[href="#about"][aria-expanded]')
    if (button) {
      const [names, told] = $$('.home > .layers > *')
      const turn = (open, still) => {
        if (open === (button.getAttribute('aria-expanded') === 'true')) return
        button.setAttribute('aria-expanded', open)
        button.setAttribute('aria-label', t(open ? 'Close' : 'About'))
        if (open) { scrollTo(0, 0); root.classList.add('telling') } else root.classList.remove('telling')
        if (still) { names.inert = open; told.inert = !open } else {
          open ? giveWay(names, told) : giveWay(told, names, true)
          // On the way back, and always without the blur, one text is gone before the other can be read, so two are never on each other.
          if (!open || calm) {
            const [gone, here] = open ? [names, told] : [told, names]
            for (const move of gone.getAnimations()) move.effect.updateTiming({ duration: calm ? 90 : 140 })
            for (const move of here.getAnimations()) move.effect.updateTiming({ delay: calm ? 90 : 100, duration: calm ? 150 : 260, fill: 'backwards' })
          }
        }
        if (open && !still) told.focus({ preventScroll: true })
      }
      const close = () => { if (history.state?.about) history.back(); else { history.replaceState(null, '', base || '/'); turn(false) } }
      button.addEventListener('click', event => {
        event.preventDefault()
        if (location.hash === '#about') close(); else { history.pushState({ about: true }, '', '#about'); turn(true) }
      })
      addEventListener('popstate', () => turn(location.hash === '#about'))
      addEventListener('keydown', event => { if (event.key === 'Escape' && location.hash === '#about') { close(); button.focus({ focusVisible: false }) } })
      told.addEventListener('click', event => { if (event.target === told && !getSelection().toString()) close() })
      if (location.hash === '#about') turn(true, true)
    }

    /* ---------- The other language ---------- */

    // The same section of the page in the other language, with nothing left over from the search in this one
    for (const link of $$('[data-language]')) link.addEventListener('click', () => { store.set('search', null); link.hash = location.hash })

    /* ---------- Copying ---------- */

    const say = document.body.appendChild(Object.assign(document.createElement('p'), { className: 'unseen' }))
    say.setAttribute('role', 'status')
    const copy = async (words, done) => {
      try { await navigator.clipboard.writeText(words); say.textContent = ''; requestAnimationFrame(() => { say.textContent = t('Copied') }); done(true) } catch { say.textContent = t('Could not copy.'); done(false) }
    }
    addEventListener('click', event => {
      const here = event.target.closest('.here'), from = event.target.closest('[data-copy]')
      if (here) {
        const sign = $('span', here)
        if (!event.metaKey && !event.ctrlKey && !event.shiftKey) { event.preventDefault(); history.replaceState(history.state, '', here.href) } // the address is there to be shared, and the text stays under the pointer
        copy(here.href, ok => {
          const place = here.parentElement // what the address leads to lights up
          refocus(sign, () => { sign.textContent = t(ok ? 'Copied' : 'Could not copy') })
          here.classList.add('done'); place.classList.toggle('lit', ok)
          clearTimeout(here.back); here.back = setTimeout(() => { refocus(sign, () => { sign.textContent = '#' }); here.classList.remove('done'); place.classList.remove('lit') }, 1600)
        })
      } else if (from) {
        const swap = $('.swap', from)
        copy(from.dataset.copy || $('code', from.closest('.code') ?? from.parentElement).textContent, ok => {
          const last = swap.lastElementChild
          if (last.localName === 'span') last.textContent = t(ok ? 'Copied' : 'Could not copy.')
          if (ok || last.localName === 'span') swap.classList.add('on')
          clearTimeout(swap.back); swap.back = setTimeout(() => swap.classList.remove('on'), 1600)
        })
      }
    })

    /* ---------- Pictures ---------- */

    for (const row of $$('.shots.row')) {
      const way = $('div', row), turn = $('.turn', row), [back, next] = turn.children
      const show = () => { const end = way.scrollWidth - way.clientWidth; turn.hidden = end < 2; back.disabled = way.scrollLeft < 2; next.disabled = way.scrollLeft > end - 2; way.style.setProperty('--before', `${Math.min(way.scrollLeft, 56)}px`); way.style.setProperty('--after', `${Math.min(end - way.scrollLeft, 56)}px`) }
      const go = by => way.scrollBy({ left: by * (way.children[1].offsetLeft - way.children[0].offsetLeft), behavior: calm ? 'auto' : 'smooth' })
      back.addEventListener('click', () => go(-1)); next.addEventListener('click', () => go(1))
      way.addEventListener('scroll', show, { passive: true }); new ResizeObserver(show).observe(way)
    }

    /* ---------- Examples ---------- */

    for (const play of $$('[data-play]')) play.addEventListener('click', () => $('.way', play.parentElement).classList.toggle('on'))
    for (const choices of $$('.pick .choices')) choices.addEventListener('click', event => { const one = event.target.closest('button'); if (one) choose(one) })
    for (const turn of $$('[data-focus]')) turn.addEventListener('click', () => {
      const open = turn.getAttribute('aria-expanded') !== 'true', [line, told] = turn.previousElementSibling.children
      turn.setAttribute('aria-expanded', open)
      open ? giveWay(line, told) : giveWay(told, line, true)
    })

    /* ---------- Tokens ---------- */

    const slider = $('[data-steps]')
    if (slider) {
      const all = JSON.parse(slider.dataset.steps), row = $('#gray-step'), set = () => root.dataset.designGray ?? 'blue'
      const step = () => {
        const n = +slider.value, [light, dark] = all[set() === 'neutral' ? '-neutral' : 'blue'][n - 1]
        $('output', row).textContent = `gray-${n}`
        for (const ramp of $$('.grays .ramp')) [...ramp.children].forEach((one, at) => one.classList.toggle('on', at === n - 1))
        $('small', row).textContent = t('{0} in light, {1} in dark', light, dark)
        for (const cell of $$('.cell', row)) cell.style.setProperty('--hue', `var(--design-gray-${n})`)
        const button = $('[data-copy]', row); button.dataset.copy = `--design-gray-${n}`
        slider.setAttribute('aria-valuetext', t('Step {0}', n))
      }
      slider.addEventListener('input', step)
      for (const ramp of $$('.grays .ramp')) ramp.addEventListener('click', event => { slider.value = [...ramp.children].indexOf(event.target.closest('.ramp > i')) + 1; step() })
      $('#grays').addEventListener('change', event => blend(() => { if (event.target.value === 'neutral') root.dataset.designGray = 'neutral'; else delete root.dataset.designGray; step() }))
      step()
    }
  })
}
