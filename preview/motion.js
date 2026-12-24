const one = id => document.getElementById(id), slow = one('slow'), rate = () => slow.checked ? .2 : 1

// Slow motion for the movements the browser runs
const brake = () => {
  if (!slow.checked) return
  for (const move of document.getAnimations()) if (move.timeline === document.timeline && move.playbackRate === 1) move.playbackRate = .2
  requestAnimationFrame(brake)
}
slow.addEventListener('change', brake)

// A place that a spring calculated in every frame moves. A new goal takes over the speed it has.
const glide = (place, response, damping = 1) => {
  let at = 0, speed = 0, frame = 0, last = null // when the place was last drawn, while it moves
  const stop = () => { cancelAnimationFrame(frame); speed = 0; last = null }
  return {
    get at() { return at },
    put(to) { stop(); place(at = to) },
    go(goal, thrown = speed, gone = Infinity) {
      cancelAnimationFrame(frame)
      if (reduced()) return this.put(Math.min(goal, gone))
      const move = spring(at - goal, thrown, gone < goal ? 2 * response : response, damping) // as in drag()
      const start = last ?? performance.now()
      const step = now => {
        let left
        last = now
        ;[left, speed] = move(Math.max(0, now - start) * rate())
        place(at = goal + left)
        if (at >= gone || Math.abs(left) < .2 && Math.abs(speed) < .01) { if (at < gone) place(at = goal); return stop() }
        frame = requestAnimationFrame(step)
      }
      frame = requestAnimationFrame(step)
    },
  }
}

// The mark of a choice, three times. A press in one lane chooses in all of them.
const lanes = one('mark'), lane = document.querySelector('[data-lane="real"] .segmented'), wide = () => parseFloat(getComputedStyle(lane.querySelector('label')).width)
let chosen = 0
const slide = glide(to => lane.style.setProperty('--left', `${to - chosen * wide()}px`), 350, .88) // motion.move
const pick = value => {
  for (const input of lanes.querySelectorAll('input')) input.checked = input.value === value
  chosen = +value
  lane.style.setProperty('--left', `${slide.at - chosen * wide()}px`)
  slide.go(chosen * wide())
}
lanes.addEventListener('change', event => pick(event.target.value))
addEventListener('resize', () => slide.put(chosen * wide()))
one('again').addEventListener('click', () => {
  pick('3')
  setTimeout(() => pick('0'), 130 / rate())
})

// One hand holds two sheets. Let go, the left one takes a curve and the right one a spring with the speed of the hand.
const hands = one('hands'), [left, right] = hands.querySelectorAll('[data-card]'), out = 192
const thrown = glide(to => { right.style.translate = `0 ${to}px` }, 300) // motion.enter
const curve = (to, transition) => { left.style.transition = transition; left.style.translate = `0 ${to}px` }
let grip = null, back = 0
hands.addEventListener('pointerdown', event => {
  const stage = event.target.closest('[data-hand]')
  if (!stage || grip || event.button) return
  stage.setPointerCapture(event.pointerId)
  clearTimeout(back)
  const card = stage.firstElementChild, at = card === right ? thrown.at : card.getBoundingClientRect().top - card.offsetTop - stage.getBoundingClientRect().top
  grip = { id: event.pointerId, from: event.clientY - at, trail: [] }
  thrown.put(at)
  curve(at, 'none')
})
hands.addEventListener('pointermove', event => {
  if (event.pointerId !== grip?.id) return
  const to = Math.min(out, Math.max(0, event.clientY - grip.from))
  thrown.put(to)
  curve(to, 'none')
  grip.trail.push([event.timeStamp, to])
})
for (const type of ['pointerup', 'pointercancel']) hands.addEventListener(type, event => {
  if (event.pointerId !== grip?.id) return
  const speed = type === 'pointerup' ? pace(grip.trail, event.timeStamp) : 0, away = thrown.at + speed * 200 > out / 2
  grip = null
  curve(away ? out : 0, reduced() ? 'none' : 'translate .3s ease-out')
  thrown.go(away ? out * 1.5 : 0, speed, away ? out : Infinity)
  if (away) back = setTimeout(() => { curve(0, reduced() ? 'none' : 'translate var(--design-motion-enter)'); thrown.go(0, 0) }, 900 / rate())
})
drag(one('real'))

// A spring with a strong bounce as a CSS curve, to show what a bounce does to a color
const bounce = spring(-1, 0, 300, .3)
one('color').querySelector('[data-spring]').style.setProperty('--bounce', `.9s linear(${Array.from({ length: 55 }, (_, frame) => frame < 54 ? (1 + bounce(frame * 900 / 54)[0]).toFixed(3) : 1)})`) // motion.html uses it unless people want less motion

for (const button of document.querySelectorAll('[data-turn]')) button.addEventListener('click', () => button.previousElementSibling.toggleAttribute('data-gone'))

// A row goes and comes back
one('erase').addEventListener('click', () => {
  const [curve, spring] = [...one('rows').querySelectorAll('.panel')].map(list => list.children[1]), gone = curve.classList.toggle('leave')
  room(spring, !gone)
  one('erase').textContent = gone ? '되돌리기' : '달걀 삭제'
})

// A text goes out of focus and comes back as another one
let word = 0
one('reword').addEventListener('click', () => {
  word = 1 - word
  for (const text of document.querySelectorAll('[data-word]')) refocus(text, () => { text.textContent = ['3일 남음', '내일 도착'][word] })
})
