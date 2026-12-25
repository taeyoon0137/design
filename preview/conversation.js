// A sample without a server: every answer is written here. What an app would take from it is how a turn goes on, stops, asks and fails.
const byId = id => document.getElementById(id), copyOf = id => byId(id).content.cloneNode(true).firstElementChild
const talk = byId('talk'), bar = byId('bar'), text = byId('text'), ask = byId('ask')

/* ---------- The words ---------- */

const replies = [
  {
    ask: '한결이사로 예약해 줘', doing: ['예약 신청서 여는 중', '견적서 내용 옮기는 중'], steps: ['예약 신청서 열기', '견적서 내용 옮기기'], approval: true,
    words: ['<p>예약을 신청했습니다. 한결이사가 오늘 오후 6시까지 전화로 확정합니다.</p>', '<div class="panel files"><a download="이사 예약 신청서.pdf" href="data:application/pdf,"><svg class="symbol" fill="none" aria-hidden="true"><use href="#file"/></svg><span>이사 예약 신청서.pdf <small>PDF · 86KB</small></span></a></div>'],
    refused: ['<p>신청서를 보내지 않았습니다. 적어 둔 내용은 그대로 있으니, 보내려면 다시 말해 주세요.</p>'],
  },
  {
    ask: '버릴 가구는 어떻게 신고해?', doing: ['마포구 대형 폐기물 안내 읽는 중', '품목 3개 수수료 확인 중'], steps: ['마포구 대형 폐기물 안내 읽기', '품목 3개 수수료 확인'],
    words: ['<p>구청 누리집에서 신고하고 수수료를 내면 번호가 나옵니다. 그 번호를 종이에 적어 가구에 붙이고, 배출일 전날 저녁에 내놓으면 됩니다.</p>', '<ol><li><b>책상:</b> 5,000원입니다.</li><li><b>3인용 소파:</b> 8,000원입니다.</li><li><b>옷장:</b> 폭 90cm를 넘으면 15,000원, 그보다 좁으면 10,000원입니다.</li></ol>', '<p>이사 당일에는 트럭이 설 자리가 필요합니다. 1월 14일에 내놓는 것으로 신고하면 넉넉합니다.</p>', '<p>아직 쓸 만한 가구는 무료로 가져가는 곳도 있습니다. 재활용센터에 사진을 보내면 하루 안에 답이 옵니다.</p>'],
  },
  {
    ask: '이삿날 날씨도 봐 줘', doing: ['1월 16일 예보 여는 중'], steps: ['1월 16일 예보 열기'], fails: 1,
    words: ['<p>1월 16일 토요일 오전은 맑고 영하 4도입니다. 눈이나 비 예보는 없습니다.</p>', '<p>길이 얼 수 있으니 사다리차가 설 자리에 염화칼슘을 미리 뿌려 두면 좋습니다. 예보는 이틀 전에 한 번 더 확인해 주세요.</p>'],
  },
]
const other = { doing: ['메시지 읽는 중'], steps: [], words: ['<p>이 화면은 견본이라 실제로 답을 찾지는 않습니다. 아래 버튼을 누르면 준비된 답을 볼 수 있습니다.</p>'] }

