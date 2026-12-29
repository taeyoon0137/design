# 검색

검색 위치와 입력 전 화면, 검색 결과와 결과가 없을 때의 안내를 다룹니다.

사용자는 항목의 특징은 기억해도 위치는 모를 수 있습니다. 몇 글자만 입력해도 찾는 항목을 알아볼 수 있게 하세요. 검색 상태를 정확히 표시하고 검색 중에는 **결과 없음**을 표시하지 마세요.

규칙의 출처는 링크로 표시합니다. `코드`로 표시한 용어는 토큰이거나 [색](color.md#specifications)과 [타이포그래피](typography.md#specifications)에서 정한 역할입니다.

## 정하는 순서

1. **검색어 다섯 가지를 적으세요.** 아는 이름, 이름의 절반, 내용에 나오는 단어, 철자가 틀린 말, 없는 항목을 실제로 입력할 표현으로 적으세요.
2. **검색 범위를 정하세요.** 앱 전체를 검색할지 현재 화면만 검색할지에 따라 검색란의 [자리](#choose-the-place)와 안내 문구를 정하세요.
3. **결과를 구분할 정보를 정하세요.** 제목이 같은 메모라면 날짜가 필요합니다. 각 행에는 이름과 이 정보만 표시하세요.
4. **검색어마다 첫 번째 결과를 예상하세요.**
5. **[검색의 단계](#the-moments-of-a-search)별로 화면을 설계하세요.**

## 자리 고르기

앱 전체를 검색할 수 있는 [분명한 자리 하나](https://developer.apple.com/design/human-interface-guidelines/searching#Best-practices)를 마련하세요. 별도 검색은 범위가 뚜렷한 구역에서만 해당 콘텐츠 바로 옆에 두세요.

| 상황 | 휴대폰 | Mac과 넓은 iPad |
| --- | --- | --- |
| 이미 보고 있는 목록에서 찾고, 앱에 다른 검색이 없음 | 자리가 있으면 [화면 아래](https://developer.apple.com/design/human-interface-guidelines/search-fields#Search-in-a-toolbar)의 입력란 | [툴바의 끝 쪽](https://developer.apple.com/design/human-interface-guidelines/search-fields#iPadOS-macOS)에 있는 입력란 |
| 앱의 어느 화면에서든 와서 빨리 찾고 끝내려 함 | [버튼처럼 보이는](https://developer.apple.com/design/human-interface-guidelines/search-fields#Search-as-a-tab) 검색 탭. 누르면 바로 키보드가 열리고, 끝나면 이전 탭으로 돌아감 | 같은 입력란이나 [빠른 검색](desktop.md#a-quick-search-over-the-window) |
| 둘러보기도 하려 함 | 고유한 콘텐츠가 있는 [일반 검색 탭](https://developer.apple.com/design/human-interface-guidelines/search-fields#Search-as-a-tab) | [사이드바의](https://developer.apple.com/design/human-interface-guidelines/search-fields#iPadOS-macOS) 항목 |
| 음악 앱의 보관함처럼 앱의 주된 검색은 다른 곳에 있고, 한 화면만 걸러 내려 함 | [목록 위](https://developer.apple.com/design/human-interface-guidelines/search-fields#Search-as-an-inline-field)의 입력란 | 설정처럼 사이드바에 보이는 것을 걸러 낸다면 [사이드바 맨 위](https://developer.apple.com/design/human-interface-guidelines/search-fields#iPadOS-macOS)의 입력란 |
| 열어 둔 글에서 단어를 찾음 | 글 안에서 찾기 | [편집 메뉴](https://developer.apple.com/design/human-interface-guidelines/the-menu-bar#Edit-menu)의 **찾기**와 Command-F |

- **휴대폰에서 검색을 위쪽으로 옮기는 것은 두 경우뿐입니다.** [아래쪽의 중요한 내용을 가리거나](https://developer.apple.com/design/human-interface-guidelines/search-fields#Search-in-a-toolbar) 하단 툴바가 없을 때입니다.
- **웹사이트의 홈페이지와 아주 단순하지 않은 모든 페이지에는 링크가 아니라 입력란을 두세요.** 사람들은 [글자를 입력할 상자를 찾습니다](https://www.nngroup.com/articles/search-visible-and-simple/). 너비는 사람들이 보통 입력하는 말이 들어갈 만큼 넉넉하게 합니다.
- **무엇을 검색하는지 입력란의 안내 문구로 알려 주세요.** `검색`이라고만 쓰지 말고 `레시피와 재료`라고 쓰면 [검색 범위가 보입니다](https://developer.apple.com/design/human-interface-guidelines/searching#Best-practices). 웹에서는 입력란에 [이름](accessibility.md#name-what-people-hear)도 있어야 합니다.

## 검색의 단계

**확인한 검색 상태만 표시하세요.**

| 단계 | 보여 줄 것 |
| --- | --- |
| 첫 글자를 입력하기 전 | [최근에 검색했거나 연 것](https://developer.apple.com/design/human-interface-guidelines/searching#Best-practices)이 있으면 보여 줍니다. 어느 쪽인지는 작은 제목으로 알립니다. **최근 검색**이나 **최근에 연 항목**입니다. 없으면 목록을 그대로 두고, 목록이 없는 검색 탭에서는 `제목, 저자, 내 메모`처럼 무엇을 찾을 수 있는지 알려 줍니다. **결과 없음**이라고는 절대 쓰지 않습니다 |
| 첫 글자부터 | [입력하는 대로](https://developer.apple.com/design/human-interface-guidelines/search-fields#Best-practices) 결과를 보여 줍니다. 기기에 있는 것은 곧바로 나타납니다 |
| 나머지가 아직 오는 중 | 여전히 맞는 결과를 보여 주고, [금방 끝나지 않으면](https://developer.apple.com/design/human-interface-guidelines/loading#Showing-progress) 검색이 계속되고 있다는 표시를 더합니다 |
| 검색하는 곳이 모두 응답함 | 표시 없이 결과만 보여 줍니다 |
| 검색하는 곳이 모두 응답했고 맞는 것이 없음 | [분명한 문장과 다음에 할 수 있는 일](#when-nothing-matches)을 보여 줍니다 |
| 일부를 검색하지 못함 | 찾은 결과를 보여 주고, 그 아래에 빠진 부분을 밝히며 **다시 시도**를 둡니다 |
| 결과를 열었다가 돌아옴 | 검색어와 결과가 같고, [목록에서 보던 위치](devices.md#best-practices)도 같습니다 |
| 검색어를 지우거나 검색을 끝냄 | 검색하기 전에 보던 위치의 목록을 보여 줍니다 |

- **검색어를 수정해도 일치하는 행은 유지하세요.** `레`에서 `레몬`으로 바뀌면 일치하지 않는 행만 빼세요. 새 결과가 올 때까지 나머지 행을 제자리에 두면 목록이 깜박이지 않습니다. 같은 검색어로 늦게 도착한 결과는 목록 끝이나 별도 묶음에 추가하세요. 전체 순서는 검색어가 바뀔 때만 다시 정하세요.
- **이전 검색 결과가 새 결과를 덮어쓰지 않게 하세요.** 응답 순서는 요청 순서와 다를 수 있습니다. 검색어가 바뀌면 이전 검색을 중단하고, 응답을 표시하기 전에 현재 검색어와 일치하는지 확인하세요.
- **검색에 비용이 많이 들면 덜 자주 요청하세요.** [결과를 갱신하는 횟수를 줄이거나 Return을 기다립니다](https://developer.apple.com/documentation/swiftui/performing-a-search-operation#Conduct-the-search). 입력한 글자는 어떤 경우에도 곧바로 나타나야 합니다.
- **행은 제자리에서 갱신하세요.** 빠른 입력처럼 [자주 하는 일](https://developer.apple.com/design/human-interface-guidelines/motion)에서는 글자마다 모션을 추가하면 입력에 방해가 됩니다.
- **최근 검색어는 다른 사람이 볼 수도 있습니다.** [지우는 방법](https://developer.apple.com/design/human-interface-guidelines/searching#Best-practices)을 마련하고, 사적인 주제를 다루는 곳에서는 아예 보여 주지 마세요.

<!-- figure: search-moments -->

## 결과의 순서 정하기

스크롤 없이 찾을 수 있도록 [가장 관련 있는 결과를 먼저 표시하세요](https://developer.apple.com/design/human-interface-guidelines/search-fields#Best-practices). 검색 의도에 맞을 가능성이 높은 순서로 정렬하세요. 다음 순서로 시작해 앞서 적은 검색어 다섯 가지로 조정하세요.

1. 이름이 검색어로 시작합니다.
2. 이름의 둘째 단어나 그 뒤의 단어가 검색어로 시작합니다.
3. 이름의 다른 부분에 검색어가 있습니다.
4. 내용에 검색어가 있습니다.

같은 순위에서는 최근에 사용한 항목을 먼저 표시하세요.

- **표기 차이를 허용하세요.** [검색에 실패한 뒤 검색어를 고치기는 어렵습니다](https://www.nngroup.com/articles/search-visible-and-simple/). 첫 검색에서 찾을 수 있도록 대소문자와 악센트 기호를 구분하지 마세요. 한국어는 [두 가지 띄어쓰기를 허용하는](writing.md#spaces-and-particles) 표현이 있으므로 공백도 무시하세요.
- **사람과 파일처럼 종류가 다른 결과만 묶으세요.** [종류별로 나누면](https://developer.apple.com/design/human-interface-guidelines/search-fields#Best-practices) 불필요한 결과를 쉽게 건너뛸 수 있습니다. 묶음에는 [작은 제목](hierarchy.md#choose-the-title-of-a-group)을 쓰고 묶음이 하나뿐이면 제목을 생략하세요. 각 묶음 안에서는 위 순서를 따르고 가장 잘 맞는 결과가 있는 묶음을 먼저 표시하세요.
- **[넓은 범위부터 검색](https://developer.apple.com/design/human-interface-guidelines/search-fields#Scope-bars-and-tokens)하고 결과를 좁히세요.** 직접 설정하지 않은 [필터를 놓치거나 잊으면](https://www.nngroup.com/articles/scoped-search/) 찾는 항목이 없다고 오해할 수 있습니다. 적용한 필터를 결과와 함께 표시하고 [한 번 눌러](https://www.nngroup.com/articles/scoped-search/) 전체를 검색할 수 있게 하세요.

## 결과가 나온 이유 보여 주기

각 행에 *찾는 항목인지 판단할 정보*를 표시하세요.

- **일치하는 글자는 `text`, 나머지는 `muted`로 표시하세요.** [컨트롤](controls.md#choosing)을 참고하세요. 입력 중 글자가 밀리지 않도록 줄 전체의 크기와 굵기를 통일하세요. [대비를 높였을 때](accessibility.md)만 일치하는 글자를 굵게 표시하세요. `muted`와 `text`의 색 차이를 굵기로 보완합니다. 입력 전에는 모든 이름에 `text`를 쓰세요.
- **이름이 아닌 곳에서 찾았다면 찾은 글자가 있는 줄을 보여 주세요.** 찾은 글자가 잘리지 않도록 그 조금 앞에서 시작합니다. 위에 있는 이름은 무엇이 열리는지 알려 주므로 `text`로 씁니다.
- **이름이 일치하면 한 줄로 표시하세요.** 둘째 줄에는 [결과를 구분하는 정보](#work-it-out-in-this-order)만 쓰세요.
- **검색어 제안은 반대입니다.** 입력한 말을 완성해 주기만 하는 제안에서는 아직 입력하지 *않은* 글자가 새로운 내용이므로 [그쪽을 돋보이게](https://www.nngroup.com/articles/site-search-suggestions/) 합니다. [좋은 결과가 나오는 말](https://www.nngroup.com/articles/site-search-suggestions/)만 제안하세요.
- **입력하는 동안에는 결과의 개수를 보여 주지 마세요.** 글자마다 바뀌고, 짧은 목록은 보기만 해도 알 수 있습니다. 결과가 여러 페이지라면 개수가 검색을 좁힐지 정하는 데 도움이 됩니다. 화면 읽기 프로그램에서는 어떤 경우에도 [개수를 알려 줍니다](#keyboard-and-screen-reader).

**나쁜 예:** 여덟 행마다 아이콘, 이름, 폴더, 날짜가 있고 찾은 글자 뒤에 노란색을 칠했습니다. **좋은 예:** 이름 여덟 개에서 찾은 글자만 진하고, 이름이 같은 두 행에만 날짜가 있습니다.

## 맞는 결과가 없을 때

1. **검색 결과 영역의 중앙에 안내하세요.** 사용자는 이 영역을 보므로 검색란 옆의 작은 글은 [놓치기 쉽습니다](https://www.nngroup.com/articles/search-no-results-serp/).
2. **검색어를 다시 보여 주세요.** `“래몬그래스” 레시피가 없습니다`처럼 쓰면 오타가 드러납니다. 검색어는 [입력란에도 남겨 둡니다](https://www.nngroup.com/articles/search-no-results-serp/).
3. **원인에 맞는 방법 하나를 제안하세요.** 제한이 걸려 있나요? **모든 레시피에서 검색**을 둡니다. 아주 비슷한 것이 있나요? 별도의 제목을 붙여 아래에 보여 줍니다. 없는 것을 직접 추가할 수 있나요? **“레몬그래스” 추가** 버튼을 둡니다. 맞는 것이 없으면 **검색어 지우기**를 둡니다. 검색어가 입력란에 남아 있으므로 그 자리에서 고칠 수도 있습니다.
4. **이 상황을 농담거리로 삼지 마세요.** 유머가 있는 브랜드도 여기에서는 조심해야 합니다. [자기를 놀린다고 느낄 수 있기](https://www.nngroup.com/articles/search-no-results-serp/) 때문입니다.

화면이 비어 있는 다른 이유에 쓸 문구는 [글쓰기](writing.md#empty-screens)에 있습니다.

## 휴대폰과 Mac

검색란 위치는 [자리 고르기](#choose-the-place)를 따르세요. 문구와 순서, 단계는 동일합니다. 휴대폰은 콘텐츠 *대신*, Mac은 콘텐츠 *옆에* 결과를 표시합니다.

| | 휴대폰 | Mac |
| --- | --- | --- |
| **입력란** | 보통 키보드 위, 엄지손가락 가까이 | 보통 툴바에 있고 늘 보임 |
| **결과** | 목록을 덮음 | 목록에 나타나고, [열린 항목은 그 옆에 남음](https://developer.apple.com/design/human-interface-guidelines/search-fields#iPadOS-macOS) |
| **행** | 두 줄도 괜찮음. 너비가 좁고 세로로 스크롤함 | 되도록 한 줄. 결과를 구분해 주는 것은 끝 쪽에 둠 |
| **다음 결과** | 뒤로 가서 다음 행 누르기 | 아래쪽 화살표. 목록 옆의 항목이 바뀜 |
| **끝내기** | 입력란 옆의 닫기 버튼 | Escape |

- **휴대폰에서는 입력란이 아래에 있어도 가장 좋은 결과를 맨 위에 두세요.** 사람들은 [위에서 아래로 읽습니다](https://developer.apple.com/design/human-interface-guidelines/layout#Visual-hierarchy).
- **마지막 결과를 입력란과 키보드 위까지 스크롤할 수 있어야 합니다.** 시스템 목록에서는 스크롤하면 [키보드가 내려갑니다](https://developer.apple.com/documentation/swiftui/view/scrolldismisseskeyboard%28_:%29).
- **키보드를 연결하지 않은 iPad에서는** 검색 화면에서 키보드를 저절로 열지 마세요. [내용을 가립니다](https://developer.apple.com/design/human-interface-guidelines/search-fields#iPadOS-macOS).
- **iPad의 좁은 창에서는** 입력란이 [검색하는 목록 위로](https://developer.apple.com/design/human-interface-guidelines/search-fields#iPadOS-macOS) 옮겨 갑니다.

<!-- figure: search-phone-mac -->

## 키보드와 화면 읽기 프로그램

- **검색 방식에 따라 Return 동작을 정하세요.** 실시간 검색에서 물리 키보드의 Return은 선택한 결과를 열고, 선택이 없으면 첫 결과를 엽니다. 열릴 행을 `chosen`으로 표시하세요. Return으로 검색을 시작하는 방식에서는 결과를 열지 마세요. 휴대폰의 화면 키보드에서는 행을 표시하지 않고 키보드만 내리세요.
- **결과가 패널이나 Mac의 목록에 있다면 화살표 키로 결과를 오가면서 입력란에 계속 쓸 수 있어야 합니다.** 웹에서 입력란 아래 패널로 열리는 결과는 [콤보박스](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/)입니다. 초점은 입력란에 남고 `aria-activedescendant`가 행을 가리킵니다. 본문에 있는 결과는 보통 링크이며 Tab으로 이동합니다.
- **Escape는 한 단계씩 되돌립니다.** 처음에는 [검색하면서 열린 것을 닫고](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/) 검색어는 남깁니다. 한 번 더 누르면 검색어를 지울 수 있고, 목록은 검색하기 전으로 돌아갑니다.
- **Return은 글자를 확정할 때도 쓰입니다.** 한글, 일본어, 중국어는 글자를 조합한 뒤에 확정합니다. 웹에서는 [`isComposing`](https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/isComposing)이 true이거나 [`keyCode`가 229](https://developer.mozilla.org/en-US/docs/Web/API/Element/keydown_event)일 때 아무것도 하지 마세요. 조합을 끝내는 키가 눌렸을 때 `isComposing`이 이미 false일 수도 있습니다.
- **결과가 어떻게 나왔는지 음성으로 알려 주세요.** `결과 12개`나 `결과 없음`처럼 말합니다. WCAG에서는 이것을 [상태 메시지](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)로 봅니다. 글자마다 말하지 말고 [입력을 잠시 멈췄을 때](accessibility.md#say-what-changed) 말하세요.

## 플랫폼별 고려 사항

**iOS, iPadOS, macOS.** 직접 만들기 전에 시스템의 검색을 쓰세요.

- [`searchable`](https://developer.apple.com/documentation/swiftui/adding-a-search-interface-to-your-app)은 입력란을 플랫폼이 정한 자리에 두고, 안내 문구는 `prompt`에 넣습니다. 분할 보기라면 Mac에서는 툴바의 끝 쪽이고, 위치를 `.sidebar`로 정하면 사이드바입니다.
- [`search` 역할](https://developer.apple.com/documentation/swiftui/tabrole/search)을 준 탭이 검색 탭입니다. [`tabViewSearchActivation(.searchTabSelection)`](https://developer.apple.com/documentation/swiftui/view/tabviewsearchactivation%28_:%29)을 쓰면 키보드가 열린 채로 시작합니다. 쓰지 않으면 입력란을 먼저 눌러야 합니다.
- [`searchSuggestions`](https://developer.apple.com/documentation/swiftui/suggesting-search-terms)는 최근 검색어를, [`searchScopes`](https://developer.apple.com/documentation/swiftui/scoping-a-search-operation)는 검색 범위를 보여 줍니다.
- 검색어를 `id`로 넣은 [`task(id:)`](https://developer.apple.com/documentation/swiftui/view/task%28id:name:executorpreference:priority:file:line:_:%29)는 검색어가 바뀌면 이전 검색을 취소합니다. 취소는 멈춰 달라고 요청할 뿐이므로 어느 검색어의 응답인지는 그래도 확인하세요.
- [`ContentUnavailableView.search`](https://developer.apple.com/documentation/swiftui/contentunavailableview/search)는 맞는 결과가 없다고 알리면서 검색어를 다시 보여 줍니다. 검색하는 곳이 모두 응답한 뒤에만 띄우세요. 첫 응답이 오기 전에도 목록은 비어 있으므로, 목록이 비었다는 것만으로는 알 수 없습니다.
- [`localizedStandardRange(of:)`](https://developer.apple.com/documentation/foundation/nsstring/localizedstandardrange%28of:%29)는 대소문자와 악센트 기호를 구분하지 않으며, 색을 입힐 수 있도록 찾은 글자의 위치를 알려 줍니다.
- [Spotlight](https://developer.apple.com/design/human-interface-guidelines/searching#Systemwide-search)에서는 앱을 열지 않고도 콘텐츠를 찾을 수 있습니다. 삭제한 것까지 포함해 색인을 [최신 상태로](https://developer.apple.com/documentation/corespotlight/adding-your-app-s-content-to-spotlight-indexes) 유지하세요.
- SwiftUI가 조합 중인 한글을 언제 넘겨주는지 밝힌 자료는 찾지 못했습니다. [직접 입력해 보세요](#check).

**웹.** 입력란은 [`<search>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/search)에, 결과는 본문에 넣으세요. 찾은 글자는 [`<mark>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/mark)로 표시하되 노란색은 뺍니다. 이전 요청은 [`AbortController`](https://developer.mozilla.org/en-US/docs/Web/API/AbortController)로 끝냅니다. 검색마다 주소가 있으면 [뒤로 가기가 제대로 동작합니다](structure.md#on-the-web).

## 확인하기

[처음에](#work-it-out-in-this-order) 적은 다섯 가지 검색을 쓰세요.

1. 맞는 것이 맨 앞에 있거나, 적어도 스크롤하지 않고 보이나요?
2. 열어 보지 않고도 행마다 왜 나왔는지 말할 수 있나요?
3. 응답을 2초 늦추고 빠르게 입력해 보세요. 검색이 끝나기 전에 **결과 없음**이 나타나지 않나요? 예전 응답이 돌아오지는 않나요?
4. 한 글자를 더 입력해 보세요. 여전히 맞는 행이 제자리에 있나요?
5. 네트워크를 꺼 보세요. 무엇을 검색했고 무엇을 검색하지 못했는지 분명한가요?
6. 한글을 자모 하나씩 입력해 보세요. 결과가 깜박이지 않고 단계마다 따라오나요? Return은 열려고 할 때만 결과를 여나요?
7. 다섯 번째 결과를 열었다가 돌아와 보세요. 검색어와 행, 위치가 그대로인가요? 검색을 끝내 보세요. 목록이 보던 위치에 있나요?
8. 키보드만으로 검색해서 열어 보고, 화면 읽기 프로그램으로도 한 번 해 보세요.
9. 글자를 키워 보세요. 휴대폰에서 키보드 위에 결과 하나가 온전히 보이나요?

## 관련 문서

- [데스크톱](desktop.md#a-quick-search-over-the-window): 창 위에 뜨는 검색 패널
- [컨트롤](controls.md#fields): 입력란, 지우기 버튼, 상태
- [화면 설계](planning.md#plan-the-states): 화면이 가질 수 있는 모든 상태
- [레이아웃](layout.md#scroll): 목록의 가장자리에서 일어나는 일
- Apple: [검색](https://developer.apple.com/design/human-interface-guidelines/searching), [검색란](https://developer.apple.com/design/human-interface-guidelines/search-fields)
- NN/g: [결과 없음](https://www.nngroup.com/articles/search-no-results-serp/), [범위를 정한 검색](https://www.nngroup.com/articles/scoped-search/)
