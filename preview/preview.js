for (const panel of document.querySelectorAll('section')) {
  panel.innerHTML = `<header><h2>${panel.getAttribute('aria-label')}</h2><button>모두 펼치기</button></header>
    <input type="search" aria-label="문서 검색" placeholder="문서 검색">
    <details><summary>프로젝트 가이드</summary><small>공유 · 편집 가능</small></details>
    <details><summary>디자인 리뷰 기록</summary><small>공유 · 읽기 전용</small></details>
    <details><summary>아이디어 노트</summary><small>개인 문서</small></details>
    <p role="status" hidden>검색 결과가 없습니다.</p>`
  const rows = [...panel.querySelectorAll('details')]
  const button = panel.querySelector('button')
  const visible = () => rows.filter(row => !row.hidden)
  function update() {
    button.disabled = !visible().length
    panel.querySelector('p').hidden = !button.disabled
    button.textContent = visible().length && visible().every(row => row.open) ? '모두 접기' : '모두 펼치기'
  }
  panel.querySelector('input').oninput = event => {
    for (const row of rows) row.hidden = !row.querySelector('summary').textContent.includes(event.target.value.trim())
    update()
  }
  for (const row of rows) row.ontoggle = update
  button.onclick = () => {
    const open = !visible().every(row => row.open)
    for (const row of visible()) row.open = open
    update()
  }
}