// The other conversations: when, what was asked, and the answer.
const older = {
  washer: ['오늘 오전 7:40', [['탈수할 때 세탁기가 쿵쿵거려. 고장이야?', '<p>고장보다는 빨래가 한쪽으로 몰렸을 때 나는 소리에 가깝습니다. 탈수를 멈추고 빨래를 고르게 편 다음 다시 돌려 보세요.</p><p>빈 통으로 돌려도 같은 소리가 나면 네 다리의 높이를 맞춥니다. 그래도 그대로면 그때 수리를 신청하면 됩니다.</p>'], ['다리 높이는 어떻게 맞춰?', '<ol><li>세탁기 네 귀퉁이를 눌러 흔들리는 쪽을 찾습니다.</li><li>그쪽 다리의 고정 너트를 풉니다.</li><li>다리를 돌려 바닥에 닿게 한 뒤 너트를 다시 조입니다.</li></ol>']]],
  dinner: ['12월 21일 오후 5:03', [['여섯 명이 먹을 저녁, 한 시간 안에 되는 걸로', '<p>큰 냄비 하나로 끝나는 <b>닭볶음탕</b>을 추천합니다. 재료 손질에 20분, 끓이는 데 35분이 걸립니다.</p><ul><li>닭 두 마리, 감자 다섯 개, 양파 두 개, 대파 두 대</li><li>매운 음식을 못 먹는 사람이 있으면 고춧가루를 넣기 전에 따로 덜어 둡니다.</li></ul>']]],
  lease: ['12월 20일 오후 9:18', [['전세 계약을 갱신할 때 뭘 확인해야 해?', '<p>보증금이 오르는지에 따라 다릅니다.</p><ul><li><b>그대로일 때:</b> 등기부등본을 새로 떼어 그사이 생긴 근저당이 있는지 봅니다.</li><li><b>오를 때:</b> 오른 금액을 적은 계약서를 새로 쓰고, 확정일자도 다시 받습니다.</li></ul><p>보증 보험에 들어 있으면 기간과 금액을 바꿔 달라고 보험사에 알려야 합니다.</p>']]],
  blanket: ['12월 19일 오전 10:26', [['겨울 이불은 집에서 빨아도 돼?', '<p>이불에 달린 세탁 표시에 물통 그림이 있으면 됩니다. 물통에 X가 있으면 세탁소에 맡깁니다.</p><p>솜이 뭉치지 않게 탈수를 약하게 하고, 두 번 뒤집어 속까지 말린 뒤에 넣어 두세요.</p>']]],
}

/* ---------- The conversation that is open ---------- */

// Each keeps its turns, its draft, its scroll and its work. One that is not on the screen goes on working, and its question waits there.
let now = { id: 'moving' }
const talks = new Map([['moving', now]]), list = byId('talks'), rowOf = id => [...list.querySelectorAll('a')].find(row => row.hash === `#${id}`), parts = () => [...talk.children].filter(part => !part.matches('.top, .start'))
const open = next => {
  now.parts = parts(); now.draft = text.value; now.top = held ? null : scrollY; now.title = byId('title').textContent
  const from = now
  now = next
  following = null
  refocus(talk, () => {
    from.parts.forEach(part => part.remove())
    byId('title').textContent = now.title
    byId('start').hidden = !now.fresh
    talk.append(...now.parts)
    offerNext()
    scrollTo(0, now.fresh ? 0 : now.top ?? last()); showEnd()
    if (now.running && !now.decide) follows(now.running.turn)
  })
  list.querySelector('[aria-current]')?.removeAttribute('aria-current')
  rowOf(now.id)?.setAttribute('aria-current', 'true')
  rowOf(now.id)?.querySelector('.tag')?.remove()
  if (from.decide) needs(from)
  text.value = now.draft; resize(text)
  const due = !!now.decide && !now.later
  if (ask.open !== due) card(due); else resize(bar, () => { byId('waiting').hidden = !now.later })
  buttons()
}
const needs = home => rowOf(home.id)?.insertAdjacentHTML('beforeend', '<span class="tag">답 필요</span>')
const known = id => {
  if (!talks.has(id) && older[id]) {
    const [when, turns] = older[id], row = rowOf(id)
    const said = turns.map(([asked, words]) => { const turn = copyOf('turn'); turn.firstElementChild.append(Object.assign(document.createElement('p'), { textContent: asked })); turn.lastElementChild.insertAdjacentHTML('beforebegin', words); turn.lastElementChild.append(byId('after').content.cloneNode(true)); return turn })
    talks.set(id, { id, title: row.textContent.trim(), draft: '', top: null, parts: [Object.assign(document.createElement('p'), { className: 'when', textContent: when }), ...said] })
  }
  return talks.get(id)
}
addEventListener('hashchange', () => { const next = location.hash ? known(location.hash.slice(1)) : talks.get('moving'); if (next && next !== now) open(next) })

/* ---------- The scroll ---------- */

