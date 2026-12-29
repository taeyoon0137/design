# 데스크톱

Mac 창의 초기 크기, 사이드바, 툴바, 목록과 열린 항목의 배치, 포인터 동작, 메뉴, 단축키, 설정, 빠른 검색을 다룹니다.

Mac에서는 [몇 분에서 몇 시간씩](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos) 키보드와 포인터로 여러 창을 나란히 띄워 작업합니다. 휴대폰보다 [적은 단계로 더 많은 내용](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos)을 보여 주고 창의 틀은 작업 내용보다 덜 눈에 띄게 합니다.

각 규칙의 출처는 링크로 표시합니다. Mac 앱 실행과 이탈, 복귀는 [기기](devices.md#mac)에서, 별도 창을 여는 기준은 [구조](structure.md#in-a-desktop-app)에서 다룹니다. `코드`는 토큰이나 [색](color.md#specifications)과 [타이포그래피](typography.md#specifications)의 역할을 나타냅니다.

## 설계 순서

1. **가장 오래 보는 내용을 주요 영역에 배치하세요.** 이 영역에 공간을 우선 배정하고 다른 영역이 차지할 공간을 검토하세요.
2. **주요 영역 위의 단계를 세어 보세요.** 작업 중 자주 오가는 단계에만 별도 영역을 두세요. 나머지는 접을 수 있는 묶음, 메뉴, 별도 창, 짧은 작업용 시트 중에서 고르세요.
3. **긴 이름을 포함한 실제 내용을 넣으세요.** [영역의 너비](#a-list-beside-what-is-open)를 먼저 정하고 [처음 크기](#the-first-size-of-a-window)를 정하세요.
4. **할 수 있는 동작을 모두 적으세요.** 모든 동작을 [메뉴 막대](#menus-and-shortcuts)에 넣고, 그중 창에도 둘 몇 가지를 고르세요.
5. **키보드만으로, 이어서 포인터만으로 각 작업을 수행해 보세요.** 두 경우 모두 모든 단계를 마칠 수 있어야 합니다.

**시스템 창의 틀을 사용하세요.** [익숙한 모양과 동작](https://developer.apple.com/design/human-interface-guidelines/windows#Best-practices)을 조금만 다르게 구현해도 오류처럼 보일 수 있습니다. SwiftUI에서는 [`NavigationSplitView`](https://developer.apple.com/documentation/swiftui/navigationsplitview), [`sidebar` 스타일](https://developer.apple.com/documentation/swiftui/liststyle/sidebar)의 `List`, 툴바, [`Settings`](https://developer.apple.com/documentation/swiftui/settings) 장면을 사용하세요. 기본 재질과 높이, 활성·비활성 상태 전환, 키보드 조작을 지원합니다. 이후 절에서는 직접 정할 사항을 다룹니다.

<!-- figure: desktop-window -->

## 사이드바

사용자는 사이드바에서 이름의 첫 글자를 훑어 이동할 곳을 찾습니다. 이름을 다른 요소보다 강조하세요.

**이동할 곳은 한 열에 모으세요.** 작업 공간 이름은 동작 위에 한 번만 두고, 스크롤하는 묶음은 가운데에, 계정은 아래에 둡니다. 자주 쓰지 않는 보관함은 상단 메뉴에 둡니다. 묶음 제목과 아이콘, 아바타의 시작선을 맞추세요. 행 간격을 일정하게 두되 두 줄짜리 항목 사이는 더 벌려 둘째 줄이 자기 제목에 붙어 보이게 하세요. 더 볼 내용이 있는 끝만 서서히 흐리세요.

**영역 사이를 드래그할 수 있게 두세요.** Mac에서는 시스템 소재 위에 [사이드바 색](color.md#component-colors)을 라이트 82%, 다크 92.5%의 불투명도로 덧입힙니다. 투명도 줄이기를 켰거나 불투명한 영역이라면 `component-sidebar-background`를 불투명하게 씁니다. 시스템 구분선과 드래그 영역을 유지하세요. 너비를 바꾸고 가렸다가 다시 열어도 경계선이 두 겹으로 보이지 않아야 합니다.

- **사이드바에는 이동할 곳을 나열하세요.** [앱의 최상위 영역이나 모음](https://developer.apple.com/design/human-interface-guidelines/sidebars)을 넣고 특정 항목에만 쓰는 동작은 제외하세요.
- **일반적으로 [두 단계](https://developer.apple.com/design/human-interface-guidelines/sidebars#Best-practices)까지만 둡니다.** 세 번째 단계는 별도 영역의 목록으로 만드세요.
- **아이콘과 이름의 시작선을 각각 맞추세요.** 하위 행은 [상위 행의 이름 위치에서](layout.md#align) 시작해 연결선 없이 위계를 표시하세요. 묶음에 아이콘이 없으면 이름을 아이콘 시작선에 맞추세요.
- **묶음의 제목은 [작은 제목](hierarchy.md#choose-the-title-of-a-group)으로 씁니다.** 사람들은 묶음이 아니라 이름을 찾기 때문입니다. 제목은 [짧게](https://developer.apple.com/design/human-interface-guidelines/sidebars#Best-practices) 씁니다.
- **[행 끝의 표시](layout.md#pairs-on-one-line)는 꼭 필요할 때만 쓰세요.** 개수나 새 내용을 알리는 점만 두세요. 행 동작은 [포인터를 올릴 때](#the-pointer) 표시하세요.
- **선택된 행은 지금 어디에 있는지 알려 줍니다.** 검색이나 메뉴처럼 다른 곳에서 항목을 열었어도 [선택 표시를 유지합니다](https://developer.apple.com/design/human-interface-guidelines/split-views#Best-practices).
- **[맨 아래](https://developer.apple.com/design/human-interface-guidelines/sidebars#macOS)에는 중요한 것을 두지 마세요.** 사람들은 창의 아래쪽이 화면 밖으로 나가도록 옮겨 둘 때가 많습니다. 계정이나 상태는 앱 메뉴의 **설정**처럼 다른 방법으로도 볼 수 있을 때만 둘 수 있습니다.
- **긴 이름이 있으면** 사이드바의 너비를 넓힐 수 있게 하세요. 그래도 잘린다면 [이름을 구별하는 부분](typography.md#line-length-and-wrapping)이 어디인지 알아보고, 툴팁에 전체 이름을 보여 주세요.
- **장소를 많이 모아 두는 앱이라면 [정렬하고 지울 수 있게](https://developer.apple.com/design/human-interface-guidelines/sidebars#Best-practices) 하세요.** 묶음은 접을 수 있습니다.

**행의 높이를 고정하지 마세요.** 사용자는 Mac 전체에 적용되는 [사이드바의 크기](https://developer.apple.com/design/human-interface-guidelines/sidebars#macOS)를 직접 고릅니다. 시스템 목록의 `Label`은 [그 크기를 따르지만](https://developer.apple.com/documentation/swiftui/environmentvalues/sidebarrowsize), 직접 그린 행에서는 값을 읽어 와야 합니다. 아이콘에는 [사용자가 고른 강조 색상](icons.md#platform-considerations)이 적용됩니다. [고정된 색](https://developer.apple.com/design/human-interface-guidelines/sidebars#Best-practices)은 색 자체에 뜻이 있는 드문 아이콘에만 쓰세요.

**사이드바를 가릴 수 있게 하세요.** 시스템에 이 일을 하는 [버튼과 메뉴 항목](https://developer.apple.com/design/human-interface-guidelines/sidebars#Best-practices) **사이드바 가리기**가 있습니다. SwiftUI에서는 [`SidebarCommands`](https://developer.apple.com/documentation/swiftui/sidebarcommands)를 쓰면 메뉴 항목이 생깁니다. 사이드바는 [처음에 열려 있어야](https://developer.apple.com/design/human-interface-guidelines/sidebars#Best-practices) 합니다. 그렇지 않으면 있는 줄 모릅니다. 가려져 있을 때도 제목을 보면 어디에 있는지 알 수 있습니다.

## 제목과 툴바

툴바는 창 틀의 일부로, 창 조절 버튼과 제목, 자주 쓰는 동작 몇 가지를 담습니다.

- **제목은 열린 것의 이름입니다.** [몇 단어로](https://developer.apple.com/design/human-interface-guidelines/toolbars#Titles) 쓰고, 앱 이름은 쓰지 않습니다. 제목으로 [두 창을 구별할 수 있어야](structure.md#in-a-desktop-app) 합니다. 제목은 한 번만 보여 줍니다. 내용이 같은 말로 시작하면 [툴바에서는 제목을 빼세요](https://developer.apple.com/design/human-interface-guidelines/toolbars#Titles). 창의 제목은 [윈도우 메뉴와 화면 읽기 프로그램](https://developer.apple.com/documentation/swiftui/customizing-window-styles-and-state-restoration-behavior-in-macos)을 위해 그대로 남습니다.
- **자리는 셋입니다.** [시작 쪽 가장자리](https://developer.apple.com/design/human-interface-guidelines/toolbars#Item-groupings)에는 뒤로 가는 버튼과 사이드바 버튼, 그다음에 제목을 둡니다. 가운데에는 자주 쓰는 도구를 둡니다. 끝 쪽에는 너비와 상관없이 늘 보여야 하는 검색, 인스펙터, 주요 동작을 둡니다.
- **열린 것으로 [가장 자주 하는 동작](https://developer.apple.com/design/human-interface-guidelines/toolbars#Actions) 몇 가지만 고르세요.** 나머지는 메뉴 막대에 있으면 충분합니다. 일반적으로 [세 묶음](https://developer.apple.com/design/human-interface-guidelines/toolbars#Item-groupings)을 넘기면 툴바가 어수선해 보입니다. 다 들어가지 않으면 [시스템이 메뉴로 옮기며](https://developer.apple.com/design/human-interface-guidelines/toolbars#Best-practices), 무엇을 마지막까지 남길지는 [`visibilityPriority`](https://developer.apple.com/documentation/swiftui/toolbarcontent/visibilitypriority%28_:%29)로 정합니다.
- **아이콘은 [테두리 없이](https://developer.apple.com/design/human-interface-guidelines/toolbars#Actions) 쓰고,** 모두 [툴팁](icons.md#give-it-a-name)을 답니다. **편집**처럼 아이콘으로 뜻이 잘 전해지지 않는 동작은 [글자](https://developer.apple.com/design/human-interface-guidelines/toolbars#Actions)로 씁니다.
- **배경이나 선을 직접 넣지 마세요.** **완료** 같은 주요 동작 하나만 시스템의 [눈에 띄는 스타일](https://developer.apple.com/design/human-interface-guidelines/toolbars#Actions)로 채웁니다. 툴바 아래로 스크롤되는 내용은 [흐려집니다](shape-and-depth.md#blur). 영역이 여럿이면 이 효과의 [높이를 같게](https://developer.apple.com/design/human-interface-guidelines/scroll-views) 해서 영역이 나란히 맞게 합니다. 보통은 시스템 툴바가 처리합니다. 이유와 바를 직접 그릴 때의 방법은 [레이아웃](layout.md#scroll)에 있습니다.
- **창 틀에 끌 수 있는 영역을 남기세요.** 툴바를 숨길 때는 그 자리에 [`WindowDragGesture`](https://developer.apple.com/documentation/swiftui/windowdraggesture)를 추가해 창을 옮길 수 있게 하세요.

### 제목 표시줄 아래에 선이 생길 때

macOS 26 이상에서 영역을 맨 위로 스크롤한 뒤 다른 앱으로 전환해 보세요. 툴바 아래에 가는 선이 생기면 구분선만 숨겨도 선이 남을 수 있습니다. 배경만 숨기면 스크롤할 때 본문이 창 제목과 겹칠 수 있습니다.

1. **툴바는 그대로 두세요.** 문제가 생긴 창에서 `.toolbarBackground(.hidden, for: .windowToolbar)`로 툴바의 [배경](https://developer.apple.com/documentation/swiftui/toolbarplacement/windowtoolbar)만 숨기세요. 환영 화면처럼 스크롤하지 않는 화면은 여기까지만 적용합니다.
2. **스크롤하는 영역마다 따로 측정하세요.** 상단의 스크롤 가장자리 효과를 그라디언트로 대체합니다. 안전 영역의 위쪽 여백을 포인트 단위로 잰 값이 `h`입니다. [`onScrollGeometryChange`](https://developer.apple.com/documentation/swiftui/view/onscrollgeometrychange(for:of:action:))에서 `d = min(24, max(0, contentOffset.y + contentInsets.top))`로 거리를 구하세요. 둘 중 하나라도 0 이하면 아무것도 그리지 않습니다. 맨 위에서 아래로 당겨도 첫 행이 선명하게 보입니다.
3. **영역의 배경색으로 본문을 서서히 가리세요.** 내용이 시작되는 지점보다 `h`포인트 위에서 시작하세요. 툴바 뒤는 불투명하게 채우고 그 아래 `d`포인트에 걸쳐 불투명도를 일정하게 낮춰 완전히 투명하게 만드세요. ‘투명도 줄이기’를 켰을 때는 그라디언트 중간에 불투명도 80% 지점을 추가합니다. 이 레이어는 포인터 입력을 가로채지 않게 하고 접근성 트리에서 제외하세요.

하단 효과는 그대로 두세요. 이전 버전의 macOS와 iPhone, iPad에서는 시스템 효과를 유지하세요.

## 목록과 열린 항목 나란히 두기

Mac에서는 왼쪽 목록에서 항목을 선택하고 오른쪽에서 내용을 읽는 동안 양쪽이 모두 보이게 하세요.

- **영역의 너비는 내용에 맞추세요.** 목록은 흔히 나오는 이름 중 가장 긴 것과 행 끝에 있는 것이 들어갈 너비입니다. 열린 항목은 [읽기 편한 줄 길이](typography.md#line-length-and-wrapping)에 바깥 여백을 더한 너비입니다. 어느 영역부터 자리를 내주는지는 [레이아웃](layout.md#each-pane-has-its-own-grid)에 있습니다.
- **영역마다 최소 너비와 최대 너비를 정하세요.** 그래야 구분선을 끌 수 있으면서도 [구분선을 잃어버리지 않습니다](https://developer.apple.com/design/human-interface-guidelines/split-views#macOS). SwiftUI에서는 [`navigationSplitViewColumnWidth`](https://developer.apple.com/documentation/swiftui/view/navigationsplitviewcolumnwidth%28min:ideal:max:%29)에 최소, 기본, 최대 너비를 넣습니다. [가는 구분선](https://developer.apple.com/design/human-interface-guidelines/split-views#macOS)을 그대로 쓰세요.
- **창이 커지면 열린 항목이 그 공간을 차지하고,** 글은 `measure`에서 멈춥니다. 글 옆이 비어 있는 것은 괜찮지만, 한 줄이 창 전체에 걸치는 것은 안 됩니다. 값이 끝에 있는 행, 바, 그림처럼 글이 아닌 것은 시작 쪽 가장자리에서 띄운 만큼 끝 쪽 가장자리에서도 띄웁니다. 모두 그보다 조금만 일찍 끝나면 끝 쪽을 잊고 비워 둔 것처럼 보입니다. 바깥 여백까지 채우거나, 확실히 넓게 비우세요.
- **영역의 첫 줄은 영역의 제목 아래에서 시작합니다.** [이 여백](layout.md#each-pane-has-its-own-grid)은 시스템이 정하므로, 여기서는 `inset-edge`보다 우선합니다.
- **고르면 바로 보여 주세요.** 한 번 클릭하거나 화살표 키를 누르면 행이 선택되고 [옆 영역이 바뀝니다](https://developer.apple.com/documentation/swiftui/navigationsplitview). 내용을 불러오는 데 시간이 걸리면 제목을 먼저 보여 줘서 맞는 것이 열리고 있음을 알게 하세요.
- **두 번 클릭하면 주요 동작을 실행하세요.** 예를 들어 항목을 [별도 창](https://developer.apple.com/documentation/swiftui/view/contextmenu%28forselectiontype:menu:primaryaction:%29)에서 엽니다.
- **보통은 무언가 열려 있습니다.** 앱을 시작할 때는 마지막에 열었던 것, 처음 쓸 때는 첫 행, 삭제한 다음에는 그다음 행을 엽니다. 열면 메시지가 읽음으로 바뀌는 것처럼 무언가 달라진다면 저절로 열지 않습니다. 아무것도 열어 둘 수 없으면 [무엇을 골라야 하는지](writing.md#empty-screens) 영역에 한 줄로 알려 줍니다.
- **행을 여러 개 골랐으면 영역에 몇 개인지 보여 주고,** 모두에 쓸 수 있는 동작만 보여 줍니다.
- **항목의 세부 정보는 끝 쪽의 [인스펙터](https://developer.apple.com/documentation/swiftui/view/inspector%28ispresented:content:%29)에 넣으세요.** 항목마다 꼭 필요한 정보가 아니라면 사용자가 열 때까지 닫아 둡니다.

**선택 행의 세 가지 상태를 모두 지원하세요.** 시스템 목록은 [각 상태를 자동으로 표시합니다](https://developer.apple.com/design/human-interface-guidelines/focus-and-selection#Best-practices). 행을 직접 그릴 때도 세 상태를 모두 구현하세요.

| 목록 | 선택된 행 |
| --- | --- |
| 키보드 초점이 이 목록에 있을 때 | 강조 색상. 다른 행에서 `muted`인 글까지 모두 밝은색 |
| 키보드 초점이 다른 영역에 있을 때 | `chosen` 채움. 글자는 그대로 |
| 창이 맨 앞에 있지 않을 때 | 회색. 사이드바는 [더 흐리게](https://developer.apple.com/documentation/swiftui/environmentvalues/appearsactive) |

시스템 행에서는 `primary`와 `secondary`로 쓴 글자가 저절로 바뀝니다. 막대나 아이콘, 직접 정한 회색은 행 안에서 [`backgroundProminence`](https://developer.apple.com/documentation/swiftui/environmentvalues/backgroundprominence)를 읽어 바꾸세요.

### 강조 색상

앱에 강조 색상을 정해 두지 않으면 디자인에서 고른 적 없는 색이 나타납니다. 사용자는 Mac 전체의 강조 색상을 고를 수 있고, 그러면 [앱의 색 대신 그 색이 쓰입니다](https://developer.apple.com/design/human-interface-guidelines/color#App-accent-colors). 앱의 색은 시스템 설정에서 '여러 가지 색상'을 골랐을 때만 적용됩니다. 그러니 두 경우 모두 문제가 없어야 합니다.

1. **앱의 색을 정하세요.** 에셋 카탈로그의 [`AccentColor`](https://developer.apple.com/documentation/xcode/specifying-your-apps-color-scheme)에 넣습니다. 주요 버튼을 채우는 색이므로 `action`에서 시작하세요.
2. **색이 적용되는 곳을 모두 보세요.** [버튼, 선택된 행, 사이드바의 아이콘](https://developer.apple.com/design/human-interface-guidelines/color#App-accent-colors)을 라이트와 다크에서 확인합니다. `action`은 다크 모드에서 밝은색입니다. 그래서 선택된 행의 글자를 읽기 어렵다면 [팔레트](color.md#two-palettes-of-gray)에서 글자가 잘 읽히는 가장 가까운 단계를 고르세요.
3. **비활성화된 주요 버튼을 보세요.** 채움이 여전히 다음에 누를 것처럼 보이면, [다른 곳에서처럼](color.md#the-dark-button) 누를 수 있게 될 때까지 일반 스타일로 두세요.
4. **시스템 설정에서 파란색을 고르고 다시 보세요.** 그 위에 앱의 색을 덧칠하지 마세요.

## 포인터

포인터로는 작은 것도 정확히 누를 수 있고, 누르지 않고 올려 두기만 할 수도 있습니다. 앞의 특징 덕분에 요소를 더 촘촘히 둘 수 있습니다. 뒤의 특징은 있으면 좋지만 늘 보이면 거슬리는 것에 쓸모가 있습니다.

- **행에 있는 것을 나누세요.** 이름이나 상태처럼 고르는 데 필요한 것은 늘 보여 줍니다. 이름 바꾸기나 닫기처럼 행을 고른 *다음에* 하는 일은 포인터를 올리거나 행을 선택할 때까지 보여 주지 않아도 됩니다. 행을 선택했을 때도 나타나야 키보드를 쓰는 사람도 볼 수 있습니다.
- **나타날 때 아무것도 움직이지 않게 하세요.** 자리를 비워 두거나, 날짜나 개수가 있던 자리에 대신 보여 주세요. 포인터를 올렸다고 이름이 짧아지면 안 됩니다.
- **포인터를 올리는 것이 유일한 방법이어서는 안 됩니다.** 같은 동작을 [컨텍스트 메뉴](https://developer.apple.com/design/human-interface-guidelines/context-menus#Best-practices)와 메뉴 막대에도 두세요. 터치 디스플레이가 있는 Mac에서는 [그 자리 근처를 탭하면](https://developer.apple.com/design/human-interface-guidelines/pointing-devices#Touch-support-for-hidden-controls) 나타나고, 선택은 그대로 유지됩니다.
- **누를 수 있는 것은 `hover`로 반응합니다.** 행 전체가 반응하고, 행과 행 사이에는 틈이 없습니다. 틈이 있으면 채움이 잠깐 사라지는데, iPad의 바에서는 이것이 [거슬린다고 합니다](https://developer.apple.com/design/human-interface-guidelines/pointing-devices#Standard-pointers-and-effects). 행을 [포인터 아래에서 키우지도](https://developer.apple.com/design/human-interface-guidelines/pointing-devices#Customizing-pointers) 않습니다. 이웃한 행을 가리기 때문입니다. `hover` 채움은 전환 없이 나타나고 사라지며, 누른 다음에도 마찬가지입니다. 전환이 있으면 목록을 따라 내려가는 포인터 뒤로 자취가 남습니다.
- **화살표 포인터는 버튼 위에서도 화살표입니다.** 글자, 링크, 끌 수 있는 가장자리처럼 [뜻이 달라지는 곳에서만](https://developer.apple.com/design/human-interface-guidelines/pointing-devices#Pointers) 바뀝니다. 시스템의 요소에서는 저절로 바뀝니다.
- **툴팁에는 컨트롤이 하는 일을** [짧은 구](https://developer.apple.com/design/human-interface-guidelines/offering-help)로 쓰세요. 이미 보이는 이름을 되풀이하지 말고, 꼭 필요한 정보를 툴팁에만 두지 마세요.
- **포인터를 올려 두면 열리는 것은 [0.3~0.5초](https://www.nngroup.com/articles/timing-exposing-content/) 기다렸다가 엽니다.** 지나가기만 하는 포인터에는 아무것도 열리지 않습니다. `hover` 채움은 기다리지 않습니다.

## 메뉴와 단축키

메뉴 막대는 앱으로 할 수 있는 모든 일의 목록입니다. 사람들은 특히 처음 쓰는 앱에서 [이곳을 보고](https://developer.apple.com/design/human-interface-guidelines/the-menu-bar#App-specific-menus) 명령을 찾으며, 그러면서 단축키도 알게 됩니다.

1. **적어 둔 동작을 모두 메뉴에 넣으세요.** 툴바나 컨텍스트 메뉴에 있는 동작도 넣습니다. 규칙은 [구조](structure.md#in-a-desktop-app)에 있습니다.
2. **표준 메뉴를 [정해진 순서](https://developer.apple.com/design/human-interface-guidelines/the-menu-bar#Anatomy)대로 쓰세요.** 새로 만드는 것은 파일 메뉴에, 창의 모양을 바꾸는 것은 보기 메뉴에 넣습니다. 앱 고유의 메뉴는 보기와 윈도우 사이에 두고 [앱에서 다루는 것의 이름을](https://developer.apple.com/design/human-interface-guidelines/the-menu-bar#App-specific-menus) 붙입니다. **동작**이 아니라 **레시피**입니다.
3. **[널리 쓰는 단축키](https://developer.apple.com/design/human-interface-guidelines/keyboards#Standard-keyboard-shortcuts)가 있으면 그대로 쓰세요.** 새 항목은 Command-N, 찾기는 Command-F, 검색란은 Option-Command-F, 설정은 Command-쉼표입니다.
4. **새 단축키는 [자주 하는 일에만](https://developer.apple.com/design/human-interface-guidelines/keyboards#Custom-keyboard-shortcuts) 만드세요.** Command를 먼저 쓰고, 그다음에 Shift를 더합니다. Option은 드물게 쓰고 Control은 쓰지 않습니다.
5. **지금 누르면 일어날 일을 쓰세요.** 메뉴 항목은 상태에 따라 [**사이드바 가리기**나 **사이드바 보기**](https://developer.apple.com/design/human-interface-guidelines/the-menu-bar#View-menu)가 되고, **삭제 실행 취소**는 [무엇이 돌아오는지](https://developer.apple.com/design/human-interface-guidelines/the-menu-bar#Edit-menu) 알려 줍니다. 줄임표는 [이어서 물어볼 것이 있다](https://developer.apple.com/design/human-interface-guidelines/menus#Labels)는 뜻입니다.
6. **지금 쓸 수 없는 항목은 흐리게 두고, 숨기지 마세요.** 컨텍스트 메뉴에서는 [반대입니다](controls.md#when-the-button-cannot-work-yet).

**컨텍스트 메뉴는 짧게 만드세요.** 그 항목으로 [할 가능성이 가장 높은 몇 가지](https://developer.apple.com/design/human-interface-guidelines/context-menus#Best-practices)만 많아야 세 묶음 정도로 넣고, 단축키는 표시하지 않습니다. 한 종류의 행에 컨텍스트 메뉴가 있으면 다른 행에도 모두 있어야 합니다.

SwiftUI에서는 [`CommandMenu`](https://developer.apple.com/documentation/swiftui/commandmenu)로 앱 고유의 메뉴를 만들고, [`CommandGroup`](https://developer.apple.com/documentation/swiftui/commandgroup)으로 표준 메뉴에 항목을 더하고, [`keyboardShortcut`](https://developer.apple.com/documentation/swiftui/view/keyboardshortcut%28_:modifiers:%29)으로 항목에 단축키를 지정합니다.

## 설정

[한 번 정하면 좀처럼 바꾸지 않는 것](https://developer.apple.com/design/human-interface-guidelines/settings#General-settings)을 위한 창입니다. 먼저 설정마다 꼭 필요한지 따져 보세요. [좋은 기본값](https://developer.apple.com/design/human-interface-guidelines/settings#Best-practices)을 고르고, [Mac에서 이미 정하는 것](https://developer.apple.com/design/human-interface-guidelines/settings#Best-practices)은 Mac에 맡깁니다. 정렬처럼 지금 하는 작업에 딸린 것은 [그 작업이 있는 곳](https://developer.apple.com/design/human-interface-guidelines/settings#Task-specific-options)에 둡니다.

- **앱 메뉴와 Command-쉼표로 열고,** [툴바에서는 열지 않습니다](https://developer.apple.com/design/human-interface-guidelines/settings#macOS).
- **별도의 창으로 엽니다.** [툴바에서 패널을 고르며](https://developer.apple.com/design/human-interface-guidelines/settings#macOS), 어느 패널이 열려 있는지 늘 보입니다. 창의 제목은 패널의 이름입니다. 패널이 하나뿐이면 툴바가 없고, 제목은 [앱 이름과 **설정**](https://developer.apple.com/design/human-interface-guidelines/settings#macOS)입니다. 마지막으로 보던 패널이 열립니다. SwiftUI에서는 [`Settings`](https://developer.apple.com/documentation/swiftui/settings) 장면에 `TabView`를 넣어 만듭니다.
- **패널의 이름은 바꾸려는 것에서 따오고,** 코드의 구성에서 따오지 마세요. **서비스**가 아니라 **알림**입니다.
- **창의 높이는 [패널의 높이를 따릅니다](https://developer.apple.com/design/human-interface-guidelines/settings#macOS).** 모든 패널은 너비가 같아서 아래쪽 가장자리만 움직입니다. 창은 최소화하거나 확대할 수 없습니다.
- **이름을 한 선에, 값을 한 선에 맞추세요.** [`grouped` 스타일](https://developer.apple.com/documentation/swiftui/groupedformstyle)의 `Form`을 쓰면 이름은 시작 쪽에, 컨트롤은 끝 쪽에 놓입니다. 이름에서 컨트롤까지 눈으로 헤매지 않고 따라갈 수 있을 만큼 창을 좁게 하세요. 가장 긴 이름과 그 컨트롤을 한 줄에 놓아 보고, 거기에 더하는 여유는 바깥 여백을 넘기지 않습니다.
- **바꾸면 바로 적용되고,** **저장** 버튼은 없습니다. 서버 주소처럼 전부 입력해야 쓸 수 있는 값은 Return 키나 옆의 버튼을 눌렀을 때 적용하고, 제대로 됐는지 알려 줍니다. 되돌릴 수 없거나 다른 사람에게 영향을 주는 변경은 먼저 물어봅니다.
- **설명은 설정 아래에 둡니다.** 이름만으로 알 수 없는 것이 있을 때만 [한 문장으로](writing.md#say-it-once) 씁니다.

## 창 위에 뜨는 빠른 검색

빠른 검색은 목적지를 알 때 단축키를 누르고 세 글자를 입력한 뒤 Return 키로 이동하는 기능입니다. 작은 패널이 몇 초간 창을 덮는 동안 기존 화면의 위치는 유지됩니다.

**필요한지부터 정하세요.** 사람들에게 [익숙한 자리](search.md#choose-the-place)는 툴바의 검색란입니다. 사람들이 앱에서 서로 멀리 떨어진 곳을 자주 오가거나 사이드바를 보통 가려 둔다면 패널을 만들 만합니다. 패널이 있다는 것은 눈에 보이지 않으므로 검색란이나 메뉴를 대신할 수는 없습니다. 그래서 메뉴에 **빠른 검색…** 항목을 단축키와 함께 넣습니다.

- **현재 창 위에 빠른 검색을 표시하세요.** 검색 범위는 현재 창이고 [떠 있는 패널은 글을 입력하기에 적합하지 않습니다](https://developer.apple.com/design/human-interface-guidelines/panels#Best-practices).
- **패널의 글만 읽혀야 합니다.** 메뉴는 작지만 이 패널은 글로 가득한 창 한가운데에 놓입니다. 패널 가장자리에서 잘린 줄은 패널의 행과 이어져 읽힙니다. 그래서 바탕은 불투명한 `floating`이고, 뒤의 창은 [시트 뒤에서처럼](shape-and-depth.md#blur) 흐려집니다. 화면을 캡처해 패널의 가장자리를 따라 읽어 보세요. 패널 밖의 글은 한 단어도 읽히지 않아야 합니다. 입력란 하나가 위쪽을 가로지르고 결과는 그 아래에 있습니다. 입력란의 글과 행의 이름은 한 선에서 시작하고, 선택된 행의 채움은 [그 선보다 바깥으로 나갑니다](layout.md#align).
- **입력란은 움직이지 않습니다.** 패널은 창 위쪽의 정해진 선에 매달려 있고, 결과가 늘면 아래로 커집니다. 가운데에 두면 한 글자 입력할 때마다 입력란이 위아래로 움직입니다.
- **너비는 흔히 나오는 행 중 가장 긴 것에 맞추고,** `measure`를 넘기지 않습니다. 좁은 창에서는 양옆에 `inset-edge`를 남깁니다. 패널의 가장자리가 영역의 구분선과 겹치거나 거의 겹치면 너비를 바꾸세요. 한 선에 놓인 두 가장자리는 하나로 보입니다.
- **높이는 가장 작은 창의 아래쪽 가장자리보다 위에서 끝납니다.** 다 들어가지 않는 것은 스크롤하고, [중간에서 잘린 행](layout.md#scroll)으로 더 있음을 알려 줍니다.
- **입력 전에 [최근에 연 항목](search.md#the-moments-of-a-search)을 보여 주세요.** 현재 위치를 제외한 첫 행을 선택하세요.
- **결과마다 한 줄만 쓰고,** 끝에는 폴더나 날짜처럼 두 행을 구별하는 것만 둡니다. 그래서 이 패널에서는 이름과 행 끝에 있는 것을 찾고, 내용 속의 단어는 찾지 않습니다. 그런 단어는 툴바의 검색란에서 찾습니다. 검색이 이 패널뿐이라면 내용 속의 단어도 찾되 모든 이름 아래에 보여 줍니다. [순서](search.md#order-the-results)와 [찾은 글자의 색](search.md#show-why-a-result-is-there)은 다른 검색과 같습니다.
- **빠른 검색은 즉시 여세요.** 자주 쓰는 기능이므로 별도 효과 없이 [일반적인 등장 방식](motion.md#specifications)을 쓰세요.

| 키 | 하는 일 |
| --- | --- |
| 위쪽 화살표, 아래쪽 화살표 | 행을 고릅니다. 그동안에도 [입력란에 계속 입력할 수 있습니다](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/) |
| Return | 행을 열고 패널을 닫습니다. 초점은 열린 것으로 옮겨 갑니다 |
| Escape 또는 바깥쪽 클릭 | [패널을 닫습니다](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/). 초점은 [원래 있던 곳](accessibility.md#where-focus-goes)으로 돌아가고 선택도 그대로입니다 |
| 단축키 다시 누르기 | 역시 패널을 닫습니다 |

<!-- figure: desktop-quick-search -->

## 창의 처음 크기

첫 실행 이후에는 시스템이 [사용자가 정한 창 크기를 복원합니다](https://developer.apple.com/documentation/swiftui/scene/defaultsize%28width:height:%29). 초기 크기는 앱의 첫인상을 좌우하므로 개발에 쓰는 디스플레이 크기와 관계없이 내용에 맞춰 정하세요.

1. **너비:** 처음에 열려 있는 모든 영역의 기본 너비를 나란히 더한 값입니다. 주요 영역의 너비는 `measure`에 바깥 여백을 더한 값입니다.
2. **높이:** 첫 번째 답이 들어가고, 그 아래로 내용이 이어진다는 것을 알 만큼 더 보이는 높이입니다. 창의 끝에서 딱 맞게 끝나는 목록은 [더 없는 것처럼 보입니다](https://www.nngroup.com/articles/illusion-of-completeness/).
3. **빈 곳을 찾으세요.** 한 영역이 거의 비어 있다면 창이 너무 큰 것입니다. 원래 [visionOS의 창](https://developer.apple.com/design/human-interface-guidelines/windows#visionOS-windows)을 위한 규칙이며, 이 지침에서는 Mac에도 적용합니다.
4. **지원하는 가장 작은 디스플레이에서 열어 보세요.** 메뉴 막대와 Dock이 있어도 창이 모두 들어가야 합니다. 자리가 얼마나 있는지는 [`defaultWindowPlacement`](https://developer.apple.com/documentation/swiftui/scene/defaultwindowplacement%28_:%29)로 알 수 있습니다.
5. **최소 크기:** 사이드바가 사라지고 주요 영역만으로도 쓸 수 있는 데까지 창을 좁혀 보세요. 이 한계는 내용에 따라 정해지고, 창은 기본적으로 [그 한계를 따릅니다](https://developer.apple.com/documentation/swiftui/windowresizability/contentminsize).
6. **확대:** 윈도우 메뉴의 **확대/축소**를 누르면 디스플레이 전체가 아니라 [내용에 알맞은 크기](https://developer.apple.com/design/human-interface-guidelines/the-menu-bar#Window-menu)가 됩니다. SwiftUI에서는 [`windowIdealSize`](https://developer.apple.com/documentation/swiftui/scene/windowidealsize%28_:%29)로 정합니다.

## 플랫폼별 고려 사항

**iPadOS.** 넓은 창에는 사이드바, 목록, 열린 항목으로 된 같은 구조가 맞고, [검색도 같은 자리](https://developer.apple.com/design/human-interface-guidelines/search-fields#iPadOS-macOS)에 둡니다. 달라지는 것은 세 가지입니다. 누르는 것은 [손가락에 맞는 크기](layout.md#platform-considerations)로 만듭니다. 포인터를 올려야 보이는 것이 없도록 행의 동작은 쓸어 넘기기와 컨텍스트 메뉴에 넣습니다. 메뉴 막대는 [숨어 있으므로](devices.md#ipad) 모든 기능을 화면에서 쓸 수 있어야 합니다.

**Windows와 Linux.** 이 장에서 다루지 않습니다. 틀, 메뉴, 단축키는 해당 시스템의 지침을 따르세요.

**웹.** 넓은 창에서 쓰는 웹 앱에는 이 장의 영역, 행, 포인터 규칙을 쓸 수 있습니다. 틀과 단축키 대부분은 [브라우저의 것](structure.md#how-the-structures-differ)입니다. 포인터를 올리면 나타나는 것은 [초점이 갔을 때도 나타나야](controls.md#platform-considerations) 합니다.

## 확인하기

1. 창을 캡처해 흐리게 만들어 보세요. 사이드바나 툴바가 아니라 열린 항목이 가장 눈에 띄나요?
2. 사이드바에 자를 대 보세요. 아이콘이 한 선에, 이름이 한 선에 맞나요?
3. 목록을 따라 포인터를 천천히 내려 보세요. 이름이 밀리거나 짧아지나요? 행 사이에서 채움이 깜박이나요?
4. 다른 앱을 클릭해 보세요. 창이 뒤로 물러나고 선택된 행이 회색이 되나요?
5. 마우스를 치워 두세요. 장소, 항목, 동작을 고르고, 설정을 열고, 빠른 검색을 쓴 다음 입력하던 곳으로 돌아올 수 있나요?
6. 적어 둔 동작을 하나씩 살펴보세요. 모두 메뉴 막대에 있고, 아이콘만 있는 컨트롤에는 모두 툴팁이 있나요?
7. 창을 최대한 작게, 그다음에는 디스플레이만큼 크게 해 보세요. 잘리는 것이 있나요? 글 한 줄이 전체 너비에 걸치나요?
8. 영역마다 절반쯤 스크롤해 보세요. 툴바 아래에서 모든 것이 [흐려지거나 가장자리 뒤로 들어가나요](layout.md#scroll)? 제목은 또렷하게 읽히나요? 밝은 모드와 어두운 모드에서 맨 위로 돌아가 다른 앱으로 전환해 보세요. 첫 행이 선명하고 그 위에 선이 없나요? 창을 끌거나 툴바 버튼을 누를 수 있나요?
9. 시스템 설정에서 사이드바 크기와 강조 색상을 바꿔 보세요. 앱도 따라 바뀌나요?
10. 저장된 상태를 지우고 가장 작은 디스플레이에서 앱을 열어 보세요. 첫 창이 잘리지 않고, 크게 빈 곳도 없나요?
11. 창의 아래쪽이 화면 밖으로 나가도록 옮겨 보세요. 중요한 것이 가려지나요?

## 관련 문서

- [기기](devices.md#mac): Mac에서 앱을 열고, 떠나고, 돌아오기
- [구조](structure.md#in-a-desktop-app): 창, 탭, 명령
- [레이아웃](layout.md#each-pane-has-its-own-grid): 영역과 그 안의 열, 자리를 먼저 내주는 것
- [검색](search.md): 검색의 단계마다 보여 줄 것, 결과의 순서와 행
- [접근성](accessibility.md#work-without-a-pointer): 키보드로 작업하기
- Apple: [macOS 디자인](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos), [사이드바](https://developer.apple.com/design/human-interface-guidelines/sidebars), [툴바](https://developer.apple.com/design/human-interface-guidelines/toolbars), [분할 보기](https://developer.apple.com/design/human-interface-guidelines/split-views), [메뉴 막대](https://developer.apple.com/design/human-interface-guidelines/the-menu-bar), [설정](https://developer.apple.com/design/human-interface-guidelines/settings), [포인팅 기기](https://developer.apple.com/design/human-interface-guidelines/pointing-devices)
