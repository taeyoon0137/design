# 레이아웃

정보와 컨트롤은 무엇에 속하고 무엇과 비교할 수 있는지가 위치에서 드러나도록 놓으세요.

[가까이 있는 것](https://www.nngroup.com/articles/gestalt-proximity/)과 [비슷해 보이는 것](https://www.nngroup.com/articles/gestalt-similarity/)은 한 묶음처럼 보이고, 같은 선에 놓인 것은 [관련이 있는 것으로 읽힙니다](https://developer.apple.com/design/human-interface-guidelines/layout). 위치가 실제 관계와 다르면 사람들은 [필요한 것을 지나치거나](https://www.nngroup.com/articles/closeness-of-actions-and-objects-gui/) 숫자를 외운 채 화면을 오가야 합니다. 먼저 [계획](planning.md)에서 어떤 정보가 필요한지 정합니다. 그런 다음 배치, 묶음, 간격, 선의 순서로 정하세요.

`코드`로 표시한 말은 토큰이거나 [색](color.md#specifications)과 [타이포그래피](typography.md#specifications)에 나오는 역할입니다. *컴포넌트*는 [웹 파일](../DESIGN.md#web-files)에 만들어 둔 완성품입니다.

## 모범 사례

**사람들이 보려는 것에 맞춰 배치를 고르세요.** [차트의 표현 방식](https://developer.apple.com/design/human-interface-guidelines/charts)을 고를 때도 같습니다. 사람들은 [길이와 위치](https://www.nngroup.com/articles/dashboards-preattentive/)를 빠르고 정확하게 비교합니다. 시작 시각만 격자로 늘어놓으면 일정이 얼마나 이어지는지도, 사이가 얼마나 비는지도 보이지 않습니다.

**비교할 것은 한 화면에 함께 보여 주세요.** 스크롤하거나 전환하거나 무언가를 여는 동안 [값을 기억해야](https://www.nngroup.com/articles/data-tables/) 한다면 배치가 오히려 방해가 됩니다.

**가장 중요한 것을 앞에 두세요.** [위쪽과 시작 쪽 가까이](https://developer.apple.com/design/human-interface-guidelines/layout)가 좋습니다. 사람들은 보통 그곳부터 읽습니다. 오른쪽에서 왼쪽으로 쓰는 언어에서는 [레이아웃을 좌우로 뒤집으세요](https://developer.apple.com/design/human-interface-guidelines/right-to-left).

**관련 있는 것끼리 묶으세요.** 무엇이 한 묶음이고 무엇이 아닌지는 [여백이나 컨테이너, 선](https://developer.apple.com/design/human-interface-guidelines/layout)으로 보여 줄 수 있습니다. 무엇이 묶음인지 알아야 간격으로 나타낼 수 있으므로 이 장에서는 묶음부터 정합니다.

**사람들 눈에 하나로 보이는 것이 묶음입니다.** 상자를 넣는 것도 빼는 것도 목표가 아닙니다. 화면에서 묶음이 보이는지가 중요합니다. 이 지침에서 정한 규칙입니다.

**숫자가 아니라 관계를 고르세요.** [다섯 가지 관계](#group-with-space) 가운데 하나를 고르면 토큰이 정해지며, 이는 이 지침에서 정한 규칙입니다. 토큰을 쓰면 제품이 [일관됩니다](https://atlassian.design/foundations/spacing).

**묶음을 보여 주는 단서는 묶음이 분명히 보일 만큼만 쓰세요.** [여백만으로](https://www.nngroup.com/articles/common-region/) 충분할 때가 많습니다. 그래도 하나로 보이지 않으면 [컨테이너나 선](#when-space-is-not-enough)을 더하세요. [상자 안에 상자](https://developer.apple.com/design/human-interface-guidelines/boxes)는 피하세요.

**너비가 달라져도 기능은 그대로 두세요.** 너비가 넉넉하면 [한 번에 더 많이 보여 줄](https://developer.apple.com/design/human-interface-guidelines/layout) 수 있지만, 할 수 있는 일은 같아야 합니다.

## 배치 고르기

사람들이 하려는 일에 맞는 행을 고르세요.

| 하려는 일 | 배치 |
| --- | --- |
| 일정이 언제 있고 얼마나 이어지는지 보기 | [시간 축 하나](arrangements.md#time-on-an-axis). [길이와 위치](https://www.nngroup.com/articles/dashboards-preattentive/)는 사람들이 가장 잘 읽는 표현입니다 |
| 날짜나 시간 정하기 | [날짜 선택기](https://developer.apple.com/design/human-interface-guidelines/pickers). 분까지 정확할 필요가 없으면 15분처럼 일정한 단위로 고르게 하세요 |
| 여럿 가운데 하나 고르기 | 어떤 컨트롤을 쓸지는 [컨트롤](controls.md#choosing)에 있습니다 |
| 계정이나 주문처럼 한 대상의 정보를 찾아보거나 복사하기 | 이름과 값을 [묶음](#decide-the-groups)으로 나눈 [요약 목록](https://design-system.service.gov.uk/components/summary-list/) |
| 같은 정보를 기준으로 여럿을 비교하기 | 몇 개만 [나란히](arrangements.md#things-side-by-side), 많아도 다섯 개까지. 더 많으면 먼저 [필터로 줄이게](https://www.nngroup.com/articles/comparison-tables/) 하세요 |
| 양 비교하기 | 숫자를 [끝에 맞춘](https://design-system.service.gov.uk/components/table/) 표. 한눈에 비교하려면 [막대](https://developer.apple.com/design/human-interface-guidelines/charts)를 쓰세요. 막대는 0에서 시작하면 좋을 때가 많습니다 |
| 시간에 따른 변화 보기 | [추세](https://developer.apple.com/design/human-interface-guidelines/charts)는 선으로, 하루 걸음 수처럼 값 하나하나가 합계이면 막대로 |
| 여럿 가운데 하나를 이름으로 찾기 | [목록](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables). [위치를 예상할 수 있어](https://www.nngroup.com/articles/cards-component/) 카드보다 빨리 찾습니다. 검색이 중요하면 [눈에 잘 띄는 자리](https://developer.apple.com/design/human-interface-guidelines/searching)에 두세요. 구체적인 위치는 [검색](search.md#choose-the-place)에 있습니다 |
| 여럿 가운데 하나를 그림으로 찾기 | 단순한 행이나 격자로 놓은 [모음](https://developer.apple.com/design/human-interface-guidelines/collections) |
| 메일처럼 항목을 하나씩 열어 보기 | [목록 옆에 열린 항목을 둔 배치](https://developer.android.com/develop/ui/compose/layouts/adaptive/canonical-layouts). 좁은 화면에서는 항목이 [목록의 자리에](#narrow-and-wide) 열립니다 |
| 기한이 지난 일, 지금 시간이 되는 사람처럼 여러 가지를 지켜보기 | 각각 [한 묶음](#decide-the-groups)으로, [가장 중요한 것부터](https://developer.apple.com/design/human-interface-guidelines/layout). 넓은 창에서는 [나란히](#narrow-and-wide) |
| 글이나 사진처럼 한 대상을 두고 작업하기 | 그 대상이 가장 넓은 자리를 차지하고, 돕는 것은 [옆 영역](https://developer.android.com/develop/ui/compose/layouts/adaptive/canonical-layouts)에 둡니다 |
| 대화하기 | [시간 순서로 이어지는 한 열](conversation.md#give-it-a-rhythm). 새 메시지는 [끝에만](https://www.w3.org/TR/wai-aria-1.2/#log) 더합니다 |
| 내용 입력하기 | 너비가 같은 [입력란](https://developer.apple.com/design/human-interface-guidelines/text-fields)을 한 열로 쌓은 배치 |
| 설정 바꾸기 | [제목이 있는 묶음](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables)으로 나눈 행. 한 작업에만 쓰는 옵션은 [그 작업의 화면](https://developer.apple.com/design/human-interface-guidelines/settings)에 둡니다 |
| 단계 따라가기 | [필요한 순서대로](https://design-system.service.gov.uk/patterns/step-by-step-navigation/) 놓은 단계. 단계마다 [상태](https://design-system.service.gov.uk/components/task-list/)를 보여 줍니다 |

표의 두 행이 모두 맞으면 [배치](arrangements.md#when-two-arrangements-fit)를 참고해 정하세요.

<!-- figure: layout-same-data -->

## 묶음 정하기

간격을 고르기 전에 묶음부터 글로 정해 [계획](planning.md#specifications)의 `Groups` 줄에 적으세요. 화면에 바로 놓인 묶음은 구역이라고도 합니다.

1. **함께 쓰는 것을 함께 두세요.** [같은 흐름이나 동작](https://atlassian.design/foundations/spacing)에 속한 것은 가까이 둡니다. 컨트롤은 [영향을 주는 대상 가까이](https://www.nngroup.com/articles/closeness-of-actions-and-objects-gui/)에 둡니다. 웹사이트 주소처럼 어느 것인지 알려 주는 정보는 이름과 함께 두며, 이는 이 지침에서 정한 규칙입니다.
2. **묶음마다 이름을 붙이세요.** 화면에 이름이 보이지 않아도 붙입니다. 눈에 묶음으로 보이는 것은 [코드에서도 묶음](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)이어야 화면 읽기 프로그램이 알려 줄 수 있습니다.
3. **묶음을 [중요한 순서](https://developer.apple.com/design/human-interface-guidelines/layout)로 놓으세요.** 가장 중요한 것이 처음에 옵니다.
4. **같은 것은 한 번만 보여 주세요.** 같은 것이 여러 묶음에 있으면 차이를 찾으려고 읽고 또 읽게 됩니다. 가장 많은 것을 알려 주는 형태를 남기고, 비게 된 묶음은 빼세요. 이 지침에서 정한 규칙입니다.
5. **작업을 마치는 버튼을 마지막에 두세요.** [질문 페이지](https://design-system.service.gov.uk/patterns/question-pages/)가 그 예입니다. 휴대폰에서는 [손이 닿기 쉬운](https://developer.apple.com/design/human-interface-guidelines/designing-for-ios) 아래쪽 바에 둘 수 있습니다. 넓은 창에서는 마지막 묶음 바로 뒤에 둡니다. [대상에서 멀리 떨어진](https://www.nngroup.com/articles/closeness-of-actions-and-objects-gui/) 버튼은 지나치기 쉽기 때문입니다. 단계가 바뀌어도 버튼은 [같은 자리](onboarding.md#hold-the-frame)에 있어야 합니다.

간격은 세 수준을 나타냅니다. 값은 이 지침에서 정했습니다.

| 수준 | 담는 것 | 담긴 것 사이의 간격 |
| --- | --- | --- |
| 하나의 대상 | 이름과 값, 그에 딸린 버튼 | `gap-detail` |
| 묶음 | 함께 쓰는 것 | `gap-group`. 한 목록의 항목은 `gap-item`, 행은 행의 높이 |
| 화면 | 묶음 | 제목이 있든 없든 `gap-part` |

**묶음 안에서는 간격을 되풀이하고, 묶음 사이에서는 바꾸세요.** 묶음 안의 간격이 같으면 [중요도가 같다](https://atlassian.design/foundations/spacing)는 뜻이고, [더 넓은 간격](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/)에서 다음 묶음이 시작됩니다. 화면의 간격이 모두 같으면 무엇이 한 묶음인지 알 수 없습니다.

### 모든 단서가 같은 묶음을 가리키게 하기

간격, 비슷한 모양, 제목은 모두 같은 묶음을 보여 줘야 합니다. [한 실험](https://vis.cs.ucdavis.edu/vis2014papers/TVCG/papers/1973_20tvcg12-bae-2346998.pdf)에서는 여러 단서가 일치할 때 구조가 가장 잘 전해졌고, 단서 하나만 쓸 때는 상자 같은 컨테이너가 가장 분명했습니다.

- **간격.** 묶음 사이는 [더 넓게](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/), 제목과 내용 사이는 더 좁게 띄우세요.
- **비슷한 모양.** 색이나 크기, 모양이 같으면 멀리 떨어져 있어도 [관련이 있어 보이며](https://www.nngroup.com/articles/gestalt-similarity/), 그중 색이 가장 강합니다. 같은 종류는 같은 모양으로 보여 주고, [색 하나에는 뜻도 하나만](https://developer.apple.com/design/human-interface-guidelines/color) 담으세요.
- **강약.** 수준이 같은 묶음의 제목은 모두 같은 모양으로 씁니다. [큰 제목으로 쓸지 작은 제목으로 쓸지](hierarchy.md#choose-the-title-of-a-group)는 사람들이 무엇을 먼저 찾는지에 따라 정합니다. 행의 아이콘은 글자의 위계 단계에 맞춰 옅게 합니다. 이 지침에서 정한 규칙입니다.
- **정렬.** 한 선에 놓인 것은 [관련이 있어 보이고](https://developer.apple.com/design/human-interface-guidelines/layout), 들여쓴 것은 윗줄에 딸린 것처럼 보입니다. 같은 실험에서 정렬은 가장 약한 단서였고, 다른 단서 없이는 쓰기 어려웠습니다.

### 머리글은 짧게 쓰기

머리글에는 화면 제목을 두고, 날짜처럼 꼭 필요한 설명을 하나까지만 더합니다. 그다음에는 바로 내용이 시작됩니다. 위에 놓인 것은 모두 사람들이 보러 온 내용을 아래로 밀어내고, [정보가 하나 늘 때마다](https://www.nngroup.com/articles/aesthetic-minimalist-design/) 나머지 정보와 시선을 다투기 때문입니다. 아래는 이 지침에서 정한 규칙입니다.

1. **두 번째 제목이나 요약을 넣지 마세요.** `오늘 배송` 아래에 크게 쓴 `배송 4건`은 행을 보면 아는 개수를 다시 셀 뿐입니다.
2. **숫자는 그 자체가 내용일 때만 두세요.** 이번 달에 쓴 돈이 그렇습니다. 이때는 숫자가 머리글이고 [가장 큰 글자](hierarchy.md#give-each-rank-its-look)가 됩니다.
3. **묶음이 하나뿐이면 제목을 붙이지 마세요.** `이사 업체 비교` 아래의 `비교`라는 제목은 새로 알려 주는 것이 없습니다.
4. **한 묶음에만 해당하는 것은** 그 묶음에 두세요.

### 한 줄에 함께 놓기

- **이름은 값 가까이에 두세요.** [입력란](https://developer.apple.com/design/human-interface-guidelines/text-fields)의 이름은 언제나 [입력란 위](https://www.nngroup.com/articles/form-design-white-space/)에 두고, 앞 입력란보다 자기 입력란에 더 가깝게 놓습니다.
- **행에서 값은 이름 아래나 행의 끝에 두세요.** Apple 플랫폼에는 [두 방식](https://developer.apple.com/documentation/uikit/uilistcontentconfiguration-swift.struct/valuecell()) [각각](https://developer.apple.com/documentation/uikit/uilistcontentconfiguration-swift.struct/subtitlecell())에 맞는 시스템 셀이 있습니다. 휴대폰에서 버튼으로 끝나는 행은 값을 이름 아래에 두고, 수량처럼 짧은 값이면 이름 바로 뒤에 둡니다. 이름과 값이 멀리 떨어져 있으면 행을 가로지르는 선이나 채움이 [둘을 잇는 데 도움이 됩니다](https://design-system.service.gov.uk/components/summary-list/).
- **행의 끝은 대개 비워 두세요.** 나머지와 다른 행에만 표시를 두되, 하나만 두고 그 상태인 동안에만 보여 줍니다. 흔한 값은 이름에 딸린 설명에 넣습니다. 상태와 값이 모두 필요하면 하나로 말하세요. `3:45 도착 예정` 옆에 `늦음`을 두지 말고 `45분 늦음`이라고 씁니다. 두 줄로 된 행에서 [태그](controls.md#a-tag-is-not-a-button)는 행 높이의 가운데에 둡니다. 접힌 묶음에는 그 안에서 가장 급한 표시를 보여 줍니다. 모든 행에 있는 정보는 누가 무엇을 가져오는지처럼 사람들이 목록을 훑어 내리며 찾는 것일 때만 끝에 둘 수 있습니다. 이 지침에서 정한 규칙입니다.
- **모든 행에 공통된 것은 행마다 표시하지 마세요.** 어느 행을 눌러도 무언가가 열린다면 화살표와 선을 빼고 여백으로 행을 나눕니다. 설정 목록처럼 플랫폼에 익숙한 방식이 있으면 그 방식을 따르세요. 이 지침에서 정한 규칙입니다.
- **한 목록에서 같은 종류의 정보는 같은 자리에 같은 모양으로 두세요.** 한 행에만 있는 값에는 이름과 같은 크기나 `text` 색을 쓰지 않습니다. 그렇게 쓰면 화면에서 가장 중요한 것처럼 보입니다. 모든 행에 값이 있다면 상태가 다른 행의 값도 같은 선에서 끝나야 합니다. 색만 바꾸고 태그를 두르지 마세요. 태그의 안쪽 여백 때문에 글자가 밀립니다. 이 지침에서 정한 규칙입니다.
- **보기나 복사처럼 값 하나에 딸린 버튼은** 그 값의 행에 두세요. 휴대폰의 한 열에서는 이름과 값을 시작 쪽에, 버튼을 끝 쪽에 둡니다. 이 지침에서 정한 규칙입니다. Apple 플랫폼에서는 시스템의 [묶음형 양식](https://developer.apple.com/documentation/swiftui/groupedformstyle)도 이렇게 합니다. 다음 행과의 간격은 [행의 높이](#one-owner-for-each-distance)로 만듭니다. 넓은 창에서는 값과 버튼이 멀어질 만큼 행을 넓히지 마세요. 값에서 멀면 [버튼을 지나칩니다](https://www.nngroup.com/articles/closeness-of-actions-and-objects-gui/). [눈에 띄는 스타일](https://developer.apple.com/design/human-interface-guidelines/buttons)은 주요 동작에만 쓰세요.
- **휴대폰의 행에는 버튼을 적게 두세요.** [보이는 컨트롤은 적게](https://developer.apple.com/design/human-interface-guidelines/designing-for-ios) 두고, 덜 중요한 컨트롤은 찾기 쉽게 둡니다. 글자 옆에 버튼이 들어가는지는 개수가 아니라 남는 공간에 달려 있습니다. 가장 긴 이름을 가장 큰 글자로 시험하세요. 글자가 잘리거나 비좁아지면 버튼을 글자 아래의 끝 쪽에 둡니다. 좁은 행에 글자가 있는 버튼이 두 개이면 컴포넌트가 자동으로 이렇게 바꿉니다. 버튼이 하나이면 직접 확인하세요.
- **행만 보고 어떤 대상인지 알아볼 수 있게 하세요.** `패스키` 같은 이름만으로는 부족합니다. 알아보거나 고르는 데 필요한 것을 더하세요. 아이콘, 그리고 만든 날짜나 떨어진 거리처럼 지금 차이가 나는 정보 하나입니다. 행마다 되풀이되는 것은 묶음의 제목에 넣습니다. 순서나 제목에서 이미 언제인지 알 수 있으면 시간은 뺍니다. 이 지침에서 정한 규칙입니다. [글은 짧게](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables) 쓰세요.
- **하나 더 추가하는 버튼은** 항목이 늘어나는 묶음 안에 두세요. 관련 없는 버튼들 사이에 두었을 때 사람들은 이 버튼을 [찾지 못했습니다](https://www.nngroup.com/articles/gestalt-proximity/).

### 세 가지 화면

**저장한 계정 하나.**

- **아쉬운 예:** 웹사이트 이름에 이어 사용자 이름, 비밀번호, 코드, 주소, 날짜가 모두 `gap-group` 간격으로 있습니다. 한 덩어리로 보이는 것이 없습니다.
- **나은 예:** 주소가 웹사이트 이름 아래에 있습니다. 그 아래로 `gap-part`만큼 띄우고 사용자 이름, 비밀번호, 코드가 행으로 이어지며, 행의 끝마다 복사 버튼이 있습니다. 이어서 다른 로그인 방법이 있고, 마지막에 로그인하지 못할 때 도움이 되는 것이 있습니다. 둘 다 제목이 있고, 행마다 [어느 것인지](#pairs-on-one-line) 알려 줍니다.

**계정 편집.**

- **아쉬운 예:** 이름이 한 열에, 값이 오른쪽 멀리 다른 열에 있고, 똑같은 행이 여섯 개 이어집니다. **Save**는 넓은 창의 맨 아래에 있어 [저장할 내용에서 멉니다](https://www.nngroup.com/articles/closeness-of-actions-and-objects-gui/).
- **나은 예:** 이름은 모두 [입력란 위](https://www.nngroup.com/articles/form-design-white-space/)에 있고, 관련 있는 입력란은 [제목 아래에 묶여](https://www.nngroup.com/articles/form-design-white-space/) 있습니다. **Add website**는 웹사이트 묶음의 끝에 있습니다. 넓은 창에서는 **Save**를 마지막 묶음에서 `gap-part`만큼 띄워 그 뒤에 둡니다.

**즐겨찾기와 나머지로 나눈 목록.**

- **아쉬운 예:** 아이콘의 색이 강해 제목보다 먼저 눈에 들어옵니다. 색이 같은 행은 묶음이 달라도 [한 묶음처럼 보입니다](https://www.nngroup.com/articles/gestalt-similarity/).
- **나은 예:** 간격은 같고, 아이콘은 색을 유지하되 [더 부드러운 색조](icons.md#lower-the-color)를 씁니다. 이제 [큰 제목이든 작은 제목이든](hierarchy.md#choose-the-title-of-a-group) 두 제목을 보면 묶음이 어디서 시작되는지 알 수 있습니다.

<!-- figure: layout-groups-detail -->
<!-- figure: layout-groups-edit -->
<!-- figure: layout-groups-list -->

### 묶음을 눈으로 확인하기

1. [화면을 캡처해](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/) 글자를 읽을 수 없을 때까지 흐리게 하고 무엇이 여전히 하나로 보이는지 확인하세요. 묶음과 순서를 계획의 `Groups` 줄과 비교합니다. 흩어져 보이는 묶음에는 더 분명한 단서를 주세요.
2. 테두리를 더하기 전에 [여백을 늘리거나 줄여도](https://www.nngroup.com/articles/common-region/) 묶음이 보이는지 살펴보세요.
3. 묶음만 고치세요. 고치는 김에 색을 빼거나 옆에 있는 것을 바꾸지 마세요. 이 지침에서 정한 규칙입니다.

## 여백으로 묶기

아래의 관계와 값은 이 지침에서 정했습니다. 바탕이 되는 생각은 널리 쓰입니다. [관련 있는 것은 더 가까이 있고](https://fluent2.microsoft.design/layout), [같은 간격](https://carbondesignsystem.com/elements/spacing/overview/)은 같은 관계를 뜻하며, [더 넓은 여백](https://atlassian.design/foundations/spacing)은 서로 더 독립적이라는 뜻입니다.

묶음을 정했으면 버튼을 포함해 이웃한 둘을 살펴보세요. 그 자리에 [정해진 답](#fixed-answers)이 있으면 그대로 씁니다. 없으면 질문을 위에서부터 차례로 읽고, 처음으로 맞는 곳에서 멈추세요. 웹에서는 표의 마지막 열에 있는 요소에 간격이 들어 있으므로 따로 쓰지 않습니다. 완성된 컨트롤이나 행의 안쪽 간격은 그대로 둡니다.

| 둘은 어떤 관계인가요? | 토큰 | 예 | 넣을 곳 |
| --- | --- | --- | --- |
| **서로 다른 묶음**에 있습니다 | `gap-part` | 로그인할 때 쓰는 값과 그 아래의 날짜, 날짜 선택과 시간 선택, 문단과 다음 제목, 답과 다음 질문 | `main` |
| 위의 것이 묶음의 제목(`h2`, `h3`)입니다. 아래에 하나만 있어도 같습니다 | `gap-title`. [채움이 없는 행](#fixed-answers) 위에서는 두 행 사이와 비슷하게 | **알림**과 패널 안의 스위치 | `section` |
| **한쪽**만으로는 뜻이 부족하거나, 둘이 하나의 도구입니다 | `gap-detail` | 입력란과 이름과 오류, 사진과 캡션, 검색과 필터, **오전**·**오후**와 시간 | `.detail`, `figure`, `.fields` 안의 `label` |
| **한 목록**의 항목이라 자리를 바꾸거나 빼도 됩니다 | `gap-item` | 필터, 글머리 기호 항목, 한 사람이 잇달아 보낸 메시지. 선택지는 [그리드](#put-it-on-a-grid)에 놓고 가로세로 모두 `gap-column`만큼 띄웁니다 | `.items`, `.filters` |
| **한 묶음**에 있지만 하나씩 보아도 뜻이 통합니다 | `gap-group` | 두 입력란, 필터와 결과, 두 문단, 사진과 그 주변의 글 | `header`, `.group`, `.fields` |

**새 요소는 자리부터 정하세요.** 종류마다 따로 정해진 간격은 없습니다. 기사 속의 사진은 앞뒤 문단과 같은 제목 아래에 있으므로 문단끼리의 간격과 똑같이 띄웁니다. 이 지침에서 정한 규칙입니다.

**묶음에 꼭 제목이 있어야 하는 것은 아닙니다.** 다만 제목이 [도움이 될](https://www.nngroup.com/articles/form-design-white-space/) 수는 있습니다. 웹에서 제목 없는 묶음은 `main` 바로 아래에 놓인 `.group`이나 `.fields`입니다. 첫 묶음은 `header`에 넣습니다.

**그런 다음 바깥이 안쪽보다 넓은지 확인하세요.** 입력란, 날짜 하나, 문단처럼 서로 이웃한 두 대상을 살펴봅니다. 어느 한쪽의 안에 보이는 간격이 둘 사이의 간격과 같거나 더 넓으면, 작은 간격 대신 `gap-group`을 쓰세요. 채움이 있는 모양의 안쪽은 세지 않습니다. 이 확인은 이 지침에서 정한 규칙입니다. 그래서 다음은 질문대로라면 더 좁지만 `gap-group`을 씁니다.

- 나란히 비교하는 두 정보. 그 안에 이름과 값이 있기 때문입니다
- 제목과 한 주의 날짜. 요일과 날짜 숫자가 멀리 떨어져 있기 때문입니다
- 댓글처럼 두 줄이 넘는 두 글, 또는 그런 글과 거기에 딸린 설명(읽기 화면에서는 `gap-title`). 줄 사이의 여백 때문입니다
- 대화의 질문과 여러 문단으로 된 답

`gap-group`으로도 부족하면 묶음을 바꾸세요. 따라서 묶음 안의 묶음끼리는 그 안의 것들이 `gap-group`보다 가까울 때만 `gap-group`만큼 띄울 수 있습니다.

가로 방향의 간격에도 같은 질문을 씁니다. 사진이나 아이콘, 체크박스와 그 이름은 `gap-detail`이며 한 화면의 모든 목록에서 같게 둡니다. 두 버튼이나 네 선택지처럼 너비를 나눠 쓰는 것은 [`gap-column`](#put-it-on-a-grid), 필터처럼 작은 것이 이어지기만 하면 `gap-item`, 비교하는 열은 `gap-group`, 나란히 놓인 두 구역은 `gap-part`입니다. 묶음을 나란히 놓는 방법은 [영역마다 그리드를 따로 두기](#each-pane-has-its-own-grid)에 있습니다.

### 정해진 답

모두 이 지침에서 정한 규칙입니다. 질문을 따라가지 말고 여기에 있는 답을 쓰세요.

**다음은 위의 질문과 확인에서 나온 답입니다.** 놓치기 쉬워 따로 적습니다.

- **작업 화면의 제목은** 화면 전체의 이름이므로 첫 내용은 더 넓은 `gap-group`만큼 띄웁니다. 둘 다 `header`에 넣습니다.
- **그 내용이 양식의 입력란처럼 안의 것끼리 `gap-group`씩 떨어진 묶음이면** `main`에 넣고, 이때도 첫 묶음은 `gap-group`만큼 띄웁니다. 그다음 묶음은 `gap-part`만큼 띄웁니다.
- **화면 제목에 딸린 날짜 같은 설명은** `gap-title`만큼 띄웁니다. 제목이 가장 큰 글자라서 `gap-detail`로 띄우면 설명이 제목에 달라붙어 보입니다. 둘은 하나의 머리글이고, 내용은 제목만 있을 때와 같은 간격으로 띄웁니다.
- **머리글과 제목 없는 내용 사이의 간격은 양옆의 바깥 여백과 비교하세요.** 두 간격은 같은 모서리를 끼고 있어 한눈에 함께 보입니다. `gap-group`은 `inset-edge`와 비슷합니다. 간격이 두 배로 넓으면 머리글과 내용이 따로 떨어져 보입니다. 이 지침에서 정한 규칙입니다.
- **머리글 바로 아래에 채움이 없는 목록이 오면** 한 단계 더 넓은 {{space.6}}만큼 띄웁니다. 목록의 글자가 위의 설명과 비슷해 보여서 간격으로만 구별되기 때문입니다. 컨트롤이나 패널은 가장자리가 보이므로 `gap-group`이면 충분합니다. 그 자리에 묶음의 제목이 오면 [묶음 제목 위의 간격](#measure-what-people-see)을 그대로 씁니다.
- **묶음 제목 아래에 오는, 채움이 없는 행은** 두 행 사이의 간격과 비슷하게 제목에서 띄웁니다. 글자에서 글자까지 재어 0.75~1.2배입니다. 이런 행은 어디서 시작하는지 보이지 않아서, 제목이 훨씬 가까우면 첫 행에 얹힌 것처럼 보이고 더 멀면 목록에서 떨어져 보입니다. 알맞은 `space` 단계를 고르고 행이 바뀌면 다시 확인하세요. 문장, 입력란, 패널은 그대로 `gap-title`을 씁니다. 제목과 행 사이의 설명은 제목에 붙여 둡니다.
- **그 밖의 제목에 딸린 글쓴이 같은 설명은** `gap-detail`만큼 띄웁니다.
- **시트나 대화상자의 제목은** 구역의 제목처럼 다룹니다. 이름이 따로 있는 입력란이나 선택지 위에서는 `gap-group`이 필요합니다. 그보다 좁으면 첫 항목의 이름으로 읽힙니다. 채움이 없는 행 아래의 문장은 두 행 사이만큼 마지막 행에서 띄웁니다.
- **기사에서는** 머리글 안의 것을 모두 `gap-title`만큼 띄우고, 본문은 `gap-part`만큼 띄워 시작합니다. 뒤에 나오는 제목도 `gap-part`만큼 띄우되, 다른 제목 바로 아래에 올 때는 예외입니다. 목록을 소개하는 문장은 첫 항목만이 아니라 모든 항목에 딸린 것입니다. 그래서 첫 항목과의 간격도 항목 사이와 같은 `gap-item`입니다.
- **닫기처럼 화면 전체에 딸린 버튼은** 새 묶음의 시작이 아닙니다. 그 아래에 오는 것은 `gap-group`만큼 띄웁니다.

**다음은 묶음 관계가 아닌 다른 이유로 정한 답입니다.**

- **화면의 위아래 끝은** 첫 요소와 마지막 요소에서 `gap-part`에 [안전 영역](https://developer.apple.com/design/human-interface-guidelines/layout)을 더한 만큼 띄웁니다. 끝에 바가 있으면 바에 간격이 들어 있습니다.
- **시트나 대화상자의 네 변은** 함께 정합니다. 네 변 모두 `inset-edge`입니다. 직접 그린다면 어느 한 변에만 여백을 더 주지 마세요. 화면 가장자리와 만나는 방식은 [컨트롤](controls.md#sheets-and-menus)에 있습니다.
- **닫거나 삭제하거나 나가는 버튼은** 질문의 답과 상관없이 누를 수 있는 영역끼리 {{space.3}} 이상 띄웁니다. 모양이 보이는 컨트롤은 사방으로 [그와 비슷한 간격](https://developer.apple.com/design/human-interface-guidelines/accessibility)이 필요합니다. 결과가 중대한 동작은 [위험이 없는 동작에서 떨어뜨려](https://www.nngroup.com/articles/proximity-consequential-options/) 두세요.

### 작업 화면과 읽기 화면

이 지침에서 정한 구분입니다. 기사나 [대화의 긴 답](conversation.md#give-it-a-rhythm)처럼 여러 문단을 이어 읽으면 **읽기 화면**입니다. `<main class="read">`를 씁니다. 그 밖에는 모두 **작업 화면**입니다. 이름은 같지만 읽기 화면에서는 대부분의 간격이 더 넓습니다. 문단은 줄 사이에 여백이 있기 때문입니다. 한 화면에는 한쪽 값만 쓰고 섞지 않습니다. 화면을 나눠 쓰면 양쪽을 각각 한 화면으로 봅니다.

### 간격은 한 요소에서만 정하기

간격은 더해집니다. 요소에 자기 바깥 여백이 있고 페이지에서 여백을 또 더하면 아무도 고르지 않은 간격이 생깁니다. 그러니 간격마다 한 요소에서만 정하고, 요소 [주변의 여백은 부모에 맡기세요](https://carbondesignsystem.com/elements/spacing/overview/). 이 지침에서 정한 규칙입니다.

- **간격은 둘을 모두 담은 가장 가까운 부모에서 정합니다.** 웹에서는 부모의 `gap`, SwiftUI에서는 스택의 `spacing`입니다.
- **요소에는 바깥 여백을 넣지 않습니다.** 채움이나 가장자리가 없는 상자의 안쪽 여백도 바깥 여백으로 봅니다. 누를 수 있는 영역을 넓히려고 더한 만큼은 다시 빼서, 높은 버튼 때문에 이름과 값이 벌어지지 않게 합니다.
- **간격이 둘이면 부모도 둘이어야 합니다.** 더 가까운 짝을 한 번 감싸세요. `gap`에 `margin`을 더하지 마세요.
- **행만은 자기 높이로 간격을 만듭니다.** `.list`에서도 `.panel`에서도 같습니다. 터치용 `.list`에서는 한 줄짜리 행이라도 두 행의 글자가 이미 `gap-part`만큼 떨어져 있습니다. 그러면 다음 구역이 이어지는 행처럼 보입니다. 그래서 이런 화면에서는 위아래로 놓인 구역을 `space`에서 한 단계 넓은 {{space.8}}만큼 띄웁니다. 웹 파일에 이렇게 되어 있습니다. 머리글 다음에 오는 것은 [더 가까이](#fixed-answers) 둡니다. 행의 높이를 바꾸면 한 행의 글자에서 다음 행의 글자까지 재고, 구역 사이가 여전히 그보다 넓은지 확인하세요.
- **두 줄로 된 행에서는** 설명에서 다음 이름까지의 간격을 이름에서 자기 설명까지의 두 배 이상으로 둡니다. 그보다 좁으면 행 사이를 넓히세요. 두 줄을 바짝 붙이지 마세요. 이 지침에서 정한 규칙입니다.

이렇게 만든 화면은 [웹 파일](../DESIGN.md#web-files)에서 볼 수 있습니다.

### 눈에 보이는 대로 재기

- **그려진 가장자리에서 가장자리까지 재세요.** 글은 첫 줄 대문자의 윗면에서 마지막 줄의 기준선까지 잽니다. 텍스트 상자는 이보다 높고, [얼마나 높은지는 서체마다 다릅니다](https://developer.mozilla.org/en-US/docs/Web/CSS/text-box-trim). 웹 파일에서는 상자를 이 가장자리에 맞춰 잘라 냅니다. 한글은 이 선을 조금 넘어가지만 그대로 두세요.
- **제목 위에 있는 것은 제목 아래의 행보다 1.4배 이상 멀리 두세요.** 머리글 아래에서도 같습니다. 이 숫자는 이 지침에서 정했습니다. 제목은 앞에 나온 것보다 [자기 내용에 더 가까워야](https://www.nngroup.com/articles/gestalt-proximity/) 하고, 위 여백을 아래의 [1.5배](https://designsystem.digital.gov/components/typography/)로 두면 좋습니다. 부족하면 위를 넓히고 아래는 좁히지 마세요. 검사 스크립트는 가장자리끼리의 간격과 중심끼리의 간격을 모두 비교합니다. 제목 두 개는 더 가까이 있어도 됩니다. 화면 제목은 위의 버튼과 아래의 내용에서 같은 거리에 있어도 됩니다.

**나쁜 예:** 시트에서 닫기 버튼과 제목이 한 줄에 있고 바로 아래에 폴더가 이어집니다. 버튼이 더 높아서 첫 폴더가 제목보다 버튼에 더 가깝습니다. **좋은 예:** 첫 줄에는 버튼만 있고, 그 아래에 제목이 폴더와 가까이 있습니다. **이것도 좋은 예:** 아래에 목록만 있을 때입니다. 제목이 줄의 시작에, 작은 닫기 버튼이 줄 끝의 모서리에 있습니다. 그러면 제목과 행 사이에 버튼이 끼지 않습니다.

<!-- figure: layout-sheet-head -->

### 여백만으로 부족할 때

한 묶음에 [서로 다른 종류가 여럿](https://www.nngroup.com/articles/common-region/) 있거나 여백을 바꿀 수 없으면 선이나 채움을 쓰세요. 여럿을 함께 두른 경계는 강한 단서여서 [간격이나 비슷한 모양보다 강하게 읽힐](https://www.nngroup.com/articles/common-region/) 수 있습니다. 상자와 선이 너무 많으면 [어수선해지기만](https://www.nngroup.com/articles/common-region/) 하므로 적게 쓰세요. 상자는 [주변에 비해 작게](https://developer.apple.com/design/human-interface-guidelines/boxes) 만들고, 상자 안에서는 여백과 정렬로 묶으세요.

컴포넌트에는 이런 단서가 이미 있으니 하나 더 더하지 마세요. 그 밖의 내용은 직접 만든 화면에서 [묶음을 눈으로 확인하고](#look-at-the-groups), 하나로 보이게 하는 단서를 고르세요. 선은 행 사이나 묶음 사이 가운데 한 수준에만 긋습니다. 한 열에서는 둘이 같은 경계로 보이기 때문입니다. 이 지침에서 정한 규칙입니다.

| 종류 | 단서 |
| --- | --- |
| 읽거나 고르는 행 | [여백만](#pairs-on-one-line) 씁니다. 그래도 붙어 보이면 두 행 사이에 이름이 시작하는 곳부터 끝까지 1px `line`을 긋습니다 |
| 나란히 놓인 선택지 | 달력의 날짜를 빼고 하나마다 `fill` |
| 설정, 또는 무언가를 여는 행 하나 | 선 없이 묶음 전체에 `fill` 하나. 시트에서는 선이 있는 행 |
| 글자를 쓰는 입력란 | 하나마다 `fill`, 이름은 그 위에. [입력란은 면입니다](controls.md#a-field-is-a-surface)를 참고하세요 |
| 읽는 글 | 여백만 씁니다. 인용문에만 옆에 막대를 둡니다 |

시트는 이미 컨테이너입니다. [상자 안에 상자](https://developer.apple.com/design/human-interface-guidelines/boxes)를 넣지 않는 것처럼, 시트의 내용도 필요 없는 [컨테이너](shape-and-depth.md#layers)에 다시 넣지 마세요. 이 지침에서 정한 규칙입니다.

## 정렬하기

- **시작하는 선은 하나로 두세요.** 정렬된 것은 [훑어보기 쉽습니다](https://developer.apple.com/design/human-interface-guidelines/layout). 제목, 행, 채움, 버튼은 화면이나 시트, 대화상자의 가장자리에서 `inset-edge`만큼 안쪽에서 시작하고, 반대쪽에서도 그만큼 안쪽에서 끝납니다. 맨 아래의 버튼도 아래 가장자리에서 그만큼 띄웁니다. 값은 이 지침에서 정했습니다. 화면 [한가운데에 홀로](aesthetics.md#optical-correction) 놓인 것은 이 선을 따르지 않습니다.
- **무언가의 안에 있는 글은 더 안쪽에서 시작합니다.** 채움이 있는 묶음에서는 `inset-edge`, 입력란에서는 `inset-field`입니다. 시간 축의 일정 같은 컴포넌트는 정해진 값을 그대로 씁니다. 글머리 기호와 인용문은 `inset-field`만큼 들여씁니다.
- **선택했거나 누르고 있는 행의 채움은 바깥으로 넓히세요.** 글자는 제목과 다른 행이 시작하는 선에 그대로 둡니다. 이 지침에서 정한 규칙입니다.
- **글자는 시작을, 비교하는 숫자는** [끝을 맞추세요](https://design-system.service.gov.uk/components/table/).
- **윗줄에 딸린 것만 들여쓰세요.** 답글이 그렇습니다. [들여쓰기](https://developer.apple.com/design/human-interface-guidelines/layout)는 딸린 관계를 보여 줍니다.
- **작게 어긋난 선을 살펴보세요.** 시작하는 두 선은 같거나, 다르다면 이유가 눈에 보여야 합니다. [들여쓰기는 딸려 있다는 뜻으로 읽히기](https://developer.apple.com/design/human-interface-guidelines/layout) 때문입니다. 뜻 없이 어긋났다면 더 벌리지 말고 없애세요. [시각 보정](aesthetics.md#optical-correction)만은 작은 차이를 남겨도 됩니다. 검사 스크립트로 이런 차이를 일부 찾을 수 있지만 전부는 아닙니다.
- **글은 그 언어에 맞춰 정렬하세요.** 세 줄 이상인 문단은 [그 언어의 방향](https://developer.apple.com/design/human-interface-guidelines/right-to-left)을 따르고, 한 목록의 행은 모두 같은 방향을 따릅니다.
- **시각 보정은 마지막에 하세요.** 무엇을 얼마나 보정할지는 [심미성](aesthetics.md#optical-correction)에 있습니다.

## 그리드에 놓기

시작하는 선은 가장자리에서 어디부터 시작할지를 정하고, 그리드는 너비 안에서 어디서 시작하고 끝날지를 정합니다. 그리드는 [열, 열 사이의 거터, 바깥 여백](https://www.nngroup.com/articles/using-grids-in-interface-designs/)으로 이루어집니다. 바깥 여백은 `inset-edge`, 거터는 `gap-column`입니다.

**같은 너비의 열 네 개를 쓰세요.** 열의 수, 아래의 순서와 예외는 이 지침에서 정했습니다. [가장 작은 화면에도 네 열이 들어갑니다](https://carbondesignsystem.com/elements/2x-grid/overview/). 네 열은 반으로, 다시 반으로 나눌 수 있습니다. 하나이면 네 열을 모두 쓰고, 둘이면 두 열씩, 넷이면 한 열씩 씁니다. 어떻게 나눠도 이미 있는 가장자리에 맞습니다.

**도움이 되는 이유:** 다음 것이 어디서 시작할지 예상할 수 있으면 [화면을 훑어보기 쉽습니다](https://www.nngroup.com/articles/using-grids-in-interface-designs/). 그리드가 없으면 묶음마다 너비를 따로 나눕니다. 그러면 버튼 두 개, 시간 네 개, 선택지 세 개의 가장자리가 몇 픽셀씩 어긋나서, 묶음 하나하나는 단정해도 화면은 허술해 보입니다.

다음 순서로 정하세요.

1. **묶음마다 나란히 놓인 것이 몇 개인지 세세요.** 휴대폰 앱에서는 제목, 입력란, 목록, 주요 버튼처럼 대부분 한 행에 홀로 있습니다. 이런 것은 네 열을 모두 씁니다.
2. **모두 같은 몫을 주세요.** 둘이면 반씩, 넷이면 4분의 1씩입니다. 다섯에서 여덟이면 다음 행의 같은 가장자리로 이어집니다.
3. **글자가 들어가지 않으면 한 단계 큰 몫을 주세요.** 글자를 줄이지는 마세요. 4분의 1은 반이 되고, 반은 한 행 전체가 됩니다. 큰 글자를 쓸 때도 같습니다.
4. **셋은** 똑같이 나눌 수 없으므로 먼저 무엇인지 살펴보세요. 전환하는 보기라면 하나의 [세그먼트 컨트롤](controls.md#choosing)로 만들고 네 열을 모두 씁니다. 글이 긴 선택지는 위아래로 놓습니다. 하나가 더 중요하면 그 하나에 두 열을, 나머지에 한 열씩 줍니다.
5. **거터가 아니라 열을 채우세요.** 내용은 [열 안에 놓입니다](https://www.nngroup.com/articles/using-grids-in-interface-designs/). 거터에서는 아무것도 시작하거나 끝나지 않습니다.

**열을 따르지 않는 것:**

- **한 행의 글자와 값.** 이름은 첫 열에서 시작하고 값은 마지막 열에서 끝납니다. 그 사이는 글자의 길이가 정합니다.
- **개수가 정해져 있는 것.** 한 주의 7일이나 하루의 시간이 그렇습니다. 네 열을 모두 쓰고 그 안을 자기 개수로 나눕니다.
- **손가락을 따라 움직이는 것.** 쓸어 넘기는 사진 행이 그렇습니다. 사진이 잘려 보이면 [더 있다는 것을 알 수 있습니다](https://www.nngroup.com/articles/mobile-tables/).
- **떠 있거나 한가운데에 홀로 있는 것.** 목록 위의 둥근 버튼이나 빈 화면의 아이콘이 그렇습니다. 너비는 내용만큼입니다.
- **시스템이 그리는 것.** 탭 바나 키보드가 그렇습니다.

그리드가 묶음을 만들지는 않습니다. [간격](#group-with-space)으로 이미 묶은 것을 정렬할 뿐입니다. 그리드를 화면에 그리지 말고, 열을 채우려고 억지로 늘리지도 마세요.

웹에서는 `.choices`, 시트의 두 버튼, 네 개를 놓은 비교가 저절로 그리드에 맞습니다. 그 밖의 것은 `.grid`에 넣고 `.half`나 `.quarter`를 붙이세요. SwiftUI에서는 유연한 열 네 개를 둔 `LazyVGrid`에 `gap-column`을 간격으로 주면 같습니다.

**눈으로 확인하기:** 캡처한 화면 위에 네 열을 겹쳐 보세요. 채움, 사진, 버튼의 가장자리는 모두 열의 가장자리와 맞아야 합니다. 맞지 않으면 위 목록에서 이유를 찾거나 옮기세요.

<!-- figure: layout-grid -->

### 영역마다 그리드를 따로 두기

한 창에 사이드바, 목록, 열린 항목이 나란히 있을 수 있습니다. 그리드는 이 가운데 한 영역에 속하며 창 전체에 걸치지 않습니다. 이 지침에서 정한 규칙입니다. Apple 플랫폼의 프레임워크도 [가장 가까운 컨테이너를 기준으로 재며](https://developer.apple.com/documentation/swiftui/view/containerrelativeframe%28_:count:span:spacing:alignment:%29), 분할 보기의 한 열이 그 컨테이너가 될 수 있습니다. [옆 내비게이션과 패널](https://atlassian.design/foundations/grid)은 그리드에 넣지 않습니다.

**이유:** 사람들은 영역의 너비 안에서 내용을 봅니다. 같은 창이라도 사이드바가 열리면 영역은 훨씬 좁아집니다. 창을 기준으로 정하면 한 행에 놓인 네 개가 사이드바 옆에서 비좁아집니다. 영역을 기준으로 정하면 사이드바가 있든 없든, 좁은 창이든 휴대폰이든, 너비가 같은 내용은 언제나 같아 보입니다.

**열의 수는 바깥 여백을 뺀 영역의 너비로 정하세요.**

| 영역의 내용 너비 | 열 | 담는 것 |
| --- | --- | --- |
| 40rem까지 | 4 | 휴대폰처럼 한 줄기로 이어지는 내용 |
| 그보다 넓을 때 | 8 | 네 열씩 나란히 놓인 두 묶음 |
| 60rem부터 | 12 | 나란히 놓인 세 묶음. 또는 사진이나 표처럼 너비가 필요한 것을 여덟 열에, 그 옆에 묶음 하나를 네 열에. 이름과 값으로 된 행에는 필요 없습니다 |

너비의 단계, 두 묶음 사이의 간격, 아래의 영역 목록은 이 지침에서 정했습니다. 한 줄기로 이어지는 내용은 [약 40rem](#narrow-and-wide)에서 더 넓어지지 않으므로 그보다 넓어야 열을 늘리는 뜻이 있습니다. 그리드는 그 너비 근처에서 [네 열에서 여덟 열로](https://carbondesignsystem.com/elements/2x-grid/overview/) 늘릴 수 있습니다. Apple 플랫폼에서는 40rem을 640pt로 보세요.

네 열이 여덟이나 열둘이 되어도 가운데와 4분의 1 지점은 그대로입니다. 그래서 반은 그대로 반이고, 글자에 비해 너무 좁았던 것만 더 작은 몫을 받습니다. 휴대폰에서 두 개씩 두 줄로 있던 네 개는 이제 한 행에 놓입니다.

**나란히 놓인 두 묶음은** 각각 열의 가장자리에서 시작합니다. 첫 묶음을 조금 일찍 끝내서 거터가 아니라 `gap-part`만큼 떨어지게 하세요. 그러지 않으면 한 묶음의 끝에 있는 값이 다음 묶음의 것으로 읽힙니다.

**그리드를 두는 영역:**

- **사이드바에는 두지 않습니다.** 사이드바는 하나의 목록이고 행이 너비를 모두 씁니다.
- **항목 옆의 목록과 인스펙터는** 네 열을 넘는 일이 드뭅니다. 담긴 것도 대부분 네 열을 모두 씁니다.
- **열린 항목이나 주요 내용은** 위 표의 단계를 따릅니다.
- **시트에는 자기 그리드를 둡니다.** 시트의 가장자리 안에서 시트의 너비로 정하며, 뒤에 있는 열을 이어받지 않습니다. 팝오버는 [내용만큼만 크므로](https://developer.apple.com/design/human-interface-guidelines/popovers) 그리드가 필요 없습니다.

**영역의 너비를 열에서 계산하지 마세요.** Mac에서는 사람들이 [구분선을 끌어](https://developer.apple.com/design/human-interface-guidelines/split-views#macOS) 너비를 바꾸므로 [내용에 맞춰](desktop.md#a-list-beside-what-is-open) 최소, 기본, 최대 너비를 정하세요. 다른 플랫폼의 분할 보기에는 [정해진 너비](https://developer.apple.com/documentation/swiftui/view/navigationsplitviewcolumnwidth%28min:ideal:max:%29)가 있습니다. 내용이 잘리지 않으면 그대로 두세요.

**인스펙터 같은 영역을 더하기 전에** 주요 영역을 읽을 수 있는 가장 좁은 너비를 찾고, 그 너비는 절대 줄이지 마세요. 모두 놓을 자리가 없으면 가장 덜 필요한 영역이 물러났다가 자리가 생기면 저절로 돌아옵니다. 이 지침에서 정한 규칙입니다.

**사이드바가 열리거나 닫힐 때 어디에 놓이는지 살펴보세요.**

- **내용 옆에 놓일 때:** 영역이 좁아집니다. 바깥 여백과 거터는 그대로 두고 열을 줄입니다. 영역이 표의 다른 단계로 넘어가면 최종 너비에 맞춰 한 번만 다시 배치하고, 바뀌는 동안 여러 번 다시 배치하지 마세요. 순서는 그대로 둡니다. 열의 수는 바뀔 수 있습니다. 글자가 들어가는 것이 먼저이기 때문이며, 이 지침에서 정한 규칙입니다.
- **내용 위에 놓일 때:** 너비가 그대로이므로 뒤에 있는 것은 움직이지 않습니다.
- **창이 좁아져 사라질 때:** 영역 하나가 남고, 새 너비에 맞는 열을 씁니다. [언제 사라질지는 시스템이 정합니다](https://developer.apple.com/documentation/swiftui/navigationsplitview).

**플랫폼별 차이:**

| 플랫폼 | 다른 점 |
| --- | --- |
| iPhone | 영역 하나, 네 열. 휴대폰을 가로로 돌리면 넓어지지만 [높이는 낮으므로](#narrow-and-wide) 열은 너비로 정하고 영역은 하나로 둡니다. iPhone Duo에서는 열이 짝수이면 그리드를 [접히는 곳에서 나눌](https://developer.apple.com/design/human-interface-guidelines/designing-for-iphone-duo) 수 있습니다 |
| iPad | 창의 너비가 자유롭고 사이드바도 나타났다 사라집니다. 같은 화면이 세 단계를 모두 거칩니다. 크기 클래스로는 [단계를 구별할 수 없으므로](https://developer.apple.com/documentation/swiftui/environmentvalues/horizontalsizeclass) 영역을 재세요 |
| Mac | 크기 클래스가 [언제나 regular](https://developer.apple.com/documentation/swiftui/environmentvalues/horizontalsizeclass)이므로 영역을 재세요. 창이 좁아지면 사이드바가 [접힙니다](https://developer.apple.com/design/human-interface-guidelines/sidebars#macOS) |
| Apple Vision Pro | 사이드바가 열리면 [대개 창이 커지고](https://developer.apple.com/design/human-interface-guidelines/sidebars) 내용의 너비는 그대로입니다 |
| Apple TV | 두 열에서 아홉 열까지 있는 [Apple의 그리드](https://developer.apple.com/design/human-interface-guidelines/layout#tvOS)를 바깥 여백과 간격까지 그대로 씁니다 |
| Apple Watch | 그리드를 쓰지 않습니다. 나란히 놓는 것은 많아도 [아이콘 세 개나 단어 두 개](https://developer.apple.com/design/human-interface-guidelines/layout#watchOS)입니다 |
| CarPlay | [시스템이 배치합니다](https://developer.apple.com/design/human-interface-guidelines/carplay) |
| Android | 영역의 수는 [창 크기 클래스](https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes)로 정하고, 열은 각 영역의 너비로 정합니다 |
| 웹 | 미디어 쿼리로 창을 재지 말고 [컨테이너 쿼리](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries)로 영역을 재세요. `.columns`에 이렇게 되어 있습니다 |

**시스템의 바깥 여백에서 시작하세요.** Apple 플랫폼에서는 영역의 제목을 시스템이 그리며, 한 창에서도 두 영역의 [바깥 여백](https://developer.apple.com/documentation/uikit/uiviewcontroller/systemminimumlayoutmargins)이 다를 수 있습니다. 그 자리에서 값을 읽어 쓰세요. 값을 고정하면 첫 열이 제목 바로 아래에 놓이지 않고 옆으로 어긋납니다.

**눈으로 확인하기:** 사이드바를 열었다 닫고, 창을 좁혀 보세요. 영역마다 열을 따로 겹쳐 봅니다. 첫 열이 제목 바로 아래에서 시작하나요? 모든 몫에 글자가 들어가나요?

<!-- figure: layout-grid-panes -->

## 좁은 화면과 넓은 화면

**가장 좁은 레이아웃과 가장 넓은 레이아웃부터 시험하세요.** 그러면 [시험이 빨라집니다](https://developer.apple.com/design/human-interface-guidelines/layout). 그다음에는 가장 큰 글자로 시험하세요. 글자가 커져도 공간이 더 필요합니다.

**배치는 쓸 수 있는 공간에 맞춰 바꾸세요.** [기기의 종류](https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes)나 방향에 맞추지 마세요. 큰 화면에서도 창은 좁을 수 있습니다.

**높이도 확인하세요.** 가로로 돌린 휴대폰은 두 영역을 놓을 만큼 넓지만 [그러기에는 높이가 낮습니다](https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes). 키보드가 열렸을 때처럼 높이가 모자라면 여백, 답을 바꾸지 않는 설명, 나중에 써도 되는 버튼의 순서로 빼세요. 질문과 입력란, 보내는 방법 하나는 남깁니다. 이 순서는 이 지침에서 정했습니다.

좁은 화면에서는 이렇게 하세요.

- **위아래로 쌓으세요.** 나란히 있던 것을 쌓고, 행은 [글자에 맞춰 높아지게](https://developer.apple.com/design/human-interface-guidelines/layout) 합니다.
- **보이는 컨트롤을 적게 두세요.** 덜 중요한 컨트롤은 [찾기 쉽게](https://developer.apple.com/design/human-interface-guidelines/designing-for-ios) 둡니다.
- **큰 표는 가로로 스크롤되게 하세요.** 이름이 있는 열은 [제자리에 남기고](https://www.nngroup.com/articles/mobile-tables/), 잘려 보이는 열로 더 있다는 것을 알립니다.
- **글자를 읽기 어려울 만큼 줄이지 마세요.** [읽을 수 있는 크기](https://developer.apple.com/design/human-interface-guidelines/typography)보다 작아지면 안 됩니다.

넓은 창에서는 [단계를 줄이고 한 번에 더 많이](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos) 보여 주세요. 구체적인 방법은 화면의 내용에 따라 다릅니다.

- **항목을 하나씩 열어 볼 때:** 목록과 열린 항목을 [나란히](https://developer.android.com/develop/ui/compose/layouts/adaptive/canonical-layouts) 둡니다. 좁은 화면에서는 항목이 목록의 자리에 열리고, 뒤로 가면 목록이 다시 보입니다. 열린 항목이 옆에 있으면 행에는 대개 이름만 있어도 충분합니다. 목록만 있는 화면에서는 둘째 줄이 항목을 알아보는 데 도움이 됩니다. 둘째 줄에 관한 내용은 이 지침에서 정한 규칙입니다.
- **글과 댓글처럼 하나를 다른 것이 도울 때:** 돕는 것을 [옆 영역](https://developer.android.com/develop/ui/compose/layouts/adaptive/canonical-layouts)에 둡니다.
- **경로에 단계가 여럿일 때:** [분할 보기](https://developer.apple.com/design/human-interface-guidelines/split-views)로 단계를 한 번에 보여 주고, 단계마다 선택한 항목의 표시를 남깁니다.
- **영역에 보여 줄 것이 없을 때:** `부서를 선택하세요`처럼 [그 영역 안에](https://developer.apple.com/documentation/swiftui/navigationsplitview) 메시지를 둡니다. 어떻게 쓸지는 [글쓰기](writing.md#empty-screens)에 있습니다.
- **기한이 지난 일, 시간이 되는 사람, 끝난 일처럼 여러 묶음을 함께 훑어볼 때:** 컴포넌트 `.columns`로 묶음을 제목과 함께 [네 열씩](#each-pane-has-its-own-grid) 나란히 놓습니다. [가장 중요한 것](https://developer.apple.com/design/human-interface-guidelines/layout)이 처음에 옵니다.
- **시간을 축에 놓거나 표에 열이 많을 때:** 웹 파일을 쓰면 페이지가 저절로 넓어집니다.
- **모든 행에 글쓴이와 날짜처럼 똑같이 짧은 정보가 두세 개 있을 때:** 둘째 줄에 넣지 말고 정보마다 [제목이 있는 열](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables)을 줍니다. 행이 더 많이 들어가고, 한 가지 정보만 훑어 내릴 수 있습니다. 표도 약 40rem까지만 넓힙니다. 그보다 넓으면 짧은 글자들이 서로 멀어집니다. 좁은 화면에서는 정보를 다시 이름 아래에 둡니다. 이 지침에서 정한 규칙입니다.
- **양식, 이름만 있는 목록, 짧은 비교처럼 어디에도 해당하지 않을 때:** 한 열로 두고, 이름과 값과 버튼이 서로 멀어지기 전에 더 넓어지지 않게 합니다. 사람들은 [대상에서 멀리 떨어진 버튼을 지나칩니다](https://www.nngroup.com/articles/closeness-of-actions-and-objects-gui/). 한도는 약 40rem이며 이 지침에서 정했습니다. 더 넓은 페이지에서도 행은 이 한도를 지킵니다. 가장 짧은 이름과 그 행의 버튼으로 확인하세요. 더는 한 줄로 읽히지 않으면 열을 좁히세요. 문장에는 [따로 정한 한도](typography.md#line-length-and-wrapping)가 있습니다.

남는 곳은 비워 두세요. 채우려고 간격을 넓히지 말고, 양옆을 채울 요약이나 차트, 사진을 더하지 마세요. 한 열이 전부라면 [처음 열리는 창](https://developer.apple.com/documentation/swiftui/scene/defaultwindowplacement%28_:%29)의 너비를 그 열과 바깥 여백을 더한 정도로 하고, 사람들이 넓힐 수 있게 하세요. 브라우저에서는 창의 크기를 사용자가 정합니다. 이 지침에서 정한 규칙입니다.

<!-- figure: layout-widths -->

### 페이지, 창, 스택

웹사이트, 데스크톱 앱, 휴대폰 앱은 화면을 담는 방식이 서로 다릅니다. 한 화면에 무엇을 담고 뒤로 가면 어떻게 되는지는 [구조](structure.md#how-the-structures-differ)에 있습니다. 레이아웃에서는 다음을 지키세요.

- **비교해야 하는 것을 탭이나 스택으로 나누지 마세요.** [한 화면에 나란히](https://www.nngroup.com/articles/comparison-tables/) 두세요. 스택에서는 [가장 최근 화면만](https://developer.apple.com/documentation/swiftui/navigationstack) 보입니다.
- **넓은 레이아웃이 좁아지면 열을 스택으로 바꾸세요.** Apple 플랫폼의 분할 보기는 [저절로 이렇게 바뀝니다](https://developer.apple.com/documentation/swiftui/navigationsplitview).
- **창은 어떤 크기에서도 쓸 수 있어야 합니다.** 사람들은 창의 [크기를 마음대로 바꾸고](https://developer.apple.com/design/human-interface-guidelines/windows), iPad에서는 [한 앱의 창 여러 개](https://developer.apple.com/design/human-interface-guidelines/multitasking)를 함께 봅니다. 창이 여러 개 열려 있으면 [서로 구별되는 제목](https://developer.apple.com/design/human-interface-guidelines/toolbars)이 필요합니다.

## 스크롤

- **더 있다는 것을 보여 주세요.** 일부가 [가장자리에서 잘려](https://developer.apple.com/design/human-interface-guidelines/scroll-views) 보이게 하세요. 그 자리에 넓은 간격이나 온전한 줄이 있으면 [끝처럼 보일 수 있습니다](https://www.nngroup.com/articles/illusion-of-completeness/).
- **빈 곳에서 내용이 끊기지 않게 하세요.** 가장자리가 보이지 않는데 글자가 반만 보이면 나머지가 어디로 갔는지 알 수 없어 오류처럼 보입니다. 그러니 스크롤되는 것은 모두 눈에 보이는 곳으로 사라져야 합니다.
  - **면 뒤로** 사라집니다. 시트, 화면과 채움이 다른 바, 화면의 끝처럼 가장자리가 있는 면입니다
  - **부드러운 전환 속으로** 사라집니다. iOS와 macOS의 바 아래에서처럼 점점 옅어지고 흐려지다가 없어집니다

  원인은 대개 화면과 색이 같은 바입니다. 뒤에 있는 것은 가려지는데 바는 보이지 않습니다. 바에 눈에 보이는 면을 주거나, 색을 빼고 내용이 바 아래에서 페이드되게 하세요. 컨트롤도 같습니다. [아래에 불투명하거나 반투명한 색을 깔지 말고 스크롤 가장자리 효과를 쓰세요](https://developer.apple.com/design/human-interface-guidelines/layout#Visual-hierarchy). SwiftUI에서는 바를 배경이 있는 `safeAreaInset`이 아니라 이 효과가 들어 있는 [`safeAreaBar`](https://developer.apple.com/documentation/swiftui/view/safeareabar%28edge:alignment:spacing:content:%29-9hwgb)에 넣으세요. 웹 파일에서는 `.top`과 `.bar`에 이렇게 되어 있습니다. 직접 그리는 순서는 [상단 바](#the-bar-at-the-top)에 따로 있습니다. 빈 곳에서 내용이 끊기면 안 된다는 것은 이 지침에서 정한 규칙입니다.

  내용이 짧으면 바에 닿지 않아 문제가 보이지 않을 뿐, 문제는 그대로 있습니다. 그러니 가장 긴 내용과 가장 큰 글자로, 스크롤하는 도중에 모든 가장자리를 살펴보세요.

<!-- figure: layout-no-cut -->

  **제자리에 남는 것에 따라 고르세요.** 어디에서나 더 나은 방법은 없습니다.

  | 남는 것 | 나머지가 사라지는 방법 | 이유 |
  | --- | --- | --- |
  | 버튼이나 제목처럼 내용 위에 떠 있는 컨트롤 몇 개 | 선 없이 페이드됩니다 | 영역이 없기 때문입니다. 선을 그으면 영역이 생기고 화면이 둘로 나뉩니다 |
  | 표의 이름이나 하루 일정 옆의 시각처럼 움직이는 것과 함께 읽는 영역 | 가장자리 뒤로 들어갑니다 | 영역이 어디서 끝나는지 보여야 합니다. 글자가 옅어지기만 하면 글자에 오류가 난 것처럼 보입니다 |

  Apple 플랫폼의 시스템에는 [은은한 경계를 만드는 부드러운 효과와 분명한 선을 만드는 단단한 효과](https://developer.apple.com/documentation/swiftui/scrolledgeeffectstyle)가 모두 있습니다. [고정된 표 머리글](https://developer.apple.com/design/human-interface-guidelines/scroll-views)에는 더 불투명한 쪽을 씁니다. 여기서 어느 경우에 어느 쪽을 쓰는지는 이 지침에서 정했습니다.

  **영역의 가장자리는 단계별로 만드세요.** 이 지침에서 정한 규칙입니다. 선 하나만 있어도 영역이 어디서 끝나는지 알 수 있어 좋습니다. 가장 좋은 가장자리는 내용이 그 뒤로 이어지는 것까지 보여 줍니다.

  1. **색이 없는 블러.** 뒤로 들어간 것이 여전히 비치지만 읽을 수는 없습니다.
  2. **영역을 가로질러 옅어지는 바탕.** 바깥쪽에서는 완전히 불투명하고 가장자리로 갈수록 옅어져서, 뒤에 있는 것이 반대쪽 끝까지 비치지 않습니다. 가장자리에서도 뒤의 모양이 영역의 글자보다 흐리게 보일 만큼은 가립니다. 너무 옅으면 얼룩처럼 보이고, 너무 짙으면 아무것도 비치지 않아 선만 남습니다.
  3. **가장자리의 아주 옅은 선.** 또렷한 것과 흐린 것이 맞닿아 이미 둘이 나뉘므로 선은 가장자리를 정확히 보여 주기만 하면 됩니다. 투명도 줄이기를 켰을 때처럼 블러가 없으면 선만으로 나눠야 하므로 다른 선과 같은 색을 씁니다.

  스크롤하지 않았을 때는 영역 뒤에 아무것도 없으므로 가장자리에 이런 표현이 하나도 보이지 않습니다. 뒤로 무엇이 지나가도 영역의 글자가 [대비](accessibility.md)를 유지하는지 확인하세요. 웹 파일에서는 `.compare`와 `.axis`에 이렇게 되어 있습니다.

<!-- figure: layout-pane-edge -->

- **위에 놓인 것은 덮기만 하고, 그 둘레를 지우지 않습니다.** 카드 뒤로 이어지는 선은 카드 모서리의 곡선까지 닿아야 합니다. 모서리 옆에서 선을 지우면 잘린 것처럼 보이고, 카드가 선 위에 놓인 것으로 보이지 않습니다. 이 지침에서 정한 규칙입니다.
- **가장자리 효과는 앞에 무언가 고정되어 있을 때만 쓰세요.** 코드 블록처럼 채움이 있는 블록은 옆에서 줄이 그대로 잘려도 됩니다. 블록이 거기서 끝나는 것이 보이기 때문입니다. 그 자리의 블러나 페이드는 아무것도 설명하지 않습니다. 블록의 제목 줄이 제자리에 고정되면 그때는 효과가 필요합니다. 코드가 제목 줄의 글자 뒤로 지나가기 때문입니다. 이 지침에서 정한 규칙입니다.
- **스크롤되는 것 안에 [같은 방향](https://developer.apple.com/design/human-interface-guidelines/scroll-views)으로 스크롤되는 것을 넣지 마세요.** 서로 다른 방향이면 괜찮습니다.
- **제자리에 남는 것은 적게 두세요.** 고정된 바는 내용의 자리를 차지하므로 [작게, 분명히 구별되게](https://www.nngroup.com/articles/sticky-headers/) 만드세요. Apple 플랫폼에서는 [스크롤 가장자리 효과](https://developer.apple.com/design/human-interface-guidelines/scroll-views)가 컨트롤을 아래로 지나가는 것과 구별해 줍니다. 고정된 바가 [초점이 있는 것을 가려서는 안 됩니다](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html). 작업에 딸린 상태 표시는 한 줄로 접고, 입력하는 동안에는 물러나게 합니다. 이 지침에서 정한 규칙입니다.
- **새 내용이 들어와도 읽던 곳이 움직이지 않게 하세요.** 움직이면 [읽던 곳을 놓치거나 엉뚱한 것을 누릅니다](https://web.dev/articles/cls). 아직 작성 중인 글은 첫 줄이 맨 위에 닿을 때까지만 따라가세요. 이 지침에서 정한 규칙입니다. 경우별 설명은 [대화](conversation.md#new-messages-and-the-scroll)에 있습니다.
- **자동 스크롤은 꼭 필요한 만큼만 하세요.** [결과나 선택한 항목, 입력하는 곳](https://developer.apple.com/design/human-interface-guidelines/scroll-views)이 보일 만큼입니다.

### 상단 바

상단 바에는 돌아가는 버튼, 제목, 동작 한두 개를 둡니다. Apple 플랫폼에서는 시스템의 바를 쓰고 [배경을 따로 넣지 마세요](https://developer.apple.com/design/human-interface-guidelines/toolbars#Best-practices). [가장자리의 모양](https://developer.apple.com/documentation/swiftui/scrolledgeeffectstyle)은 시스템이 정합니다. 나머지는 웹에서처럼 바를 직접 그릴 때 따르는 내용입니다. 이 바의 모양은 이 지침에서 정했습니다.

1. **바에는 바탕이 없습니다.** 글자와 아이콘만 있습니다. 뒤에 띠도, 선도, 그림자도 두지 않습니다.
2. **지나가는 내용은 바 뒤로 이어집니다.** 화면 가장자리까지 이어지고, 제목과 버튼 사이로 보입니다. 바에 닿기 전에 사라지면 남은 빈 곳이 또 띠처럼 보입니다.
3. **위로 갈수록 옅어지고 부드러워집니다.** 바에서 한 줄쯤 아래에서 시작하므로 바가 어디서 시작하는지 알아챌 수 없습니다. 대부분은 옅어지는 효과로 만들고, 블러는 글자가 여전히 글자로 보일 만큼 약하게 둡니다. 블러가 강하면 글줄이 회색 띠로 변해 다시 바탕이 생깁니다.
4. **다크에서도 라이트만큼 비칩니다.** 숫자가 아니라 눈으로 판단하세요. 어두운 화면에서는 대비율이 같아도 똑같이 덮으면 글이 훨씬 많이 가려집니다. 그러니 다크에서는 덜 덮으세요.
5. **바의 글자가 먼저입니다.** `text` 색과 세미볼드를 쓰고, 무엇이 지나가도 [대비](accessibility.md)를 유지합니다. 사진이나 강한 색이 지나간다면 시스템이 [컨트롤용 재질](https://developer.apple.com/design/human-interface-guidelines/materials)을 쓰는 것처럼 제목과 버튼에 각각 면을 줍니다. 그때도 바에는 면을 주지 않습니다.
6. **페이지 맨 위에서는 이 모든 것이 보이지 않습니다.** 아직 지나간 것이 없기 때문입니다. 어디에 있는지는 큰 제목이 알려 주고, 큰 제목이 바 아래로 들어가면 작은 제목이 [바에 나타납니다](https://developer.apple.com/design/human-interface-guidelines/toolbars#iOS). 바 뒤의 효과는 스크롤을 따라 움직이고, 작은 제목은 [스크롤과 별개로 재생됩니다](motion.md#follow-the-scroll-or-play).
7. **바 바로 아래에 고정된 것은 또렷하게 남습니다.** 표의 머리글이 그 자리에 멈추면 효과는 그 위에서 끝납니다.

**값은 화면에서 찾으세요.** 긴 글을 스크롤하다가 한 줄이 반쯤 걸친 곳에서 멈춘 화면을 라이트와 다크로 하나씩 만들어 나란히 놓으세요. 제목 뒤의 글줄이 보일 때까지 덜 덮은 다음, 제목이 먼저 읽힐 때까지 다시 더 덮습니다. 가장 큰 글자로 한 번 더 하세요. 웹 파일의 `.top`은 라이트에서 72%, 다크에서 35%를 덮고, 블러는 `blur-top`까지 커집니다. 여기서 시작하고, 회색이나 글자가 다르면 다시 살펴보세요.

**너비가 넓은 컨트롤이 있는 바는 다릅니다.** 아래쪽의 주요 버튼이나 목록 위의 검색란이 그렇습니다. 그 옆이나 뒤로 반만 보이는 글자는 오류처럼 보입니다. 여기서는 지나가는 내용이 컨트롤이 시작하는 곳에서 이미 사라져 있어야 합니다. 투명도 줄이기를 켠 사람에게는 모든 바에 [완전한 바탕](https://developer.apple.com/documentation/swiftui/environmentvalues/accessibilityreducetransparency)을 줍니다.

<!-- figure: layout-top-bar -->

## 플랫폼별 고려 사항

- **iOS, iPadOS.** 누를 수 있는 것은 [44 × 44pt](https://developer.apple.com/design/human-interface-guidelines/buttons) 이상이어야 합니다. 기기가 아니라 [크기 클래스](https://developer.apple.com/design/human-interface-guidelines/layout)로 정하고 안전 영역을 지키세요. 가운데나 아래에 있는 컨트롤이 [손이 닿기 쉽습니다](https://developer.apple.com/design/human-interface-guidelines/designing-for-ios).
- **macOS.** 기본 크기인 [28 × 28pt](https://developer.apple.com/design/human-interface-guidelines/accessibility)를 쓰세요. 큰 디스플레이에서는 [중첩 단계를 줄이고 더 많이 보여 주세요](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos). 창의 아래쪽은 화면 밖으로 나가 있을 때가 많으니 필요한 것을 [아래 가장자리에 두지 마세요](https://developer.apple.com/design/human-interface-guidelines/layout).
- **웹.** 누를 수 있는 것은 문장 속 링크를 빼고 [24 × 24 CSS px](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) 이상이어야 합니다. 너비가 320 CSS px일 때는 표나 시간 축처럼 두 방향이 모두 필요한 것만 [가로로 스크롤됩니다](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html).

Apple 플랫폼의 시스템 목록, 양식, 바는 정해진 간격과 높이를 그대로 씁니다. 직접 쌓는 것에는 토큰을 쓰고, 그다음 화면을 보고 판단하세요. SwiftUI에서는 텍스트 상자가 글자에 맞춰 잘리지 않으며, 이 값들을 SwiftUI에서 재어 본 적은 없습니다.

## 사양

{{table gap}}

{{table inset}}

마우스를 쓸 때는 `inset-edge`와 높이만 바뀝니다. 이름과 개수, 값은 이 지침에서 정했습니다. 값은 잘 만든 제품에서 잰 범위나 이 지침에 있던 크기에서 골랐으며, 가장 좋은 값이라고 말해 주는 실험은 없습니다. 지켜야 하는 것은 순서입니다. 묶음 안의 간격은 묶음 둘레의 간격보다 좁고, 제목은 앞에 나온 것보다 [자기 내용에 더 가깝습니다](https://www.nngroup.com/articles/gestalt-proximity/). 값이 더는 맞지 않으면 토큰을 바꾸고, 전체 순서를 다시 확인한 뒤 [화면을 캡처해 흐리게 해 보세요](#look-at-the-groups).

컨트롤은 적어도 다음 높이이고 글자에 맞춰 커집니다. 그려진 모양이 이보다 작으면 모양이 아니라 [누를 수 있는 영역](https://developer.apple.com/design/human-interface-guidelines/buttons)을 넓히세요.

{{table size}}

## 확인하기

캡처한 화면을 보고 답하세요. 필요한 정보가 모두 있고 비교할 수 있는지는 [화면 설계](planning.md#check)에서 확인합니다.

- 완성된 컨트롤과 행의 바깥에 있는 모든 간격을 다섯 가지 관계 가운데 하나로 설명할 수 있나요?
- 모든 행이 자기 제목이나 다른 행과 가장 가깝고, 화면의 버튼에 더 가까운 행은 없나요?
- 제목과 하나까지만 둔 설명 바로 다음에 내용이 시작하나요? 두 번째 제목이나 개수, 요약은 없나요?
- 제목과 첫 행 사이가 첫 행과 다음 행 사이와 비슷하고, 제목 위에 있는 것은 그 1.4배 이상 떨어져 있나요?
- 화면을 흐리게 했을 때 계획의 `Groups` 줄에 적은 묶음이 그 순서대로 보이나요?
- 이름은 모두 그 값과 가장 가깝고, 버튼은 모두 대상 가까이에 있나요?
- 열어 보지 않아도 행만 보고 어떤 대상인지 알아볼 수 있나요?
- 한 색이 여러 묶음에 나온다면 어디서나 뜻이 같은가요?
- 휴대폰에서 행의 버튼이 끝 쪽에 있나요? 한 목록에서 대부분의 행은 끝이 비어 있고, 끝에 두 가지가 있는 행은 없나요?
- 넓은 창에서, 다른 묶음 옆에 놓을 자리가 있는데도 스크롤해야 보이는 묶음이 있나요?
- 넓은 화면을 휴대폰 화면 옆에 놓아 보세요. 바깥 여백만 넓어졌다면 [좁은 화면과 넓은 화면](#narrow-and-wide)의 어떤 경우를 왜 제외했나요?
- 가장 긴 내용을 모든 바와 가장자리 너머로 천천히 스크롤해 보세요. 가장 큰 글자로도 해 봅니다. 눈에 보이는 면 뒤로 들어가거나 페이드되나요? 빈 곳에서 끊기는 데가 있나요? 모든 표와 시간 축은 가로로도 스크롤해 보세요. 남아 있는 열 옆에 가장자리가 있나요?
- 긴 글의 중간에서 상단 바의 제목 뒤로 글줄이 여전히 비치고, 다크와 라이트에서 비슷하게 비치나요? 그 자리에 띠가 보이지는 않나요?
- 직접 그린 시트에서 네 변의 여백이 서로 어울리나요?
- 한가운데에 홀로 놓인 것을 빼고 모두 한 선에서 시작하나요?
- 영역마다 열을 따로 겹쳐 보았을 때 모든 채움, 사진, 버튼이 열의 가장자리에서 시작하고 끝나나요?
- 사이드바를 연 뒤에도 닫은 뒤에도 글자가 들어가고, 첫 열이 제목 바로 아래에서 시작하나요?
- 페이지에 직접 쓴 CSS에 px 단위의 `margin`, `padding`, `gap`이 없나요?
- 아래나 옆에 더 있으면 그 일부가 보이나요?
- 누를 수 있는 영역을 그려 보았을 때 닫거나 삭제하거나 나가는 버튼의 둘레에 여유가 있나요?
- 가장 좁을 때, 가장 넓을 때, 가장 큰 글자를 쓸 때도 화면이 같은 기능으로 작동하나요?

## 관련 문서

- [화면 설계](planning.md): 정보, 순서, 방문의 흐름
- [배치](arrangements.md): 시간 축, 나란히 놓기
- [구조](structure.md): 페이지, 창, 스택
- [위계](hierarchy.md): 먼저 읽히는 것
- [형태와 깊이](shape-and-depth.md): 모서리와 레이어
- [컨트롤](controls.md): 입력란, 시트, 메뉴
- Apple: [레이아웃](https://developer.apple.com/design/human-interface-guidelines/layout), [목록과 표](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables), [스크롤 보기](https://developer.apple.com/design/human-interface-guidelines/scroll-views), [분할 보기](https://developer.apple.com/design/human-interface-guidelines/split-views), [창](https://developer.apple.com/design/human-interface-guidelines/windows)