// Something new follows only until the first line of the answer has reached the top, and never against a person who scrolls.
let following = null
const page = document.documentElement, last = () => page.scrollHeight - innerHeight, atEnd = () => last() - scrollY < 80
const goTo = (top, soft = !reduced()) => scrollTo({ top, behavior: soft ? 'smooth' : 'instant' })
for (const type of ['wheel', 'touchmove', 'keydown']) addEventListener(type, event => { if (type !== 'keydown' || /^(Arrow|Page|Home|End)/.test(event.key) && event.target !== text) following = null }, { passive: true })
const step = () => {
  if (!following) return
  const first = following.querySelector('.said').nextElementSibling, top = scrollY + first.getBoundingClientRect().top - 80, goal = Math.min(top, last())
  if (goal > scrollY + .5) scrollTo(0, reduced() ? goal : scrollY + Math.max(1, (goal - scrollY) * .16))
  if (scrollY >= top - 1) { following = null; showEnd() }
  requestAnimationFrame(step)
}
const follows = turn => { const idle = !following; following = turn; if (idle) requestAnimationFrame(step) }
const ending = byId('end')
const showEnd = () => { ending.inert = !!following || atEnd() || !byId('start').hidden }
addEventListener('scroll', showEnd, { passive: true })
ending.addEventListener('click', () => goTo(last()))
// The end of the conversation moves with the height of the field or the card.
let held = true
addEventListener('scroll', () => { held = atEnd() }, { passive: true })
const keep = () => { if (held && (!following || now.decide)) scrollTo(0, last()); showEnd() }
new ResizeObserver(keep).observe(bar)
addEventListener('resize', keep) // such as when the keyboard of a phone comes

/* ---------- One turn ---------- */

const say = (words, home = now) => { if (home === now) byId('heard').textContent = words }

const pause = (run, time) => new Promise((done, stop) => { run.stop = stop; setTimeout(done, time) })
const put = (turn, html) => { const node = typeof html === 'string' ? Object.assign(document.createElement('template'), { innerHTML: html }).content.firstElementChild : html; turn.querySelector('.after').before(node); return node }
const trouble = (title, words, button, go) => {
  const box = copyOf('trouble'), [name, remark, press] = box.children
  name.lastElementChild.textContent = title; remark.textContent = words; press.textContent = button
  press.onclick = () => { box.remove(); go() }
  return box
}
const work = (turn, words) => {
  let line = turn.querySelector('.work')
  if (!line) { line = put(turn, '<details class="work"><summary><span></span></summary><ol></ol></details>'); line.querySelector('span').textContent = words }
  else refocus(line.querySelector('summary'), () => { line.querySelector('span').textContent = words; if (line.ended) line.removeAttribute('aria-busy') })
  return line
}
// Word by word at the end. A row or a file comes when it is complete.
const write = async (run, from, into) => {
  for (const node of [...from.childNodes]) {
    if (node.nodeType === 3) for (const part of node.data.match(/\s*\S+\s*|\s+/g) ?? []) {
      const word = document.createElement('span')
      word.textContent = part
      into.append(word)
      word.animate({ opacity: [0, 1] }, { duration: 200, easing: 'ease-out' })
      await pause(run, 45)
    } else { const copy = node.cloneNode(false); into.append(copy); await write(run, node, copy) }
  }
  for (const word of [...into.children].filter(child => child.matches('span:not([class])'))) word.replaceWith(word.textContent)
  into.normalize()
}

