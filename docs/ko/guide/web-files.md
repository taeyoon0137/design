# 웹 파일 자세히 보기

화면, 시트, 행의 컨트롤 마크업과 클래스 예시입니다. 코드는 컨트롤 작성법만 참고하세요. 규칙은 [웹 파일](../DESIGN.md#web-files), 요소와 배치 순서는 [계획](planning.md)을 따르세요.

## 화면

모든 콘텐츠를 `main` 하나에 넣으세요. `main`과 같은 수준에는 `.bar`, `.float`, `.notice`, `dialog`, 메뉴만 두세요.

```html
<!doctype html>
<html lang="ko">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>케이크 주문</title>
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="controls.css">
<script src="moves.js"></script>

<main>
  <header>
    <div class="detail">
      <h1>레몬 케이크</h1>
      <p>4~12인분</p>
    </div>
    <section>
      <h2>크기</h2>
      <div class="choices" role="group" aria-label="크기">
        <button aria-pressed="false" onclick="pick(this)">미니</button>
        <button aria-pressed="false" onclick="pick(this)">소</button>
        <button aria-pressed="false" onclick="pick(this)">대</button>
      </div>
    </section>
  </header>
  <div class="fields">
    <label><span>받는 시각</span><input id="at" type="time" value="12:00" aria-errormessage="at-error" onchange="wrong(this)"></label>
    <p class="error" id="at-error" role="alert">시각을 입력하세요.</p>
    <label><span>이름</span><input id="who" autocomplete="name" aria-errormessage="who-error" onchange="wrong(this)"></label>
    <p class="error" id="who-error" role="alert">이름을 입력하세요.</p>
  </div>
</main>
<div class="bar">
  <p class="error" id="failed" role="alert"></p>
  <button class="main" id="order" disabled><span>크기 선택</span></button>
</div>

<script>
  const label = order.firstElementChild, sold = ['소'] // 예시 데이터: 그사이 품절됨
  let size
  const say = text => refocus(label, () => { label.textContent = text })
  const wrong = field => field.ariaInvalid = !field.value.trim()
  const pick = button => { size = button; choose(size); failed.textContent = ''; order.disabled = false; say(`${size.textContent} 주문`) }
  const send = async () => { // 실제 요청을 넣는 곳
    size.focus() // 버튼을 비활성화하기 전에
    order.disabled = true
    if (!sold.includes(size.textContent)) return say(`${at.value}에 받는 케이크 주문됨`)
    failed.textContent = `방금 ${size.textContent} 크기가 품절됐습니다. 다른 크기를 고르세요.`
    size.disabled = true
    size.ariaPressed = false
    say('크기 선택')
    size.parentElement.querySelector(':enabled')?.focus()
  }
  order.onclick = () => { const first = [at, who].filter(wrong)[0]; first ? first.focus() : busy(order, send) }
</script>
```

## 시트

시트는 `main`과 같은 수준에 두세요. `aria-haspopup="dialog"`가 있는 버튼에서 `fillings.showModal()`을 호출해 시트를 여세요.

```html
<dialog class="sheet" id="fillings" closedby="any" aria-labelledby="fillings-title">
  <div class="top"><button class="icon" aria-label="닫기" onclick="fillings.close()"><svg class="symbol" viewBox="0 0 256 256" fill="currentColor"><path d="M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z"/></svg></button></div>
  <h2 id="fillings-title" tabindex="-1" autofocus>속재료 선택</h2>
  <div class="list">
    <button aria-pressed="true" onclick="choose(this)"><span>레몬 커드 <small>달걀 포함</small></span><span>4,000원</span></button>
    <button aria-pressed="false" onclick="choose(this)"><span>라즈베리 <small>비건</small></span><span>3,000원</span></button>
  </div>
</dialog>
<script>drag(fillings)</script>
```

## 대화

```html
<main class="read" aria-live="polite">
  <div class="top">…</div>
  <section>
    <div class="said" role="group" aria-label="내 메시지"><p>두 제안 중 어느 쪽이 더 좋아?</p></div>
    <details class="work"><summary><span>2단계</span></summary><ol><li>제안서.pdf 읽음</li><li>추가 비용 비교함</li></ol></details>
    <p>첫 번째 제안입니다. 가격에 사다리차 비용이 들어 있습니다.</p>
    <div class="after" role="group" aria-label="답변"><button class="icon" type="button" aria-label="복사">…</button></div>
  </section>
</main>
<div class="bar">
  <form class="write chat">
    <button class="icon" type="button" aria-label="파일 추가">…</button>
    <textarea rows="1" aria-label="메시지" placeholder="메시지"></textarea>
    <button class="send stop" type="button" aria-label="멈추기" hidden>…</button>
    <button class="send" aria-label="보내기" disabled>…</button>
  </form>
</div>
```

각 요소가 언제 나타나는지는 [대화](conversation.md)에 있습니다. 승인과 여러 실패 상황까지 실제로 동작하는 페이지는 `preview/conversation.html`입니다.

## 행

해당하는 행을 복사하세요. 이름 다음에 읽을 내용은 `small`에 넣고 끝 쪽은 행마다 다른 정보가 있을 때만 쓰세요.

```html
<div class="list">
  <!-- 읽기만 하는 행 -->
  <div class="row"><span>고사리 <small>복도, 매주 물 주기</small></span></div>
  <!-- 화면을 여는 행. 시트를 열면 button aria-haspopup="dialog" -->
  <a href="#fern"><span>고사리 <small>복도, 매주 물 주기</small></span></a>
  <!-- 체크하는 행. 버튼이 따로 있음. 버튼이 없으면 label이 곧 행 -->
  <div class="row">
    <label><input type="checkbox"><span>고사리 <small class="beside">200 ml</small><small>복도</small></span></label>
    <button class="small">건너뛰기</button>
  </div>
  <!-- 비교하는 값이 있는 행 -->
  <div class="row"><span>분갈이 흙 <small>5월에 개봉</small></span><span><b>3 kg</b></span></div>
  <!-- 평소와 다른 상태를 보여 주는 행 -->
  <div class="row"><span>난초 <small>침실, 매주 물 주기</small></span><span class="tag alert">3일 지남</span></div>
  <!-- 버튼이 하나 있는 행 -->
  <div class="row"><span>바질 <small>아직 알림 없음</small></span><button class="small">알림 받기</button></div>
</div>
```

`ul.list`에서는 각 행을 `li` 안에 넣거나, `div class="row"` 대신 `li`를 씁니다.

## 클래스 찾기

**클래스를 쓰기 전에 `controls.css`에서 해당 클래스 위의 주석을 읽으세요.** 차트용 클래스는 없습니다.

| 보여 줄 것 | 쓰는 법 |
| --- | --- |
| 간격 | `main`, `header`, `section`, `.group`, `.detail`, `.items`. 무엇을 쓸지는 [레이아웃](layout.md#group-with-space)에 있습니다 |
| 글 한 편, 긴 답변 | `main.read`, 또는 `main.split` 안의 `.read` |
| 제목 | 화면에는 `h1`, 구역마다 `section` 안에 `h2`, 그 안의 묶음에는 `h3`. 행 위의 제목은 크고 회색입니다. 이름을 먼저 찾는 곳이면 `main`이나 `.group`에 `.minor`를 붙여 그 안의 제목을 모두 작고 옅게 만듭니다. [고르는 법](hierarchy.md#choose-the-title-of-a-group)을 참고하세요. 바뀌는 제목에는 `.more`가 있는 `button`을 넣습니다. `.icon` 버튼은 제목 끝에 두고, 화살표 버튼 두 개에는 `.arrow`를 붙입니다 |
| 읽거나 고르는 행 | [위](#rows)에서 보인 `.list`. 이름 앞에 `.symbol`을 둘 수 있습니다. 하나를 고르게 하려면 선택지마다 `button aria-pressed`를 씁니다 |
| 행 끝의 화살표 | `.panel` 안이나 다른 행이 아무것도 열지 않는 `.list` 안의 `a href`, `button aria-haspopup="dialog"`에 자동 표시. `.lined`를 써도 화살표가 표시됩니다. `.lined`는 행 사이에 구분선도 추가합니다. `dialog role="alertdialog"`로 먼저 묻는 행과 `.add`로 항목을 추가하는 행은 제외 |
| 완료한 항목 | 행 또는 목록에 `.done` 적용. 체크박스를 선택하면 해당 행이 자동으로 옅어집니다 |
| 열린 항목 옆의 목록, 행이 없을 때 | `main.split`과 `follow()`, `p.empty`. 좁은 창에서는 행의 이름이 항목의 제목이 되었다가 다시 행으로 돌아갑니다. 설정의 분류처럼 목록에 이름만 있으면 목록에 `.minor`를 붙여 더 좁게 만듭니다. 항목 안의 `.top`은 좁은 창에서만 보이지만 `.read` 안의 `.top`은 그대로 남습니다 |
| 아직 불러오는 내용 | 실제와 같은 행에 `span`과 `small`을 비워 두고, `.list`, `.panel`, `header`에 `aria-busy="true"`를 붙입니다. 글자 자리에는 막대가 보입니다 |
| 대화 목록처럼, 열린 화면 옆에서 다른 화면으로 가는 목록 | `main.read` 앞에 `id`가 있는 `nav.side`. 그 안에 좁은 창에서 쓸 `b`가 든 `.top`을 먼저 넣고, 묶음마다 `h2`와 `a href="#…"`의 `.list`가 든 `section`을 넣습니다. 열린 화면의 링크에는 `aria-current="true"`를 붙입니다. `main`의 `.top`은 그 `id`로 가는 `a.icon`과 `button.icon aria-controls`로 시작합니다. `side(nav)`를 호출하세요. 좁은 창에서는 열린 화면을 덮는 별도 화면이 됩니다 |
| 설정 | `.panel`, 시트에서는 `.list`. `span`이 든 `label`에 `select`, `input role="switch"`, `.segmented` 가운데 하나를 이어 넣습니다 |
| 입력란, 금액, 검색 | 입력란마다 `label`을 넣은 `.fields`, `label.amount`, `label.search`. 고르는 것이면 `span`과 `.choices`가 든 `.detail` |
| 오류 | `aria-invalid="true"`가 있는 입력란의 `label` 뒤, 또는 버튼 위에 `p.error`. `.bar`에서는 일이 잘되었다는 것을 `p role="status"`로 알립니다 |
| 목록의 필터 | 목록 위에 `.filters`, 필터마다 `button aria-pressed` |
| 사람 | `img.person`, 또는 이름의 머리글자를 넣은 `span.person`. 행의 맨 앞에 둡니다 |
| 개수 | 숫자만 넣은 `span.count`. 해당하는 글 뒤나 맨 끝에 둡니다 |
| 상태 | 상태를 나타내는 말을 넣은 `span.tag`. 행 끝이나 이름 뒤에 둡니다. 잘못된 것에는 `.tag.alert`. 행 하나에 표시도 하나이므로 `3일 지남`처럼 상태와 값을 함께 씁니다 |
| 직접 정하는 시간 | `.fields` 안의 `label`에 `input type="time"`. 자주 쓰는 시간 몇 개에는 `.choices` |
| 시간 축 | `.axis`에 `.hours`와 대상별 `.lane`을 두고 각 `.lane`에 `.entry`, `.entry.mine`, `button.gap`을 넣습니다. 일정은 제목으로 시작하고 사용자가 열 수 있을 때만 `button`으로 만듭니다. `--now`는 하루 내내 현재 시각으로 맞추고 이미 시작된 빈 시간은 현재 시각부터 표시합니다 |
| 비교하는 것 | `table.compare`. 세 개부터는 `div.scroll` 안에 넣습니다. 비교 항목의 이름은 값 옆이나 위에 둡니다. 결정을 좌우하는 내용은 첫 `tbody`에 이름 없는 행 하나로 넣습니다. 고른 대상의 `th`에 `aria-current="true"`를 붙이면 그 열이 채워집니다. 그 대상을 후보에서 탈락시키는 값에는 `td.out`, 없는 값에는 `td.unknown` |
| 사진 네 장이나 카드 두 장처럼 너비를 나누는 항목 | `.grid` 사용. 네 열 미만인 항목은 [레이아웃](layout.md#put-it-on-a-grid)에 따라 `.half` 또는 `.quarter` 적용 |
| 나란히 놓은 묶음 | `.columns`, 묶음마다 `section` |
| 짧은 선택지 | `.choices`, 일주일에는 `.days`, 보기 두 개에서 다섯 개에는 `.segmented`. 선택지마다 다르면서 꼭 필요한 정보는 `small`에 넣습니다. 길이가 있는 것은 `.axis`에 둡니다 |
| 핵심 수치 | 화면 상단에 `h1`을 포함한 `.figure` 배치. 행 개수나 요약은 제외 |
| 뒤로 가기와 주요 버튼 | `.top`에 `a.icon`과 제목을 담은 `b`를, `.bar`에 `button.main`을 넣습니다. 뒤로 가기는 탭의 방문 기록을 따르며 외부 진입 시 `href`를 씁니다. `h1` 위에서는 큰 제목이 바 아래로 들어가면 `b`의 제목이 나타납니다. 동적으로 추가한 `.top`에는 `barTitle(bar)`를 호출하세요 |
| 떠 있는 버튼 | `main` 옆의 `button.float`. 채워 가는 목록에 항목을 추가하는 곳에서는 `.main.icon`을 붙여 진한 원으로 만듭니다. 무언가를 새로 시작할 때는 `.bar` 안의 `button.main.new` |
| 보낼 글 | `textarea rows="1"`과 `button.send`가 든 `form.write`. 계속 보여야 하면 `.bar`에 넣습니다 |
| 대화 입력란 | `.bar`의 `form.write.chat`에 추가용 `button.icon`, `textarea rows="1"`, `button.send.stop`, `button.send` 배치. 사용하지 않는 버튼에 `hidden` 적용. 첨부 항목은 맨 앞의 `.added`에 표시 |
| 첫 메시지 전 | `main.read`의 `.top` 아래에 `.start` 배치. `header`, 예시 목록 `.list`, 답변이 틀릴 수 있다고 알리는 `p`를 넣고 전송 후 `hidden` 적용 |
| 대화의 문답 하나 | `main.read` 안의 `section`. 메시지마다 `p`를 넣은 `.said`를 두고, 답변은 따로 감싸지 않고 글로 이어 씁니다. 두 문답 사이에는 `p.when` |
| 답변이 나오기까지의 단계 | `summary`에 `span`이 있고 `ol`이 든 `details.work`. 작업 중에는 `aria-busy="true"`, 현재 단계에는 `aria-current="step"` |
| 답변 아래 | 동작마다 `.icon` 버튼을 넣은 `.after`, `button.small`을 최대 세 개 넣은 `.next`. `section`에 `aria-busy="true"`를 붙이면 답변이 늘어나는 동안 동작이 숨겨집니다 |
| 대화 첨부 파일 | `.said`나 답변에 `.panel.files`를 넣고 파일마다 한 행씩 배치 |
| 실패한 답변 | `p.failed`, `p.remark`, `button.small`이 든 `.detail`. 메시지를 보내지 못했으면 `.said`의 메시지 아래에 둡니다 |
| 입력란 자리에 나타나는 승인 | `.bar` 안의 `dialog.sheet`. `show()`로 엽니다. `.top`, `h2`, `p`, 보낼 내용을 담은 `dl`, 답이 든 `.bar`를 넣습니다. `dl`에 묶음이 두 개면 묶음마다 `div`로 감쌉니다. 답은 채움이 있는 것부터 위아래로 놓이고, 창이 넓으면 한 줄로 놓입니다. Esc 키를 누르면 답을 미루게 되고, `.symbol`, `span`, `.more`가 든 `button`이 입력란 위에 나타나 승인으로 돌아갈 수 있게 합니다 |
| 기타 버튼 | `button`, `.icon`, `.delete` 사용. 뜻밖의 손실에는 `.delete.alert` 적용. 시트의 `.bar`에서는 취소(`.quiet`)를 주요 버튼 앞에 배치. 행에서는 `.small` 사용 |
| 시트 하단 | `.bar`에 주요 버튼만 두거나 그 앞에 `.quiet` 추가. 시트가 화면보다 길면 하단 바와 `.top`을 고정하고 그 아래로 지나가는 콘텐츠에 블러 적용 |
| 시트, 질문, 메뉴, 실행 취소 | `dialog.sheet`, `dialog`, `popover`, `offer()`로 띄우는 `.notice`. `.notice` 안에는 `span`, 되돌리는 버튼, 닫는 `button.icon`을 넣습니다. 알림을 띄우기 전에, 바뀐 행으로 초점을 옮깁니다 |
| 움직임 | `choose()`, 문구 변경 시 `refocus()`, [탭 전환](motion.md#from-one-tab-to-another) 시 `refocus.place(page, change, was, now)`, 결과로 바뀌는 줄에 `refocus.letters()`, `count()`, `busy()`. 행이 나타날 때 `room(row, true)`, 사라질 때 `room(row, false)`, 내용에 따라 높이가 바뀔 때 `resize(element, change)`, 시트 끌어내리기에 `drag(sheet)` 사용 |

## 회색

[색](color.md#two-palettes-of-gray)의 기준에 따라 제품 전체에 쓸 팔레트 하나를 고르세요. 웹 파일의 적용 방법은 다음과 같습니다.

- **중성 회색은 루트에 `data-design-gray="neutral"`을 지정하세요.** 기본값은 쿨그레이입니다. 페이지 일부에만 지정하면 적용되지 않습니다.
- **`--design-gray-000`부터 `--design-gray-100`까지** 흰색에서 검정으로 갑니다. 역할을 먼저 쓰세요. `002`, `007`, `086`, `092`는 쿨그레이에만 있습니다.
- **직접 만든 영역은 바탕을 지정하세요.** `hover`, `pressed`, `selection`은 팔레트 색을 유지하고 `disabled`의 색조는 바탕에 따라 달라집니다. `surface` 영역에는 `data-design-on="surface"`, 떠 있는 영역에는 `data-design-on="floating"`을 지정하세요. 직접 만든 채움은 그 안의 콘텐츠에만 `data-design-on="surface"`를 지정하세요. 이 속성은 해당 영역이나 `body`에만 지정하고 루트에는 지정하지 마세요. `controls.css`의 컴포넌트에는 이미 적용돼 있습니다.
- **대비 설정에 따라 역할만 바뀝니다.** 짧은 설명에는 `--design-pale`, 선택한 행에는 `--design-muted`를 씁니다. 직접 쓴 단계는 따로 확인하세요.
- **`opacity`를 낮추면 푸른 기도 줄어듭니다.** 더 옅은 회색에는 더 옅은 역할을 쓰세요.

## 관련 문서

- [레이아웃](layout.md), [컨트롤](controls.md), [모션](motion.md)
