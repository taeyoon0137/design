# 컨트롤

컨트롤은 무엇을 할 수 있는지 알려 주고, 누르면 반응하고, 되돌아갈 길을 남깁니다.

컨트롤이 반응하지 않으면 사람들은 [입력이 받아들여졌는지 의심합니다](https://developer.apple.com/design/human-interface-guidelines/buttons#Best-practices). `code`처럼 표시한 말은 토큰이거나 [색](color.md#specifications)과 [타이포그래피](typography.md#specifications)에서 정한 역할입니다.

## 모범 사례

**직접 그리기 전에 이미 있는 컨트롤을 쓰세요.** [익숙한 컴포넌트](https://developer.apple.com/design/human-interface-guidelines/branding#Best-practices)는 처음부터 편안하게 느껴지고, [네이티브 요소](https://www.w3.org/TR/using-aria/#rule1)에는 의미와 상태, 키보드 동작이 이미 들어 있습니다. 직접 만든 컨트롤에는 [눌린 상태도 필요합니다](https://developer.apple.com/design/human-interface-guidelines/buttons#Best-practices). 눌렸을 때의 표시와 SwiftUI용 스타일은 [누르기에 반응하기](motion.md#answer-the-press)에 있습니다. 프로젝트의 공용 컴포넌트에 필요한 변형이 없으면, 화면에 복사본을 만들지 말고 공용 컴포넌트에 변형을 추가하세요. 이 지침에서 정한 규칙입니다.

**누를 수 있는 것은 누를 수 있게 보여야 합니다.** 무엇을 하는 컨트롤인지 [추측하거나 시험해 보게](https://developer.apple.com/design/human-interface-guidelines/toolbars#Actions) 해서는 안 됩니다. [누를 곳을 찾아 헤매는 것도 힘이 듭니다](https://www.nngroup.com/articles/clickable-elements/). 동사, 익숙한 아이콘, 채움, 테두리가 누를 수 있다는 표시가 됩니다. 읽기만 하는 것은 [버튼처럼 보이지 않아야 하고](https://www.nngroup.com/articles/clickable-elements/), [태그](#a-tag-is-not-a-button)는 색 말고도 버튼과 다른 점이 있어야 합니다.

**사람들이 하러 온 일을 보여 주세요.** 화면의 주요 동작은 메뉴에 숨기지 않고 [쉽게 찾을 수 있게](https://developer.apple.com/design/human-interface-guidelines/pull-down-buttons#Best-practices) 둡니다. 값을 누르면 복사되는 경우에는 [누를 수 있다는 것을 보여 줍니다](https://www.nngroup.com/articles/clickable-elements/). [컨텍스트 메뉴](https://developer.apple.com/design/human-interface-guidelines/context-menus#Best-practices)에 있는 동작은 기본 화면에도 둡니다.

**누른 자리에서 바로 반응하세요.** [0.1초](https://www.nngroup.com/articles/response-times-3-important-limits/) 안에 반응하면 즉각적으로 느껴집니다. 결과는 [해당하는 대상 가까이에](https://developer.apple.com/design/human-interface-guidelines/feedback#Best-practices) 보여 줍니다.

**다음에 할 일 하나를 돋보이게 하세요.** [진한 버튼](color.md#the-dark-button)은 [누를 가능성이 가장 높은 버튼](https://developer.apple.com/design/human-interface-guidelines/buttons#Style)입니다. 바 하나에는 [하나만](https://developer.apple.com/design/human-interface-guidelines/toolbars#Actions) 둡니다.

**실수를 경고하기 전에, 실수해도 쉽게 되돌릴 수 있게 하세요.** 늘 나오는 확인 질문에는 사람들이 [읽지도 않고 확인을 누릅니다](https://www.nngroup.com/articles/confirmation-dialog/). [실행 취소](https://developer.apple.com/design/human-interface-guidelines/undo-and-redo#Best-practices)가 있으면 하던 일을 계속하다가도 되돌아올 수 있습니다.

**입력은 되도록 적게 요구하세요.** [시스템이 이미 아는 것](https://developer.apple.com/design/human-interface-guidelines/entering-data#Best-practices)은 가져다 씁니다. 더 필요한 것은 눈에 보이고 바꿀 수 있는 [기본값](https://developer.apple.com/design/human-interface-guidelines/entering-data#Best-practices)으로 채워 두거나, 직접 입력하는 대신 고를 수 있게 합니다.

## 버튼

다음 순서로 정하세요.

1. **글을 쓸까, 아이콘을 쓸까?** [익숙한 동작에는 아이콘을, 글이 더 분명하면 짧은 글을](https://developer.apple.com/design/human-interface-guidelines/buttons#Content) 씁니다. 어떤 아이콘이 익숙한지는 [아이콘](icons.md#decide-whether-you-need-one)에 있습니다.
2. **얼마나 강하게 보일까?** 다음에 할 일에는 [강조 스타일](https://developer.apple.com/design/human-interface-guidelines/buttons#Style)을, 나머지에는 덜 강조한 스타일을 씁니다. 웹 파일에서는 회색 채움이 덜 강조한 스타일입니다. 휴대폰에서는 [보이는 컨트롤의 수를 줄이고](https://developer.apple.com/design/human-interface-guidelines/designing-for-ios#Best-practices) 드물게 쓰는 것은 메뉴에 넣되, [주요 버튼은 절대 넣지 않습니다](https://developer.apple.com/design/human-interface-guidelines/pull-down-buttons#Best-practices).
3. **얼마나 크게 할까?** 한 묶음을 이루는 버튼은 크기가 같습니다. [권하는 버튼은 크기가 아니라 스타일로 드러냅니다](https://developer.apple.com/design/human-interface-guidelines/buttons#Style). [모양](shape-and-depth.md#rounded-square-or-fully-round)도 같아야 한다는 것은 이 지침에서 정한 규칙입니다.
4. **어디에 둘까?** [버튼이 작용하는 대상 곁에](https://developer.apple.com/design/human-interface-guidelines/layout#Visual-hierarchy), [충분한 여백을 두고](https://developer.apple.com/design/human-interface-guidelines/buttons#Best-practices) 놓습니다. 행 안, 휴대폰, 넓은 창에서의 자리는 [레이아웃](layout.md#pairs-on-one-line)에 있습니다. 경고에서 버튼 두 개가 나란히 있으면 누를 가능성이 높은 버튼을 [끝 쪽에, 위아래로 쌓았으면 맨 위에](https://developer.apple.com/design/human-interface-guidelines/alerts#Buttons) 둡니다.

**승인을 요청할 때는 답을 위아래로 쌓으세요.** 이 지침에서 정한 규칙입니다. 권한처럼 무언가를 승인해 달라고 묻는 카드에는 답을 정확히 세 개, 위에서 아래로 놓습니다. **항상 허용**, **한 번만 허용**, **거부**입니다. 채움이 있는 버튼은 많아야 하나이고, [경고에서처럼](https://developer.apple.com/design/human-interface-guidelines/alerts#Buttons) 맨 위에 둡니다. 회색 버튼 사이에는 두지 않습니다. **한 번만 허용**을 채운다면 **항상 허용**보다 위로 올립니다. 카드가 넓으면 세 버튼을 같은 너비로 한 줄에 놓고, 채움이 있는 버튼을 끝 쪽에 둡니다. 그러면 카드가 낮아져서 읽던 내용이 더 많이 보입니다. 나중에 답해도 되는 질문이면 맨 위에 닫기 아이콘을 둡니다. 닫기는 [*나중에*](conversation.md#ask-for-an-approval)라는 뜻이지 네 번째 답이 아닙니다. 다른 말로 답하고 싶으면 평소처럼 글로 입력합니다. [연결을 기다리는 기기](cases/scan.md)를 연결할 때처럼 한 번만 일어나는 일은 예외입니다. 항상 허용할 것이 없으므로 예와 아니요, 두 가지 답만 둡니다. 이 방식은 승인에만 씁니다. 다른 질문에서는 순서와 강조를 위의 단계에 따라 정하고, 잃을 수 있는 것이 있으면 [삭제와 실행 취소](#deleting-and-undoing)도 따릅니다.

**어느 답을 채울지는 제품의 의도와 사용자의 의도를 저울질해 정하세요.** 시스템은 [사람들이 고를 가능성이 가장 큰 답](https://developer.apple.com/design/human-interface-guidelines/buttons#Role)을 채웁니다. 그 답은 제품마다, 요청마다 다르므로 매번 물어봐야 합니다. 다음 질문은 이 지침에서 정한 규칙입니다.

1. **사용자는 무엇을 하러 왔나요?** 어느 답이 가장 덜 방해하면서 그 일을 끝내 주나요?
2. **제품은 무엇을 내세우나요?** 알아서 일하는 제품은 덜 묻고 싶어 합니다. 신중함을 믿고 쓰는 제품은 단계마다 보여 주고 싶어 합니다.
3. **잘못 허용하면 무엇을 잃나요?** 되돌릴 수 있나요?

세 질문의 답이 같은 버튼을 가리키면 그 버튼을 채웁니다. 제품에만 이로운 답은 채우지 않습니다. 사용자가 원하지 않는 쪽으로 이끄는 것은 [기만적인 디자인](https://www.nngroup.com/articles/deceptive-patterns/)입니다. 그래서 아직 취소할 수 있는 예약에는 **항상 허용**을 채웁니다. 자녀가 부모에게 보낸 요청처럼 매번 판단해야 하는 일에는 **한 번만 허용**을 채웁니다. 영구 삭제에는 아무것도 채우지 않습니다. [삭제 버튼은 절대 주요 버튼이 아니기](#deleting-and-undoing) 때문입니다.

**무엇에 동의하는지 정확히 보여 주세요.** 계정과 금액처럼 [중요한 정보를 알아볼 수 있어야](https://cheatsheetseries.owasp.org/cheatsheets/Transaction_Authorization_Cheat_Sheet.html) 합니다. 대상이나 값은 절대 줄여 쓰지 않습니다. 카드가 너무 길어지면 동의할 내용을 적은 부분만 스크롤됩니다. 글자를 크게 키웠거나 휴대폰을 가로로 눕혔을 때는 그 위의 내용까지 함께 스크롤되어도 됩니다. 어느 경우든 답은 계속 보입니다. 이렇게 스크롤하는 방식은 이 지침에서 정한 규칙입니다. 이런 카드가 입력란 자리에 나타날 때 답 위에 무엇을 두는지는 [대화](conversation.md#ask-for-an-approval)에 있습니다.

### 아직 쓸 수 없는 버튼

위에서부터 보고 처음으로 맞는 줄을 따르세요.

| 상황 | 컨트롤 |
| --- | --- |
| 탭인 경우 | [활성 상태로 두고](https://developer.apple.com/design/human-interface-guidelines/tab-bars#Best-practices), 왜 비어 있는지 그 탭의 화면에서 알려 줍니다 |
| 메뉴 항목인 경우 | [흐리게 표시하고 그대로 둡니다](https://developer.apple.com/design/human-interface-guidelines/menus#Labels). 컨텍스트 메뉴에서는 [뺍니다](https://developer.apple.com/design/human-interface-guidelines/context-menus#Best-practices). Mac에서는 오려두기, 복사, 붙여넣기를 흐리게 표시해 남겨도 됩니다 |
| 메뉴를 여는 버튼인데 지금 쓸 수 있는 항목이 하나도 없는 경우 | [활성 상태로 두고, 누르면 메뉴를 엽니다](https://developer.apple.com/design/human-interface-guidelines/menus#Labels). 첫 줄에서 이유와 언제까지인지를 알려 주고, 아래 항목은 흐리게 표시합니다. 첫 줄에 이렇게 쓰는 것은 이 지침에서 정한 규칙입니다 |
| 필요한 정보가 빠진 경우 | [채워질 때까지 비활성화하고](https://developer.apple.com/design/human-interface-guidelines/entering-data#Best-practices), [무엇이 빠졌는지](https://developer.apple.com/design/human-interface-guidelines/feedback#Best-practices) 알려 줍니다. 예: **시간 선택** |
| 다른 일을 먼저 해야 하는 경우 | 비활성화합니다. 주요 동작이면 [어떻게 하면 쓸 수 있는지](https://www.carbondesignsystem.com/building-blocks/core/patterns/disabled-states) 한 문장으로 알려 줄 수 있습니다 |
| 다른 사람이 입력한 것을 바꿀 때처럼 보는 사람에게 권한이 없는 경우 | [보여 주지 않습니다](https://www.carbondesignsystem.com/building-blocks/core/patterns/disabled-states). 그래도 알아야 하는 내용은 [읽기 전용으로](https://www.carbondesignsystem.com/building-blocks/core/patterns/disabled-states) 보여 줍니다 |
| 바꿀 수는 없지만 읽어야 하는 경우 | 비활성화한 컨트롤이 아니라 [글로 보여 줍니다](https://developer.apple.com/design/human-interface-guidelines/labels). 입력란 사이에 있으면 [입력란보다 차분하되 읽기는 똑같이 쉬워야 합니다](https://carbondesignsystem.com/patterns/read-only-states-pattern/) |

웹에서는 비활성화한 버튼에 Tab 키로 갈 수 없고, 버튼의 글도 읽기 어렵습니다. 그래서 웹 프로젝트에서는 [버튼을 비활성화하지 않기로](https://design-system.service.gov.uk/components/button/) 하거나 [양식의 저장 버튼은 활성 상태로 두기로](https://primer.style/product/ui-patterns/saving/) 정할 수 있습니다. 그렇게 정하지 않았다면 웹에서도 위의 규칙을 따릅니다.

<!-- figure: button-missing -->

## 고르는 법

위에서부터 보고 처음으로 맞는 줄을 따르세요.

| 하려는 일 | 컨트롤 |
| --- | --- |
| 설정을 켜거나 끄고 [바로 적용하기](https://www.nngroup.com/articles/toggle-switch-guidelines/) | 스위치. 휴대폰에서는 [목록의 행 안에만](https://developer.apple.com/design/human-interface-guidelines/toggles#iOS-iPadOS) 둡니다 |
| [여러 선택지를 개수 제한 없이 고르기](https://developer.apple.com/design/human-interface-guidelines/toggles#Radio-buttons), 또는 [하나를 켜거나 끄기](https://design-system.service.gov.uk/components/checkboxes/) | 선택지마다 체크박스를 하나씩, [행의 시작 쪽에](https://design-system.service.gov.uk/components/checkboxes/) 둡니다 |
| [한 번에 여러 필터로](https://www.carbondesignsystem.com/building-blocks/core/patterns/filtering) 목록 좁히기 | 목록 위에 한 줄로 놓은 필터 버튼 |
| 시간을 직접 정하기 | [시간 피커](https://developer.apple.com/design/human-interface-guidelines/pickers#iOS-iPadOS). 웹에서는 [고를 만한 시간](https://www.nngroup.com/articles/slips/)을 미리 채워 두고 바꿀 수 있게 한 입력란을 씁니다. [자주 쓰는 시간](https://www.nngroup.com/articles/slips/) 몇 개를 고를 수 있게 하면 실수가 줄어듭니다 |
| 생일처럼 [기억하고 있는 날짜](https://design-system.service.gov.uk/patterns/dates/) 입력하기 | 입력란 |
| [가까운 앞날이나 최근의 날짜](https://design-system.service.gov.uk/patterns/dates/) 고르기 | 달력, 또는 한 줄로 놓은 일주일 |
| [밀접하게 관련된 몇 가지 보기나 값](https://developer.apple.com/design/human-interface-guidelines/segmented-controls#Best-practices) 가운데 고르기. 휴대폰에서는 최대 다섯 개 | 세그먼트 컨트롤 |
| [두 개에서 다섯 개](https://developer.apple.com/design/human-interface-guidelines/toggles#Radio-buttons) 가운데 하나 고르기 | [선택한 행에 체크 표시를 하는](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables#Best-practices) 목록, 또는 나란히 놓은 선택지 |
| [순서를 짐작할 수 있는 긴 목록](https://developer.apple.com/design/human-interface-guidelines/pickers#Best-practices)에서 고르기 | 해당하는 입력란 가까이에 둔 피커. 아주 길면 [목록이나 표](https://developer.apple.com/design/human-interface-guidelines/pickers#Best-practices) |
| [대부분 기본값 그대로 쓰는](https://developer.apple.com/design/human-interface-guidelines/pop-up-buttons#Best-practices) 값을 가끔 바꾸기, 또는 여섯 개 이상 가운데 고르기 | 현재 값을 보여 주는 메뉴 |
| 수량처럼 숫자를 [몇 단계만](https://developer.apple.com/design/human-interface-guidelines/steppers#Best-practices) 바꾸기 | 값 양옆의 빼기와 더하기 버튼. 크게 바뀔 수 있는 값이면 값 자리도 입력란으로 만듭니다 |
| 양을 조절하며 [효과를 확인하기](https://developer.apple.com/design/human-interface-guidelines/sliders#macOS) | 슬라이더와 [정확한 값을 넣는 입력란](https://developer.apple.com/design/human-interface-guidelines/sliders#Best-practices) |
| 정확한 금액처럼 [짧고 구체적인 글](https://developer.apple.com/design/human-interface-guidelines/text-fields) 입력하기 | 입력란 |
| 끌어서 시작과 끝 정하기 | 손잡이. 두 값 모두 [끌지 않고 정하는 방법](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html)도 둡니다 |
| 사진이나 파일 추가하기 | [무엇을 하는지 글로 알려 주는](https://developer.apple.com/design/human-interface-guidelines/buttons#Content) 버튼. [끌어다 놓거나 붙여 넣을](https://developer.apple.com/design/human-interface-guidelines/entering-data#Best-practices) 수도 있습니다 |

- **기본값은 추천입니다.** 대부분 [그대로 두므로](https://www.nngroup.com/articles/the-power-of-defaults/) [가장 많은 사람이 원하는 값](https://developer.apple.com/design/human-interface-guidelines/pop-up-buttons#Best-practices)으로 정하세요. 생각해서 답해야 하는 질문에서는 [아무것도 미리 선택하지 않습니다](https://design-system.service.gov.uk/components/radios/).
- **선택지에 맞는 답이 없을 때도 답할 수 있게 하세요.** 선택지에 없는 답이 나올 수 있으면 마지막에 [`해당 없음`](https://design-system.service.gov.uk/components/radios/)이나 **기타**를 둡니다. **기타** 행을 고르면 그 자리가 입력란으로 바뀝니다. 입력란으로 바꾸는 것은 이 지침에서 정한 규칙입니다.
- **검색 결과에서는 일치한 말이 먼저 보이게 하세요.** 찾은 말은 `text`로 두고 그 줄의 나머지는 `muted`로 씁니다. 이름에 일치한 말이 없으면, 그 말이 있는 줄을 이름 아래에 보여 줍니다. 이 지침에서 정한 규칙입니다. 나머지는 [검색](search.md#show-why-a-result-is-there)에 있습니다.
- **선택해도 모양은 바뀌지 않습니다.** 이 지침에서 정한 규칙입니다. 둥근 사각형은 선택해도 [둥근 사각형입니다](shape-and-depth.md#best-practices).
- **무엇을 선택했는지 열어 보지 않아도 보여야 합니다.** 닫힌 메뉴는 [현재 값을 보여 주고](https://developer.apple.com/design/human-interface-guidelines/pop-up-buttons), 나란히 놓은 선택지는 [선택한 것을 표시합니다](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables#Best-practices).
- **선택한 날짜의 원은 요일과 숫자가 한 묶음으로 보일 만큼 작게 그리세요.** 이 지침에서 정한 규칙입니다. 원이 크면 요일이 숫자에서 멀어져 제목의 둘째 줄처럼 읽힙니다. 간격은 선택하지 않은 날짜에서 재고, 원의 가장자리가 아니라 숫자까지 잽니다. 요일에서 숫자까지의 간격이 제목에서 요일까지의 간격보다 작아야 합니다. 웹 파일에서는 지름이 {{size.small}}인 원이면 됩니다. 달력의 칸 크기가 다르거나 요일 위에 제목이 없으면 다시 재세요. 누를 수 있는 영역은 요일을 포함한 [칸 전체](https://developer.apple.com/design/human-interface-guidelines/buttons#Best-practices)입니다.

## 입력란

1. **이름은 입력란 위에 쓰세요.** [입력하는 동안에도 이름이 그대로 보입니다](https://design-system.service.gov.uk/components/text-input/).
2. **규칙도 같은 자리에 쓰세요.** `비밀번호, 12자 이상`처럼 씁니다. 안내 문구는 [첫 글자를 입력하면 사라집니다](https://developer.apple.com/design/human-interface-guidelines/text-fields#Best-practices). 그래서 입력하는 동안에도 필요한 도움말은 입력란 곁에 두고 [안내 문구는 쓰지 않습니다](https://design-system.service.gov.uk/components/text-input/). 안내 문구에 예시만 넣더라도 입력란에는 이름이 따로 있어야 합니다.
3. **예외인 쪽에 표시하세요.** 입력란이 대부분 필수라면 [나머지의 이름 뒤에](https://www.carbondesignsystem.com/building-blocks/core/patterns/forms) `선택 사항`이라고 씁니다.
4. **알맞은 [키보드](https://developer.apple.com/design/human-interface-guidelines/virtual-keyboards#Best-practices), [자동 완성, 단위](https://design-system.service.gov.uk/components/text-input/)를 갖추세요.** 입력란의 너비는 [답의 길이를 짐작하게 합니다](https://developer.apple.com/design/human-interface-guidelines/text-fields#Best-practices).
5. **입력한 대로 받아들이세요.** [공백, 하이픈, 여러 형식](https://design-system.service.gov.uk/patterns/validation/)을 모두 받고, [숫자 형식은 시스템에 맡깁니다](https://developer.apple.com/design/human-interface-guidelines/text-fields#Best-practices).
6. **입력란을 벗어날 때 검사하세요.** [주소](https://developer.apple.com/design/human-interface-guidelines/text-fields#Best-practices)가 그런 예입니다. [답할 기회를 주기도 전에](https://www.nngroup.com/articles/error-message-guidelines/) 검사해서는 안 됩니다. 새 사용자 이름이나 비밀번호는 [벗어나기 전에](https://developer.apple.com/design/human-interface-guidelines/text-fields#Best-practices) 검사합니다. 프로젝트에 따라 [보낼 때만 검사하기로](https://design-system.service.gov.uk/patterns/validation/) 정할 수 있고, 그때는 모든 양식에 똑같이 적용합니다.
7. **문제가 생겨도 입력한 내용은 모두** [남겨 두세요](https://design-system.service.gov.uk/components/error-message/). [비밀번호는 절대 채워 넣지 않습니다](https://developer.apple.com/design/human-interface-guidelines/entering-data#Best-practices).
8. **Tab 키를 누르면** [예상한 순서대로](https://developer.apple.com/design/human-interface-guidelines/text-fields#Best-practices) 다음 입력란으로 넘어가야 합니다.

<!-- figure: field-or-row -->

**다른 서비스의 비밀번호나 코드를 요청할 때는** 입력한 값이 어디로 가는지, 그 값으로 무엇을 할 수 있게 되는지, 누가 그 값을 볼 수 없는지를 입력란 위에 쓰세요. 이 지침에서 정한 규칙입니다.

### 입력란은 면입니다

**빈 입력란은 글이 들어갈 자리이므로, 그 자리를 보여 주세요.** 부드러운 `fill`은 차분한 모양 하나로 자리를 보여 줍니다. 입력란마다 선을 두르면 질문보다 줄지어 선 테두리가 먼저 보입니다. 이 지침에서 정한 규칙입니다.

선이 없으면 여기에 입력할 수 있다는 것을 다른 표시가 알려 줘야 합니다. 다음 순서로 확인하세요.

1. **이름이 위에 있거나,** **검색**처럼 예시가 안에 있습니다. 둘 다 없으면 그저 회색 도형입니다. WCAG는 [컨트롤임을 보여 주는 것이 달리 없을 때만](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) 대비가 3:1인 테두리를 요구합니다. 옅은 채움은 3:1에 미치지 못하므로 채움이 유일한 표시여서는 절대 안 됩니다.
2. **버튼처럼 보이지 않습니다.** 글은 시작 쪽에 맞추고, 너비는 열이나 답의 길이에 맞춥니다. 버튼의 글은 가운데에 있습니다.
3. **읽는 값처럼 보이지 않습니다.** 값은 페이지의 바탕 위에 있거나, 다른 행과 함께 묶음 안에 있습니다. 입력란은 자기만의 채움이 있으므로 [채움이 있는 묶음](color.md#choose-a-gray) 안에 넣지 않습니다.
4. **어디에 입력되는지는 입력 커서가 알려 줍니다.** WCAG는 입력 커서를 [눈에 보이는 초점 표시](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html)의 예로 듭니다. 값을 고르는 메뉴에는 입력 커서가 없으므로 초점 테두리를 그대로 둡니다.

**선이 알려 줄 것이 있을 때는 다시 그으세요.** 오류가 나면 이유와 함께 `alert` 색 테두리를 두릅니다. 대비를 높이도록 설정한 사람에게는 모든 입력란에 테두리를 보여 줍니다. WCAG를 지킨다는 것을 증명해야 하는 제품이라면, 이 기준에는 해석의 여지가 있으므로 테두리 없는 입력란을 따로 검토받으세요.

## 상태

상태마다 [고유한 표시](#specifications)가 있습니다.

- **켜짐과 꺼짐은 [확실히 다르게](https://developer.apple.com/design/human-interface-guidelines/toggles#Best-practices) 보여 주세요.** 색만으로 구분하지 않습니다.
- **두 상태가 회색으로 보았을 때 비슷하면 글이나 모양을 더하세요.** 색이 [유일한 표시여서는 절대 안 되지만](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html), 맡은 역할이 있으면 [색도 그대로 둡니다](color.md#best-practices).
- **읽어야 하는 것에는 [`disabled`를 절대 쓰지 마세요](color.md#choose-a-gray).** 화면 읽기 프로그램이 [건너뛰므로, 알아야 하는 내용은 읽기 전용으로 둡니다](https://www.carbondesignsystem.com/building-blocks/core/patterns/disabled-states).
- **다른 버튼이 있던 자리에 나타난 답 버튼은 잠시 기다렸다가 반응하게 하세요.** 앞의 버튼을 빠르게 두 번 탭했을 때 두 번째 탭이 승인, 결제, 중지, 삭제로 이어져서는 안 됩니다. 새 버튼을 다른 자리에 두거나, [약 0.7초](motion.md#best-practices) 동안 누르기, 키 입력, 화면 읽기 프로그램의 조작을 모두 무시하게 합니다. 그 밖의 모든 곳에서는 컨트롤이 바로 반응합니다. 이 지침에서 정한 규칙입니다. 채팅에서 [보내기가 중지로 바뀔 때](conversation.md#the-place-to-write)도 이렇게 합니다.
- **누른 버튼을 비활성화하기 전에** [다음에 할 일이 있는 곳으로 초점을 옮기세요](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/).

### 태그는 버튼이 아닙니다

태그에 채움이 있는 것은 목록을 훑어 내려갈 때 상태가 눈에 띄게 하려는 것입니다. 가는 외곽선은 놓치기 쉽고 빈 버튼처럼 보입니다. 이 지침에서 정한 규칙입니다. 태그와 버튼은 세 가지로 구별됩니다.

1. **높이.** 태그는 작은 글자 한 줄 높이이고, 버튼은 컨트롤 높이입니다.
2. **글.** [동작이 아니라 상태를 나타내는 말](https://design-system.service.gov.uk/components/tag/)을 씁니다. **전화하기**가 아니라 **45분 늦음**입니다.
3. **반응.** 포인터를 올리거나 눌러도 절대 반응하지 않습니다.

종류마다 채움과 글에 어떤 색을 쓰고 그 색을 어떻게 재는지는 [색](color.md#color-with-a-meaning)에 있습니다. 행에서 태그를 두는 자리는 [레이아웃](layout.md#pairs-on-one-line)에 있습니다. 행 높이의 가운데에, 한 행에 최대 하나만, 다른 행과 다를 때만 둡니다.

## 시트와 메뉴

한 단계를 시트로 할지, 메뉴로 할지, 별도 화면으로 할지는 [화면 설계](planning.md#connect-the-steps)에서 정합니다.

**시트 상단:**

1. 닫기 버튼은 맨 위 [시작 쪽](https://developer.apple.com/design/human-interface-guidelines/sheets#iOS-iPadOS)에 있습니다. [표준 닫기 아이콘](https://developer.apple.com/design/human-interface-guidelines/toolbars#Navigation)을 쓰고 옆에 글을 붙이지 않습니다. 필요할 때 찾을 수 있으면 되고 먼저 눈에 띌 필요는 없으므로, 다른 버튼보다 확실히 작게 그립니다. 누를 수 있는 범위는 [가로세로 44포인트 이상](https://developer.apple.com/design/human-interface-guidelines/buttons#Best-practices)을 지킵니다. 작게 보이게 하는 것은 이 지침에서 정한 규칙입니다.
2. 제목은 `heading`으로 쓰고 [할 일을 말합니다](https://developer.apple.com/design/human-interface-guidelines/modality#Best-practices).

시트에 장소나 선택지 목록만 있으면 한 줄로 충분합니다. 한쪽에 제목을, 반대쪽 끝에 닫기 버튼을 둡니다. 제목은 첫 행처럼 보이지 않도록 이때도 `heading`으로 씁니다. 버튼의 중심은 곁에 있는 시트 모서리의 중심에 맞춥니다. 그러면 [안팎으로 겹친 모서리](shape-and-depth.md)가 늘 그렇듯 위, 옆, 곡선까지의 거리가 모두 같아집니다. 버튼 한 줄과 제목 한 줄을 따로 두면 정작 보러 온 내용보다 상단이 더 높아집니다. 이 지침에서 정한 규칙입니다.

시스템이 그리는 시트에서는 **완료**가 맨 위 [끝 쪽](https://developer.apple.com/design/human-interface-guidelines/sheets#iOS-iPadOS)에 있습니다. 웹 파일의 시트에서는 주요 버튼이 [맨 아래](https://www.carbondesignsystem.com/building-blocks/core/patterns/dialogs)에 있습니다. 시트가 화면보다 길면 주요 버튼과 닫기 버튼이 모두 계속 보이고, 내용은 [그 아래로 지나가며 흐려집니다](layout.md#scroll). 두 버튼이 계속 보이는 것은 이 지침에서 정한 규칙입니다. 간격은 [레이아웃](layout.md#group-with-space)에 있습니다.

**시트가 어떻게 끝나는지 알려 주세요.** 확인 버튼은 절대 [단독으로 두지 않고](https://developer.apple.com/design/human-interface-guidelines/sheets#Best-practices), 취소하거나 뒤로 가는 방법을 함께 둡니다. 시트는 [아래로 끌어내려](https://developer.apple.com/design/human-interface-guidelines/sheets#iOS-iPadOS) 닫을 수도 있습니다. 바꾼 내용이 있으면 [잃기 전에 물어봅니다](https://developer.apple.com/design/human-interface-guidelines/modality#Best-practices). 질문을 거절하거나, 미루거나, 질문에 딸린 작업을 중지할 수 있다면 셋의 문구와 자리를 따로 정합니다. 닫기는 *나중에*라는 뜻으로만 쓰고 절대 *아니요*라는 뜻으로 쓰지 않습니다. 이 지침에서 정한 규칙입니다. 시트는 [한 번에 하나만](https://developer.apple.com/design/human-interface-guidelines/sheets#Best-practices) 보여 줍니다.

**메뉴에는 [동작](https://developer.apple.com/design/human-interface-guidelines/pull-down-buttons)이나 [한 가지 설정의 값](https://developer.apple.com/design/human-interface-guidelines/pop-up-buttons)을 담으세요.** [가장 자주 쓰는 항목을 앞에](https://developer.apple.com/design/human-interface-guidelines/menus#Organization) 두고 관련 있는 항목끼리 묶습니다. 항목이 한두 개뿐이면 메뉴 대신 [버튼이나 스위치](https://developer.apple.com/design/human-interface-guidelines/pull-down-buttons#Best-practices)를 쓸 수 있는지 살펴봅니다.

**닫으면 초점이** [시트나 메뉴를 연 곳으로 돌아가야 합니다](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/).

**직접 그린 시트는 네 변의 간격이 서로 어울려야 합니다.** 이 지침에서 정한 규칙입니다. 하나씩 따로 정하지 않고 네 간격을 함께 정합니다. 웹 파일에서는 내용이 시트의 네 변에서 모두 `inset-edge`만큼 안쪽에서 시작하고, 시트 자체는 [안전 영역](https://developer.apple.com/design/human-interface-guidelines/layout#Guides-and-safe-areas) 위에 떠 있습니다. 시스템 시트의 모서리는 [주변의 모양을 따릅니다](https://developer.apple.com/documentation/swiftui/concentricrectangle).

## 삭제와 실행 취소

위에서부터 보고 처음으로 맞는 줄을 따르세요.

| 동작 | 할 일 |
| --- | --- |
| 메시지 삭제처럼 되돌릴 수 있는 일 | [바로 실행하고](https://developer.apple.com/design/human-interface-guidelines/alerts#Best-practices) 실행 취소를 제공합니다 |
| 드물게 하는 일이면서 완전히 삭제하는 일 | [물어봅니다](https://developer.apple.com/design/human-interface-guidelines/alerts#Best-practices). 대화상자에서 [무엇이 얼마나 사라지는지](https://www.nngroup.com/articles/confirmation-dialog/) 알려 줍니다 |
| 많은 것을, 또는 [다시 만들기 매우 어려운 것](https://www.carbondesignsystem.com/building-blocks/core/patterns/common-actions)을 삭제하는 일 | 물어보고, 대상의 이름을 직접 입력하게 합니다 |
| 결제나 서명, 되돌릴 수 없는 데이터 변경 | [먼저 확인하고 고칠 수 있게](https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html) 합니다. 버튼에는 [무슨 일이 일어날지](https://developer.apple.com/design/human-interface-guidelines/alerts#Buttons) 씁니다. 예: **42,000원 결제** |

- **삭제 버튼은 절대 주요 버튼으로 만들지 마세요.** 사람들은 [주요 버튼을 읽지 않고 누릅니다](https://developer.apple.com/design/human-interface-guidelines/buttons#Role). 메뉴에서는 [맨 끝에](https://developer.apple.com/design/human-interface-guidelines/context-menus#Best-practices) 두고 글을 [빨간색](https://developer.apple.com/design/human-interface-guidelines/pull-down-buttons#Best-practices)으로 씁니다. **휴지통 비우기**를 누른 뒤처럼 사람들이 직접 고른 일을 확인하는 질문에서는 삭제 버튼을 [따로 표시하지 않습니다](https://developer.apple.com/design/human-interface-guidelines/alerts#Buttons).
- **모든 질문에는 빠져나갈 수 있게 [취소](https://developer.apple.com/design/human-interface-guidelines/alerts#Buttons)를 두세요.** [동작 자체가 취소인 경우](writing.md#buttons)는 예외입니다. [Esc 키도 같은 일을 합니다](https://developer.apple.com/design/human-interface-guidelines/alerts#Buttons).
- **삭제한 것은 한동안 보관하세요.** 휴지통처럼 [되찾을 수 있는](https://www.w3.org/WAI/WCAG22/Techniques/general/G99) 곳에 둡니다.
- **실행을 취소하면 [결과를 보여 주세요](https://developer.apple.com/design/human-interface-guidelines/undo-and-redo#Best-practices).** 해당하는 곳이 보이지 않으면 그곳으로 스크롤합니다. [여러 단계를 되돌릴](https://developer.apple.com/design/human-interface-guidelines/undo-and-redo#Best-practices) 수 있게 합니다.
- **삭제는 [해가 없는 동작과 떨어뜨려](https://www.nngroup.com/articles/proximity-consequential-options/) 두세요.**

## 피드백

[알리는 강도는 일의 중요도에 맞추세요](https://developer.apple.com/design/human-interface-guidelines/feedback#Best-practices).

| 일어난 일 | 보여 주는 곳 |
| --- | --- |
| 결과가 눈에 보임 | 바뀐 대상 자체. [메시지는 덧붙이지 않습니다](https://primer.style/product/ui-patterns/notification-messaging/) |
| 값을 복사했을 때처럼 결과가 보이지 않음 | 복사한 버튼 안처럼 [대상 가까이](https://developer.apple.com/design/human-interface-guidelines/feedback#Best-practices) |
| 결과가 다른 곳에 있거나 되돌릴 수 있음 | 결과를 말해 주는 알림. 알림에 동작이 있으면 [닫을 때까지 남아 있습니다](https://www.carbondesignsystem.com/building-blocks/core/patterns/notifications). 주문 취소처럼 일부러 하러 온 일이라면 [알림이 유일한 방법이어서는 안 되고](https://m1.material.io/components/snackbars-toasts.html), 주문 화면에서도 할 수 있어야 합니다 |
| 되돌리거나 취소함 | 대상 자체에 글로 보여 줍니다. [제대로 되었는지](https://www.nngroup.com/articles/visibility-system-status/) 알 수 있어야 합니다 |
| 시간이 조금 걸림 | 시작한 [버튼 안](https://developer.apple.com/design/human-interface-guidelines/buttons#iOS-iPadOS)에 **결제 중…** 같은 말로 보여 줍니다 |
| 오래 걸림 | 늘 같은 자리에 두는 [진행률 막대](https://developer.apple.com/design/human-interface-guidelines/progress-indicators#Best-practices)와 중지하는 방법. 단계가 화면에 나와 있으면 단계마다 붙는 표시와 `4단계 중 1단계` 같은 숫자로 충분합니다. 이 지침에서 정한 규칙입니다 |
| 입력한 내용이 잘못됨 | [해당하는 입력란 옆](https://www.nngroup.com/articles/error-message-guidelines/) |
| 동작이 실패함 | [버튼이나 대상 가까이](https://primer.style/product/ui-patterns/notification-messaging/). 그 상태가 이어지는 동안 계속 보여 줍니다. [저절로 사라지는](https://www.w3.org/WAI/ARIA/apg/patterns/alert/) 알림에는 절대 쓰지 않습니다. 고른 선택지를 이미 다른 사람이 차지했다면 그 선택지를 비활성화해 선택을 풀고, 무엇을 골라야 하는지 버튼에 씁니다 |
| 예약 요청처럼 다른 사람이 답해야 함 | 무엇을 했는지와 아직 답을 기다린다는 것을 알려 줍니다. `요청을 보냈습니다. 업체에서 답변할 예정입니다.`처럼 씁니다. 확정되기 전에는 **예약됨**이라고 쓰지 않습니다 |
| 매우 중요하고 지금 바로 조치해야 함 | [경고](https://developer.apple.com/design/human-interface-guidelines/alerts#Best-practices). 단순히 알리는 데에는 절대 쓰지 않습니다 |

**직접 그린 알림**은 앱과 웹에서 같은 모습입니다. 무슨 일이 있었는지와 **실행 취소**, 닫기를 한 줄에 담습니다. 바탕은 [`floating`](shape-and-depth.md#layers)이고, 모서리는 [다른 카드](shape-and-depth.md#specifications)와 같습니다. 아래쪽 바 위에 놓고 양옆에 `inset-edge`만큼 간격을 둡니다. 알림이 떠 있는 동안에는 그만큼 목록 끝에 여백을 더해, 마지막 행을 알림에 가리지 않는 곳까지 스크롤할 수 있게 합니다. 이 지침에서 정한 규칙입니다.

**동작이 끝날 때마다 화면 전체를 실제 상태와 맞추세요.** 사람들은 [화면이 알려 주는 대로](https://www.nngroup.com/articles/visibility-system-status/) 움직이므로, 새 값 옆에 이전 값이 남아 있으면 잘못 판단합니다. 다음과 같이 화면 전체를 살피는 것은 이 지침에서 정한 규칙입니다.

- **이전 상태에서 나온 값**은 다시 계산하거나, 아직 알 수 없다고 알려 줍니다. 기사가 바뀌면 도착 시간도 바뀝니다.
- **개수와 요약**은 세는 대상과 함께 바뀝니다. "출발 준비 완료"는 남은 일이 없을 때만 씁니다.
- **오류는 원인이 없어지면 함께 사라집니다.** "이미 예약된 시간입니다"가 나온 뒤 다른 시간을 고르면 메시지가 사라지고 버튼을 다시 쓸 수 있어야 합니다. 시트를 먼저 닫게 하지 않습니다.
- **실행 취소를 제공할 때는 마지막 동작의 이름을 적습니다.** 새 동작을 하면 그 동작의 실행 취소로 바뀝니다.

<!-- figure: answer-in-place -->

## 플랫폼별 고려 사항

- **iOS와 iPadOS:** 행 밖에서는 스위치 대신 [켜진 상태로 남는 버튼](https://developer.apple.com/design/human-interface-guidelines/toggles#iOS-iPadOS)을 씁니다. 쓸어 넘겨서 하는 일은 [다른 방법으로도](https://developer.apple.com/design/human-interface-guidelines/gestures#Best-practices) 할 수 있어야 합니다. 네이티브 시트에서는 시스템이 그리는 상단을 그대로 둡니다. 높이를 바꿀 수 있는 시트에는 [그래버를 보여 줍니다](https://developer.apple.com/design/human-interface-guidelines/sheets#iOS-iPadOS).
- **macOS:** 시트에서는 닫는 버튼을 [내용과 함께](https://developer.apple.com/design/human-interface-guidelines/modality#Best-practices) 둡니다. Return 키는 [누를 가능성이 가장 높은 버튼](https://developer.apple.com/design/human-interface-guidelines/buttons#Role)을 누르고, Esc 키는 [취소합니다](https://developer.apple.com/design/human-interface-guidelines/alerts#Buttons). 아이콘만 있는 버튼에는 [툴팁](https://developer.apple.com/design/human-interface-guidelines/offering-help#macOS-visionOS)을 붙입니다. 다른 창을 여는 버튼은 [줄임표로 끝납니다](https://developer.apple.com/design/human-interface-guidelines/buttons#Push-buttons). 모든 명령은 [메뉴 막대](structure.md#in-a-desktop-app)에도 있습니다.
- **Apple 플랫폼:** [내비게이션](https://developer.apple.com/design/human-interface-guidelines/split-views), [목록](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables), [검색](https://developer.apple.com/design/human-interface-guidelines/search-fields), [툴바](https://developer.apple.com/design/human-interface-guidelines/toolbars), [메뉴](https://developer.apple.com/design/human-interface-guidelines/menus), [시트](https://developer.apple.com/design/human-interface-guidelines/sheets), [액션 시트](https://developer.apple.com/design/human-interface-guidelines/action-sheets)에는 [이미 익숙한 컴포넌트](https://developer.apple.com/design/human-interface-guidelines/branding#Best-practices)와 [표준 단축키](https://developer.apple.com/design/human-interface-guidelines/keyboards#Standard-keyboard-shortcuts)를 씁니다.
- **웹:** [네이티브 요소](https://www.w3.org/TR/using-aria/)를 쓰고, 컨텍스트 메뉴와 텍스트 선택처럼 브라우저가 기본으로 처리하는 일은 그대로 둡니다. 웹 파일은 버튼과 입력란을 이 지침의 모습으로 바꿔 줍니다. 포인터를 올리면 나타나는 것은 [초점이 갔을 때도 나타나고](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html), 포인터가 그 위에 있는 동안 남아 있으며, 닫을 수도 있어야 합니다.

## 사양

웹 파일이 그리는 값입니다. 앱에서 직접 그리는 컨트롤에도 이 값을 쓰세요. 시스템 컨트롤은 시스템의 표시를 그대로 둡니다.

| 할 수 있는 일 | 표시 |
| --- | --- |
| 행 열기 | 설정 목록이거나 일부 행만 열리면 [행 끝의 화살표](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables#iOS-iPadOS-visionOS). 모든 행이 열리면 [표시하지 않습니다](layout.md#pairs-on-one-line) |
| 행 하나 고르기 | 행 끝의 빈 원. 선택하면 체크 표시로 바뀝니다 |
| 행 여러 개 고르기 | 행마다 시작 쪽에 체크박스. 선택하기 전에는 비어 있습니다 |

| 상태 | 표시 |
| --- | --- |
| 포인터를 올림 | 행이나 채움이 없는 버튼은 `hover`, 채움이 있는 버튼은 `chosen`. 선택한 항목과 `action` 채움에는 표시하지 않습니다 |
| 누름 | 누르는 동안 `chosen` 채움. 앱에서는 채움 대신 [디머](motion.md#where-to-get-it)를 씁니다. 버튼은 [작아집니다](motion.md#answer-the-press). 삭제 버튼은 빨간 글이 잘 읽히도록 `fill`을 그대로 둡니다 |
| 초점 | `focus` 색의 2 px 초점 테두리. 3 px 바깥에 그리고, 가까이에 다른 요소가 있으면 안쪽에 그립니다. 입력란에서는 입력 커서 |
| 입력란 | 비어 있든 아니든 테두리 없는 `fill`. 이름은 `text`, 안에 든 예시는 `muted`. 입력 중에는 `text` 색 입력 커서. 잘못되면 `alert` 색 2 px 테두리와 그 아래의 이유. [입력란은 면입니다](#a-field-is-a-surface)를 참고하세요 |
| 선택함 | 필터를 포함해 나란히 놓인 것은 `text` 색 1.5 px 테두리와 굵은 글자. `.segmented`에서는 도드라진 손잡이와 굵은 글자. 날짜에서는 같은 테두리를 원으로 그립니다. 하나만 고르는 행에서는 끝 쪽에 체크 표시, 여러 개를 고르는 행에서는 시작 쪽에 체크박스. [`aria-pressed`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-pressed)나 `aria-selected`도 씁니다 |
| 열려 있고 내용이 화면에 보임 | [계속 남아 있는](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables#Best-practices) `chosen` 채움과 [`aria-current`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-current) |
| 현재 단계 | `aria-current="step"` |
| 진행 중인 작업의 단계 | 크기가 같은 표시. 채운 원 안의 체크 표시, 둘레를 따라 짧은 호가 도는 고리, 점선 원. 진행 중인 단계만 `text`로 씁니다. 이 지침에서 정한 규칙입니다 |
| 켜짐 | 스위치나 체크박스는 `action`. 아이콘만 있는 버튼은 `chosen` 채움, 아이콘은 `muted`에서 `text`로 바뀝니다 |
| 본인의 일정 | **내 일정** 같은 말을 굵은 글자로 씁니다. 시간 축에서는 `action`, 글은 `on-action` |
| 다른 사람이 차지함 | 선택지 격자에서는 채움 없이 `muted` 글. 시간 축에서는 `fill` |
| 시간 축에서 비어 있음 | 정각마다 그은 선 위에 상자 없이 `muted` 글과 더하기 아이콘 |
| 기한이 지남, 늦을 것 같음, 실패함 | 행 옆에 채움이 있는 [태그](#a-tag-is-not-a-button). 이미 잘못된 것은 채움이 `alert`입니다 |
| 비활성 | `disabled` 글, `action` 채움 없음, `disabled` 속성 |
| 완료함, 또는 시간 축에서 지나감 | 행이나 일정의 모든 글을 15단계, 레귤러로 씁니다 |

컨트롤마다의 높이와 누를 수 있는 영역은 [레이아웃](layout.md#specifications)에 있습니다.

## 확인하기

- 캡처한 화면만 보고 모든 요소를 누르는 것, 읽는 것, 입력하는 것으로 나눌 수 있고, 코드도 그 구분과 일치하나요?
- 화면의 나머지를 가려 보세요. 이 화면을 열어 가장 자주 하는 일을 어떻게 하는지 보이나요?
- 진한 버튼은 많아야 하나이고, 다음에 할 가능성이 가장 높은 일에 쓰였나요?
- 정보를 기다리는 버튼은 무엇이 빠졌는지 알려 주나요?
- 회색으로 보아도 모든 선택지의 상태를 말할 수 있나요?
- 모든 태그의 글이 태그의 채움 위에서 대비가 4.5:1 이상이고, 패널 안에서도 그런가요?
- 실행 취소를 포함해, 누를 때마다 결과가 보이는 곳을 가리킬 수 있나요? 화면에 있는 다른 값, 개수, 오류, 실행 취소 제안도 모두 여전히 맞나요?
- 삭제는 모두 되돌릴 수 있나요? 되돌릴 수 없다면 무엇을 잃는지 질문에서 알려 주나요?
- 실패한 뒤에도 입력한 내용이 모두 남아 있나요?
- [화면 키보드](devices.md#iphone)가 열려 있을 때 입력란과 그 이름, 다음에 누를 버튼이 보이나요?

## 관련 문서

동작마다 필요한 것은 [화면 설계](planning.md)에, 이름과 오류는 [글쓰기](writing.md)에 있습니다. [아이콘](icons.md), [모션](motion.md), [접근성](accessibility.md)도 참고하세요. Apple 문서: [버튼](https://developer.apple.com/design/human-interface-guidelines/buttons), [데이터 입력](https://developer.apple.com/design/human-interface-guidelines/entering-data), [시트](https://developer.apple.com/design/human-interface-guidelines/sheets), [경고](https://developer.apple.com/design/human-interface-guidelines/alerts), [피드백](https://developer.apple.com/design/human-interface-guidelines/feedback).