const answer = async (turn, reply, from = 0) => {
  const home = turn.home, run = home.running = { turn }, said = turn.querySelector('.said')
  turn.ariaBusy = 'true'
  turn.reply = reply
  buttons()
  if (home === now) follows(turn)
  say('답변을 준비합니다.', home)
  try {
    if (!from) {
      const slow = setTimeout(() => said.append(Object.assign(document.createElement('p'), { className: 'remark', textContent: '보내는 중…' })), 1000)
      if (!navigator.onLine) { clearTimeout(slow); throw new Error('unsent') }
      await pause(run, 250)
      clearTimeout(slow); said.querySelector('.remark')?.remove()
      const line = work(turn, reply.doing[0])
      line.ariaBusy = 'true'; line.ended = false
      const list = line.querySelector('ol'), mark = words => { if (list.lastElementChild) list.lastElementChild.removeAttribute('aria-current'); if (words) { const item = document.createElement('li'); item.textContent = words; item.ariaCurrent = 'step'; list.append(item) } }
      list.replaceChildren()
      for (const [index, words] of reply.doing.entries()) { if (index) work(turn, words); mark(reply.steps[index]); await pause(run, 1400) }
      mark()
      line.ended = true
      if (reply.steps.length) work(turn, `${reply.steps.length}단계`); else line.remove()
      if (reply.approval) {
        const given = await question(run, home)
        if (home === now) follows(turn)
        put(turn, `<p class="remark">${{ always: '항상 허용', once: '한 번 허용', no: '거부함' }[given]}: 한결이사에 예약 신청</p>`)
        run.words = given === 'no' ? reply.refused : reply.words
      }
    }
    const words = turn.words = run.words ?? turn.words ?? reply.words
    for (let index = from; index < words.length; index++) {
      const whole = Object.assign(document.createElement('template'), { innerHTML: words[index] }).content.firstElementChild
      if (whole.matches('.panel')) { put(turn, whole).classList.add('arrive'); await pause(run, 200) }
      else await write(run, whole, put(turn, whole.cloneNode(false)))
      if (reply.fails === index + 1 && !turn.failed) { turn.failed = true; throw Object.assign(new Error('broken'), { at: index + 1 }) }
    }
    end(turn, '답변이 끝났습니다.')
  } catch (error) {
    const line = turn.querySelector('.work')
    if (line) { line.ended = true; line.removeAttribute('aria-busy'); line.querySelector('[aria-current]')?.removeAttribute('aria-current') }
    if (error?.message === 'unsent') {
      said.append(trouble('보내지 못함', '메시지는 그대로 있습니다. 연결되면 다시 보내 주세요.', '다시 보내기', () => queue(turn, reply)))
      end(turn, '', false)
    } else if (error?.message === 'broken') {
      put(turn, trouble('답변이 중간에 끊김', '연결이 끊겼습니다. 여기까지 쓴 내용은 그대로 있습니다.', '이어서 쓰기', () => queue(turn, reply, error.at)))
      end(turn, '', false)
    } else if (error === 'stopped') {
      if (line && !turn.querySelector('.work ~ :not(.after)')) line.querySelector('span').textContent = '멈춘 작업'
      put(turn, '<p class="remark">답변을 멈췄습니다.</p>')
      end(turn, '답변을 멈췄습니다.')
    } else throw error
  }
}
const end = (turn, words, whole = true) => {
  turn.home.running = null
  turn.removeAttribute('aria-busy')
  if (whole) turn.querySelector('.after').replaceChildren(byId('after').content.cloneNode(true))
  say(words, turn.home)
  if (turn.home !== now) return
  showEnd()
  offerNext()
  buttons()
}
const queue = (turn, reply, from) => { turn.home ??= now; turn.home.line = (turn.home.line ?? Promise.resolve()).then(() => answer(turn, reply, from)) }

// What fits next, and has not been asked.
const offerNext = () => {
  for (const place of talk.querySelectorAll('section > .next')) place.remove()
  const asked = [...talk.querySelectorAll('.said > p')].map(p => p.textContent), left = replies.filter(reply => !asked.includes(reply.ask)), turn = talk.lastElementChild
  if (now.id !== 'moving' && !now.offers || now.running || !left.length || !turn.matches('section') || turn.querySelector('[role="alert"]')) return
  const place = Object.assign(document.createElement('div'), { className: 'next' })
  place.append(...left.map(reply => Object.assign(document.createElement('button'), { type: 'button', className: 'small', innerHTML: `<span>${reply.ask}</span>`, onclick: () => send(reply.ask) })))
  turn.append(place)
}

/* ---------- The question in the place of the field ---------- */

