# 기기

기기마다 사람들이 앱을 어떻게 열고, 기기를 어떻게 들고 쓰고, 무엇에 방해받고, 어떻게 떠났다가 돌아오는지 계획하세요.

Mac을 쓰는 사람은 대개 [앱을 둘 이상 켜 두고 창을 오가며 일합니다](https://developer.apple.com/design/human-interface-guidelines/multitasking#macOS). iPhone을 쓰는 사람은 [앱을 자주 바꿔 가며 쓰기를 좋아합니다](https://developer.apple.com/design/human-interface-guidelines/designing-for-ios).

여기에 있는 규칙은 링크한 문서에서 가져온 것입니다. 이 지침이 스스로 정한 것에는 *이 지침에서 정한 규칙*이라고 적었습니다. 창, 탭, 화면에 무엇을 담는지는 [구조](structure.md)에서 설명합니다.

## 모범 사례

**누른 것을 여세요.** [위젯](https://developer.apple.com/design/human-interface-guidelines/widgets#Adding-interactivity)과 [실시간 현황](https://developer.apple.com/design/human-interface-guidelines/live-activities#Offering-interactivity)을 누르면 앱에서 그 세부 내용이 바로 열려야 합니다. 그래야 다시 찾지 않아도 됩니다. [알림](https://developer.apple.com/design/human-interface-guidelines/notifications#Notification-actions)을 탭한 사람은 관련된 콘텐츠를 기대합니다.

**시스템에 마련된 자리가 있다면 앱을 열지 않고도 끝낼 수 있게 하세요.** [제어 항목](https://developer.apple.com/design/human-interface-guidelines/controls#Best-practices)은 앱을 열지 않고 할 때 가장 쓸모 있는 동작에 씁니다. 앱을 열기만 하는 [알림 버튼](https://developer.apple.com/design/human-interface-guidelines/notifications#Notification-actions)은 없는 편이 낫습니다.

**곧바로 실행하고, 있던 곳에서 이어 가게 하세요.** 사람들은 [1~2초 넘게](https://developer.apple.com/design/human-interface-guidelines/launching#Best-practices) 기다리고 싶어 하지 않을 때가 있습니다. 앱이 다시 시작되면 스크롤 위치, 창의 상태와 위치 같은 세부 사항을 되도록 많이 되살립니다.

**언제 떠나도 괜찮게 준비하세요.** 언제 다른 앱으로 옮겨 갈지 알 수 없으므로, 앱은 하던 일을 [항상 저장하고 되살릴 수 있어야](https://developer.apple.com/design/human-interface-guidelines/multitasking#Best-practices) 합니다. 주의를 기울여야 하는 것은 멈추고, 다운로드처럼 사람들이 시작한 일은 끝까지 마칩니다.

**숨겨질 수 있는 것에는 다른 길을 마련하세요.** [툴바](https://developer.apple.com/design/human-interface-guidelines/toolbars)는 사용자가 숨기거나 바꿀 수 있고, [메뉴 막대 추가 항목](https://developer.apple.com/design/human-interface-guidelines/the-menu-bar)은 시스템이 자주 숨깁니다. [컨텍스트 메뉴](https://developer.apple.com/design/human-interface-guidelines/context-menus)의 항목은 주 인터페이스에도 있어야 합니다. [끌어서 놓기](https://developer.apple.com/design/human-interface-guidelines/drag-and-drop)에도 다른 방법이 필요합니다.

**남이 볼 수 있는 곳에서는 사적인 내용을 숨기세요.** 알림에는 [사적인 내용을 넣지 않습니다](https://developer.apple.com/design/human-interface-guidelines/notifications#Best-practices). 알림이 도착할 때 무엇을 하고 있을지 알 수 없고, 다른 사람이 볼 수도 있기 때문입니다. [상시표시형 디스플레이](https://developer.apple.com/design/human-interface-guidelines/always-on#Best-practices)에서는 가리고, [앱 전환기에 쓰는 화면 이미지](https://developer.apple.com/documentation/uikit/preparing-your-ui-to-run-in-the-background#Prepare-your-UI-for-the-app-snapshot)에서는 찍히기 전에 뺍니다.

## 누르는 순간부터 시작하기

**경험은 누르는 순간 시작되고, 거기서부터 끊기지 않고 이어집니다.** 이 지침에서 정한 규칙입니다. 들어오는 길마다 누르기, 열리는 과정, 첫 화면을 하나의 경험으로 계획하세요.

홈 화면의 아이콘은 앱으로 들어오는 여러 길 가운데 하나일 뿐이고, 똑같이 눌러도 결과가 다를 수 있습니다.

| 기기 | 누르는 것 | 나타나는 것 |
| --- | --- | --- |
| iPhone, iPad | 아이콘, 위젯, 알림, 링크 | 떠날 때 모습 그대로인 앱 또는 [누른 내용](#best-practices). 앱을 새로 시작해야 하면 [실행 화면](onboarding.md#start-at-the-icon)이 먼저 나옵니다 |
| [Mac](#mac) | Dock이나 앱 목록의 아이콘, Spotlight의 검색 결과, 파일 | 지난번의 창, 이미 열려 있는 창 또는 그 문서 |
| [Apple Watch](#apple-watch) | 컴플리케이션이나 알림. 앱 자체보다 더 자주 누릅니다 | 거기에 보이던 내용 |
| [Apple Vision Pro](#apple-vision-pro) | 아이콘 | [다른 앱의 창 옆에](https://developer.apple.com/design/human-interface-guidelines/designing-for-visionos) 열리는 창. 위치는 [시스템이 정합니다](https://developer.apple.com/design/human-interface-guidelines/windows#visionOS) |
| [Apple TV](#apple-tv-and-carplay) | 리모컨으로 고른 아이콘 | [움직이지 않는](https://developer.apple.com/design/human-interface-guidelines/launching#tvOS) 실행 화면, 이어서 첫 화면 |

누른 뒤 첫 화면이 나올 때까지 무엇이 있는지는 [온보딩](onboarding.md#start-at-the-icon)에서 설명합니다. 누른 심벌을 첫 화면까지 이어 가는 방법도 거기에 있으며, 이 지침에서 정한 규칙입니다. 이 장을 쓰면서 읽은 문서에는 아이콘의 움직임을 앱에서 어떻게 이어 가야 하는지 나와 있지 않습니다.

## 레이아웃 전에 답할 질문

시스템과 기기는 처음부터 디자인의 일부입니다. 이 지침에서 정한 규칙입니다. 그러니 앱을 쓸 수 있는 기기마다 다음 질문에 답하세요.

| 순간 | 질문 |
| --- | --- |
| 들어오기 | 어떤 길로 들어오고, 길마다 무엇을 기대하게 하나요? 앱을 열지 않고 할 수 있는 일이 있나요? |
| 열기 | 콘텐츠를 불러오기 전에는 무엇이 보이나요? |
| 쓰기 | 기기를 어떻게 들고, 얼마나 떨어져서 보고, 무엇으로 가리키나요? 시스템이나 하드웨어가 차지하는 자리는 어디인가요? |
| 방해받기 | 무엇이 멈추고, 무엇이 계속되나요? |
| 떠나기 | 뒤로 가기, 닫기, 종료는 [여기에서 무엇을 끝내나요](structure.md#how-the-structures-differ)? 떠난 뒤에도 무엇이, 누구에게 보이나요? |
| 돌아오기 | 무엇이 그대로이고, 무엇이 새로운가요? |

## Mac

Mac은 주로 키보드와 포인팅 장치로 쓰고, [한자리에 머물며 흔히 책상 위에 놓고](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos) 몇 분에서 몇 시간까지 씁니다. 창 자체를 만드는 방법은 [데스크톱](desktop.md)에 있습니다. 터치 디스플레이가 있는 Mac에서는 짧은 동작에 터치를 쓰는 편입니다.

**들어오기와 열기**

- **들어오는 길이 많습니다.** Dock, 앱 목록, Spotlight, Siri, 최근 사용 항목, Finder [어디에서나 앱을 열 수 있습니다](https://support.apple.com/guide/mac-help/open-apps-mchlp1014/mac). [파일을 아이콘 위로 끌어다 놓거나](https://support.apple.com/guide/mac-help/open-apps-from-the-dock-mh35859/mac), [로그인할 때 열리게](https://support.apple.com/guide/mac-help/open-items-automatically-when-you-log-in-mh15189/mac) 할 수도 있습니다.
- **메뉴 막대 추가 항목을 둘지는 사용자가 정합니다.** 표시할지 말지 [직접 고릅니다](https://developer.apple.com/design/human-interface-guidelines/the-menu-bar). 누르면 메뉴가 열리고, 메뉴로 하기에는 복잡한 작업일 때만 팝오버를 씁니다.
- **창을 되살리세요.** 사람들이 떠날 때의 [상태와 위치](https://developer.apple.com/design/human-interface-guidelines/launching#Best-practices) 그대로여야 합니다. 기본 크기와 위치는 [처음 열 때만](https://developer.apple.com/documentation/swiftui/scene/defaultwindowplacement%28_:%29) 씁니다.

**쓰기**

- **컨트롤과 중요한 내용을 창 아래쪽에 두지 마세요.** 창의 아래쪽은 [화면 밖으로 나가 있을 때가 많습니다](https://developer.apple.com/design/human-interface-guidelines/layout).
- **표준 단축키의 뜻을 지키세요.** 일반적으로 [다른 용도로 쓰지 않습니다](https://developer.apple.com/design/human-interface-guidelines/keyboards). 되도록 [키보드만으로도](https://developer.apple.com/design/human-interface-guidelines/keyboards) 일할 수 있게 합니다.
- **터치에 맞추려면 [컨트롤이 아니라 터치 영역을 넓히세요](https://developer.apple.com/design/human-interface-guidelines/gestures#macOS).** [크기와 밀도는 그대로입니다](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos). 포인터를 올려야만 나타나는 필수 컨트롤에는 [터치로 쓰는 방법](https://developer.apple.com/design/human-interface-guidelines/pointing-devices#Touch-support-for-hidden-controls)이 필요합니다.

**방해받기**

- **앱이 맨 앞에 있을 때는 새 소식을 조용히 보여 주세요.** 이때는 앱의 알림이 [나타나지 않습니다](https://developer.apple.com/design/human-interface-guidelines/notifications#Best-practices). 배지나 새 행이면 충분합니다.

**떠나기와 돌아오기**

- **마지막 창을 닫아도 앱을 종료할 필요는 없습니다.** 대개 [앱은 열린 채로 있고](https://support.apple.com/guide/mac-help/quit-apps-mchl834d18c2/mac) 아이콘 아래에 점이 표시됩니다.
- **요청하지 않아도 저장하세요.** [편집하는 동안, 파일을 닫을 때, 다른 앱으로 옮겨 갈 때](https://developer.apple.com/design/human-interface-guidelines/file-management) 저장합니다.
- **Dock 아이콘을 누르면 모든 창이 앞으로 나옵니다.** [위치, 크기, 순서](https://developer.apple.com/design/human-interface-guidelines/the-menu-bar)는 그대로입니다. 마지막으로 쓴 창이 [입력을 받습니다](https://developer.apple.com/design/human-interface-guidelines/windows#macOS-window-states).
- **키보드로도 돌아옵니다.** Command-Tab은 [가장 최근에 쓴 앱](https://developer.apple.com/design/human-interface-guidelines/keyboards)으로, Command-억음 부호는 맨 앞에 있는 앱의 다음 창으로 갑니다.
- **열린 창이 없어도 Dock 아이콘을 누르면 반응해야 합니다.** 이때 AppKit은 기본적으로 [제목 없는 새 문서를 만듭니다](https://developer.apple.com/documentation/appkit/nsapplicationdelegate/applicationshouldhandlereopen%28_:hasvisiblewindows:%29). SwiftUI에서는 이때 [어떤 창을 보여 줄지](https://developer.apple.com/documentation/swiftui/scene/defaultlaunchbehavior(_:)) 정할 수 있습니다. [시작 창](onboarding.md#platform-considerations)이 한 예입니다.

## iPad

iPad는 [손에 들거나 눕혀 놓거나 스탠드에 세워](https://developer.apple.com/design/human-interface-guidelines/designing-for-ipados) 쓰고, 손가락과 키보드, 포인터, Apple Pencil을 자주 섞어 씁니다.

- **처음 너비는 앱이 정하지 못합니다.** 앱을 전체 화면으로 볼지 창으로 볼지는 사용자가 설정에서 정하며, 앱에는 [알려 주지 않습니다](https://developer.apple.com/design/human-interface-guidelines/multitasking#iPadOS).
- **앱이 열려 있는 동안에도 너비가 바뀔 수 있습니다.** 사람들이 필요에 따라 창의 크기를 바꾸고 배치하기 때문입니다. 앱이 [그에 맞춰야 합니다](https://developer.apple.com/design/human-interface-guidelines/multitasking#iPadOS).
- **창 조절 버튼이 들어갈 자리를 비워 두세요.** 툴바의 시작 쪽에 나타나 [앱의 버튼을 가릴 수 있으므로](https://developer.apple.com/design/human-interface-guidelines/windows#iPadOS) 앱의 버튼은 안쪽으로 옮깁니다.
- **메뉴 막대에 기대지 마세요.** [불러내기 전에는 숨어 있으므로](https://developer.apple.com/design/human-interface-guidelines/the-menu-bar) 모든 기능이 인터페이스에도 있어야 합니다.
- **컨트롤은 손이 쉽게 닿는 곳에 두되,** [방해가 되지 않게](https://developer.apple.com/design/human-interface-guidelines/designing-for-ipados) 하세요.
- **포인터는 터치에 더해지는 것으로 여기세요.** 둘의 동작은 [도움이 될 때만](https://developer.apple.com/design/human-interface-guidelines/pointing-devices) 다르게 만듭니다.
- **Apple Pencil을 계속 쥐고 쓸 수 있게 하세요.** Apple Pencil로 쓰거나 그리는 앱이라면 [화면에 닿는 순간부터 그려져야](https://developer.apple.com/design/human-interface-guidelines/apple-pencil-and-scribble) 하고, 컨트롤도 Apple Pencil에 반응해야 합니다. 왼손으로 쥐든 오른손으로 쥐든 손에 가릴 만한 곳에는 컨트롤을 두지 마세요.
- **앱만이 아니라 창마다 되살리세요.** 앱 전환기에 있는 앱이 [꼭 실행 중인 것은 아니며](https://developer.apple.com/documentation/swiftui/restoring-your-app-s-state-with-swiftui), 사람들은 앱이 종료된 줄 모릅니다.

<!-- figure: devices-ipad-window -->

## iPhone

iPhone은 한 손이나 두 손으로 들고, 필요하면 돌려 가며 [1분을 쓰기도 하고 한 시간을 쓰기도 합니다](https://developer.apple.com/design/human-interface-guidelines/designing-for-ios).

**들어오기**

- **홈 화면의 아이콘은 여러 길 가운데 하나입니다.** [빠른 동작](https://developer.apple.com/design/human-interface-guidelines/home-screen-quick-actions), [위젯](https://developer.apple.com/design/human-interface-guidelines/widgets), [알림](https://developer.apple.com/design/human-interface-guidelines/notifications), [실시간 현황](https://developer.apple.com/design/human-interface-guidelines/live-activities), [Spotlight](https://developer.apple.com/design/human-interface-guidelines/searching), [제어 항목](https://developer.apple.com/design/human-interface-guidelines/controls), [동작 버튼](https://developer.apple.com/design/human-interface-guidelines/action-button)도 있습니다.

**쓰기**

- **가운데와 아래쪽에 손이 더 쉽게 닿는 편입니다.** 그래서 [쓸어 넘겨 뒤로 가기와 행 쓸어 넘기기](https://developer.apple.com/design/human-interface-guidelines/designing-for-ios#Best-practices)가 여기에서 특히 중요합니다. 자리가 있으면 [검색은 아래쪽에 둡니다](https://developer.apple.com/design/human-interface-guidelines/search-fields#Search-in-a-toolbar).
- **시스템이 쓰는 가장자리는 피하세요.** 안전 영역은 [바와 Dynamic Island](https://developer.apple.com/design/human-interface-guidelines/layout#Guides-and-safe-areas)를 피하게 해 줍니다. 앱의 제스처는 [시스템의 제스처와 충돌하지 않아야](https://developer.apple.com/design/human-interface-guidelines/gestures#Custom-gestures) 합니다.
- **카메라 컨트롤 옆을 비워 두세요.** 카메라 앱에서는 세로로 들든 가로로 들든 [카메라 컨트롤의 오버레이](https://developer.apple.com/design/human-interface-guidelines/camera-control#Best-practices)가 그 부분을 덮습니다.
- **키보드가 열릴 때를 계획하세요.** iPad에서도 마찬가지입니다. 키보드가 열려 있는 동안에도 [중요한 부분은 계속 보여야](https://developer.apple.com/design/human-interface-guidelines/virtual-keyboards#iOS-iPadOS) 합니다. Apple Vision Pro에서는 키보드가 [별도의 창](https://developer.apple.com/design/human-interface-guidelines/virtual-keyboards#visionOS)이라 레이아웃에 자리를 마련할 필요가 없습니다.
- **iPhone Duo에서는 바를 시스템이 놓은 자리에 그대로 두세요.** 바깥쪽 디스플레이에서, 그리고 안쪽 디스플레이를 가로로 쓸 때 바는 [옆에 있습니다](https://developer.apple.com/design/human-interface-guidelines/designing-for-iphone-duo#Vertical-controls). 기능과 상태는 [두 디스플레이에서 같고](https://developer.apple.com/design/human-interface-guidelines/designing-for-iphone-duo#Best-practices), 안쪽 디스플레이에는 한 단계를 더 보여 줄 수 있습니다. 아래쪽에 입력란을 직접 둔다면 어떤 기기인지 따지지 말고 [바가 어디에 있는지](https://developer.apple.com/documentation/swiftui/environmentvalues/toolbarverticaledge) 시스템에서 확인하세요. 바가 옆에 있으면 페이지는 둥근 모서리가 아니라 바나 목록, 접히는 부분에서 끝납니다. 그래서 입력란은 위에 있는 글과 너비가 같고, 옆에 있는 바의 마지막 항목과 한 줄에 놓입니다. 이 지침에서 정한 규칙입니다. 제목의 위치도 시스템에 맡기세요. 안쪽 디스플레이를 세로로 쓰면 바가 [다시 위아래로 가므로](https://developer.apple.com/design/human-interface-guidelines/designing-for-iphone-duo#Vertical-controls) 이때도 시험해 보세요.

**방해받기**

- **알림이 얼마나 급한지 사실대로 지정하세요.** [일부 수준](https://developer.apple.com/design/human-interface-guidelines/managing-notifications#Best-practices)의 알림만 집중 모드 중에도 나타납니다. 반응이 없다고 [다시 보내지 마세요](https://developer.apple.com/design/human-interface-guidelines/notifications#Best-practices).

**떠나기와 돌아오기**

- **시스템은 앱 전환기에 쓸 화면 이미지를 보관합니다.** 이 이미지는 [돌아올 때 잠깐](https://developer.apple.com/documentation/uikit/preparing-your-ui-to-run-in-the-background#Prepare-your-UI-for-the-app-snapshot) 나타나며, iPad에서도 그렇습니다. 휴대폰을 화면이 위로 오게 놓아두면 [상시표시형 디스플레이](https://developer.apple.com/design/human-interface-guidelines/always-on)에 위젯과 실시간 현황이 계속 보일 수 있습니다.

## Android

- **돌아오는 것은 새로 시작하는 것이 아닙니다.** 통화를 마치고 돌아온 사람은 [검색어와 결과](https://developer.android.com/topic/libraries/architecture/saving-states)가 그대로 있기를 기대합니다. 화면을 완전히 닫았다면 처음부터 시작하기를 기대합니다.

## Apple Watch

- **보지 않고 누를 때를 고려하세요.** 동작 버튼을 두 번째로 눌렀을 때 하는 일은 [첫 번째에서 자연스럽게 이어져야](https://developer.apple.com/design/human-interface-guidelines/action-button#watchOS) 합니다.
- **앱의 바깥부터 디자인하세요.** 컴플리케이션을 탭하면 [앱으로 바로 들어갑니다](https://developer.apple.com/design/human-interface-guidelines/designing-for-watchos#Best-practices). 사람들은 앱보다 [컴플리케이션, 알림, Siri](https://developer.apple.com/design/human-interface-guidelines/designing-for-watchos)를 더 자주 쓰기도 합니다. 컴플리케이션은 [지금의 정보](https://developer.apple.com/design/human-interface-guidelines/complications#Best-practices)를 보여 줄 때 가장 유용합니다.
- **화면 하나, 제스처 한두 번으로 끝내세요.** 한 번 쓰는 시간이 [1분이 안 될](https://developer.apple.com/design/human-interface-guidelines/designing-for-watchos#Best-practices) 수도 있습니다.
- **Digital Crown에 맞춰 세로로 만드세요.** 돌리는 것이 [주된 이동 방법](https://developer.apple.com/design/human-interface-guidelines/digital-crown#Apple-Watch)이고, 터치로도 똑같이 할 수 있습니다. Digital Crown을 누르는 동작은 시스템이 씁니다.
- **손목을 내리면 화면도 차분해져야 합니다.** 움직임은 [부드럽게 끝나고](https://developer.apple.com/design/human-interface-guidelines/always-on#Best-practices), 컨트롤은 사라지는 대신 쓸 수 없는 모습으로 보이며, 사적인 내용은 숨겨집니다.

## Apple Vision Pro

- **창에서 시작하는 것을 검토하세요.** [완전한 몰입형](https://developer.apple.com/design/human-interface-guidelines/launching#visionOS) 앱도 마찬가지입니다. 언제 더 몰입할지는 사용자가 정합니다.
- **손을 편히 두게 하세요.** 사람들은 대상을 바라보고 [무릎에 손을 둔 채 제스처를 합니다](https://developer.apple.com/design/human-interface-guidelines/designing-for-visionos#Best-practices). 직접 터치는 [가까이에서 하는 특정한 인터랙션](https://developer.apple.com/design/human-interface-guidelines/gestures#visionOS)에 씁니다.
- **바라보는 것들 사이를 띄우세요.** 각각에 바깥 여백을 16pt 이상 주거나, [중심 사이를 60pt 이상](https://developer.apple.com/design/human-interface-guidelines/eyes#Making-items-easy-to-see) 떨어뜨립니다.
- **공유 공간에서는 창을 닫아도 앱이 종료되지 않습니다.** 앱은 [백그라운드로 갑니다](https://developer.apple.com/design/human-interface-guidelines/multitasking#visionOS).

## Apple TV와 CarPlay

- **TV: 흔히 [8피트(약 2.4m) 이상 떨어져서](https://developer.apple.com/design/human-interface-guidelines/designing-for-tvos)** 초점을 옮겨 가며 씁니다. 초점은 [모든 요소에 닿아야](https://developer.apple.com/design/human-interface-guidelines/focus-and-selection#Best-practices) 합니다. 앱의 최상위 화면에서 뒤로 가면 [홈 화면이 나옵니다](https://developer.apple.com/design/human-interface-guidelines/remotes#Best-practices). 실시간 방송 앱은 몇 초 동안 아무것도 누르지 않으면 [저절로 재생을 시작할](https://developer.apple.com/design/human-interface-guidelines/launching#tvOS) 수 있습니다.
- **자동차: 조작을 되도록 줄이세요.** 앱은 [iPhone이 잠겨 있어도](https://developer.apple.com/design/human-interface-guidelines/carplay#iPhone-interactions) 동작해야 하고, 오류가 났다고 해서 [휴대폰을 보게](https://developer.apple.com/design/human-interface-guidelines/carplay#Error-handling) 해서는 안 됩니다.

## 문서에 답이 없는 것

다음 질문은 이 장을 쓰면서 읽은 문서에서 답을 찾지 못했으므로 여기에서도 답하지 않습니다.

- 어떤 Mac 앱이 마지막 창을 닫을 때 함께 종료돼야 하는지
- 앱을 떠난 뒤 얼마 동안 이전 위치를 되살려야 하는지
- iPhone의 컨트롤을 왼손이나 오른손에 맞춰 어떻게 놓을지

## 확인하기

질문마다 위의 규칙을 되짚습니다.

- 위젯, 알림, 링크를 누르면 저마다 보여 주던 내용이 열리나요? ([누른 것 열기](#best-practices))
- iPad의 메뉴 막대, Mac의 툴바, 컨텍스트 메뉴, 끌기 없이도 모든 일을 할 수 있나요? ([다른 길](#best-practices))
- Mac에서 마지막 창을 닫고 Dock 아이콘을 눌러 보세요. 무언가 나타나나요? ([Mac](#mac))
- 하던 도중에 나가고, 시스템이 앱을 종료한 뒤 돌아와 보세요. 있던 곳, 스크롤 위치, 그 밖의 세부 사항이 그대로인가요? ([실행](https://developer.apple.com/design/human-interface-guidelines/launching#Best-practices))
- 앱 전환기의 화면 이미지에 사적인 내용이 없나요? ([스냅샷](https://developer.apple.com/documentation/uikit/preparing-your-ui-to-run-in-the-background#Prepare-your-UI-for-the-app-snapshot))

## 관련 문서

- [구조](structure.md): 페이지, 창, 화면, 뒤로 가기와 닫기
- [화면 설계](planning.md#best-practices): 할 일, 필요한 정보, 한 번 들어와서 거치는 길
- [온보딩](onboarding.md#start-at-the-icon): 누르는 순간부터 첫 화면까지
- Apple: [실행](https://developer.apple.com/design/human-interface-guidelines/launching), [멀티태스킹](https://developer.apple.com/design/human-interface-guidelines/multitasking), [창](https://developer.apple.com/design/human-interface-guidelines/windows), [macOS용 디자인](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos), [iPadOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-ipados), [iOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-ios)
