# 디자인

개인 프로젝트와 오픈소스를 위한 디자인 지침입니다. 앱이든 웹 페이지든 이 문서에서 시작하세요. 무엇을 읽고, 어떤 예제를 복사하고, 어떤 순서로 작업하고, 언제 화면이 완성됐다고 볼지 알려 줍니다.

이 지침으로 만든 화면은 사람들이 궁금해하는 것에 먼저 답하고, 운영체제의 방식대로 동작하며, 최대한 차분해 보입니다.

<!-- about:
개인 프로젝트와 오픈소스의 화면 설계, 배치, 글, 움직임을 다루는 지침입니다. 모든 규칙에는 출처를 달거나 이 지침에서 정한 규칙이라고 밝혔습니다.

사람들이 무엇을 알고 싶어 하는지에서 시작해, 화면을 캡처해 확인하는 것으로 끝납니다. 값마다 그렇게 정한 이유를 설명하므로, 다음 화면에서도 알맞은 값을 찾을 수 있습니다.

사람과 코딩 에이전트가 함께 읽는 문서입니다. 둘 다 같은 글을 읽고, 같은 토큰을 쓰고, 같은 순서로 확인합니다.
-->

## 수준과 선택

제품의 개성을 만드는 것이 **선택**이며, 정답은 하나가 아닙니다. **수준**은 무엇을 선택했든 모든 화면이 갖춰야 하는 완성도입니다. [원칙을 적용하는 방법은 한 가지가 아니지만](https://developer.apple.com/design/human-interface-guidelines/design-principles), 세부 하나하나에는 [얼마나 정성을 들였는지가 드러납니다](https://developer.apple.com/design/human-interface-guidelines/design-principles#Craft). 둘을 나누는 경계는 이 지침에서 정했습니다.

**선택.** 프로젝트에서 정한 것이 있으면 그대로 쓰고, 없으면 기본값을 쓰세요. 한 번 정하면 적어 두고, 그 뒤로는 모든 화면에서 지키세요.

| 선택 | 기본값 | 무엇을 고르든 지킬 것 |
| --- | --- | --- |
| 버튼의 모서리 | [둥근 사각형](guide/shape-and-depth.md#rounded-square-or-fully-round) | 같은 일을 하는 것은 모양도 같고, 겹친 모서리는 서로 [어울립니다](guide/shape-and-depth.md#corners) |
| 회색 팔레트 | [옅은 푸른 기가 도는 회색](guide/color.md#two-palettes-of-gray) 또는 중성 회색 | 제품 전체에 한 가지만 쓰고, [대비가 충분합니다](guide/color.md#contrast) |
| 국문의 말끝 | [문장이 하는 일에 따라 두 가지](guide/writing.md#choose-the-ending-once) 또는 한 가지 | 가장 전하기 어려운 메시지도 믿음이 갑니다 |
| 굵기를 쓰는 방식 | [제목은 볼드, 강조하는 단어는 조금만](guide/typography.md#weight) | 화면을 흐리게 봐도 제목과 이름이 먼저 보입니다 |

**수준.** 아래 항목은 모든 화면에서 빠짐없이 맞아야 합니다.

| | 화면에서 볼 수 있는 것 | 자세히 |
| --- | --- | --- |
| 읽는 순서 | 답이 가장 먼저 눈에 들어오고, 그다음에 답을 설명하는 내용, 그다음에 할 일이 보입니다 | [위계](guide/hierarchy.md#decide-the-ranks) |
| 여백과 리듬 | 세어 보지 않아도 묶음이 나뉘어 보이고, 같은 것끼리는 간격도 같습니다 | [레이아웃](guide/layout.md#group-with-space), [심미성](guide/aesthetics.md#rhythm) |
| 정렬 | 모든 요소가 몇 안 되는 선에 맞춰 시작하고, 선에서 살짝 어긋난 것이 없습니다 | [레이아웃](guide/layout.md#align) |
| 글의 양 | 빼도 되는 문장이 없고, 빠진 문장도 없습니다 | [글쓰기](guide/writing.md#say-it-once) |
| 연속성 | 남아 있는 것은 제자리를 지키거나 새 자리까지 이어서 움직입니다. 건너뛰거나 깜박이거나 갑자기 끊기는 것이 없습니다 | [모션](guide/motion.md#from-one-screen-to-the-next), [레이아웃](guide/layout.md#scroll) |
| 눌렀을 때의 반응 | 누를 수 있는 것은 누르는 즉시 눌려 들어가고, 누르고 있는 동안 그대로 있습니다 | [모션](guide/motion.md#answer-the-press) |
| 상태 | 비었을 때, 불러올 때, 실패했을 때, 내용이 아주 길 때도 첫 시안만큼 완성돼 보입니다 | [화면 설계](guide/planning.md#plan-the-states) |
| 군더더기 없음 | 선, 상자, 아이콘, 색마다 맡은 일이 있습니다 | [심미성](guide/aesthetics.md#restraint) |
| 마무리 | 다크 모드에서도, 글자를 키워도, 창이 좁거나 넓어도 흐트러지지 않습니다 | [심미성](guide/aesthetics.md#finish), [접근성](guide/accessibility.md#check) |

그러니 다르게 선택한 것을 결함으로 보고하지 말고, 수준에 못 미친 것을 선택이라고 둘러대지 마세요.

## 기준이 서로 다를 때

1. 이번 작업의 요청.
2. 프로젝트의 디자인 문서, 공용 컴포넌트, 기록해 둔 예외.
3. 동작, 그리고 시스템이 직접 그리는 부분은 플랫폼의 기준. 예를 들면 Apple의 [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines).
4. 나머지 모두, 특히 모양은 이 지침.

사용자의 [접근성 설정](guide/accessibility.md)은 언제나 따릅니다. 규칙 때문에 화면을 쓰기 어려워진다면 [쓰기 편한 쪽이 먼저](https://developer.apple.com/design/human-interface-guidelines/design-principles#Delight)이며, 그렇게 했다고 보고서에 적으세요.

**규칙의 출처.** 규칙에는 문서 링크가 있거나, 지침의 소유자가 정한 것이면 *이 지침에서 정한 규칙*이라고 적혀 있습니다. 나머지 문장은 설명이나 예시입니다. *필수*는 WCAG나 플랫폼의 요구 사항이고, *고려*는 문서가 제안하는 정도의 내용입니다. 다르게 하고 싶더라도 규칙을 지키세요.

**맞는 규칙이 없다면** 플랫폼의 지침에서 찾아보고, 따른 페이지의 이름을 적으세요. 규칙을 지어내지 마세요. 그래도 출처 없이 정해야 하는 것은 계획의 가정이므로 [가정이라고 표시하세요](guide/planning.md#best-practices).

## 작업 순서

1. **설계하세요.** 코드를 쓰기 전에 말로 적으세요. 요청의 모든 문장과 필요한 모든 값에 자리를 정하고, 실패마다 보여 줄 메시지를 정하세요. [화면 설계](guide/planning.md)를 [기기](guide/devices.md#answer-these-before-the-layout), [구조](guide/structure.md)와 함께 읽으세요.
2. **예제를 복사하세요.** 무엇이든 그리기 전에 하려는 일과 가장 가까운 [예제](#samples)를 여세요.
3. **배치하세요.** 계획에서 정한 배치와 묶음을 쓰고, 이웃한 요소마다 둘이 어떤 관계인지 말로 정하세요. [레이아웃](guide/layout.md)
4. **위계를 정하세요.** 무엇이 중심이고, 무엇이 내용이고, 무엇이 뒤로 물러나는지 정하세요. [위계](guide/hierarchy.md)
5. **모양을 입히세요.** [토큰](#tokens)만 써서 [글자](guide/typography.md), [색](guide/color.md), [모서리와 레이어](guide/shape-and-depth.md), [아이콘](guide/icons.md)을 정하세요.
6. **컨트롤을 만드세요.** 모든 상태와 문구를 갖추세요. 프로젝트의 것을 먼저 쓰고, 없으면 플랫폼의 것, 그다음에 이 지침의 것을 쓰세요. [컨트롤](guide/controls.md), [글쓰기](guide/writing.md)
7. **움직임을 넣으세요.** 누를 때마다 반응하게 하고, 움직임은 없으면 [놓치는 것이 있을](guide/motion.md#decide-whether-to-move-it) 때만 넣으세요. 바, 화면, 시트처럼 시스템에 정해진 움직임이 있으면 직접 만들지 말고 [시스템의 것을 쓰세요](guide/motion.md#let-the-system-move-it). 탭을 바꿀 때의 전환은 어느 앱이나 [똑같습니다](guide/motion.md#from-one-tab-to-another). [모션](guide/motion.md)
8. **[확인하고](#check-and-report)** 예제와 비교하세요.

## 예제

실제 글과 모든 상태를 갖춘 완성된 웹 페이지입니다. 바로 실행되며 [`preview/`](https://github.com/taeyoon0137/design/tree/main/preview)에 있습니다.

| 만드는 것 | 시작할 예제 |
| --- | --- |
| 대화, 글이 늘면 커지는 입력란, 접근 권한 요청 | `conversation.html` |
| 목록, 세부 정보, 편집 | `expenses.html` |
| 설정 | `settings.html` |
| 날짜, 시간, 금액 선택 | `booking.html` |

- **웹에서는** 페이지와 그 페이지의 스크립트를 함께 복사하세요. `booking.html`이라면 `booking.js`도 가져옵니다. [웹 파일](#web-files)을 받아 `../dist/`로 시작하는 링크를 파일을 둔 위치로 바꾸세요. `theme.js`가 있는 줄은 미리보기에만 쓰이므로 뺍니다.
- **앱에서는** 순서, 여백, 글의 양, 상태를 가져오세요. 바, 시트, 전환은 시스템의 것을 씁니다.
- **그대로 둘 것**은 각 요소의 구성, 간격, 눌렀을 때의 반응, 움직임입니다. **바꿀 것**은 문구, 정보, 묶음이며, 직접 세운 계획의 것으로 바꿉니다. 맞는 예제가 없으면 가장 가까운 예제를 수준을 비교하는 데만 쓰세요.

## 읽을 장 고르기

해당하는 줄은 모두 읽으세요. 새 화면이라면 마크업을 쓰기 전에 첫 줄부터 읽습니다. 장은 이 파일 옆의 `guide/` 폴더에 있습니다. 이 파일만 가지고 있다면, 이 파일의 주소에서 파일 이름을 같은 버전에 있는 장의 경로로 바꾸세요. 예를 들면 `guide/layout.md`입니다. 그렇게 할 수 없으면 [아래의 규칙](#if-you-read-nothing-else)을 따르세요.

| 하려는 일 | 읽을 장 |
| --- | --- |
| 새 화면이나 흐름 디자인하기 | [화면 설계](guide/planning.md)와 [기기별로 답할 질문](guide/devices.md#answer-these-before-the-layout), [구조의 차이](guide/structure.md#how-the-structures-differ), [레이아웃](guide/layout.md), [위계](guide/hierarchy.md). 그다음에는 작업을 진행하면서 아래에서 해당하는 줄 |
| 앱을 열고, 떠나고, 돌아오는 과정을 설계하거나 다른 기기로 옮기기 | [기기](guide/devices.md), [플랫폼별 토큰](#on-each-platform) |
| 같은 페이지, 탭, 창, 시트 중에서 고르거나 뒤로 가기와 닫기가 할 일 정하기 | [구조](guide/structure.md#how-the-structures-differ), [화면 설계](guide/planning.md#connect-the-steps) |
| 첫 실행 화면을 디자인하거나 계정이나 접근 권한 요청하기 | [온보딩](guide/onboarding.md), 그다음 [스캔 사례](guide/cases/scan.md) |
| 홈페이지를 디자인하거나 소개처럼 짧은 글 열기 | [모션](guide/motion.md#let-a-text-come-into-focus), 그다음 [소개 글 사례](guide/cases/about.md) |
| 채팅이나 어시스턴트, 또는 요청을 받아 오래 진행되는 작업 디자인하기 | [대화](guide/conversation.md) |
| 검색 디자인하기 | [검색](guide/search.md) |
| Mac의 창 디자인하기 | [데스크톱](guide/desktop.md) |
| 내용이 없거나 연결되지 않았음을 보여 주거나 다시 로그인하도록 요청하기 | [화면 설계](guide/planning.md#plan-the-states), [온보딩](guide/onboarding.md#keep-it-apart-from-the-working-screen), [글쓰기](guide/writing.md#empty-screens) |
| 고를 수 있게 시안 여러 개 내기 | [화면 설계](guide/planning.md#offer-alternatives) |
| 어딘가 부족해 보이거나 쓰기 어려운 화면 고치기 | 원인을 찾을 때 [심미성](guide/aesthetics.md#critique-your-own-work), 사용하는 과정을 점검할 때 [화면 설계](guide/planning.md#test-the-plan) |
| 시간, 금액, 비교, 긴 목록 보여 주기 | [레이아웃](guide/layout.md#choose-an-arrangement), [배치](guide/arrangements.md) |
| 묶음이나 간격, 다른 너비에서의 모습 정하기 | [레이아웃](guide/layout.md#decide-the-groups) |
| 글이나 긴 답변 보여 주기 | [레이아웃](guide/layout.md#working-or-reading), [타이포그래피](guide/typography.md#choose-the-role), 답변이라면 [대화](guide/conversation.md#give-it-a-rhythm)도 |
| 제목, 날짜, 숫자 넣기 | [위계](guide/hierarchy.md), [타이포그래피](guide/typography.md#numbers) |
| 버튼, 선택 항목, 입력란, 시트, 메뉴 추가하기 | [컨트롤](guide/controls.md), [형태와 깊이](guide/shape-and-depth.md#rounded-square-or-fully-round) |
| 아이콘이나 회사 로고 추가하기 | [아이콘](guide/icons.md) |
| 색을 더하거나 빼기, 차트나 다크 모드 추가하기 | [색](guide/color.md) |
| 무언가를 움직이거나 끌거나 열기 | [모션](guide/motion.md) |
| 레이블, 오류 메시지, 번역 쓰기 | [글쓰기](guide/writing.md) |
| 어떤 화면이든 마무리하기 | [접근성](guide/accessibility.md#check), 그리고 읽은 장마다 끝에 있는 확인하기 |

## 이것만은 지키기

짧게 줄인 규칙이며, 위의 [수준](#level-and-choice)과 함께 봅니다. 출처와 예외는 각 장에 있습니다.

**배치와 위계**

- 시작하기 전에 다음 문장을 컨트롤 이름 없이 완성하세요. *…할 때, 사용자는 …하고 싶어 합니다. 그래야 …할 수 있습니다.* 고르거나 비교할 것은 바로 보이게 둡니다. 한눈에 보기에 너무 많다면, 선택지를 가장 많이 걸러 내는 질문의 답을 모두 보여 주고 그다음 단계는 고른 것만 보여 주세요. 한 번 더 누르게 하는 것이 읽을 양을 얼마나 줄이는지 [따져 보세요](guide/planning.md#weigh-presses-against-information).
- 간격을 정하기 전에 사람들이 무엇과 무엇을 함께 쓰는지, 묶음을 어떤 순서로 둘지 적으세요. 상자가 있는지 없는지로는 묶음인지 알 수 없습니다. 화면을 흐리게 만들어 묶음을 세어 보세요.
- 이름은 자기 값과 가장 가까이 있습니다. 휴대폰의 한 열 화면에서는 이름과 값을 시작 쪽에, 그 행의 버튼을 끝 쪽에 둡니다.
- 간격을 숫자로 직접 쓰지 마세요. 이웃한 두 요소의 관계를 묻고, 다음 중 처음으로 맞는 것을 쓰세요. 제목이 있든 없든 서로 다른 묶음이면 `gap-part`입니다. 한 구역의 제목과 그 아래 내용이면 `gap-title`이고, 채움이 없는 행 위라면 행 사이의 간격과 비슷하게 둡니다. 하나가 다른 하나를 설명하거나 둘이 한 도구를 이루면 `gap-detail`입니다. 한 목록의 항목이면 `gap-item`입니다. 한 묶음에 있지만 각각으로도 뜻이 충분하면 `gap-group`입니다.
- 요소 바깥의 간격은 그 안의 어떤 간격보다도 넓습니다. 그렇지 않다면 작은 간격 대신 `gap-group`을 쓰세요. 몇 곳은 [답이 정해져 있습니다](guide/layout.md#fixed-answers). 화면 제목 아래의 설명은 `gap-title`만큼 띄웁니다. 그 아래의 내용은 화면 양옆의 바깥 여백과 너비가 비슷한 `gap-group`만큼, 채움이 없는 목록은 {{space.6}}만큼 띄웁니다.
- 간격은 부모 요소에서만, 한 번만 정합니다. 요소 자체에는 바깥 여백을 두지 않습니다.
- 글은 화면 옆 가장자리에서 `inset-edge`만큼 떨어져 시작합니다. 화면 가운데에 홀로 있는 것은 예외입니다.
- [묶음의 작은 제목](guide/hierarchy.md#choose-the-title-of-a-group)을 빼고 제목은 세미볼드나 볼드로 쓰고, 사람들이 알고 싶어 하는 것을 담습니다. `날짜`가 아니라 `12월 23일 수요일`처럼 쓰세요. 제목만 붙인다고 묶음이 되지는 않으며, 묶음이 하나뿐이면 제목을 달지 않습니다.
- 한 줄에 있는 글은 크기가 같습니다. 덜 중요한 것은 색을 옅게 하거나 굵기를 가늘게 합니다.
- 행의 끝은 그 행에만 다른 점이 있을 때 말고는 비워 둡니다. 다른 점이 있으면 `45분 늦음`처럼 표시 하나만 둡니다.
- `title` 역할은 한 화면에서 한 가지에만 씁니다. 제목 다음에는 설명을 하나까지만 두고 바로 내용이 이어집니다. 두 번째 제목, 개수, 요약은 두지 않습니다.

**모양**

- 종류나 상태, 누를 수 있는 곳을 알려 주는 색은 작은 면적이나 옅은 톤으로 남깁니다.
- 기한이 지났거나 실패한 것처럼 알면 도움이 되는 상태는 채움이 있는 태그로 보여 줄 수 있습니다. 태그에는 동작이 아니라 상태를 나타내는 말을 쓰며, 태그는 절대 버튼이 아닙니다.
- 진한 버튼은 하나만, 다음에 할 가능성이 가장 높은 일에 씁니다. 빨간색은 오류와 삭제, 이미 잘못된 일에 씁니다.
- 프로젝트에서 다르게 정하지 않았다면 완전히 둥근 모양은 떠 있는 버튼, 필터, 보내기, 사람 사진, 개수, 달력에서 선택한 날짜에만 씁니다.
- 그림자는 다른 내용 위에 놓인 것에만, 넓고 옅게 씁니다. 시트 안에는 상자를 넣지 마세요.
- 아이콘은 함께 있는 글자보다 몇 단계 옅게 하고, 가능하면 채운 모양을 씁니다. 눈에 덜 띄게 하려고 크기를 줄이지 마세요. 반짝이 아이콘은 쓰지 않습니다.
- 회사의 아이콘은 절대로 다시 그리지 마세요. 파일이 없으면 이름을 글로 쓰세요.

**동작**

- 누를 수 있는 것은 읽기만 하는 것과 달라 보입니다. 입력란에는 자기만의 채움이 있고 위에 이름이 있습니다.
- 실행 취소를 포함해 어떤 동작이든 끝나면 [화면 전체가 실제 상태와 맞아야 합니다](guide/controls.md#feedback). 이전 상태에서 나온 값, 개수, 오류, 실행 취소 제안까지 모두 해당합니다. 아직 모르는 것은 모른다고 알려 줍니다.
- 검색하는 모든 곳에서 답이 오기 전에는 **결과 없음**이라고 하지 마세요.
- 삭제는 되돌릴 수 있게 하거나, 먼저 묻고 무엇이 사라지는지 알려 줍니다.
- 이름은 구로, 설명은 문장으로 씁니다.

## 토큰

모든 플랫폼의 토큰이 이 파일에 있습니다. 대부분은 파일의 맨 앞에, 나머지는 아래 표에 있습니다. 값이 아니라 하는 일을 보고 고르세요. 색이 하는 일은 맨 앞의 주석에, 나머지는 각 장에 있습니다. [글자](guide/typography.md#specifications), [간격과 크기](guide/layout.md#specifications), [모서리](guide/shape-and-depth.md#specifications)를 보세요.

- **단위.** 1 px은 웹의 1 CSS px, Apple 플랫폼의 1 pt, Android의 1 dp입니다. 행간은 글자 크기의 배수입니다. 글자 크기 토큰은 웹에서, 그리고 시스템 스타일이 없는 곳에서 씁니다. [아래](#on-each-platform)를 보세요.
- **묶음.** `light`와 `dark`는 옅은 푸른 기가 돌고, `light-neutral`과 `dark-neutral`은 중성 회색입니다. [제품 전체에 한 쌍만 쓰세요](guide/color.md#two-palettes-of-gray). `cursor`는 마우스나 트랙패드를 쓸 때, `reading`은 [읽기 화면](guide/layout.md#working-or-reading)에, `-more`는 대비를 높이도록 설정한 사람에게 씁니다. 묶음에 없는 값은 그대로 둡니다.
- **반투명한 색.** `rgb(8 30 53 / 4.5%)`는 sRGB에서 빨강 8, 초록 30, 파랑 53(최댓값 255)이고 불투명도가 0.045인 색입니다. `surface` 위, 채움 위, 다크 모드의 `floating` 위에서는 `on-surface`에 같은 이름의 색이 있으면 그 색을 쓰세요. 그래서 직접 만드는 요소에는 무엇 위에 놓이는지 밝혀 둬야 합니다.
- **`gray`.** 팔레트의 단계가 들어 있습니다. 맞는 역할이 없을 때만 쓰세요. 읽는 글에 쓰는 세 번째 회색인 [15단계](guide/color.md#choose-a-gray)가 그런 예입니다. 대비를 높이면 이 색은 `text`가 됩니다.

{{table rest}}

강성은 질량이 1일 때의 값입니다. 코드에서 컨트롤의 크기를 읽을 수 있으면 배율은 [크기에서 나오고](guide/motion.md#how-far-it-goes-in), 그 위에 [디머](guide/motion.md#choose-the-sign)를 얹습니다. 10% 검정에서 시작하거나, 지금 어둡게 보이는 것 위에는 20% 흰색에서 시작해 [눈으로 보고 정하세요](guide/motion.md#where-to-get-it). CSS에서 `blur-` 토큰의 블러 값은 [표준편차](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/filter-function/blur) 그대로지만, 그림자의 블러 값은 표준편차의 [두 배](https://www.w3.org/TR/css-backgrounds-3/#shadow-blur)입니다. 그래서 56 px은 표준편차 28입니다.

### 플랫폼별 방법

텍스트 스타일, 컨트롤, 전환은 시스템의 것을 먼저 쓰고, 시스템이 그리는 것은 모양을 그대로 둡니다. 시스템 목록이라면 선과 높이와 제목을, 시스템 버튼이라면 모양과 눌렀을 때의 반응을 바꾸지 않습니다. 토큰은 직접 그리는 것과 시스템에서 색을 지정할 수 있는 곳에 씁니다.

- **웹.** [웹 파일](#web-files)에는 모든 토큰이 `--design-text`, `--design-gap-item` 같은 변수로 있습니다. 이 변수는 테마, 포인터, 사용자의 설정에 따라 바뀝니다.
- **SwiftUI.** 글자에는 [시스템 스타일](guide/typography.md#specifications)을 씁니다. 회색마다 라이트, 다크, 고대비를 갖춘 [색상 세트](https://developer.apple.com/documentation/uikit/supporting-dark-mode-in-your-interface)를 만드세요. [일부 색](guide/color.md#specifications)은 시스템의 것을 씁니다. 스프링은 [`.spring(response:dampingFraction:)`](https://developer.apple.com/documentation/swiftui/animation/spring(response:dampingfraction:blendduration:)), 누르기는 [`ButtonStyle` 하나](guide/motion.md#where-to-get-it)로 만듭니다.
- **Compose.** 글자에는 [`MaterialTheme`](https://developer.android.com/develop/ui/compose/designsystems/material3)의 스타일 중 크기가 가장 가까운 것을 씁니다. `title`은 `headlineMedium`, `heading`은 `titleLarge`, `label`과 `body`와 `read`는 `bodyLarge`, `caption`은 `bodyMedium`입니다. 굵기는 이 지침을 따릅니다. Compose의 컴포넌트는 시스템의 것으로 봅니다. 색은 [이름마다 정해진 쓰임](https://developer.android.com/reference/kotlin/androidx/compose/material3/ColorScheme)에 맞춰 지정하세요. `background`와 `surface`에는 `canvas`, 이름이 `surfaceContainer`로 시작하는 것에는 `floating`, `onSurface`에는 `text`, `onSurfaceVariant`에는 `muted`, `primary`에는 `action`, `onPrimary`에는 `on-action`, `outline`에는 `control`, `outlineVariant`에는 `line`, `error`에는 `alert`를 넣습니다. 지정하지 않은 색은 Material의 색으로 남습니다. Material에 이름이 없는 것은 [`CompositionLocal`](https://developer.android.com/develop/ui/compose/designsystems/custom)에 넣으세요. 다이내믹 컬러는 이 지침의 팔레트가 아니라 배경화면에서 나옵니다. 스프링은 [`spring(dampingRatio, stiffness)`](https://developer.android.com/develop/ui/compose/animation/customize), 그림자는 [`Modifier.dropShadow`](https://developer.android.com/develop/ui/compose/graphics/draw/shadows)로 만듭니다. 손으로 누르는 영역은 Android에서 [48 dp 이상](https://developer.android.com/develop/ui/compose/accessibility/api-defaults)이어야 합니다. 그릴 때는 `size-` 값대로 그리고 누를 수 있는 영역만 넓히세요.
- **그 밖의 플랫폼.** 값은 여기에서 읽거나 [릴리스](https://github.com/taeyoon0137/design/releases)의 `tokens.json`에서 읽으세요. 코드를 만들어 주는 도구에 쓸 수 있도록 같은 묶음이 [DTCG 형식](https://www.designtokens.org/tr/2025.10/)으로 들어 있습니다.

## 웹 파일

토큰을 쓰는 한 가지 방법이며, 웹에서만 씁니다. [릴리스](https://github.com/taeyoon0137/design/releases)에는 `tokens.css`([토큰](#tokens)을 변수로 담은 파일), `controls.css`(일반 HTML을 완성된 컨트롤로 바꾸는 파일), `moves.js`(스크립트가 필요한 것), `film.mjs`([움직임을 한 프레임씩 보여 주는 도구](guide/motion.md#watch-it-move)), `check.mjs`(결과를 측정하는 도구)가 있습니다.

[웹 파일 자세히 보기](guide/web-files.md)에는 화면, 시트, 대화, 행 종류별 예시와 요소별 클래스가 있습니다.

- **[페이지](guide/web-files.md#a-screen)부터 만든 다음** 계획한 요소마다 [클래스를 찾고](guide/web-files.md#find-the-class), 쓰기 전에 `controls.css`에서 그 클래스 위의 주석을 읽으세요.
- **파일은 링크로 연결하세요.** HTML 파일 하나만으로 동작해야 할 때만 내용을 통째로 붙여 넣습니다.
- **이 클래스로 되는 것에는 CSS를 쓰지 말고,** px로 된 `margin`, `padding`, `gap`은 아예 쓰지 마세요. 직접 만드는 것에는 `--design-gap-item`, `--design-canvas` 같은 변수를 씁니다. 없는 이름을 쓰면 아무 경고 없이 간격이나 채움, 서체가 빠집니다.
- 이미 컴포넌트가 있는 프로젝트에서는 `tokens.css`만 가져오세요. 방법은 [다른 저장소에 적용하기](https://github.com/taeyoon0137/design/blob/main/docs/adoption.md)에 있습니다.

## 확인하고 보고하기

1. **요청과 비교하세요.** [계획](guide/planning.md#specifications)의 `Request`, `Data`, `Failures`를 다시 쓰되, 이번에는 휴대폰과 넓은 창에서 찍은 화면과 직접 눌러 본 결과만 보고 쓰세요.
2. **측정하세요.** 웹 페이지는 `node check.mjs page.html`을 실행하기 전에는 끝난 것이 아닙니다(Node.js 22와 Chrome, Edge나 Chromium 필요). 나온 문제는 모두 고치거나 왜 그대로가 맞는지 적으세요. 휴대폰 화면을 직접 캡처할 때는 너비만 맞추지 말고 터치도 에뮬레이션하세요. 마우스로 인식되면 웹 파일이 더 작은 크기를 씁니다. 네이티브 앱은 시뮬레이터나 기기에서 화면을 찍고 뷰 트리로 계산합니다. 누르는 동작과 전환은 모두 녹화해 `node film.mjs recording.mov`로 [프레임을 살펴보세요](guide/motion.md#watch-it-move)(Node.js 22와 `ffmpeg` 필요).
3. **눈으로 보세요.** [심미성](guide/aesthetics.md#critique-your-own-work)에 나온 대로 화면마다 한 번에 한 가지씩 물으며 봅니다. 다음은 늘 물어보세요.
   - 흐리게 봤을 때 묶음의 수와 순서가 계획과 같은가요?
   - 아이콘보다 글자가 먼저 읽히나요?
   - 제목과 내용 사이에 두 번째 제목이나 개수, 요약이 있나요?
   - 아무것도 건드리지 않고도 가장 자주 하는 일을 어떻게 하는지 보이나요?
4. **써 보세요.** 모든 일을 키보드와 터치로 각각 해 보고, 긴 이름과 확대한 글자로도 해 보세요. 상태를 모두 열어 보세요. 빠르게 두 번 누르고, 실행을 취소하고, 실패를 하나씩 일으켜 보세요.
5. **[완성된 예제와 나란히 놓고 보세요](#beside-a-finished-sample).**
6. **무언가를 고쳤다면 원래 하던 일을 확인하세요.** 문제만 없애고 [하던 일](guide/motion.md#decide-whether-to-move-it)은 남기세요. 따르는 규칙이 있는 절은 끝까지 읽으세요. 바로 다음 줄에 지금 상황이 나올 수 있습니다. 그런 다음 첫 방문, 다음 화면으로 갈 때, 돌아올 때처럼 지적받지 않은 순간도 확인하세요.
7. **보고하세요.** 계획, 1단계에서 쓴 내용, 비교 결과, 선택한 것, 가정한 것, 주요 결정마다 근거로 삼은 규칙이나 문서, 확인하지 못한 것을 전달합니다. 바꾼 것은 모두 전후를 함께 보여 주세요.

**완성**은 다음을 모두 갖춘 상태입니다. 1단계의 모든 문장과 값에 자리가 있고, 실패마다 메시지가 있습니다. 2단계에서 나온 문제는 모두 고쳤거나 그대로 둔 이유를 적었습니다. 5단계에서 예제가 더 나은 항목이 없습니다.

### 완성된 예제와 비교하기

AI 모델은 페이지 하나에 점수를 매길 때보다 두 페이지 중에서 고를 때 [전문가와 의견이 더 자주 일치합니다](https://arxiv.org/abs/2510.18560). 그러니 측정 결과가 아무리 좋아도 비교하세요. 아래 순서는 이 지침에서 정했습니다.

1. **조건을 맞추세요.** 가장 가까운 예제나 같은 제품의 완성된 화면을 고르세요. 기기, 테마, 배율을 똑같이 하고, 둘 다 실제 내용을 넣어 한 이미지에 나란히 놓습니다.
2. **[수준](#level-and-choice)의 아홉 항목을 차례로 보세요.** 항목마다 어느 쪽이 나은지, 무엇을 보고 알 수 있는지 적습니다. *예제가 낫습니다. 예제의 행은 한 선에서 시작하는데 제 화면은 세 선에서 시작합니다.* 비슷하다면 그렇게 본 근거를 적으세요.
3. **선택은 건너뛰세요.** 모서리, 회색, 말끝, 굵기가 다른 것은 문제가 아닙니다.
4. **자주 보는 상태도 똑같이 비교하고,** 글자를 확대해서도 비교하세요. 누르는 동작과 전환은 양쪽의 [프레임](guide/motion.md#watch-it-move)을 나란히 놓습니다.
5. **예제가 더 나은 항목은 [원인](guide/aesthetics.md#critique-your-own-work)을 찾아** 고치고, 새로 찍은 화면으로 다시 비교하세요. 고칠 수 없으면 그 항목은 끝내지 못했다고 보고합니다.

한 제품에만 해당하는 예외와 선택은 [그 제품의 디자인 문서](https://github.com/taeyoon0137/design/blob/main/docs/adoption.md)에 적으세요.