let came = 0
const card = open => {
  came = performance.now()
  now.later = !open && !!now.decide
  resize(bar, () => {
    byId('write').hidden = open
    byId('waiting').hidden = !now.later
    if (open) ask.show(); else ask.close()
  })
  if (!open) byId('write').animate({ opacity: [0, 1], filter: reduced() ? 'none' : ['blur(6px)', 'blur(0)'] }, 200)
}
const question = (run, home) => new Promise((done, stop) => {
  const close = (then, value) => { const open = ask.open; home.decide = null; home.later = false; if (open) card(false); else resize(bar, () => { byId('waiting').hidden = true }); then(value) }
  home.decide = given => { close(done, given); text.focus({ preventScroll: true }) }
  run.stop = why => close(stop, why)
  if (home === now) card(true); else needs(home)
  say('도우미가 허용을 기다립니다.', home)
})
ask.addEventListener('click', event => {
  const button = event.target.closest('button')
  if (!button || performance.now() - came < 700) return // it may be a tap that was meant for the field
  if (button.value) now.decide(button.value); else { card(false); text.focus({ preventScroll: true }); buttons() }
})
byId('waiting').addEventListener('click', () => card(true))
addEventListener('keydown', event => { if (event.key === 'Escape' && ask.open && !event.isComposing) byId('later').click() })

/* ---------- The field ---------- */

const files = byId('added'), ready = () => (text.value.trim() || files.children.length) && ![...files.children].some(file => file.dataset.state)
let turned = 0
const buttons = () => {
  const written = !!text.value.trim() || files.children.length > 0, was = byId('halt').hidden
  byId('halt').hidden = !now.running
  byId('send').hidden = !!now.running && !written
  byId('send').disabled = !ready()
  if (was !== byId('halt').hidden) turned = performance.now()
}
const send = words => {
  const began = !byId('start').hidden, was = byId('write').getBoundingClientRect().top
  byId('start').hidden = true
  for (const place of talk.querySelectorAll('section > .next')) place.remove()
  const turn = copyOf('turn'), said = turn.firstElementChild
  for (const file of words ? [] : files.children) {
    const panel = document.createElement('div'), row = document.createElement('div')
    panel.className = 'panel files'; row.className = 'row'
    row.append(...[...file.children].slice(0, 2).map(part => part.cloneNode(true)))
    panel.append(row); said.append(panel)
  }
  const own = words ?? text.value.trim()
  if (own) said.append(Object.assign(document.createElement('p'), { textContent: own }))
  if (!words) resize(byId('write'), () => { text.value = ''; files.replaceChildren(); files.hidden = true; resize(text) })
  talk.append(turn)
  said.classList.add('arrive')
  if (now.fresh) {
    now.fresh = false; now.offers = true
    byId('title').textContent = own || '파일'
    const row = Object.assign(document.createElement('a'), { href: `#${now.id}`, ariaCurrent: 'true', innerHTML: '<span></span>' })
    row.firstChild.textContent = byId('title').textContent
    byId('today').prepend(row)
    history.replaceState(history.state, '', row.href)
  }
  // The field goes down to its place in one movement.
  if (began && !reduced()) {
    const [time, ...curve] = getComputedStyle(text).getPropertyValue('--design-motion-move').trim().split(/\s(?=linear|cubic|ease)/)
    byId('write').animate({ translate: [`0 ${was - byId('write').getBoundingClientRect().top}px`, '0 0'] }, { duration: parseFloat(time), easing: curve.join(' ') || 'ease-out' })
  }
  follows(turn)
  queue(turn, replies.find(reply => reply.ask === own) ?? other)
  buttons()
}
text.addEventListener('input', () => { resize(text); buttons() })
text.addEventListener('keydown', event => {
  if (event.key !== 'Enter' || event.shiftKey || event.isComposing || event.keyCode === 229 || !matchMedia('(hover: hover) and (pointer: fine)').matches) return
  event.preventDefault()
  if (ready()) send()
})
byId('write').addEventListener('submit', event => { event.preventDefault(); if (ready()) send() })
byId('halt').addEventListener('click', () => { if (performance.now() - turned > 700) now.running?.stop?.('stopped') }) // a quick second tap on Send does not stop the answer

