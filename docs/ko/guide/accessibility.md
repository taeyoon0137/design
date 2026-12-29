# 접근성

접근성이 좋은 화면에서는 사용자가 평소 설정을 유지하면서 시각, 청각, 키보드, 터치, 음성으로 같은 작업을 할 수 있습니다.

[계획](planning.md)을 세울 때는 글자를 키우거나 화면 읽기 프로그램을 쓰거나 마우스 없이 작업하는 경우도 고려하세요. 규칙마다 출처를 표시합니다.

## 모범 사례

**사용자 설정을 따르세요.** [글자 키우기, 대비 높이기, 동작 줄이기](https://developer.apple.com/design/human-interface-guidelines/accessibility)를 지원하세요. 대비를 높이면 위계에 따라 각 역할의 고대비 글자색을 쓰세요.

**기본 컨트롤을 쓰세요.** `button`, `input`, `dialog`, SwiftUI의 `Toggle`은 [의미와 동작을 기본으로 제공합니다](https://www.w3.org/TR/using-aria/#rule1). 겉모양만 따라 그리면 둘 다 빠집니다.

**여러 단서로 정보를 전달하세요.** [색](https://developer.apple.com/design/human-interface-guidelines/accessibility#Vision)이나 [소리](https://developer.apple.com/design/human-interface-guidelines/accessibility#Hearing)로 알릴 때는 글도 함께 쓰세요. 공간이 좁아 작은 색 표시만 쓸 수 있다면 [색상 없이 구별](https://developer.apple.com/documentation/swiftui/environmentvalues/accessibilitydifferentiatewithoutcolor) 설정을 켰을 때 상태마다 모양을 다르게 하세요. 웹에서는 제품 안에 이 설정을 제공하세요.

**모든 작업을 키보드로 지원하세요.** [키보드만으로](https://developer.apple.com/design/human-interface-guidelines/accessibility#Speech) 모든 컨트롤에 접근하고 조작할 수 있어야 합니다.

**사용자가 둔 초점을 유지하세요.** [사용자 조작 없이 초점을 옮기면](https://developer.apple.com/design/human-interface-guidelines/focus-and-selection#Best-practices) 활성 컨트롤을 다시 찾아야 합니다.

## 모든 정보를 말이나 구조로 나타내기

계획에 포함된 필수 정보마다 현재 전달 방식을 확인하고 마지막 열의 대안을 추가하세요.

| 눈으로 아는 방법 | 더할 것 |
| --- | --- |
| 오류를 나타내는 빨간색 같은 색 | [단어, 아이콘이나 모양](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) |
| 제목 아래라는 위치 | [실제 제목 요소](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)나 이름이 있는 묶음 |
| 축 위의 위치 | 이름에 시작, 끝, 누구의 것인지를 [말로 적기](https://developer.apple.com/design/human-interface-guidelines/voiceover#Navigation). "민아, 10시부터 11시 30분까지" |
| 차트나 막대 | [무엇을 보여 주는지 짧게 쓴 설명](https://developer.apple.com/design/human-interface-guidelines/voiceover#Descriptions)과 숫자 |
| 행과 열 | [머리 칸이 있는 실제 표](https://www.w3.org/WAI/tutorials/tables/) |
| 취소선, 흐린 표시, 더 옅은 회색 | [단어](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html). "결제함", "종료" |
| 다른 곳에 새로 나타나는 것 | [음성 안내](#say-what-changed) |
| 소리 | [눈에 보이는 표시](https://developer.apple.com/design/human-interface-guidelines/accessibility#Hearing). 기기에 햅틱이 있으면 햅틱도 |

> **예산 막대.** 회색으로 보면 빨간 경고색이 사라져 막대 길이만 남습니다. 누구나 초과 금액을 알 수 있도록 “40달러 초과”를 함께 표시하세요.

영상에는 [자막](https://www.w3.org/WAI/WCAG22/Understanding/captions-prerecorded.html)을, 녹음에는 [녹취록](https://developer.apple.com/design/human-interface-guidelines/accessibility#Hearing)을 넣으세요. 저절로 재생된다면 [그 자리에서 바로 멈출 수 있게](https://developer.apple.com/design/human-interface-guidelines/accessibility#Cognitive) 하세요.

<!-- figure: accessibility-carrier -->

## 포인터 없이 쓰기

1. **마우스를 치우고 계획에 있는 일을 하나씩 해 보세요.** Mac에서는 [전체 키보드 접근](https://developer.apple.com/design/human-interface-guidelines/keyboards#Best-practices)을 켭니다.
2. **초점 순서를 확인하세요.** [내용을 이해할 수 있는 순서](https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html)로 초점을 옮기세요. 순서가 어긋나면 [양수 `tabindex`를 쓰지 말고](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/) 코드 순서를 고치세요. 시트가 열리면 [초점을 시트 안에 유지](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)하고 아래 콘텐츠의 조작을 막으세요. 시트 없이 [블러로 가린 콘텐츠](shape-and-depth.md#blur)도 키보드와 화면 읽기 프로그램에서 제외하세요. 웹에서는 [`inert`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inert)를 쓰세요.
3. **초점 표시를 확인하세요.** 초점은 [항상 보여야 하며](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/) [바에 완전히 가려지면 안 됩니다](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html). Apple 앱에서는 입력란의 초점 테두리나 행 강조처럼 [시스템 효과](https://developer.apple.com/design/human-interface-guidelines/focus-and-selection#Best-practices)를 쓰세요. 웹에서는 [상태](controls.md#states)를 참고하세요.
4. **몇 번 눌러야 하는지 세어 보세요.** Tab 키는 컨트롤 사이를 옮겨 다니고, 화살표 키는 메뉴, 탭, 라디오 버튼 같은 [컨트롤 안에서](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/) 움직입니다. 웹에서는 [반복되는 부분을 건너뛰는 방법](https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks.html)을 마련하세요.
5. **포인터 올리기, 길게 누르기, 끌기, 쓸어 넘기기가 필요한 것을 써 보세요.** 모두 버튼, 메뉴나 키 같은 [다른 방법](https://developer.apple.com/design/human-interface-guidelines/accessibility#Mobility)이 있어야 합니다. 포인터를 올릴 때 보이는 것은 [초점이 갔을 때도 보여야](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html) 합니다. WCAG에 따르면 끌기에는 **위로 이동**처럼 [한 번씩 눌러서 하는 방법](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html)도 있어야 합니다.
6. **시스템이 쓰는 키는 건드리지 마세요.** [표준 단축키에 다른 뜻을 붙이지](https://developer.apple.com/design/human-interface-guidelines/keyboards#Best-practices) 마세요. 글자 하나로 된 단축키는 해당 부분에 초점이 있을 때만 작동하게 하거나, 사용자가 끄거나 바꿀 수 있게 하세요. 그러지 않으면 음성 입력 중에 [잘못 실행될 수 있습니다](https://www.w3.org/WAI/WCAG22/Understanding/character-key-shortcuts.html).

### 초점이 갈 곳

| 일어난 일 | 초점이 갈 곳 |
| --- | --- |
| 입력할 것이 있는 시트가 열림 | [첫 입력란](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/). 닫기 버튼에는 절대로 초점을 두지 않습니다. 닫기 버튼에 초점 테두리가 보이면 다음에 할 일이 닫기라는 뜻이 됩니다. |
| 목록, 표나 긴 글이 있는 시트가 열림 | [시트의 제목이나 첫 문장](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/). 초점 테두리는 표시하지 않습니다. 시트 이름이 먼저 들리고, Tab 키를 누르면 첫 컨트롤로 갑니다 |
| 삭제하기 전에 묻는 대화상자가 열림 | [지금 상태를 그대로 두는 버튼](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) |
| 위의 시트나 대화상자가 닫힘 | [그 시트나 대화상자를 연 요소](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/). 그 요소가 사라졌으면 다음으로 쓸모 있는 곳 |
| 행이 삭제됨 | [다음 행](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/) |
| 새 내용이 저절로 들어옴 | [옮기지 않습니다](https://www.w3.org/WAI/ARIA/apg/patterns/alert/). [음성 안내](#say-what-changed)로 알립니다 |
| 초점이 있던 입력란 자리에 카드가 나타남 | [카드의 제목](conversation.md#platform-considerations). 답 버튼에는 절대로 초점을 두지 않습니다. |

## 귀로 듣는 이름 짓기

화면 읽기 프로그램은 [“음소거, 버튼, 눌림”](https://www.w3.org/WAI/ARIA/apg/patterns/button/)처럼 이름, 역할, 상태를 읽습니다. 이름만 작성하세요.

- **[생김새가 아니라 하는 일로 이름을 지으세요](https://www.w3.org/WAI/tutorials/images/functional/).** "휴지통"이 아니라 "준에게 보낸 메시지 삭제"입니다.
- **[컨트롤마다 다른 이름을 붙이세요](https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/).** “더 보기”가 여섯 번 반복되면 구분하기 어렵습니다. “2027년 예산 더 보기”처럼 대상을 앞에 쓰세요. 버튼에 글자가 보이면 그 글자로 시작하세요.
- **[역할은 생략하세요](https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/).** 이름이 “음소거 버튼”이면 화면 읽기 프로그램은 “음소거 버튼, 버튼”으로 읽습니다.
- **눈에 보이는 말로 시작하세요.** "보내기 눌러"라고 말하는 사람에게는 이름에 [바로 그 말이 있어야](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html) 합니다.
- **이름과 상태 가운데 하나만 바꾸세요.** 켜진 **음소거** 버튼의 이름은 계속 "음소거"입니다. **음소거**에서 **음소거 해제**로 이름이 바뀌는 버튼에는 켜짐과 꺼짐이 없습니다. W3C가 [요구하는 방식](https://www.w3.org/WAI/ARIA/apg/patterns/button/)입니다.
- **[관련 내용을 묶으세요](https://developer.apple.com/design/human-interface-guidelines/voiceover#Navigation).** 그림마다 설명을 함께 읽고 다음 그림으로 넘어가게 하세요.
- **[장식은 숨기세요](https://developer.apple.com/design/human-interface-guidelines/voiceover#Descriptions).** [같은 뜻의 말 옆에 있는](https://www.w3.org/WAI/tutorials/images/decorative/) 아이콘은 새로 알려 주는 것이 없습니다. 아이콘만 있으면 이름이 필요합니다.
- **[사진 설명](https://developer.apple.com/design/human-interface-guidelines/voiceover#Descriptions)에는 주변 글에 없는 내용만 쓰세요.**
- **[페이지의 언어를 지정하세요](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page.html).** 그래야 발음이 맞습니다. 이름도 모두 번역하세요.

**[제목으로 화면을 탐색할 수 있게 하세요](https://developer.apple.com/design/human-interface-guidelines/voiceover#Navigation).** 제목 사이를 이동할 수 있도록 화면에 고유한 제목을 붙이고 구역마다 내용을 정확히 나타내는 제목을 쓰세요. 웹에서는 [제목 단계를 건너뛰지 마세요](https://www.w3.org/WAI/tutorials/page-structure/headings/). 계획에서 [화면에 보이는 제목을 생략](hierarchy.md#let-each-title-do-a-job)해도 묶음의 접근성 이름으로는 남기세요.

## 바뀐 것 알리기

변경 사항은 [알림](controls.md#feedback)이나 콘텐츠에 직접 표시하세요. 사용자가 초점 위치에서 직접 바꾼 경우를 제외하고 [눈에 보이는 변화를 모두 음성으로 알리세요](https://developer.apple.com/design/human-interface-guidelines/voiceover#Navigation).

| 바뀐 것 | 웹 | Apple 플랫폼 |
| --- | --- | --- |
| 방금 눌렀고 아직 초점이 있는 요소 | [요소의 상태나 이름](https://www.w3.org/WAI/ARIA/apg/patterns/button/) | 웹과 같음 |
| 다른 곳에 나온 결과: 저장됨, 검색 결과 12개, 보관함으로 이동 | [`role="status"`](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) | [음성 안내](https://developer.apple.com/documentation/accessibility/accessibilitynotification/announcement) |
| 실패해서 사용자가 조치해야 하는 일 | [`role="alert"`](https://www.w3.org/WAI/ARIA/apg/patterns/alert/) | 음성 안내 |
| 오래 걸리는 작업 | [`role="status"`](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) | 음성 안내 |
| [대화](conversation.md#platform-considerations)나 기록 | [`role="log"`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/log_role). 대화가 `main` 요소라면 페이지의 주요 영역으로 남도록 `aria-live="polite"`를 대신 씁니다 | 음성 안내 |

- **[급한 일일 때만 말을 끊으세요](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions).** 나머지는 화면 읽기 프로그램이 말을 마칠 때까지 기다립니다.
- **음성 안내 영역은 [글을 넣기 전에 만드세요](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions).** 영역과 글을 동시에 추가하면 많은 화면 읽기 프로그램이 안내를 건너뜁니다.
- **시간을 넉넉히 주세요.** 저절로 사라지는 알림보다 [사용자가 직접 닫는 알림](https://developer.apple.com/design/human-interface-guidelines/accessibility#Cognitive)이 낫습니다. 답이 필요한 알림은 언제나 남겨 두세요. Apple 앱에서는 [VoiceOver가 켜져 있는지](https://developer.apple.com/documentation/swiftui/environmentvalues/accessibilityvoiceoverenabled) 확인하세요. 켜져 있으면 알림이 모두 남고, 스크롤해도 바가 숨지 않으며, 카메라가 필요한 단계를 버튼으로도 할 수 있어야 합니다. 웹사이트에서는 확인할 수 없으니 켜져 있다고 보고 디자인하세요.
- **잦은 변경은 모아서 알리세요.** 몇 초 사이에 숫자가 여러 번 올라가면 다른 안내가 묻히지 않도록 몇 초 간격으로 최신 값만 읽으세요.

## 화면 모양을 바꿀 수 있게 하기

| 사용자가 원하는 것 | 바뀌는 모습 |
| --- | --- |
| **글자 키우기** | 글자가 [200%까지 커져도 빠지는 내용이 없습니다](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html). 앱에서는 [적어도 그만큼](https://developer.apple.com/design/human-interface-guidelines/accessibility#Vision) 커집니다. [되도록 글을 자르지 말고, 나란히 있던 것은 위아래로 쌓고, 뜻이 있는 아이콘도 함께 키우세요](https://developer.apple.com/design/human-interface-guidelines/typography#Supporting-Dynamic-Type) |
| **화면 확대나 좁은 창** | 너비가 320 CSS px일 때 [한 방향으로만 스크롤합니다](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html). 표, 지도, 시간 축은 자기 영역 안에서 가로로 스크롤해도 됩니다 |
| **대비 높이기** | 글자와 아이콘이 [더 뚜렷해집니다](https://developer.apple.com/design/human-interface-guidelines/accessibility#Vision). 글자와 아이콘, 가장자리에는 [역할](web-files.md#the-grays)을 쓰세요. 버튼, 입력란, 묶음에는 `control` 색으로 1 px 테두리가 생깁니다 |
| **직접 정한 색**, Windows의 강제 색상 | [그림자와 페이지에서 정한 색이 사라집니다](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/forced-colors). 선택했는지, 켜져 있는지, 입력란인지는 그래도 테두리나 체크 표시, 단어로 드러나야 합니다 |
| **투명도 줄이기** | [반투명한 레이어](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-transparency)가 불투명해집니다. 웹 파일에서는 바와 [고정된 열](layout.md#scroll)의 가장자리가 여기에 해당합니다 |
| **동작 줄이기** | [모션](motion.md#reduced-motion)을 보세요 |

**[손쉬운 사용의 가장 큰 글자 크기](https://developer.apple.com/design/human-interface-guidelines/typography#Supporting-Dynamic-Type)에서 확인하세요.** 일반 설정의 최대 크기와 비교해 읽을 수 있는 필수 내용이 줄어들면 안 됩니다.

**대비 기준값은 [색](color.md#contrast)을 참고하세요.** [라이트와 다크 모드 모두에서](https://developer.apple.com/design/human-interface-guidelines/accessibility#Vision) 확인하세요.

<!-- figure: accessibility-large-text -->

## 따라가기 쉽게 하기

- **[이미 아는 제스처를 쓰세요](https://developer.apple.com/design/human-interface-guidelines/accessibility#Cognitive).** 자주 하는 일에는 가장 단순한 제스처를 쓰세요.
- **중요한 것에는 시간 제한을 두지 마세요.** 끝낼 수밖에 없는 세션이나 예약이라면 [미리 알리고 시간을 늘릴 수 있게](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html) 하세요. 경매처럼 시간 자체가 핵심일 때는 예외입니다.
- **다른 내용 옆에서 저절로 5초 넘게 움직이는 것은 [멈출 수 있게](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) 하세요.**
- **어떤 것도 [1초에 세 번 넘게 번쩍이지](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html) 않게 하세요.**

## 플랫폼별 고려 사항

**iOS와 iPadOS.** [Dynamic Type](https://developer.apple.com/design/human-interface-guidelines/typography#Supporting-Dynamic-Type)이 작동하도록 텍스트 스타일을 쓰세요. 손쉬운 사용 크기에서는 [`ViewThatFits`](https://developer.apple.com/documentation/swiftui/viewthatfits)나 [`dynamicTypeSize.isAccessibilitySize`](https://developer.apple.com/documentation/swiftui/dynamictypesize/isaccessibilitysize)로 나란히 둔 것을 위아래로 쌓으세요. 쓸어 넘겨서 하는 동작에는 [`.accessibilityAction`](https://developer.apple.com/documentation/swiftui/view/accessibilityaction(named:_:))으로 다른 방법을 마련하세요. 바를 키울 수 없으면 [항목을 길게 눌러 크게 볼 수 있게](typography.md#best-practices) 하세요. VoiceOver, 음성 명령, 스위치 제어로 [확인하세요](https://developer.apple.com/design/human-interface-guidelines/accessibility#Mobility).

**macOS.** [전체 키보드 접근](https://developer.apple.com/design/human-interface-guidelines/keyboards#Best-practices)과 VoiceOver로 확인하세요. 메뉴 막대에서는 [모든 명령](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos)을 쓸 수 있어야 합니다. 자세한 내용은 [구조](structure.md#in-a-desktop-app)에 있습니다.

**웹.** 글자를 [200%까지 키울 수 있어야](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html) 하므로 텍스트 역할에 정해진 `rem` 크기를 쓰고, 확대를 절대로 막지 마세요. 누를 수 있는 요소는 [`button`이나 `a`](https://www.w3.org/TR/using-aria/#rule1)로 만드세요.

| 할 일 | 웹 | SwiftUI |
| --- | --- | --- |
| 이름 붙이기 | [눈에 보이는 글](https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/), 없으면 `aria-label` | `Label`, `.accessibilityLabel` |
| 입력란에 이름과 설명 연결하기 | `label`, 도움말은 `aria-describedby`, 오류는 `aria-errormessage` | `TextField`의 제목, `.accessibilityHint` |
| 제목으로 표시하기 | `h1`~`h3` | `.accessibilityAddTraits(.isHeader)` |
| 켜짐과 꺼짐 알리기 | `aria-pressed`, `role="switch"` | `Toggle`, `.isToggle` |
| 선택되었거나 열려 있음을 알리기 | `aria-pressed`, `aria-selected`, `aria-current` | `.isSelected` |
| 초점이 한 번만 멈추게 하기 | 행에 `button`이나 `a`를 하나만 두고, 다른 버튼은 그 옆에 두기 | `.accessibilityElement(children: .combine)` |
| 반복되는 것 숨기기 | `aria-hidden="true"` | `.accessibilityHidden(true)` |
| 음성으로 안내하기 | `role="status"`, `role="alert"` | `AccessibilityNotification.Announcement` |
| 설정 읽기 | `prefers-contrast`, `prefers-reduced-motion`, `prefers-reduced-transparency`, `forced-colors` | `colorSchemeContrast`, `accessibilityReduceMotion`, `accessibilityReduceTransparency` |

## 사양

[WCAG 2.2](https://www.w3.org/TR/WCAG22/) AA 수준을 기준으로 확인하세요. WCAG의 수치는 요구 사항이고 Apple 플랫폼의 수치는 [권장 사항](https://developer.apple.com/design/human-interface-guidelines/accessibility)입니다. 각 수치는 아래 장에 있습니다.

| 항목 | 근거 | 수치가 있는 곳 |
| --- | --- | --- |
| 글자, 꼭 필요한 아이콘과 테두리, 초점 테두리의 대비 | WCAG | [색](color.md#contrast) |
| 누를 수 있는 영역 | 웹은 WCAG, 그 밖에는 Apple의 기본값 | [레이아웃](layout.md#platform-considerations) |
| 글자를 200%까지 키우기 | WCAG와 Apple | [이 장](#let-people-change-the-look) |
| 가로로 스크롤하지 않아도 되는 가장 좁은 너비 | WCAG | [레이아웃](layout.md#platform-considerations) |

## 확인하기

화면만 보고 판단하기 어려우므로 직접 조작해 확인하세요.

- 키보드만으로 모든 일을 끝낼 수 있고, 단계마다 초점이 보이나요?
- 눈을 감고 화면 읽기 프로그램을 켰을 때 지금 어디에 있는지, 초점이 간 요소가 무엇을 하는지, 하려던 일이 되었는지 알 수 있나요? 블러로 일부러 가린 내용은 소리로도 들리지 않나요?
- 회색으로 봐도 모든 상태와 오류를 구분할 수 있나요?
- 가장 작은 화면에서 글자를 가장 크게 해도 필요한 정보가 모두 온전히 보이나요?
- 대비를 높이거나 동작을 줄여도 빠지는 것이 없나요?
- 닫거나 삭제한 뒤 다음 작업을 이어 갈 곳에 초점이 있나요?
- 끌기, 쓸어 넘기기, 포인터 올리기가 필요한 일에 모두 다른 방법이 있나요?

웹의 `check.mjs`는 누락된 이름, 부족한 대비, 작은 누르기 영역, 가로 스크롤을 감지합니다. 이름의 의미는 직접 확인하세요.

## 관련 문서

[화면 설계](planning.md), [위계](hierarchy.md), [컨트롤](controls.md), [아이콘](icons.md), [모션](motion.md), 오류 메시지는 [글쓰기](writing.md). Apple: [손쉬운 사용](https://developer.apple.com/design/human-interface-guidelines/accessibility), [VoiceOver](https://developer.apple.com/design/human-interface-guidelines/voiceover). W3C: [ARIA 패턴](https://www.w3.org/WAI/ARIA/apg/patterns/).
