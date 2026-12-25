# 웹 파일 자세히 보기

화면, 시트, 행을 쓰는 법과 요소마다 쓰는 클래스입니다. 규칙은 [웹 파일](../DESIGN.md#web-files)에 있고, 어떤 요소를 어떤 순서로 둘지는 직접 세운 [계획](planning.md)을 따릅니다. 여기서는 컨트롤을 코드로 쓰는 방법만 가져가세요.

## 화면

내용은 모두 `main` 하나에 넣습니다. `main` 옆에는 `.bar`, `.float`, `.notice`, `dialog`, 메뉴만 둡니다.

```html
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Order a cake</title>
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="controls.css">
<script src="moves.js"></script>

<main>
  <header>
    <div class="detail">
      <h1>Lemon cake</h1>
      <p>Serves 4 to 12</p>
    </div>
    <section>
      <h2>Size</h2>
      <div class="choices" role="group" aria-label="Size">
        <button aria-pressed="false" onclick="pick(this)">Mini</button>
        <button aria-pressed="false" onclick="pick(this)">Small</button>
        <button aria-pressed="false" onclick="pick(this)">Large</button>
      </div>
    </section>
  </header>
  <div class="fields">
    <label><span>Pick up at</span><input id="at" type="time" value="12:00" aria-errormessage="at-error" onchange="wrong(this)"></label>
    <p class="error" id="at-error" role="alert">Enter a time.</p>
    <label><span>Name</span><input id="who" autocomplete="name" aria-errormessage="who-error" onchange="wrong(this)"></label>
    <p class="error" id="who-error" role="alert">Enter your name.</p>
  </div>
</main>
<div class="bar">
  <p class="error" id="failed" role="alert"></p>
  <button class="main" id="order" disabled><span>Choose a size</span></button>
</div>

<script>
  const label = order.firstElementChild, sold = ['Small'] // 예시 데이터: 그사이 품절됨
  let size
  const say = text => refocus(label, () => { label.textContent = text })
  const wrong = field => field.ariaInvalid = !field.value.trim()
  const pick = button => { size = button; choose(size); failed.textContent = ''; order.disabled = false; say(`Order ${size.textContent}`) }
  const send = async () => { // 실제 요청을 넣는 곳
    size.focus() // 버튼을 비활성화하기 전에
    order.disabled = true
    if (!sold.includes(size.textContent)) return say(`Ordered for ${at.value}`)
    failed.textContent = `${size.textContent} just sold out. Choose another size.`
    size.disabled = true
    size.ariaPressed = false
    say('Choose a size')
    size.parentElement.querySelector(':enabled')?.focus()
  }
  order.onclick = () => { const first = [at, who].filter(wrong)[0]; first ? first.focus() : busy(order, send) }
</script>
```

## 시트

시트는 `main` 옆에 둡니다. `aria-haspopup="dialog"`가 있는 버튼이 `fillings.showModal()`로 엽니다.

```html
<dialog class="sheet" id="fillings" closedby="any" aria-labelledby="fillings-title">
  <div class="top"><button class="icon" aria-label="Close" onclick="fillings.close()"><svg class="symbol" viewBox="0 0 256 256" fill="currentColor"><path d="M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z"/></svg></button></div>
  <h2 id="fillings-title" tabindex="-1" autofocus>Choose a filling</h2>
  <div class="list">
    <button aria-pressed="true" onclick="choose(this)"><span>Lemon curd <small>Contains egg</small></span><span>$4</span></button>
    <button aria-pressed="false" onclick="choose(this)"><span>Raspberry <small>Vegan</small></span><span>$3</span></button>
  </div>
</dialog>
<script>drag(fillings)</script>
```

## 대화

```html
<main class="read" aria-live="polite">
  <div class="top">…</div>
  <section>
    <div class="said" role="group" aria-label="Your message"><p>Which of the two offers is better?</p></div>
    <details class="work"><summary><span>2 steps</span></summary><ol><li>Read offers.pdf</li><li>Compared the extra costs</li></ol></details>
    <p>The first one. The lift is part of its price.</p>
    <div class="after" role="group" aria-label="Answer"><button class="icon" type="button" aria-label="Copy">…</button></div>
  </section>
</main>
<div class="bar">
  <form class="write chat">
    <button class="icon" type="button" aria-label="Add a file">…</button>
    <textarea rows="1" aria-label="Message" placeholder="Message"></textarea>
    <button class="send stop" type="button" aria-label="Stop" hidden>…</button>
    <button class="send" aria-label="Send" disabled>…</button>
  </form>
</div>
```

각 요소가 언제 나타나는지는 [대화](conversation.md)에 있습니다. 승인과 여러 실패 상황까지 실제로 동작하는 페이지는 `preview/conversation.html`입니다.

## 행

맞는 행을 복사해 쓰세요. `small`에는 이름 다음으로 읽을 내용을 넣고, 행의 끝은 행마다 내용이 다를 때만 채웁니다.

```html
<div class="list">
  <!-- 읽기만 하는 행 -->
  <div class="row"><span>Fern <small>Hallway, water weekly</small></span></div>
  <!-- 화면을 여는 행. 시트를 열면 button aria-haspopup="dialog" -->
  <a href="#fern"><span>Fern <small>Hallway, water weekly</small></span></a>
  <!-- 체크하는 행. 버튼이 따로 있음. 버튼이 없으면 label이 곧 행 -->
  <div class="row">
    <label><input type="checkbox"><span>Fern <small class="beside">200 ml</small><small>Hallway</small></span></label>
    <button class="small">Skip</button>
  </div>
  <!-- 비교하는 값이 있는 행 -->
  <div class="row"><span>Potting soil <small>Opened in May</small></span><span><b>3 kg</b></span></div>
  <!-- 평소와 다른 상태를 보여 주는 행 -->
  <div class="row"><span>Orchid <small>Bedroom, water weekly</small></span><span class="tag alert">3 days late</span></div>
  <!-- 버튼이 하나 있는 행 -->
  <div class="row"><span>Basil <small>No reminder yet</small></span><button class="small">Remind me</button></div>
</div>
```

`ul.list`에서는 각 행을 `li` 안에 넣거나, `div class="row"` 대신 `li`를 씁니다.

## 클래스 찾기

**클래스를 쓰기 전에 `controls.css`에서 그 클래스 위의 주석을 읽으세요.** 차트용 클래스는 없습니다.

| 보여 줄 것 | 쓰는 법 |
| --- | --- |
| 간격 | `main`, `header`, `section`, `.group`, `.detail`, `.items`. 무엇을 쓸지는 [레이아웃](layout.md#group-with-space)에 있습니다 |
| 글 한 편, 긴 답변 | `main.read`, 또는 `main.split` 안의 `.read` |
| 제목 | 화면에는 `h1`, 구역마다 `section` 안에 `h2`, 그 안의 묶음에는 `h3`. 행 위의 제목은 크고 회색입니다. 이름을 먼저 찾는 곳이면 `main`이나 `.group`에 `.minor`를 붙여 그 안의 제목을 모두 작고 옅게 만듭니다. [고르는 법](hierarchy.md#choose-the-title-of-a-group)을 참고하세요. 바뀌는 제목에는 `.more`가 있는 `button`을 넣습니다. `.icon` 버튼은 제목 끝에 두고, 화살표 버튼 두 개에는 `.arrow`를 붙입니다 |
| 읽거나 고르는 행 | [위](#rows)에서 보인 `.list`. 이름 앞에 `.symbol`을 둘 수 있습니다. 하나를 고르게 하려면 선택지마다 `button aria-pressed`를 씁니다 |
| 행 끝의 화살표 | `a href`와 `button aria-haspopup="dialog"`에 저절로 붙습니다. 단, `.panel` 안에 있거나, 다른 행은 아무것도 열지 않는 `.list` 안에 있거나, `.lined`를 붙였을 때만 그렇습니다. `.lined`는 행 사이에 선도 긋습니다. `dialog role="alertdialog"`로 먼저 질문하는 행과 `.add`로 무언가를 추가하는 행에는 붙지 않습니다 |
| 완료한 것 | 행이나 목록에 `.done`. 체크박스를 선택한 행은 저절로 옅어집니다 |
| 열린 항목 옆의 목록, 행이 없을 때 | `main.split`과 `follow()`, `p.empty`. 좁은 창에서는 행의 이름이 항목의 제목이 되었다가 다시 행으로 돌아갑니다. 설정의 분류처럼 목록에 이름만 있으면 목록에 `.minor`를 붙여 더 좁게 만듭니다. 항목 안의 `.top`은 좁은 창에서만 보이지만 `.read` 안의 `.top`은 그대로 남습니다 |
| 아직 불러오는 내용 | 실제와 같은 행에 `span`과 `small`을 비워 두고, `.list`, `.panel`, `header`에 `aria-busy="true"`를 붙입니다. 글자 자리에는 막대가 보입니다 |
| 대화 목록처럼, 열린 화면 옆에서 다른 화면으로 가는 목록 | `main.read` 앞에 `id`가 있는 `nav.side`. 그 안에 좁은 창에서 쓸 `b`가 든 `.top`을 먼저 넣고, 묶음마다 `h2`와 `a href="#…"`의 `.list`가 든 `section`을 넣습니다. 열린 화면의 링크에는 `aria-current="true"`를 붙입니다. `main`의 `.top`은 그 `id`로 가는 `a.icon`과 `button.icon aria-controls`로 시작합니다. `side(nav)`를 호출하세요. 좁은 창에서는 열린 화면을 덮는 별도 화면이 됩니다 |
| 설정 | `.panel`, 시트에서는 `.list`. `span`이 든 `label`에 `select`, `input role="switch"`, `.segmented` 가운데 하나를 이어 넣습니다 |
| 입력란, 금액, 검색 | 입력란마다 `label`을 넣은 `.fields`, `label.amount`, `label.search`. 고르는 것이면 `span`과 `.choices`가 든 `.detail` |
| 오류 | `aria-invalid="true"`가 있는 입력란의 `label` 뒤, 또는 버튼 위에 `p.error`. `.bar`에서는 일이 잘되었다는 것을 `p role="status"`로 알립니다 |
| 목록의 필터 | 목록 위에 `.filters`, 필터마다 `button aria-pressed` |
| 사람 | `img.person`, 또는 이름의 머리글자를 넣은 `span.person`. 행의 맨 앞에 둡니다 |
| 개수 | 숫자만 넣은 `span.count`. 해당하는 글 뒤나 맨 끝에 둡니다 |
| 상태 | 상태를 나타내는 말을 넣은 `span.tag`. 행 끝이나 이름 뒤에 둡니다. 잘못된 것에는 `.tag.alert`. 행 하나에 표시도 하나이므로 `3 days late`처럼 상태와 값을 함께 씁니다 |
| 직접 정하는 시간 | `.fields` 안의 `label`에 `input type="time"`. 자주 쓰는 시간 몇 개에는 `.choices` |
| 축 위의 시간 | `.hours`와, 대상마다 `.lane`이 하나씩 든 `.axis`. `.lane`에는 `.entry`, `.entry.mine`, `button.gap`을 넣습니다. 일정은 제목으로 시작하고, 보는 사람이 열어 볼 것이 있을 때만 `button`으로 만듭니다. `--now`는 하루 내내 현재 시각으로 맞추고, 이미 시작된 빈 시간은 현재 시각부터 시작하게 합니다 |
| 비교하는 것 | `table.compare`. 세 개부터는 `div.scroll` 안에 넣습니다. 비교 항목의 이름은 값 옆이나 위에 둡니다. 결정을 좌우하는 내용은 첫 `tbody`에 이름 없는 행 하나로 넣습니다. 고른 대상의 `th`에 `aria-current="true"`를 붙이면 그 열이 채워집니다. 그 대상을 후보에서 탈락시키는 값에는 `td.out`, 없는 값에는 `td.unknown` |
| 사진 네 장이나 카드 두 장처럼 너비를 나눠 쓰는 것 | `.grid`. 네 열을 모두 차지하지 않는 것에는 `.half`나 `.quarter`. 무엇을 쓸지는 [레이아웃](layout.md#put-it-on-a-grid)에 있습니다 |
| 나란히 놓은 묶음 | `.columns`, 묶음마다 `section` |
| 짧은 선택지 | `.choices`, 일주일에는 `.days`, 보기 두 개에서 다섯 개에는 `.segmented`. 선택지마다 다르면서 꼭 필요한 정보는 `small`에 넣습니다. 길이가 있는 것은 `.axis`에 둡니다 |
| 보러 온 숫자 | `h1`을 넣은 `.figure`를 화면 맨 위에 둡니다. 행의 개수나 요약에는 쓰지 않습니다 |
| 뒤로 가기, 주요 버튼 | `a.icon`과 제목을 넣은 `b`가 든 `.top`, `button.main`이 든 `.bar`. 링크는 탭의 방문 기록에서 뒤로 가고, `href`는 다른 곳에서 바로 들어온 사람을 위한 것입니다. `h1` 위에 있으면 `b`의 제목은 큰 제목이 바 아래로 들어간 뒤에 나타납니다. 스크립트로 나중에 추가한 `.top`에는 `barTitle(bar)`를 호출하세요 |
| 떠 있는 버튼 | `main` 옆의 `button.float`. 채워 가는 목록에 항목을 추가하는 곳에서는 `.main.icon`을 붙여 진한 원으로 만듭니다. 무언가를 새로 시작할 때는 `.bar` 안의 `button.main.new` |
| 보낼 글 | `textarea rows="1"`과 `button.send`가 든 `form.write`. 계속 보여야 하면 `.bar`에 넣습니다 |
| 대화의 입력란 | `.bar` 안의 `form.write.chat`. 추가용 `button.icon`, `textarea rows="1"`, `button.send.stop`, `button.send`를 넣고, 쓰지 않는 버튼에는 `hidden`을 붙입니다. 추가한 것은 맨 앞의 `.added`에 넣습니다 |
| 첫 메시지를 보내기 전 | `main.read`의 `.top` 아래에 `.start`. `header`, 예시를 담은 `.list`, 답변이 틀릴 수 있다고 알리는 `p`를 넣습니다. 메시지를 보내면 `hidden`을 붙입니다 |
| 대화의 문답 하나 | `main.read` 안의 `section`. 메시지마다 `p`를 넣은 `.said`를 두고, 답변은 따로 감싸지 않고 글로 이어 씁니다. 두 문답 사이에는 `p.when` |
| 답변이 나오기까지의 단계 | `summary`에 `span`이 있고 `ol`이 든 `details.work`. 작업 중에는 `aria-busy="true"`, 현재 단계에는 `aria-current="step"` |
| 답변 아래 | 동작마다 `.icon` 버튼을 넣은 `.after`, `button.small`을 최대 세 개 넣은 `.next`. `section`에 `aria-busy="true"`를 붙이면 답변이 늘어나는 동안 동작이 숨겨집니다 |
| 대화 속 파일 | 파일마다 행이 있는 `.panel.files`. `.said`나 답변 안에 둡니다 |
| 실패한 답변 | `p.failed`, `p.remark`, `button.small`이 든 `.detail`. 메시지를 보내지 못했으면 `.said`의 메시지 아래에 둡니다 |
| 입력란 자리에 나타나는 승인 | `.bar` 안의 `dialog.sheet`. `show()`로 엽니다. `.top`, `h2`, `p`, 보낼 내용을 담은 `dl`, 답이 든 `.bar`를 넣습니다. `dl`에 묶음이 두 개면 묶음마다 `div`로 감쌉니다. 답은 채움이 있는 것부터 위아래로 놓이고, 창이 넓으면 한 줄로 놓입니다. Esc 키를 누르면 답을 미루게 되고, `.symbol`, `span`, `.more`가 든 `button`이 입력란 위에 나타나 승인으로 돌아갈 수 있게 합니다 |
| 그 밖의 버튼 | `button`, `.icon`, `.delete`. 취소에는 `.quiet`를 쓰고 시트의 `.bar`에서 주요 버튼 앞에 둡니다. 행 안에서는 `.small` |
| 시트의 끝 | 주요 버튼만, 또는 `.quiet`와 주요 버튼을 넣은 `.bar`. 시트가 화면보다 길면 `.top`과 마찬가지로 계속 보이고, 내용은 둘 아래로 지나가며 흐려집니다 |
| 시트, 질문, 메뉴, 실행 취소 | `dialog.sheet`, `dialog`, `popover`, `offer()`로 띄우는 `.notice`. `.notice` 안에는 `span`, 되돌리는 버튼, 닫는 `button.icon`을 넣습니다. 알림을 띄우기 전에, 바뀐 행으로 초점을 옮깁니다 |
| 움직임 | `choose()`, 바뀌는 글에 `refocus()`, [다른 탭](motion.md#from-one-tab-to-another)을 골랐을 때 `refocus.place(page, change, was, now)`, 결과로 바뀌는 줄에 `refocus.letters()`, `count()`, `busy()`. 나타나거나 사라지는 행에는 `room(row, true)`나 `room(row, false)`. 내용의 높이가 바뀔 때는 `resize(element, change)`. `drag(sheet)`를 쓰면 시트를 끌어내릴 수 있습니다 |

## 회색

[색](color.md#two-palettes-of-gray)에서는 제품 전체에 쓸 팔레트를 둘 가운데 하나로 정하라고 합니다. 웹 파일에서는 이렇게 적용합니다.

- **루트에 `data-design-gray="neutral"`을 붙이면** 중성 회색 팔레트가 됩니다. 붙이지 않으면 옅은 푸른 기가 도는 팔레트입니다. 페이지의 일부에 붙이면 아무 효과가 없습니다.
- **`--design-gray-1`부터 `--design-gray-20`까지는** 바탕에서부터 센 단계입니다. 라이트에서는 흰색부터, 다크에서는 검은색부터 셉니다. 그래서 라이트와 다크를 오가도 단계마다 바탕과의 차이가 유지됩니다. 흰색과 검은색 자체에는 번호가 없습니다. 먼저 역할을 고르고, 맞는 역할이 없을 때만 단계를 씁니다.
- **직접 만든 영역에는 어떤 바탕인지 속성으로 밝히세요.** `fill`, `hover`, `chosen`, `disabled`, `track`은 반투명이어서 바탕에 회색을 더합니다. `surface` 색 영역에는 `data-design-on="surface"`를, 떠 있는 영역에는 `data-design-on="floating"`을 붙입니다. 직접 만든 채움 안에서는 채움 자체가 아니라 그 위에 놓인 것에 `data-design-on="surface"`를 붙입니다. 이 속성은 루트가 아니라 해당 영역이나 `body`에 붙입니다. `controls.css`에 있는 컴포넌트에는 이미 붙어 있습니다.
- **대비를 높이도록 설정해도 단계는 바뀌지 않습니다.** 역할만 바뀝니다. 그래서 15단계로 쓴 글에는 `@media (prefers-contrast: more) { color: var(--design-text) }` 한 줄을 따로 넣어야 합니다.
- **`opacity`는 회색을 옅게 하면서 푸른 기까지 뺍니다.** 더 옅은 회색이 필요하면 더 옅은 역할을 쓰세요.

## 관련 문서

- [레이아웃](layout.md), [컨트롤](controls.md), [모션](motion.md)
