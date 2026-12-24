const byId = id => document.getElementById(id), sheetGone = 180 // ms until a closing sheet uncovers the list
const kept = panel => [...panel.children].filter(row => !row.matches('.leave')), cost = row => +digits(row.lastElementChild.textContent)
const won = number => `${number.toLocaleString('ko')}원`
const before = 568300 // what was spent from the 1st to the 22nd of last month

// The total and the line below it always come from the rows of the month in sight
const spent = list => [...list.querySelectorAll('.list')].flatMap(kept).reduce((sum, row) => sum + cost(row), 0)
const remark = (month, sum) => {
  if (!sum) return '지출 내역 없음'
  if (month === '11') return `하루 평균 ${won(Math.round(sum / 30))}`
  return sum === before ? '지난달 같은 기간과 같음' : `지난달 같은 기간 대비 ${won(Math.abs(sum - before))} ${sum < before ? '감소' : '증가'}`
}
let said = byId('note').textContent
const recount = () => {
  const { value } = byId('months').querySelector('[aria-pressed="true"]'), sum = spent(byId('lists').querySelector(`[data-month="${value}"]`)), text = remark(value, sum)
  count(byId('total'), sum)
  if (text !== said) refocus(byId('note'), () => { byId('note').textContent = text })
  said = text
}

// Another month takes the place of the list
const turn = button => {
  if (button.ariaPressed === 'true') return
  choose(button)
  refocus(byId('lists'), () => { for (const list of byId('lists').children) list.hidden = list.dataset.month !== button.value })
  refocus(byId('month'), () => { byId('month').textContent = `${button.textContent} 지출` })
  recount()
}
const thisMonth = byId('months').firstElementChild
byId('months').addEventListener('click', event => { const button = event.target.closest('button'); if (button) turn(button) })

// Write a new one
separate(byId('amount'))
let label
const check = () => { // a button that is off says what is missing
  const missing = !+digits(byId('amount').value) ? '금액 입력' : !byId('day').validity.valid ? '날짜 선택' : '', text = missing || '추가'
  byId('save').disabled = !!missing
  if (text !== label) refocus(byId('save-name'), () => { byId('save-name').textContent = text })
  label = text
}
byId('amount').addEventListener('input', check)
byId('day').addEventListener('input', check)
byId('kinds').addEventListener('click', event => { const button = event.target.closest('button'); if (button) choose(button) })
byId('add').addEventListener('click', () => {
  byId('amount').value = byId('memo').value = ''
  byId('day').value = byId('day').max
  choose(byId('kinds').firstElementChild)
  check()
  byId('write').showModal()
})
byId('save').addEventListener('click', async () => {
  await busy(byId('save'), () => new Promise(done => setTimeout(done, 700))) // your request goes here
  byId('write').close()
  const kind = byId('kinds').querySelector('[aria-pressed="true"]'), row = byId('row').content.firstElementChild.cloneNode(true), [symbol, name, amount] = row.children
  symbol.firstElementChild.setAttribute('href', kind.querySelector('use').getAttribute('href'))
  name.textContent = byId('memo').value.trim() || kind.textContent
  row.dataset.kind = symbol.ariaLabel = kind.textContent
  amount.firstElementChild.textContent = `${byId('amount').value}원`
  setTimeout(() => {
    turn(thisMonth)
    document.querySelector(`[data-day="${byId('day').value}"] > .list`).prepend(row)
    room(row, true)
    recount()
  }, sheetGone)
})

// Open one, delete it, take the deletion back
let opened
document.querySelector('main').addEventListener('click', event => {
  opened = event.target.closest('.list > button') ?? opened
  if (!event.target.closest('.list > button')) return
  byId('open-title').textContent = opened.children[1].textContent
  byId('open-amount').textContent = opened.lastElementChild.textContent
  byId('open-day').textContent = opened.closest('section').querySelector('h2').textContent
  byId('open-kind').textContent = opened.dataset.kind
  byId('open').showModal()
})
drag(byId('open'))
byId('delete').addEventListener('click', () => {
  const row = opened, rows = kept(row.parentElement), at = rows.indexOf(row)
  byId('open').close()
  setTimeout(() => {
    (rows[at + 1] ?? rows[at - 1] ?? byId('add')).focus({ preventScroll: true })
    room(row, false)
    recount()
    offer(byId('undo'), `${row.children[1].textContent} 삭제됨`, () => {
      turn(byId('months').querySelector(`[value="${row.closest('[data-month]').dataset.month}"]`))
      room(row, true)
      row.focus({ preventScroll: true })
      recount()
    }, () => row.remove())
  }, sheetGone)
})