const size = bytes => bytes < 1e6 ? `${Math.max(1, Math.round(bytes / 1e3))}KB` : `${(bytes / 1e6).toFixed(1)}MB`
const upload = async file => {
  const row = copyOf('upload'), [, words, out] = row.children, [name, state] = words.children, kind = file.name.split('.').pop().toUpperCase()
  name.textContent = file.name
  out.ariaLabel = out.title = `${file.name} 빼기`
  out.onclick = () => { resize(byId('write'), () => { row.remove(); files.hidden = !files.children.length }); buttons(); text.focus() }
  resize(byId('write'), () => { files.hidden = false; files.append(row) })
  row.dataset.state = 'loading'
  buttons()
  if (file.size > 10e6) { row.dataset.state = 'failed'; state.className = 'alert'; state.textContent = '10MB를 넘어 올리지 못함'; return }
  for (let done = 0; done < 100; done += 20) { state.textContent = `올리는 중 ${done}%`; await new Promise(next => setTimeout(next, 250)) }
  delete row.dataset.state
  state.textContent = `${kind} · ${size(file.size)}`
  buttons()
}
byId('add').addEventListener('click', () => {
  const pick = Object.assign(document.createElement('input'), { type: 'file', multiple: true })
  pick.onchange = () => { for (const file of pick.files) upload(file); text.focus() }
  pick.click()
})

/* ---------- Below an answer ---------- */

const plain = turn => [...turn.children].filter(part => !part.matches('.said, .work, .after, .next, .detail')).map(part => part.innerText).join('\n\n')
talk.addEventListener('click', async event => {
  const button = event.target.closest('[data-do]'), turn = button?.closest('section')
  if (!button) return
  if (button.dataset.do === 'copy') {
    await navigator.clipboard.writeText(plain(turn))
    button.firstElementChild.classList.add('on'); say('복사했습니다.')
    clearTimeout(button.timer); button.timer = setTimeout(() => button.firstElementChild.classList.remove('on'), 2000)
  } else if (button.dataset.do === 'share') navigator.share?.({ text: plain(turn) }).catch(() => {})
  else if (!now.running) {
    const own = turn.querySelector('.said > p')?.textContent, reply = turn.reply ?? { ...other, words: [...turn.children].filter(part => !part.matches('.said, .work, .after, .next')).map(part => part.outerHTML), doing: ['다시 확인하는 중'] }
    for (const part of [...turn.children]) if (!part.matches('.said, .after')) part.remove()
    turn.words = null
    queue(turn, replies.find(item => item.ask === own) ?? reply)
  }
})

/* ---------- A new conversation ---------- */

byId('fresh').addEventListener('click', () => {
  if (!now.fresh) {
    const next = { id: `new-${talks.size}`, title: '새 대화', draft: '', parts: [], fresh: true }
    talks.set(next.id, next)
    history.pushState({ steps: history.state?.steps >= 0 ? history.state.steps + 1 : -1 }, '', `#${next.id}`)
    open(next)
  }
  text.focus({ preventScroll: true })
})
byId('starts').addEventListener('click', event => {
  const { draft } = event.target.closest('button').dataset
  if (!draft) return send(event.target.closest('button').textContent.trim())
  text.value = draft; text.focus(); resize(text); buttons()
})
const connection = () => resize(bar, () => { byId('state').textContent = navigator.onLine ? '' : '인터넷에 연결되어 있지 않습니다.' })
addEventListener('online', connection); addEventListener('offline', connection)

for (const place of talk.querySelectorAll('.after')) place.replaceChildren(byId('after').content.cloneNode(true))
offerNext()
side(list)
for (const row of list.querySelectorAll('.list a')) row.title = row.textContent.trim()
const first = known(location.hash.slice(1))
if (first && first !== now) open(first)
resize(text)
scrollTo(0, last())
showEnd()
if (matchMedia('(hover: hover) and (pointer: fine)').matches) text.focus({ preventScroll: true }) // people with a keyboard can type at once
