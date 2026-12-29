# 대화

대화 화면에서는 받은 글을 읽는 일과 답을 쓰는 일이 서로 방해하지 않아야 합니다.

사람 간 채팅, 어시스턴트, 작업을 요청하고 진행 상황을 확인하는 대화를 다룹니다. 간격은 [레이아웃](layout.md), 버튼은 [컨트롤](controls.md), 문구는 [글쓰기](writing.md#work-the-product-does-by-itself)를 참고하세요. `코드`로 쓴 용어는 토큰이거나 [색](color.md#specifications)과 [타이포그래피](typography.md#specifications)에서 정한 역할입니다.

## 모범 사례

**대화 내용이 먼저 보이게 하세요.** 바, 입력란, 아이콘을 빼도 한 편의 글처럼 읽혀야 합니다. 메시지마다 이름, 시각, 버튼을 붙이면 양식처럼 보입니다.

**읽던 위치를 유지하세요.** 대화 화면은 다른 화면보다 새 글이 자주 들어옵니다. 챗봇 연구에서 답변 끝으로 자동 이동한 사용자는 [읽던 곳을 다시 찾아야 했습니다](https://www.nngroup.com/articles/ai-chatbots-design-guidelines/).

**다음 동작의 위치를 고정하세요.** 사용자가 매번 찾지 않도록 입력란, 답을 기다리는 질문, 중지 버튼을 모두 화면 하단에 두세요.

**현재 상태를 명확히 표시하세요.** 입력 가능, 작업 중, 답변 필요, 완료, 실패나 중지로 인한 조기 종료 중 한 상태가 항상 보여야 합니다. 진행 상황은 [해당 항목 가까이](https://developer.apple.com/design/human-interface-guidelines/feedback#Best-practices)에 표시하세요.

**작성 중인 글을 보존하세요.** 전송 실패, 추가 질문, 창 닫기 후에도 입력한 내용이 모두 남아 있어야 합니다.

## 정하는 순서

1. **작성자와 글의 길이를 파악하세요.** [화자를 구분하는 표시](#show-who-is-speaking)와 [읽기 화면 또는 작업 화면](layout.md#working-or-reading)을 정하세요. 긴 답변에는 읽기 화면, 사람 간의 짧은 대화에는 작업 화면을 쓰세요.
2. **문답의 범위를 정하세요.** 보통 질문 하나와 그에 답하는 작업 과정, 글, 파일, 동작 버튼까지 포함합니다. 묶음의 이름을 정한 뒤 간격을 정하세요.
3. **문답의 상태를 정하세요.** 대기, 작업 중, 질문 중, 완료, 중지, 실패마다 [문답 안의 자리](#when-something-goes-wrong)를 정하세요.
4. **상태별 하단 구성을 정하세요.** [입력란](#the-place-to-write)과 [질문](#ask-for-an-approval) 중 하나를 고르고 함께 표시할 버튼을 정하세요.
5. **화면이 바뀔 때 읽던 위치를 고려하세요.** 마지막으로 가장 긴 답변을 기준으로 [스크롤 동작](#new-messages-and-the-scroll)을 정하세요.

## 누가 말하는지 보여 주기

**긴 메시지에서도 화자를 바로 구분할 수 있게 하세요.** 긴 글에는 전체 너비를 쓰세요. 고객 상담 연구에서는 [양쪽의 색이 다를 때](https://www.nngroup.com/articles/chat-ux/) 대화를 따라가기 쉬웠습니다. 여기서는 위치와 채움으로 화자를 구분하세요.

**말풍선의 위치와 모서리 모양은 제품에 맞게 정하세요.** 아래 표를 기본으로 하되 두 사람의 짧은 대화에는 양쪽 모두 말풍선을 써도 됩니다. 프로젝트에서 이미 정한 방식이 있으면 따르세요.

| 메시지 | 모양 | 이유 |
| --- | --- | --- |
| 기기를 쓰는 본인의 메시지 | 끝 쪽에 둔 `component-message-bubble` 말풍선 | 글이 짧고, 답변을 찾을 때 자기 질문부터 찾습니다 |
| 어시스턴트의 답변. 길이는 관계없음 | 말풍선 없이 시작 쪽 바깥 여백에 맞춘 글 | 한 페이지 분량의 글을 상자로 감싸면 테두리만 늘어납니다. 목록, 표, 그림에는 전체 너비가 필요합니다 |
| 상대가 한 명일 때 그 사람의 메시지 | 말풍선 없는 글. 양쪽 말풍선을 고른 제품이라면 말풍선. 이름은 화면 제목에 있으므로 쓰지 않음 | 발신자가 분명합니다 |
| 상대가 여럿일 때 한 사람의 메시지 | 말풍선 없는 글. 이어진 메시지 중 첫 번째 위에 강조한 `caption`으로 이름을 쓰고, 사진이 있으면 그 옆에 둠 | 이름은 다른 사람이 말하기 전까지 한 번만 알려 주면 됩니다 |
| 날짜가 바뀌었다는 표시처럼 보낸 사람이 없는 것 | 가운데에 [`pale`](color.md#choose-a-gray) 색의 `caption` | 어느 쪽에도 속하지 않습니다 |

- **구분하는 표시는 다섯 개가 아니라 두 개입니다.** 위치와 채움이면 충분합니다. 메시지마다 붙는 이름, 어시스턴트의 그림, 말풍선 꼬리, 두 번째 색은 기본적으로 더하지 마세요.
- **어시스턴트의 이름은 한 번만 알려 주세요.** 대화를 시작하는 곳이나 어시스턴트가 바뀌는 곳에 쓰고, [사람으로 오해하지 않게](https://developer.apple.com/design/human-interface-guidelines/generative-ai#Transparency) 하세요.
- **말풍선의 너비는 글의 길이에 맞추되 [네 열](layout.md#put-it-on-a-grid) 중 세 열을 넘지 않습니다.** 비어 있는 한 열이 긴 메시지에서도 누구의 말인지 알려 줍니다. 말풍선 안의 글은 시작 쪽에 맞추고 끝 쪽으로 정렬하지 않습니다. 모서리는 줄 수와 관계없이 `sm`이 기본값입니다. 더 둥글게 하면 한 줄짜리 말풍선이 완전히 둥근 모양이 되어 [필터처럼 보입니다](shape-and-depth.md#rounded-square-or-fully-round).
- **질문과 답변의 글자 크기는 같습니다.** 읽기 화면에서는 `read`를 씁니다. 질문이 더 작으면 답변에 덧붙인 말처럼 보입니다.
- **위치와 채움은 소리로 들리지 않습니다.** 메시지마다 접근성 이름에 "나"나 "준"처럼 말한 사람을 넣으세요.
- **이름의 머리글자도 글자입니다.** 플랫폼의 [가장 작은 글자 크기](https://developer.apple.com/design/human-interface-guidelines/typography)보다 작게 쓰지 마세요. 작은 자리에 두 사람의 얼굴을 넣어야 한다면 마지막으로 말한 사람만 보여 주거나 그룹 아이콘을 쓰세요.

<!-- figure: conversation-sides -->

## 대화에 리듬 만들기

사람들은 간격을 하나하나 보지 않고 문답을 봅니다. 그래서 문답과 문답 사이가 눈에 띄게 가장 넓어야 합니다. 값은 [다섯 가지 관계](layout.md#group-with-space)에서 나옵니다.

| 사이 | 관계 |
| --- | --- |
| 답변과 다음 질문 | 서로 다른 묶음: `gap-part` |
| 질문과 그 답변, 한 답변 안의 두 문단 | 한 묶음이고 하나씩 보아도 뜻이 통함: `gap-group` |
| 두 사람이 서로 답하며 주고받은 메시지 | 한 묶음이고 하나씩 보아도 뜻이 통함: `gap-group` |
| 한 사람이 이어서 보낸 여러 메시지 | 한 목록: `gap-item` |
| 작업 내용을 알리는 줄과 답변, 답변과 그 동작 버튼 | 한쪽만으로는 뜻이 부족함: `gap-detail`. 답변이 두 줄을 넘으면 줄 사이가 이 간격과 거의 같아 보이므로 읽기 화면에서는 `gap-title`을, 작업 화면에서는 `gap-group`을 [쓰세요](layout.md#group-with-space) |
| 시간을 쓴 줄과 그 아래 메시지 | 묶음의 제목: `gap-title`. 위쪽은 `gap-part` |

- **글의 너비는 `measure`를 넘지 않습니다.** 넓은 창에서는 글이 놓인 열을 영역 가운데에 둡니다. 말풍선은 이 열의 끝 선에서 끝나고, 입력란의 양 끝도 이 열과 맞습니다. 세 가지가 두 선을 함께 쓰므로 양옆의 빈 곳이 의도한 여백으로 보입니다. 화면 모서리가 둥근 휴대폰에서는 입력란의 [간격이 따로 있습니다](shape-and-depth.md#at-the-bottom-of-the-screen).
- **열보다 넓은 표나 코드는 자기 안에서 가로로 스크롤합니다.** 페이지 전체가 가로로 움직이면 안 됩니다.
- **캡처한 화면을 흐리게 만들어 보세요.** 그래도 문답이 몇 번 오갔는지 셀 수 있어야 합니다.

**시각은 맥락을 설명할 때 표시하세요.** 메시지 아래에 시각을 넣을 때마다 한 줄이 늘어납니다. 작업에 따라 표시 빈도를 정하세요.

1. 고객 지원처럼 사람의 답을 기다리거나 나중에 답을 다시 확인할 때는 [메시지마다 시각을 표시하세요](https://www.nngroup.com/articles/chat-ux/). 시각을 보면 얼마나 기다렸는지 알 수 있습니다. 즉시 받는 답변에는 대기 시간이 없습니다.
2. 그 외에는 날짜가 바뀌거나 한 시간 동안 메시지가 없는 등 대화의 맥락이 달라질 때만 가운데에 한 줄로 표시하세요. 한 시간을 기준으로 시작해 실제 대화에 맞게 조정하세요.
3. 모든 메시지의 정확한 시각은 메뉴를 한 번 열어 확인할 수 있게 하세요. 포인터를 올렸을 때도 표시하세요.

**읽음 표시는 한 번만 쓰세요.** 읽음 확인이 필요하면 내가 보낸 메시지 중 상대가 마지막으로 읽은 메시지 아래에만 `caption`을 두세요.

**대화 목록의 각 행에는 [표시 하나](layout.md#pairs-on-one-line)만 두세요.** 놓쳤을 때의 영향을 기준으로 전송 실패, 답변이 필요한 질문, 읽지 않은 메시지 순으로 표시하세요.

## 작업하는 동안

1. **보내기를 누르면 바로 반응하세요.** 네트워크 응답을 기다리지 말고 [0.1초](https://www.nngroup.com/articles/response-times-3-important-limits/) 안에 메시지를 표시하고 입력란을 비운 뒤 답변 자리에 한 줄을 추가하세요.
2. **현재 단계를 구체적으로 표시하세요.** `파일 12개를 읽는 중`처럼 [작업에 맞는 문구](https://developer.apple.com/design/human-interface-guidelines/generative-ai#Outputs)를 쓰세요. 고정된 위치에 `muted` 한 줄과 [움직이는 표시 하나](https://developer.apple.com/design/human-interface-guidelines/progress-indicators#Best-practices)를 두고 단계가 바뀔 때 문구만 교체하세요.
3. **10초쯤 지나면 얼마나 진행됐는지 보여 주세요.** 그때까지는 사람들의 [주의가 흐트러지지 않습니다](https://www.nngroup.com/articles/response-times-3-important-limits/). 끝을 알 수 없다면 `파일 7개를 읽음`처럼 마친 양을 셉니다. [평소보다 오래 걸리면](https://www.nngroup.com/articles/chat-ux/) 새로운 소식을 알리세요. 멈춰 버렸다면 [무엇이 문제이고 어떻게 하면 되는지](https://developer.apple.com/design/human-interface-guidelines/progress-indicators#Best-practices) 알려 줍니다. 이때 움직이던 표시는 없앱니다. 멈춘 채로 두면 [앱이 멎은 것처럼 보입니다](https://developer.apple.com/design/human-interface-guidelines/progress-indicators#Best-practices).
4. **작업을 중지할 수 있게 하세요.** [안전하게 멈출 수 있는 작업](https://developer.apple.com/design/human-interface-guidelines/progress-indicators#Best-practices)은 언제든 중지할 수 있어야 합니다. 중지하면 잃는 내용이 있다면 명시하세요.
5. **화면을 떠날 수 있게 하세요.** [화면을 떠나도 작업을 계속하세요](https://developer.apple.com/design/human-interface-guidelines/multitasking#Best-practices). 오래 걸리거나 중요한 작업은 완료되거나 답이 필요할 때 알림을 보내세요.
6. **답변이 나타나면 글 자체로 진행 상황을 알리세요.** 중복 안내를 피하려면 움직이는 표시를 없애고 그 줄에 완료한 작업을 요약하세요.

**작업 과정은 한 줄로 접으세요.** 세부 내용을 자주 확인하는 사용자는 적습니다. 답변 위에 작은 화살표와 `6단계` 같은 요약을 두고 [펼치면 세부 내용을 표시하세요](https://developer.apple.com/design/human-interface-guidelines/disclosure-controls#Best-practices).

- **답변의 첫 글자가 나타날 때 줄의 내용이 바뀝니다.** 하고 있는 일에서 `6단계`처럼 마친 일로 바뀝니다. 높이는 그대로이므로 아무것도 움직이지 않습니다. 사용자가 펼쳐 둔 목록은 펼친 채로 둡니다.
- **펼치면 꾸밈없는 목록입니다.** [진행 중인 작업의 단계 표시](controls.md#specifications)를 함께 씁니다. 각 단계에는 `도구 호출 완료`가 아니라 `budget.pdf를 읽음`처럼 무엇을 어떻게 했는지 씁니다.
- **생각이 아니라 한 일을 알려 주세요.** AI가 스스로 적은 추론 과정은 [나중에 쓴 것](https://www.nngroup.com/articles/explainable-ai/)일 때가 많아 답이 실제로 어떻게 나왔는지 보여 주지 못하고, 답을 지나치게 믿게 만들 수 있습니다. 연 파일, 검색한 내용, 바꾼 것은 확인할 수 있습니다. 출처는 [근거가 되는 문장 옆](https://www.nngroup.com/articles/explainable-ai/)에 두고, `출처`라고만 쓰지 말고 출처의 제목이나 발행처를 이름으로 씁니다. AI는 출처를 지어낼 수 있으므로 실제로 연 것만 보여 주세요.
- **결과물은 접지 않습니다.** 파일, 예약, 변경 내용은 답변 안에 보이게 둡니다.

**조금씩 도착하는 글**은 끝에 이어 붙이고 위쪽은 바꾸지 않습니다. 표의 행이나 코드 줄은 다 받은 뒤에 그려서, 이미 나온 줄이 다른 모양으로 갑자기 바뀌지 않게 합니다. 새 글자는 짧은 페이드로 나타나도 됩니다. 이미 읽은 글은 움직이거나 다시 페이드하지 않습니다. [단어가 하나씩 또렷해지는 효과](motion.md#let-a-text-come-into-focus)는 한 번 열어 보는 글에 쓰는 것이며 답변에는 쓰지 않습니다.

## 답변 아래

답변을 고치거나, 다시 요청하거나, 되돌리는 동작은 [생성된 내용 가까이](https://developer.apple.com/design/human-interface-guidelines/generative-ai#Outputs)에 둡니다. 복사는 이 지침에서 더한 것입니다.

- **익숙한 아이콘 두세 개와 더 보기를 두세요.** 복사가 맨 앞이고, 그다음은 이런 답변에서 가장 많이 쓰는 동작입니다. 받은 답변을 [보관하거나 공유](https://www.nngroup.com/articles/ai-chatbots-design-guidelines/)할 수 있게 하세요. 바탕 없는 `muted` 아이콘으로 두어 답변의 글보다 눈에 덜 띄게 합니다.
- **첫 아이콘은 글의 시작 선에 맞추세요.** 누르는 영역은 옆으로 넘어가도 됩니다. 그림이 아니라 누르는 영역을 맞추면 아이콘이 실수로 들여 쓴 것처럼 보입니다.
- **답변이 끝난 뒤에 보여 주세요.** 그 전에는 복사할 것이 없습니다. 다만 자리는 처음부터 비워 두어야 답변의 끝이 밀리지 않습니다.
- **포인터를 쓰는 기기에서는 마지막 답변에만 늘 보여 주세요.** 다른 답변에서는 포인터를 올리거나 초점이 갔을 때, 그리고 컨텍스트 메뉴에서 보여 줍니다. 터치 화면에는 포인터를 올리는 동작이 없으므로 늘 보이게 둡니다. 이 지침의 기본값이며, 답변을 자주 복사하는 제품은 모든 답변에 보여 줍니다.
- **복사했다는 표시는 그 자리에서 하세요.** 아이콘이 잠시 체크 표시로 바뀝니다. [다른 메시지](controls.md#feedback)는 필요 없습니다.
- **글의 일부만 선택할 수 있게 하세요.** 주소 하나를 얻으려고 답변 전체를 복사하는 것은 번거롭습니다.

**후속 질문은 마지막 답변 아래에 제안할 수 있습니다.** [버튼으로 표시](https://www.nngroup.com/articles/ai-chatbots-design-guidelines/)하고 일상적인 표현으로 최대 세 개까지 쓰세요. [맥락에 맞지 않거나 반복되는 제안](https://www.nngroup.com/articles/ai-chatbots-design-guidelines/)은 빼세요. 누르면 [첫 메시지 전](#before-the-first-message)의 제안과 같은 방식으로 동작합니다.

### 첫 메시지 전

이 화면은 대화를 시작하도록 돕습니다. 제안은 입력란 바로 위에 둡니다. 다음에 엄지손가락과 눈이 가는 곳이기 때문입니다. [서로 다른 예 몇 가지](https://developer.apple.com/design/human-interface-guidelines/generative-ai#Inputs)로 무엇을 할 수 있는지 보여 주세요. 그대로 보내도 되는 제안은 [한 번 누르면 바로 보내고](https://www.nngroup.com/articles/ai-chatbots-design-guidelines/), 내용을 채우거나 고쳐야 하는 제안은 먼저 입력란에 넣습니다.

**어시스턴트라면 [무엇을 도울 수 있는지](https://www.nngroup.com/articles/ai-chatbots-design-guidelines/) 짧은 한 줄로 알려 주세요.** [사용자가 부딪힐 만한 한계](https://developer.apple.com/design/human-interface-guidelines/generative-ai#Transparency)도 함께 밝힙니다. 나머지는 제안이 보여 주므로 기능을 길게 늘어놓을 필요가 없습니다.

**[답변이 틀릴 수 있다는 것](https://developer.apple.com/design/human-interface-guidelines/generative-ai#Inputs)과 그럴 때 어떻게 하면 되는지 알려 주세요.** [입력란 가까이](https://www.nngroup.com/articles/explainable-ai/)에 `답변이 틀릴 수 있습니다. 중요한 내용은 확인하세요.`처럼 꾸밈없는 한 줄로 씁니다.

## 글을 쓰는 자리

입력란은 항상 필요하므로 위치와 모양을 유지하세요. 높이와 버튼만 바꾸세요.

- **무엇을, 또는 누구에게 쓰는지 알려 주세요.** `준에게 메시지 보내기`처럼 씁니다. 이 안내 문구는 [첫 글자를 쓰면 사라지므로](https://developer.apple.com/design/human-interface-guidelines/text-fields#Best-practices) 화면 제목에도 같은 내용이 있어야 하고, 화면 읽기 프로그램이 읽을 이름도 있어야 합니다. [위에 이름을 두지 않는](controls.md#fields) 입력란은 이것 하나뿐입니다. 화면 전체가 무엇을 쓰는 곳인지 알려 주기 때문입니다.
- **[떠 있는 요소](color.md#choose-a-gray)의 바탕을 쓰세요.** 뒤로 글이 지나가므로 반투명 채움을 쓰면 두 글이 섞입니다. 대화는 [입력란 아래에서 페이드로 사라지고](layout.md#scroll), 딱 잘린 선에서 끝나지 않습니다.
- **컨트롤은 몇 개만 두세요.** 끝에는 둥근 버튼을, 더할 것이 있다면 시작에는 더하기 버튼을 둡니다. 이 제품을 쓰는 사람들에게 자주 필요하다면 [글 대신 말로 입력하는 버튼](https://www.nngroup.com/articles/ai-chatbots-design-guidelines/)을 보내기 옆에 둘 수 있습니다. 나머지는 더하기 버튼 안에 넣습니다.
- **첨부한 것은 입력란 안, 글 위에 둡니다.** 이름과 상태, 빼는 버튼을 함께 보여 줍니다. 파일을 올리는 중이거나 올리지 못했다면 그 파일에 표시하고, 글은 계속 쓸 수 있게 합니다.

**입력란은 한 줄씩 위로 늘어나게 하세요.**

1. `control` 높이의 한 줄로 시작해 [`motion-move`](motion.md)로 늘어납니다. 모서리와 화면 가장자리까지의 간격은 [그대로입니다](shape-and-depth.md#at-the-bottom-of-the-screen).
2. 버튼은 마지막 줄 옆, 이미 손이 있는 곳에 남습니다.
3. 더 늘어나면 답하려는 메시지가 가려지는 지점에서 멈춥니다. 키보드가 열려 있고 글자를 가장 크게 했을 때도 마지막 메시지가 몇 줄은 보여야 합니다. 그 뒤로는 입력란 안에서 글을 스크롤합니다. 글자가 커지면 줄도 모두 높아지므로 줄 수를 고정해서는 안 됩니다. 웹에서는 키보드 위로 보이는 높이의 40%에서 시작하고 가장 큰 글자로 확인하세요.
4. 대화의 끝을 보고 있었다면 마지막 줄이 입력란과 함께 올라갑니다. 더 위를 읽고 있었다면 아무것도 움직이지 않습니다.
5. 보내고 나면 메시지가 대화에 자리를 잡는 동안 입력란이 한 번의 움직임으로 줄어들어 다시 한 줄이 됩니다.

**버튼은 하나이고, 상태에 따라 하는 일이 바뀝니다.** 자리와 크기는 변하지 않습니다. 아이콘과 채움만 [블러나 시스템의 교체 효과](motion.md#several-movements-at-once)로 바뀌고, 화면 읽기 프로그램이 읽는 이름도 함께 바뀝니다.

| 상태 | 버튼 |
| --- | --- |
| 쓴 글이 없음 | 보내기. 비활성화되어 있고 진한 채움이 없음 |
| 쓴 글이 있음 | 보내기. 진한 채움 |
| 답변이 오는 중이고 입력란이 비어 있음 | 중지, 진한 채움. 아이콘은 채운 사각형. 지금 할 수 있는 가장 중요한 동작이기 때문 |
| 답변이 오는 중이고 쓴 글이 있음 | 보내기는 원래 자리에, 중지는 그 옆에. 지금 메시지를 받을 수 없는 제품이라면 중지만 남기고 입력란의 글은 그대로 둠 |

두 버튼이 한자리를 쓰면 문제가 생길 수 있으니 하나씩 막으세요.

- **보내기를 빠르게 두 번 탭해도 답변이 중지되면 안 됩니다.** 새 버튼은 [잠시 기다렸다가](controls.md#states) 반응합니다.
- **나란히 있을 때는 간격이 필요합니다.** [닫거나 삭제하는 버튼](layout.md#fixed-answers)과 마찬가지로 누르는 영역 사이를 {{space.3}} 이상 띄우세요.
- **중지를 누르면 곧바로 표시하세요.** 작업을 끝내는 데 시간이 걸려도 `중지하는 중…`이라고 보여 줍니다. 이미 쓴 글은 남깁니다.

**Return 키**

- 물리 키보드에서는 Return으로 보내고 Shift-Return으로 줄을 바꿉니다. 터치 키보드에서는 보내기 버튼이 보이므로 Return으로 줄을 바꿉니다.
- **Return이 아직 마지막 글자에 쓰이는 중일 수 있습니다.** 한글, 일본어, 중국어는 글자를 조합한 뒤에 확정하고, 이때 Return을 쓰기도 합니다. Return을 누를 때마다 보내는 입력란은 조합이 끝나지 않은 글자를 보낼 수 있습니다. 웹에서는 [`isComposing`이 true이거나 `keyCode`가 229](https://developer.mozilla.org/en-US/docs/Web/API/Element/keydown_event)이면 이 키를 무시하세요. UIKit에서는 [조합 중인 글자(marked text)](https://developer.apple.com/documentation/uikit/uitextinput/markedtextrange)가 있는지, AppKit에서는 [`hasMarkedText()`](https://developer.apple.com/documentation/appkit/nstextinputclient/hasmarkedtext%28%29)로 확인합니다.

**쓰던 글은 대화마다 보관하세요.** 앱을 닫은 뒤에도 남아 있어야 합니다.

<!-- figure: conversation-field -->

## 승인 요청하기

승인이 필요하면 평소 답을 쓰는 입력란 자리에 질문을 표시해 놓치지 않도록 하세요. 선택지 세 개와 순서, 채움 기준은 [컨트롤](controls.md#buttons)을 참고하세요. 선택지 위의 내용은 다음 순서로 배치하세요.

1. **누가 어떤 일로 요청하는지.** 한 가지 색의 아이콘과 함께 `muted` `caption`으로 씁니다. `어시스턴트 · 양식 보내기`
2. **무엇에 어떤 일이 일어나는지.** 카드에서 가장 큰 글인 `heading`으로 씁니다. 주소, 파일, 금액처럼 사용자가 알아볼 수 있는 것을 고르세요. `권한 필요`가 아니라 `booking.example.com으로 보내기`입니다.
3. **왜 필요하고 되돌릴 수 있는지.** `muted`로 한두 문장을 씁니다. `네 명 자리를 예약합니다. 목요일까지 취소할 수 있습니다.` 승인은 [실수하면 손해가 생길 때만](https://developer.apple.com/design/human-interface-guidelines/generative-ai#Inputs) 요청하세요. 끊임없이 물으면 사람들은 [읽지 않게 됩니다](https://www.nngroup.com/articles/confirmation-dialog/).
4. **정확히 무엇을 보내거나 하는지.** [줄이지 않고 모두](controls.md#buttons) 보여 줍니다. 비용과 받는 곳처럼 서로 다른 두 질문에 답하는 항목이라면 [두 묶음](layout.md#group-with-space)으로 나눕니다. 자리가 모자라면 이 부분부터 스크롤합니다.
5. **답 버튼.** 답이 계속 적용된다면 `이 사이트는 항상 허용`처럼 어디에 적용되는지 밝힙니다.

**카드를 믿을 수 있게 하는 것:**

- **실수로 답할 수 없어야 합니다.** 카드는 글을 쓰거나 탭하는 도중에도 나타납니다. 그래서 버튼은 [잠시 기다렸다가](controls.md#states) 반응하고, 어떤 답에도 초점을 두지 않습니다. 사용자가 직접 답으로 초점을 옮기기 전에는 Return을 눌러도 승인되지 않습니다. 카드가 사라지면 쓰던 글이 돌아옵니다.
- **나중에, 거부, 중지는 [서로 다른 세 가지](controls.md#sheets-and-menus)입니다.** 거부하려면 **거부** 버튼을 누릅니다. 카드 위쪽의 닫기 아이콘은 *나중에*를 뜻합니다. 누르면 입력란이 쓰던 글, 중지 버튼과 함께 돌아오고, 그 위의 한 줄로 카드에 다시 갈 수 있습니다.
- **시간제한은 아예 없는 것이 가장 좋습니다.** 꼭 있어야 한다면 보이게 하세요. WCAG는 [몇 가지 방법을 인정합니다](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html). 시작하기 전에 제한을 끄거나 조절할 수 있게 하는 방법이 있고, 시간이 끝나기 전에 미리 알려 간단한 동작으로 연장하게 하는 방법이 있습니다. 이때는 알린 뒤 20초 이상 기다리고, 열 번 이상 연장할 수 있어야 합니다. 시간이 다 되면 아무 일도 하지 않고, 그 사실을 대화에 남깁니다. 다른 서비스가 정한 제한처럼 바꿀 수 없는 것은 시작할 때 알려 주세요.
- **질문은 한 번에 하나씩 하세요.** 더 기다리는 질문이 있으면 카드에 `3개 중 1번째`라고 씁니다.
- **답하면 대화에 한 줄이 남습니다.** `한 번만 허용함: booking.example.com으로 보냄`처럼 씁니다. 다른 기기에서 답했다면 이 기기의 카드도 사라지고, 어디에서 답했는지 그 줄에 씁니다.

**다른 사람이 보낸 요청은 메시지입니다.** 답하지 않아도 멈추는 일이 없고, 먼저 답장을 쓰고 싶을 수도 있습니다. 그래서 요청은 대화에서 온 자리에 남고, 입력란도 그대로 있습니다. 답하면 버튼 자리에 결과가 들어옵니다.

1. 버튼이 흐려져 완전히 사라진 뒤에 결과를 쓴 줄이 나타납니다. 그러지 않으면 [두 글이 겹칩니다](motion.md#several-movements-at-once).
2. 읽고 있던 줄은 [제자리에 있습니다](#new-messages-and-the-scroll). 카드 아래에 다른 내용이 이어지면 카드가 한 번의 움직임으로 접히고 아래 내용이 올라옵니다. 카드가 마지막이면 높이를 유지합니다. 높이가 줄면 대화 전체가 내려오기 때문입니다.

**승인이 아닌 질문**도 카드의 윗부분은 같습니다. 방 세 개 중 어느 것으로 할지 묻는 질문이 그런 예입니다. 답은 행으로 둡니다. 이름만으로 고르기 어려울 때만 행에 둘째 줄을 더합니다. 마지막 행에서는 [다른 답을 직접 쓸](controls.md#choosing) 수 있게 합니다. 날짜, 시간, 금액을 물을 때는 [고르는 법](controls.md#choosing)에서 맞는 컨트롤을 찾으세요.

**좋은 예:** 제목은 주소이고, 문장 하나, 확인할 항목 네 개, 답 세 개가 있습니다. **나쁜 예:** `어시스턴트가 계속하려면 권한이 필요합니다.`와 **확인**, **취소**만 있습니다. 승인 대상이 불분명합니다.

<!-- figure: conversation-approval -->

## 문제가 생겼을 때

오류는 해당 문답의 결과 자리에 표시하고 나머지 대화는 유지하세요. 문구는 [오류](writing.md#errors)를 참고하세요.

| 일어난 일 | 표시하는 자리 | 할 수 있는 일 |
| --- | --- | --- |
| 메시지를 보내지 못함 | 남아 있는 말풍선 아래. `alert` 색의 `보내지 못함`과 아이콘 | 다시 보내거나 고치기 |
| 1초쯤 지나도 아직 보내는 중 | 말풍선 아래. `muted` 색의 `보내는 중…` | 없음 |
| 답변이 시작되지 않음 | 답변이 올 자리. 짧은 이름을 쓰고 이어서 아는 내용을 한 문장으로 | 다시 묻기 |
| 답변이 도중에 끊김 | 이미 온 부분은 남기고 그 아래. `답변이 여기에서 멈췄습니다. 연결이 끊어졌습니다.` | 이어서 받거나 다시 묻기 |
| 사용자가 중지함 | 같은 자리. `muted` 색의 `중지됨`. 오류가 아니므로 빨간색을 쓰지 않음 | 다시 묻거나 그냥 이어서 쓰기 |
| 기기가 오프라인임 | 입력란 위에 한 줄로, 한 번만. 글은 계속 쓸 수 있음 | 없음. 대기 중인 메시지에는 그렇다고 표시하고, 연결되면 보냄 |
| 할 수 없거나 해서는 안 되는 일임 | 답변 안에 분명하게 | [다르게 물어보기](https://developer.apple.com/design/human-interface-guidelines/generative-ai#Outputs). 예를 함께 보여 줌 |

- **다시 시도하면 같은 문답이 이어집니다.** 대화에 같은 질문을 한 번 더 넣지 않습니다. 결제처럼 이미 성공한 일을 두 번 하는 일도 없어야 합니다.
- **절반만 끝났다면 어디까지 했는지 알려 주세요.** `파일 3개 중 2개를 옮겼습니다.`
- **끊긴 대화는 [멈춘 곳에서 이어집니다](https://www.nngroup.com/articles/chat-ux/).** 처음부터 다시 설명하게 하지 마세요.

## 새 메시지와 스크롤

처음으로 해당하는 행을 따르세요. 이 표는 [레이아웃의 두 규칙](layout.md#scroll)을 대화에 적용한 것입니다.

| 상황 | 대화 화면의 동작 |
| --- | --- |
| 사용자가 메시지를 보냄 | 어디를 보고 있었든 끝으로 갑니다. 답변을 보고 싶어 하기 때문입니다 |
| 끝을 보고 있고 답변이 늘어남 | 답변의 첫 줄이 위쪽 끝에 닿을 때까지 따라갑니다. 그다음에는 멈추고, 글은 화면 아래쪽 밖에서 계속 이어집니다 |
| 끝을 보고 있고 다른 사람의 메시지가 옴 | 입력란 위에 나타납니다. 화면보다 길면 첫 줄이 위쪽 끝에서 멈춥니다 |
| 조금이라도 스크롤해 끝을 벗어나 있음 | 무엇이 오든 아무것도 움직이지 않습니다 |
| 그림이나 이전 메시지를 불러와 위쪽의 높이가 달라짐 | 읽고 있던 줄이 제자리에 있습니다 |
| 입력란 자리에 있던 카드가 닫힘 | 읽고 있던 줄이 카드와 함께 한 번의 움직임으로 내려갑니다. 카드로 돌아가는 줄처럼 그 자리에 올 것은 카드가 사라진 뒤에 나타납니다 |
| 나중에 다시 돌아옴 | 아직 보지 않은 첫 메시지에서 열립니다. 없으면 보던 곳에서 열립니다 |

- **사용자의 손이 언제나 먼저입니다.** 사용자가 스크롤하는 순간 따라가기를 멈춥니다. 직접 끝으로 돌아오거나 메시지를 보내면 다시 따라갑니다.
- **끝으로 돌아가는 버튼을 두세요.** 끝이 보이지 않으면 화살표가 든 둥근 버튼을 입력란 위, 열의 가운데에 띄웁니다. 새로 온 것이 있으면 색만 바꾸지 말고 말이나 개수로 알려 줍니다. 누르면 새로 온 첫 줄로 가고, 그 줄을 지나치지 않습니다. 새로 온 것이 없으면 끝으로 갑니다.
- **위쪽에서도 글이 페이드로 사라집니다.** 제목 아래에서 [선 없이](layout.md#scroll) 흐려지므로 화면 끝을 대화의 처음으로 착각하지 않습니다.
- **마지막 줄이 입력란에 가려지면 안 됩니다.** 대화의 끝에는 입력란, 카드, 키보드가 차지하는 만큼 여백이 있고, 이 여백은 그 높이에 따라 바뀝니다.

## 플랫폼별 고려 사항

[예제 `conversation.html`](../DESIGN.md#samples)에서 글이 놓인 열, 답변, 입력란과 카드를 모든 상태로 보고, 그 옆의 대화 목록도 볼 수 있습니다.

- **SwiftUI, 스크롤.** [`defaultScrollAnchor(_:for:)`](https://developer.apple.com/documentation/swiftui/view/defaultscrollanchor(_:for:))는 처음 열리는 위치와 크기가 바뀔 때의 동작을 따로 정합니다. 모두 `.bottom` 하나로 정하면 답변이 늘어나는 동안에도 끝에 붙어 있어 위 표의 규칙과 어긋납니다. [`ScrollPosition`](https://developer.apple.com/documentation/swiftui/scrollposition)은 특정 메시지나 끝으로 이동하고, [사용자가 직접 스크롤했는지](https://developer.apple.com/documentation/swiftui/scrollposition/ispositionedbyuser)도 알려 줍니다. [`onScrollGeometryChange`](https://developer.apple.com/documentation/swiftui/view/onscrollgeometrychange(for:of:action:))로는 끝이 화면을 벗어났는지 알 수 있습니다. 계속 실행되므로 숫자가 아니라 참, 거짓을 반환하게 하세요.
- **SwiftUI, 입력란.** [`axis: .vertical`을 준 `TextField`](https://developer.apple.com/documentation/swiftui/textfield/init(_:text:axis:))에 [`lineLimit`](https://developer.apple.com/documentation/swiftui/view/linelimit(_:)) 범위를 정하면 그만큼 늘어난 뒤 스크롤됩니다. 범위의 위쪽 끝은 숫자로 적어 두지 마세요. 키보드 위에 남은 높이와 현재 글자 크기의 행간으로 계산하고, 둘 중 하나가 바뀌면 다시 계산합니다. 시스템의 하단 툴바에 입력란을 넣을 수 있다면 [그것을 쓰세요](shape-and-depth.md#at-the-bottom-of-the-screen). 아니라면 [`safeAreaBar`](https://developer.apple.com/documentation/swiftui/view/safeareabar(edge:alignment:spacing:content:)-9hwgb)에 넣으세요. 대화 끝의 여백과 페이드가 함께 생깁니다. 아이콘은 [교체 효과](https://developer.apple.com/documentation/swiftui/contenttransition/symboleffect(_:options:))로 바꿉니다.
- **iPhone과 iPad.** 대화를 아래로 끌어 [키보드를 내릴](https://developer.apple.com/documentation/swiftui/scrolldismisseskeyboardmode/interactively) 수 있게 하세요. [햅틱](motion.md#let-people-feel-it)은 메시지를 보낼 때, 질문이 왔을 때, 오래 걸린 작업이 끝났을 때 씁니다. 글이 들어오는 동안에는 쓰지 않습니다.
- **넓은 창.** 다른 대화는 [사이드바에](desktop.md#the-sidebar) 최신순으로, 시간별로 묶어 둡니다. 답변이 늘어나는 중에도 다른 대화로 갈 수 있습니다. 작업은 계속되고, 대화마다 쓰던 글과 스크롤 위치가 남습니다. 답이 필요한 대화는 목록의 행에 표시합니다. 좁은 창에서는 목록이 [한 단계 뒤의 화면](structure.md)입니다.
- **Mac.** 대화를 열면 입력란에 초점이 있어 바로 글을 쓸 수 있습니다. 글쓰기, 보내기, 중지, 카드에 답하기, 입력란으로 돌아가기까지 모두 키보드로 할 수 있어야 합니다.
- **웹.** `.bar` 안의 `form.write.chat`이 입력란이고 `main.read`가 대화입니다. 질문과 그 답변마다 `section`을 하나씩 둡니다. [스크롤 고정(scroll anchoring)](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overflow-anchor)을 지원하는 브라우저는 읽고 있던 줄을 스스로 유지하지만 오래된 브라우저는 그러지 못합니다. 이전 메시지를 불러오는 [스크롤 위치 0](https://drafts.csswg.org/css-scroll-anchoring/)에서는 어떤 브라우저도 유지하지 못하므로 그때는 직접 유지하세요.
- **보조 기술.** 대화는 [로그](accessibility.md#say-what-changed)입니다. 새 메시지는 끝에 추가될 때 읽어 주고, 초점은 입력란에 남습니다. 답변이 늘어나는 동안에는 [`aria-busy`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-busy)로 표시해, 화면 읽기 프로그램이 기다렸다가 한 번에 읽을 수 있게 합니다. 모든 화면 읽기 프로그램이 기다려야 하는 것은 아니므로 직접 시험하세요. Apple 플랫폼에서는 답변이 끝났을 때 한 번만 [음성으로 알립니다](accessibility.md#say-what-changed). 단계마다 알리지 말고 작업이 시작됐을 때, 답할 질문이 있을 때, 작업이 끝났을 때 알리세요. 초점이 있던 입력란 자리에 카드가 나타나면 초점을 답이 아니라 카드의 제목으로 옮깁니다. 그래야 승인하기 전에 무엇을 묻는지 들을 수 있습니다.

## 사양

| 부분 | 글자 | 색 |
| --- | --- | --- |
| 질문과 답변 | 읽기 화면은 `read`, 그 밖에는 `body` | `text` |
| 말풍선 | 위와 같음 | `component-message-bubble`, 모서리 `sm`. 안쪽 여백은 양옆 `inset-field`, 위아래 {{space.3}} |
| 입력란 | 아래 참고 | `floating` |
| 작업 내용을 알리는 줄 | `label` | `muted` |
| 말한 사람의 이름 | `caption`, 강조 | `text` |
| 시간, 카드에서 요청한 쪽 | `caption` | `pale`, `muted` |
| 답변 아래의 아이콘 | 그림은 `symbol`, 누르는 영역은 `control` | `muted` |
| 입력란의 글 | `label` | `text`, 안내 문구는 `muted` |
| 보내기 | 완전히 둥근 모양. 입력란 안에서는 `small`, 누르는 영역은 `control` | `action`. 비활성화되면 `fill`과 `disabled` |
| 보내기 자리의 중지 | 같은 버튼에 아이콘만 다름 | 보내기와 같음 |
| 입력란 자리의 카드 | [모서리와 바깥 여백](shape-and-depth.md#at-the-bottom-of-the-screen), 안쪽 여백 `inset-edge` | `floating` |

## 확인하기

실제 대화로 확인하세요. 한 단어짜리 질문, 열 줄짜리 질문, 한 줄짜리 답변, 세 화면 분량의 답변, 표와 파일을 포함하세요.

- 화면을 흐리게 해도 문답이 몇 번 오갔는지 셀 수 있고, 양쪽이 구분되나요?
- 첫 메시지를 보내기 전에 무엇을 도울 수 있는지, 어디에서 틀릴 수 있는지, 어떻게 시작하는지 알 수 있나요?
- 말풍선을 가려 보세요. 답변이 문서의 한 페이지처럼 읽히나요?
- 넓은 창에서 말풍선, 글, 입력란이 같은 두 선에 맞나요?
- 답변이 나오는 동안 위로 스크롤해 보세요. 읽고 있던 줄이 1픽셀도 움직이지 않나요? 녹화해서 [장면을 하나씩 확인하세요](motion.md#watch-it-move).
- 긴 답변을 요청하고 아무것도 건드리지 마세요. 첫 줄을 편하게 읽을 수 있나요?
- 보내기를 빠르게 두 번 탭해 보세요. 그래도 답변이 오나요?
- 글자를 가장 크게 하고 키보드를 연 채 열 줄을 써 보세요. 답하려는 메시지가 아직 보이나요?
- 한글을 쓰다가 Return으로 끝내 보세요. 한 번만, 마지막 글자까지 온전하게 전송되나요?
- 글을 쓰는 도중에 카드가 나타나게 해 보세요. 아무것도 승인되지 않고, 나중에 쓰던 글이 돌아오나요?
- 카드에서 가장 큰 줄만 읽어 보세요. 승인하면 무슨 일이 일어나는지 알 수 있나요?
- 카드에 답하고 장면을 하나씩 보세요. 두 글이 겹치는 순간이 없고, 카드 위의 줄이 제자리에 있나요?
- 답변이 오기 전, 오는 중, 온 뒤에 각각 연결을 끊어 보세요. 글이 모두 남아 있고, 경우마다 다르게 알려 주나요?
- 오래 걸리는 작업 중에 화면을 떠났다가 돌아와 보세요. 무슨 일이 있었는지 바로 알 수 있나요?
- 화면 읽기 프로그램으로 들어 보세요. 메시지마다 누가 말했는지 알 수 있고, 늘어나는 답변을 한 번만 읽어 주나요?

## 관련 문서

스크롤과 간격은 [레이아웃](layout.md#scroll), 승인은 [컨트롤](controls.md#buttons), 화면 가장자리의 입력란과 카드는 [형태와 깊이](shape-and-depth.md#at-the-bottom-of-the-screen)에 있습니다. 오류 문구는 [글쓰기](writing.md#errors), 움직이는 것은 [모션](motion.md), 음성 안내는 [접근성](accessibility.md#say-what-changed)에 있습니다. Apple: [생성형 AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai), [진행 표시기](https://developer.apple.com/design/human-interface-guidelines/progress-indicators), [피드백](https://developer.apple.com/design/human-interface-guidelines/feedback). NN/g: [사이트의 AI 챗봇](https://www.nngroup.com/articles/ai-chatbots-design-guidelines/), [고객 상담 채팅](https://www.nngroup.com/articles/chat-ux/).
