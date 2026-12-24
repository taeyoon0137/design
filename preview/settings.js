const byId = id => document.getElementById(id), mine = byId('mine'), sheetGone = 180 // ms until a closing sheet uncovers the list

// The error shows after the person leaves the field and goes away as soon as it is fixed
const tooSmall = () => +digits(byId('budget').value) <= 486300
separate(byId('budget'))
byId('budget').addEventListener('change', () => byId('budget').setAttribute('aria-invalid', tooSmall()))
byId('budget').addEventListener('input', () => { if (!tooSmall()) byId('budget').setAttribute('aria-invalid', false) })

byId('remind').addEventListener('change', event => { byId('sound').disabled = !event.target.checked })

// Make a kind, or open one to rename or delete it
const nameOf = row => row.children[0].textContent, rows = () => [...mine.querySelectorAll('button:not(.leave, [data-new])')]
const taken = () => ['식비', '생활', '교통', '주거', '선물', ...rows().filter(row => row !== opened).map(nameOf)].includes(byId('name').value.trim())
let label
const ready = () => { // a button that is off says what is missing
  const name = byId('name').value.trim(), same = opened && name === nameOf(opened)
  const text = !name ? '이름 입력' : same || taken() ? '다른 이름 입력' : opened ? '저장' : '추가'
  byId('save').disabled = !name || same || taken()
  if (text !== label) refocus(byId('save-name'), () => { byId('save-name').textContent = text })
  label = text
}
let opened
mine.addEventListener('click', event => {
  const button = event.target.closest('button')
  if (!button) return
  opened = 'new' in button.dataset ? null : button
  byId('kind-title').textContent = opened ? '분류 수정' : '분류 추가'
  byId('delete').hidden = !opened
  byId('name').value = opened ? nameOf(opened) : ''
  byId('name').setAttribute('aria-invalid', false)
  ready()
  byId('kind').showModal()
})
byId('name').addEventListener('input', () => {
  byId('name').setAttribute('aria-invalid', taken())
  ready()
})
byId('save').addEventListener('click', () => {
  const name = byId('name').value.trim()
  byId('kind').close()
  setTimeout(() => {
    if (opened) { opened.children[0].textContent = name; return }
    const row = byId('row').content.firstElementChild.cloneNode(true)
    row.children[0].textContent = name
    mine.querySelector('[data-new]').before(row)
    room(row, true)
  }, sheetGone)
})
byId('delete').addEventListener('click', () => {
  const row = opened
  byId('kind').close()
  setTimeout(() => {
    mine.querySelector('[data-new]').focus({ preventScroll: true })
    room(row, false)
    offer(byId('undo'), `${nameOf(row)} 삭제됨`, () => {
      room(row, true)
      row.focus({ preventScroll: true })
    }, () => row.remove())
  }, sheetGone)
})

let copied
byId('invite').addEventListener('click', async () => {
  await navigator.clipboard.writeText('https://example.com/invite')
  byId('copied').classList.add('on')
  clearTimeout(copied)
  copied = setTimeout(() => byId('copied').classList.remove('on'), 2000)
})

byId('ask').addEventListener('close', () => {
  if (byId('ask').returnValue !== 'erase') return
  count(byId('left'), 0)
  byId('invite').focus({ preventScroll: true }) // the button that asked turns off
  byId('erase').disabled = true
})
