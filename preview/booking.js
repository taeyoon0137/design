const byId = id => document.getElementById(id), days = byId('days'), times = byId('times')
const taken = { 22: ['10:00', '3:00'], 23: ['10:30', '1:00', '3:30'], 24: ['11:00', '1:30', '2:00'], 26: ['11:30', '4:00'], 27: ['10:00', '10:30', '2:30'] }
const chosen = group => group.querySelector('[aria-pressed="true"]')

let booked, told
const show = () => {
  const day = chosen(days), time = chosen(times)
  const date = `${day.lastElementChild.textContent}일 ${day.firstElementChild.textContent}요일`
  const at = time && `${time.closest('section').querySelector('h3').textContent} ${time.textContent}`
  const slot = at && `${date} ${at}`, done = !!slot && slot === booked, label = byId('book').lastElementChild
  const text = slot || '시간 선택'
  if (!told) byId('slot').textContent = text
  else if (told !== text) refocus(byId('slot'), () => { byId('slot').textContent = text })
  told = text
  label.hidden = !slot
  label.classList.toggle('on', done)
  byId('book').ariaLabel = done ? '예약 완료' : null
  byId('book').disabled = !slot || done
  return slot
}
days.addEventListener('click', event => {
  const button = event.target.closest('button')
  if (!button) return
  choose(button)
  refocus(byId('date'), () => { byId('date').textContent = `12월 ${button.lastElementChild.textContent}일 ${button.firstElementChild.textContent}요일` })
  for (const time of times.querySelectorAll('button')) {
    time.disabled = taken[button.lastElementChild.textContent].includes(time.textContent)
    if (time.disabled) time.setAttribute('aria-pressed', 'false')
  }
  show()
})
times.addEventListener('click', event => {
  const button = event.target.closest('button')
  if (!button) return
  const other = chosen(times)
  if (other && other.parentElement !== button.parentElement) other.setAttribute('aria-pressed', 'false') // one time of the day, in two groups
  choose(button)
  byId('failed').classList.add('leave')
  show()
})
byId('services').addEventListener('click', event => {
  const button = event.target.closest('.list > button')
  if (button) { choose(button); refocus(byId('service'), () => { byId('service').innerHTML = button.firstElementChild.innerHTML }) }
})
drag(byId('services'))
byId('book').addEventListener('click', async () => {
  const slot = show(), time = chosen(times)
  const free = await busy(byId('book'), () => new Promise(done => setTimeout(() => done(time.textContent !== '4:30'), 900))) // your request goes here. In this demo, 4:30 is always just gone.
  const held = document.activeElement === byId('book') // the button turns off now, so its focus moves to the times
  if (!free) {
    taken[chosen(days).lastElementChild.textContent].push(time.textContent)
    time.disabled = true
    time.setAttribute('aria-pressed', 'false')
    byId('failed').textContent = '이미 예약된 시간입니다. 다른 시간을 선택하세요.'
    byId('failed').classList.remove('leave')
    show()
    if (held) [...times.querySelectorAll('button:not(:disabled)')].at(-1).focus()
    return
  }
  booked = slot
  show()
  if (held) time.focus({ preventScroll: true })
  offer(byId('undo'), '예약 완료', () => { booked = null; show(); byId('book').focus({ preventScroll: true }) })
})
show()
