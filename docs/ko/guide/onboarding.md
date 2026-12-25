# 온보딩

온보딩은 제품을 연 사람이 쓸모 있는 첫 결과를 얻을 때까지 이끌어 주며, 그 결과에 필요한 것만 묻습니다.

[써 보기만 해도](https://developer.apple.com/design/human-interface-guidelines/onboarding) 이해할 수 있는 제품이 가장 좋습니다. 시작할 때 도움이 필요하다면 빠르고 즐거운 과정으로 만들고, 원하는 사람만 거치게 하세요. 그러려면 먼저 단계를 덜어 냅니다. 이 장에서는 덜어 내고 남은 것을 두 부분으로 나눠 다룹니다.

- **도입 장면**은 눈으로 보는 장면입니다. 컨트롤, 그래픽 요소, 실제 이미지가 절제된 모습으로 한데 어우러집니다. 완성도는 높아야 하지만 그래픽이 복잡할 필요는 없습니다.
- **단계**는 해야 할 일입니다. 그 일을 끝내야 하는 사람의 입장에서 계획하세요.

## 모범 사례

**먼저 온보딩 없이 시험해 보세요.** 처음 쓰는 사람에게 [온보딩을 뺀 제품](https://www.nngroup.com/articles/mobile-app-onboarding/)을 써 보게 하고, 막히는 곳의 디자인을 고치세요. [간단한 iPhone 앱 네 개를 살펴본 연구](https://www.nngroup.com/articles/mobile-tutorials/)에서 튜토리얼을 읽은 사람은 건너뛴 사람보다 과제를 더 잘 해내지 못했고, 과제를 더 어렵게 느꼈습니다. 복잡한 도구는 이 연구에서 다루지 않았습니다.

**제품을 여는 순간부터 시작하세요.** 경험은 아이콘을 누르거나 파일을 열거나 링크를 따라갈 때 시작되고, 거기서부터 끊기지 않고 이어집니다. 이 지침에서 정한 규칙입니다. 그래도 만드는 일은 둘로 나뉩니다. 온보딩은 실행의 일부가 아니라 [실행이 끝난 뒤에](https://developer.apple.com/design/human-interface-guidelines/onboarding) 오기 때문입니다. 기기마다 누른 뒤 첫 화면까지 무엇이 있는지는 [아이콘에서 시작하기](#start-at-the-icon)에서 설명합니다.

**온보딩을 작업 화면과 분리하세요.** 작업 화면 안, 곧 사이드바와 목록과 툴바 사이에는 절대 넣지 않습니다. 이 지침에서 정한 규칙입니다. 온보딩 대신 작업 화면에 무엇을 보여 줄지는 [작업 화면과 분리하기](#keep-it-apart-from-the-working-screen)에서 설명합니다.

**한 가지 요소로 단계를 이으세요.** 두 화면에 함께 있는 요소는 [화면이 바뀌는 과정을 더 매끄럽게](https://carbondesignsystem.com/elements/motion/choreography/) 합니다. 방법은 [장면 구성하기](#compose-the-scene)에 있습니다.

**읽게 하지 말고 해 보게 하세요.** 사람들은 [직접 해 본 것](https://developer.apple.com/design/human-interface-guidelines/onboarding)을 더 잘 기억합니다. 잘못될 일이 없는 곳에서 실제 동작을 해 보게 하세요.

**긴 둘러보기보다 제자리에서 보여 주는 팁이 낫습니다.** 시작할 때 한꺼번에 안내하지 말고 [지금 하는 일에 맞는 팁](https://developer.apple.com/design/human-interface-guidelines/onboarding)을 보여 주세요. 안내가 먼저 나와야 한다면 짧게 만들고, 많은 것을 기억하게 하지 마세요.

**무엇을 위한 제품인지 알려 주세요.** 앱의 쓰임은 [처음부터 분명해야](https://developer.apple.com/design/human-interface-guidelines/design-principles) 하고, 온보딩에서 [전체 모습](https://developer.apple.com/design/human-interface-guidelines/launching)을 간략히 보여 줄 수 있습니다.

**한 화면에는 한 가지 내용만 담으세요.** 한 화면에 두 가지 이상을 담았다면 [나누는 방법을 검토하고](https://developer.apple.com/design/human-interface-guidelines/writing), 화면의 순서도 생각해 보세요.

**필요한 것만 물으세요.** 질문마다 [왜 묻는지](https://design-system.service.gov.uk/patterns/question-pages/), 받은 답을 어디에 쓸지 알고 있어야 합니다. [기본값을 잘 정하고](https://developer.apple.com/design/human-interface-guidelines/onboarding) 나머지는 나중으로 미루세요. 색처럼 제품의 모양을 정하는 설정은 첫 실행에 [어울리지 않습니다](https://www.nngroup.com/articles/mobile-app-onboarding/).

**쉽게 빠져나갈 수 있게 하세요.** 안내 과정은 [쉽게 건너뛸 수](https://developer.apple.com/design/human-interface-guidelines/design-principles) 있어야 합니다. 다음에 실행할 때는 다시 나타나지 않지만, 도움말이나 설정에서 [다시 찾을 수 있습니다](https://developer.apple.com/design/human-interface-guidelines/onboarding).

**바로 쓸 수 있는 곳에서 끝내세요.** 마지막 단계를 마치면 [쉽게 시작할 수 있는 화면](https://m1.material.io/growth-communications/onboarding.html)으로 이어집니다.

## 온보딩이 필요한지 정하기

위에서부터 읽어 처음으로 맞는 행을 따르세요.

| 상황 | 할 일 | 근거 |
| --- | --- | --- |
| 다시 찾아온 경우 | [지난번에 있던 곳](https://developer.apple.com/design/human-interface-guidelines/launching)으로 돌려보냅니다 | 실행 |
| 링크, 알림, 위젯에서 들어온 경우 | [그 내용](https://developer.apple.com/design/human-interface-guidelines/notifications)을 엽니다 | 알림, [위젯](https://developer.apple.com/design/human-interface-guidelines/widgets) |
| 도움 없이 시작할 수 있는 경우 | 온보딩을 두지 않고 [첫 화면을 채웁니다](#fill-the-first-screen) | [온보딩](https://developer.apple.com/design/human-interface-guidelines/onboarding) |
| 답을 받지 않으면 아무것도 보여 줄 수 없는 경우 | [그 답](https://www.nngroup.com/articles/mobile-app-onboarding/)을 묻고 결과를 보여 줍니다 | 온보딩이 필요한 때 |
| 다른 곳에 있는 데이터를 쓰는 제품인 경우 | 데이터를 가져옵니다. [제품이 알아낼 수 있는 것](https://developer.apple.com/design/human-interface-guidelines/entering-data)을 직접 입력하게 하지 않습니다 | 데이터 입력 |
| 제스처나 사용법 하나가 정말로 새로운 경우 | [한 번 해 보게 합니다](#teach-one-thing-by-doing) | 온보딩이 필요한 때 |

다음은 잘못 판단하기 쉬운 경우입니다.

| 상황 | 결정 | 이유 |
| --- | --- | --- |
| 화면을 이해하기 어려움 | 화면을 고칩니다 | 설명은 명확한 디자인을 [대신하지 못합니다](https://www.nngroup.com/articles/mobile-app-onboarding/) |
| 제품의 장점을 돋보이게 하고 싶음 | 스토어에서 보여 줍니다 | 온보딩을 보는 사람은 [이미 설치했습니다](https://www.nngroup.com/articles/mobile-app-onboarding/) |
| 사람들이 무엇을 좋아하는지 알고 싶음 | [실제로 무엇을 쓰는지 봅니다](https://m1.material.io/growth-communications/onboarding.html) | 사용하는 모습에서 알 수 있는 것을 답하게 할 필요가 없습니다 |
| 새 기능이 생김 | [그 기능이 있는 자리에](https://developer.apple.com/design/human-interface-guidelines/offering-help) 팁을 띄우되, 도움이 될 사람에게만 보여 줍니다 | 첫 실행 안내는 [처음 쓰는 사람](https://m1.material.io/growth-communications/onboarding.html)을 위한 것입니다 |

## 아이콘에서 시작하기

아이콘을 누르면 앱이 실행되고 첫 장면이 나옵니다. 이 과정은 쓰는 사람에게는 하나의 경험이지만 만드는 사람에게는 두 가지 일입니다. 실행은 [빠르게 느껴지기만](https://developer.apple.com/design/human-interface-guidelines/launching#Launch-screens) 하면 되고, 온보딩은 실행이 끝난 뒤에 시작됩니다. 무엇을 누르는지는 기기마다 다릅니다. 홈 화면의 아이콘일 수도 있고, Mac의 Dock이나 Spotlight일 수도 있고, 파일이나 알림, 링크일 수도 있습니다. 들어오는 길은 [기기](devices.md#start-with-the-press)에 정리돼 있습니다. 이 절에서는 누른 뒤 첫 화면이 나올 때까지 무엇이 있는지 설명합니다.

| 기기 | 누른 뒤 첫 화면까지 | 준비할 것 |
| --- | --- | --- |
| iPhone, iPad, Apple TV | 시스템이 [실행 화면](https://developer.apple.com/design/human-interface-guidelines/launching)을 곧바로 보여 주고 금세 첫 화면으로 바꿉니다 | 첫 화면과 거의 같은 실행 화면 |
| Mac | 실행 화면이 [필요하지 않습니다](https://developer.apple.com/design/human-interface-guidelines/launching) | 빨리 준비되는 첫 창 |
| Apple Watch | 역시 실행 화면이 필요하지 않습니다 | [바로 나타나는 콘텐츠](https://developer.apple.com/design/human-interface-guidelines/loading#watchOS). 되도록 불러오는 중이라는 표시가 없어야 합니다 |
| Apple Vision Pro | 역시 실행 화면이 필요하지 않습니다. 기본적으로 앱은 [다른 앱 옆에](https://developer.apple.com/design/human-interface-guidelines/designing-for-visionos) 열립니다 | [창](https://developer.apple.com/design/human-interface-guidelines/launching#visionOS). 나중에 완전한 몰입형이 되는 앱도 마찬가지입니다 |
| Android 12 이상 | 시스템이 [단색 바탕 위에 앱 아이콘](https://developer.android.com/develop/ui/views/launch/splash-screen)을 보여 줍니다 | 라이트와 다크에 쓸 아이콘과 색 |
| 웹 | 페이지 자체가 나타납니다 | [곧바로 볼 수 있는 무언가](https://developer.apple.com/design/human-interface-guidelines/loading) |

**iPhone, iPad, Apple TV의 실행 화면**

- **첫 화면과 거의 같게 만드세요.** 라이트와 다크도 맞춥니다. 둘이 다르면 화면이 [거슬리게 번쩍일](https://developer.apple.com/design/human-interface-guidelines/launching) 수 있습니다.
- **실행 화면은 하나라고 생각하세요.** 아이콘을 누르면 iOS는 [기본 실행 화면](https://developer.apple.com/documentation/bundleresources/information-property-list/uilaunchscreens/uidefaultlaunchscreen)을 보여 줍니다. 문서에 나와 있는 다른 실행 화면은 [URL 스킴](https://developer.apple.com/documentation/bundleresources/information-property-list/uilaunchscreens)용뿐이고, 첫날에만 쓰는 실행 화면은 없습니다. 앱이 첫 화면 전에 단색 하나를 보여 준다면 실행 화면에도 [그 색만](https://developer.apple.com/design/human-interface-guidelines/launching#Launch-screens) 씁니다.
- **글자를 넣지 마세요.** 실행 화면의 글자는 [현지화할 수 없습니다](https://developer.apple.com/design/human-interface-guidelines/launching). 로고는 [첫 화면에 늘 있는 요소일 때만](https://developer.apple.com/design/human-interface-guidelines/launching#Launch-screens) 넣습니다.
- **실행을 볼거리로 만들지 마세요.** 실행 화면은 [예술적 표현을 하는 곳이 아닙니다](https://developer.apple.com/design/human-interface-guidelines/launching#Launch-screens). 환영 인사는 그다음에 시작합니다.

**심벌을 이어 가기**

아이콘은 사람들이 마지막으로 누른 것이고, 앱이 열리면 가장 먼저 찾는 것입니다. 색은 남았는데 심벌이 사라지면 눌러도 아무 데로도 이어지지 않은 듯하고, 뒤따르는 화면은 다른 곳처럼 보입니다. 그러니 누른 것이 그다음에 보이는 것으로 이어지게 하세요. 이 절은 이 지침에서 정한 규칙입니다.

1. **첫 화면에서 심벌에 자리나 역할을 주세요.** 제목 위처럼 한곳에 온전한 모습으로 둘 수 있습니다. 또는 심벌의 부분들이 틀의 모서리나 주요 버튼처럼 페이지의 일부가 되고, 페이지에는 다른 로고를 두지 않을 수도 있습니다. 그러려면 심벌이 서로 떨어진 부분들로 이루어져 있고, 부분마다 페이지에서 쓸 데가 있어야 합니다. 억지로 맞추지는 마세요. 자리도 역할도 없는 심벌은 광고일 뿐이므로, 그때는 실행 화면에 단색만 보여 줍니다.
2. **실행 화면에 같은 심벌을 보여 주세요.** 아이콘의 색 위에, 다른 것 없이 [시각적 중심](aesthetics.md#optical-correction)에 둡니다.
3. **앱을 같은 그림으로 시작하세요.** 앱의 첫 화면에서 심벌의 위치와 크기가 실행 화면과 같아야 합니다. 다르면 심벌이 갑자기 움직인 것처럼 보입니다.
4. **시스템의 전환이 끝나기를 기다리세요.** iOS는 실행 화면을 페이드로 앱 화면으로 바꿉니다. 그사이에 심벌이 움직이면 둘로 보입니다.
5. **그런 다음 심벌을 제자리로 옮기고,** 심벌이 지나간 뒤에 글이 나타나게 하세요. 같은 심벌 하나가 움직이는 것이므로, 움직임을 페이드로 대신하지 않습니다. 심벌의 부분들이 컨트롤이 된다면 [각 부분의 모양이 바뀌어야](cases/scan.md#how-it-is-built) 하며, 다른 것으로 교체하지 않습니다. [동작 줄이기](motion.md#reduced-motion)가 켜져 있으면 모두 곧바로 제자리에 있습니다.
6. **화면을 터치하면 도입 장면을 바로 끝내세요.** 그 터치는 아래에 있는 버튼에도 그대로 전달됩니다.

다음 날부터 앱은 지난번에 보던 내용으로 열리므로 심벌이 들어갈 자리가 없습니다. 이때 심벌은 실행 화면과 함께 사라지기만 하면 됩니다. 이는 로고를 [첫 화면에 늘 있는 요소일 때만](https://developer.apple.com/design/human-interface-guidelines/launching) 실행 화면에 넣는다는 규칙에 이 지침이 둔 예외입니다. 움직임을 보여 주려고 페이지를 늦추지 마세요. Android에서는 시스템이 아이콘을 먼저 보여 주고, 아이콘이 사라질 때 [앱에서 애니메이션을 줄 수 있습니다](https://developer.android.com/develop/ui/views/launch/splash-screen#customize-animation).

**실제 속도로 녹화해 확인하세요.** 아이콘을 누르는 순간부터 녹화합니다. 실행 화면과 앱을 한 장씩 보면 둘 다 맞아도, 그 사이에서는 심벌이 둘로 보일 수 있습니다.

**첫 장면**

- **불러올 것이 있으면 틀부터 보여 주고,** 나머지는 [도착하는 대로](https://developer.apple.com/design/human-interface-guidelines/loading) 채우세요. [큰 파일을 불러오는 동안](https://developer.apple.com/design/human-interface-guidelines/onboarding) 시작하지 못하게 막지 마세요. 첫 장면의 이미지는 [앱 안에 넣는 방법](https://developer.apple.com/design/human-interface-guidelines/onboarding)도 검토하세요.
- **스플래시 화면은 필요할 때만 쓰세요.** 실행 화면이 아니라 [온보딩의 첫머리](https://developer.apple.com/design/human-interface-guidelines/launching)에 두고, [한눈에 볼 만큼만](https://developer.apple.com/design/human-interface-guidelines/onboarding) 보여 줍니다. 심벌 하나만 가운데에 둘 때의 위치는 [심미성](aesthetics.md#optical-correction)에서 설명합니다.

**그다음부터 열 때**

- **멈춘 곳으로 돌려보내세요.** 스크롤 위치와 창까지 [그만둔 때의 상태](https://developer.apple.com/design/human-interface-guidelines/launching) 그대로 되살립니다. 실행 화면은 첫날과 같지만, 앱이 가장 먼저 보여 주는 것은 지난번에 보던 내용입니다. 환영 인사는 [처음 쓰는 사람](https://m1.material.io/growth-communications/onboarding.html)에게만 합니다.
- **누른 것을 여세요.** [위젯](https://developer.apple.com/design/human-interface-guidelines/widgets)이나 [알림](https://developer.apple.com/design/human-interface-guidelines/notifications)은 시작 페이지가 아니라 그 내용으로 이어집니다.

> **독서 앱의 예입니다.** 위의 규칙을 적용했습니다. *피할 예:* 아이콘 → 흰 화면 → 로고 → “Welcome” → **Next**. *iPhone과 iPad:* 아이콘 → 같은 색 위의 같은 심벌 → 심벌이 제목 위로 옮겨 가고 첫 선택지와 버튼이 나타남. *Mac(그림에는 없음):* Dock의 아이콘 → 그 선택지가 있는 창. *다음 날부터:* 아이콘 → 실행 화면이 있다면 같은 실행 화면 → 읽다가 멈춘 페이지.

<!-- figure: onboarding-from-icon -->

## 작업 화면과 분리하기

이 절은 이 지침에서 정한 규칙입니다. 작업 화면의 메뉴와 도구 사이에 그래픽이 있으면 어디까지가 소개이고 무엇이 도구인지 구분할 수 없습니다. 이 지침이 첫 실행의 형태를 정한 것은 Mac에서 하는 경우와, iPhone에서 연결처럼 짧은 작업 하나를 하는 경우뿐입니다. 그 밖의 경우에도 작업 화면과 분리하되, 형태는 플랫폼의 지침을 따르고 그 선택을 [가정으로 표시하세요](planning.md#best-practices).

| 상황 | 보이는 것 |
| --- | --- |
| 제품을 처음 열었고 설정할 것이 있음 | Mac에서는 창에 온보딩만 보입니다. iPhone에서 주소와 키 입력처럼 짧은 작업 하나라면 앱 위에 [폼 시트](#a-sheet-or-the-middle)가 뜨고, 앱에는 연결된 것이 없다는 말만 있습니다. 그래서 잠시 나타난 화면임을 알 수 있습니다. 여러 단계를 거치거나 카메라를 쓴다면 전체 화면으로 보여 줍니다. 어느 경우에도 작업 화면의 사이드바, 탭, 검색, 툴바는 들어가지 않습니다 |
| 다시 찾아왔는데 연결이 끊겨 있음 | 평소 배치 그대로인 작업 화면이 보입니다. 이전 콘텐츠가 있으면 그대로 두고, 경고 대신 [눈에 덜 띄는 레이블](https://developer.apple.com/design/human-interface-guidelines/alerts)을 붙입니다. 콘텐츠가 없으면 그 자리에 [상태](planning.md#plan-the-states)를 보여 줍니다. 환영 인사와 그래픽은 없습니다 |
| 다시 로그인해야 계속할 수 있음 | 로그인에 필요한 것이 시트나 카드 없이 [한가운데에 바로](#a-sheet-or-the-middle) 보입니다. 뒤에 있는 콘텐츠는 아무도 읽을 수 없을 만큼 강하게 흐려집니다 |
| 그 밖에 직접 해결해야 할 예외가 생김 | 작업 화면 위에 폼 시트가 뜹니다. 시트는 [짧은 작업 하나](https://developer.apple.com/design/human-interface-guidelines/sheets)를 위한 것이고, 제목에서 [그 작업이 무엇인지](https://developer.apple.com/design/human-interface-guidelines/modality) 말합니다 |

- **제품의 심벌은 한 번만 보여 주세요.** 심벌로 그래픽을 만들었다면 화면에 로고를 또 넣지 않습니다. 이 지침에서 정한 규칙입니다. 지금 어떤 앱을 쓰고 있는지 [다시 알려 줄 필요는 거의 없습니다](https://developer.apple.com/design/human-interface-guidelines/branding).

### 시트로 띄울지 가운데에 둘지

- **폼 시트는 닫을 수 있습니다.** 사람들은 [아래로 쓸어내려 닫을 수 있다고](https://developer.apple.com/design/human-interface-guidelines/sheets#iOS-iPadOS) 생각합니다. [닫는 방법도 눈에 잘 띄어야](https://developer.apple.com/design/human-interface-guidelines/modality#Best-practices) 합니다. 시트 뒤의 앱에는 연결된 것이 없다는 말과, 같은 단계로 가는 [버튼](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices)을 둡니다. iPhone을 세로로 들면 시트 위로 [앱의 일부가 보입니다](https://developer.apple.com/documentation/uikit/uimodalpresentationstyle/formsheet). 가로로 돌렸을 때처럼 높이가 낮으면 같은 시트가 화면을 채웁니다.
- **시트는 짧은 일에 씁니다.** 여러 단계를 거치거나 카메라를 쓴다면 [전체 화면](https://developer.apple.com/design/human-interface-guidelines/sheets#Best-practices)으로 보여 주세요. [코드를 스캔해 연결하기](cases/scan.md)가 그런 과정입니다. 이 과정은 뒤에 아무것도 없는 첫 화면 자체이고, 시트는 **다른 연결 방법** 같은 보조 경로에만 씁니다. 나중에 연결을 하나 더 추가할 때는 같은 화면에 닫는 방법을 더하고 도입 장면은 뺍니다. 이 지침에서 정한 규칙입니다.
- **다시 로그인하는 화면은 가운데에 둡니다.** 뒤의 콘텐츠가 비쳐 보이면 안 되므로 시트나 카드를 쓰지 않습니다. 이 지침에서 정한 규칙입니다. 블러가 콘텐츠를 완전히 가려야 하므로 시트 뒤에 쓰는 블러로는 [부족합니다](shape-and-depth.md#blur). 가운데가 어디인지는 [심미성](aesthetics.md#optical-correction)에서 설명합니다.

<!-- figure: onboarding-apart -->

## 장면 구성하기

첫 실행의 재료는 세 가지입니다. 셋이 한 장면에 자연스럽게 어우러지고, 전체는 절제된 모습을 유지합니다. 이 지침에서 정한 규칙입니다.

- **인터페이스:** 버튼, 입력란, 행 등.
- **그래픽 요소:** 반복, 잘라 내기, 위치 등.
- **실제 이미지:** 사진, 스캔한 자료, 사물, 지도, 표지 등.

예를 들어 사진이 곧 선택지가 되고, 반복되는 눈금이 슬라이더가 되고, 실제 행이 제품이 하는 일을 보여 줍니다. 아직 인터페이스를 모르는 사람은 [화면을 그린 그림이 실제로 쓸 수 있는 것인지 구분하지 못합니다](https://m1.material.io/growth-communications/onboarding.html). 그래도 인터페이스의 일부를 보여 줄 수는 있습니다. 이 지침에서 정한 규칙입니다. 되도록 [직접 써 볼 수 있게](https://developer.apple.com/design/human-interface-guidelines/onboarding) 하세요. [코드를 스캔해 연결하기](cases/scan.md)가 그런 장면의 본보기입니다.

### 이미지 고르기

이미지마다 [초점을 하나](https://m1.material.io/growth-communications/onboarding.html) 두세요. 화면이 여러 개라면 [서로 이어지게 합니다](https://m1.material.io/growth-communications/onboarding.html). 예를 들어 돌아갈 페이지나 보낼 사진처럼 한 가지를 모든 화면에 보여 줍니다.

**그림이 아니라 아이디어가 달라야 합니다.** 고를 수 있게 장면을 여러 개 제안한다면 [저마다 다른 아이디어](planning.md#offer-alternatives)를 담으세요. 이 지침에서 정한 규칙입니다.

### 상황에 따라 고르기

| 상황 | 보여 줄 것 |
| --- | --- |
| 시작점을 고름 | 선택지 자체. 무엇을 고르는지에 따라 이어지는 내용이 [눈에 띄게 달라져야](https://m1.material.io/growth-communications/onboarding.html) 합니다 |
| 접근 권한을 요청함 | [허용하면 얻는 것](https://www.nngroup.com/articles/permission-requests/) |
| 이메일, 코드, 결제 정보 같은 것을 묻기만 함 | 입력란. [주의를 빼앗지 않습니다](https://developer.apple.com/design/human-interface-guidelines/motion) |
| 기다려야 함 | [이미 준비된 것](https://developer.apple.com/design/human-interface-guidelines/loading). 나머지는 차차 채웁니다 |

### 절제하기

- **아이디어에 필요한 것만 보여 주세요.** 이미지는 [꼭 필요한 것만 남깁니다](https://m1.material.io/growth-communications/onboarding.html). 말이 더 잘 전한다면 말로 쓰고 [첫 질문](#build-one-step)으로 넘어가세요. 크기를 정하는 방법은 [심미성](aesthetics.md#proportion)에서 설명합니다.
- **이유 없이 바탕을 깔지 마세요.** 회색 영역에는 [역할](color.md#choose-a-gray)이 있어야 합니다. 온보딩의 한 단계라는 것만으로는 역할이 되지 않습니다.
- **색은 절제하되 없애지는 마세요.** 이 지침에서 정한 규칙입니다. 역할이 있어 남겨야 하는 색은 [색](color.md#best-practices)에서 설명합니다.
- **계속 움직이는 것은 멈출 수 있어야 합니다.** 언제 필요한지는 [모션](motion.md#several-movements-at-once)에서 설명합니다.
- **버튼은 나타나자마자 동작해야 합니다.** 되도록 [애니메이션이 끝나기를](https://developer.apple.com/design/human-interface-guidelines/motion) 기다리게 하지 않습니다.

### 단계에서 단계로 이어 가기

두 단계에 함께 나타나는 것은 [두 단계를 이어 줍니다](https://carbondesignsystem.com/elements/motion/choreography/). 그래서 글이 바뀌는 동안 새 자리로 옮겨 갈 수 있고, 마지막 단계에서는 제품 안에 자리를 잡을 수 있습니다. [이미지, 글, 버튼의 스타일](https://m1.material.io/growth-communications/onboarding.html)은 처음부터 끝까지 같게 유지하세요. 움직임은 [화면 사이의 전환](motion.md#from-one-screen-to-the-next)에 있습니다.

### 그래픽이 없을 때

사진이나 일러스트가 없으면 제품 안에 있는 것이 그래픽이 될 수 있습니다. 예를 들면 다음과 같습니다.

1. **콘텐츠가 그래픽이 됩니다.** 책의 한 페이지, 일정이 적힌 한 주, 녹음의 파형입니다.
2. **실제 요소가 그래픽이 됩니다.** 실제 크기의 행, 카드, 알림 하나가 여러 상태로 바뀌는 모습입니다.
3. **작업에 쓰는 도구가 그래픽이 됩니다.** 코드를 찾는 틀을 예로 들 수 있습니다. [코드를 스캔해 연결하기](cases/scan.md)의 틀은 심벌로 만들었고, 단계마다 역할이 있으며, 할 일이 끝나면 사라집니다.

다음 두 가지는 그래픽으로 치지 않습니다. 이 지침에서 정한 규칙입니다.

- **크게 키운 글자.** 이미 글이 있는 화면에서 단어 하나를 아주 크게 쓰는 것은 아이디어가 아닙니다. 읽을 것만 늘어납니다.
- **추상적인 도형.** 뜻도 없고 아름답지도 않은 것을 말합니다. [브랜드는 콘텐츠에 자리를 양보해야](https://developer.apple.com/design/human-interface-guidelines/branding) 하며, 브랜드만 보여 주는 공간은 콘텐츠의 자리를 빼앗습니다.

### 완성도가 낮아 보이게 하는 것

| 실수 | 이유 | 대신 |
| --- | --- | --- |
| 뜻이 없는 그래픽 | 빈자리만 채웁니다. 이 지침에서 정한 규칙입니다 | 제품 안에 있는 것을 쓰거나 그래픽을 빼기 |
| 페이지마다 다른 스타일 | [시각적 연속성](https://m1.material.io/growth-communications/onboarding.html)이 깨집니다 | 처음부터 끝까지 같은 스타일 |
| 동작하지 않는 컨트롤을 그린 그림 | [누를 수 있는 것인지](https://m1.material.io/growth-communications/onboarding.html) 알 수 없습니다 | 실제로 동작하는 요소 |
| 모든 것이 계속 움직임 | [주의를 흩뜨리고](https://developer.apple.com/design/human-interface-guidelines/motion), [멈출 수도](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) 없습니다 | 움직임을 줄이고, 계속되는 것은 멈출 수 있게 하기 |

### 장면 점검하기

- 모든 그래픽이 이 장면에서 뜻이 있나요?
- [무엇이 컨트롤이고 무엇이 그림인지](https://m1.material.io/growth-communications/onboarding.html) 구분할 수 있나요?
- [초점이 하나](https://m1.material.io/growth-communications/onboarding.html)인가요? 그래픽이 제목과 버튼처럼 [꼭 필요한 것](https://developer.apple.com/design/human-interface-guidelines/branding)의 자리를 남겨 두나요?
- [단계마다 다음 단계로 이어 주는 것](https://m1.material.io/growth-communications/onboarding.html)이 있나요?

<!-- figure: onboarding-scene -->

## 단계의 형태 고르기

아래의 선택은 이 지침에서 정한 규칙입니다.

| 상황 | 형태 |
| --- | --- |
| 한 번만 하고, 중간에 나가지 않고 끝냄 | [한 화면에 질문 하나](#build-one-step) |
| 무언가를 설치하거나 다른 곳에서 로그인하느라 중간에 나갔다가 돌아옴 | 단계마다 한 줄씩 있는 페이지 하나 |

여러 번에 나눠서 해야 할 때도 [할 일을 모은 페이지 하나](https://design-system.service.gov.uk/patterns/complete-multiple-tasks/)가 어울립니다. 이런 페이지는 다음과 같이 만듭니다.

- **지금 할 단계는 펼쳐 둡니다.** 진한 버튼은 이 단계에만 있습니다.
- **마친 단계는 접습니다.** 번호 자리에 체크 표시를, 줄 끝에 답을 보여 줍니다. 다시 펼쳐 고칠 수 있습니다.
- **아직 할 수 없는 단계**에는 번호와 이름만 보여 줍니다.
- **마무리도 같은 페이지에 나타납니다.** 한 문장과 함께, 본래 하려던 일을 시작하는 버튼을 보여 줍니다.

이 페이지에는 “3단계 중 2단계” 같은 표시가 필요 없습니다. 이때도 [작업 화면과는 분리합니다](#keep-it-apart-from-the-working-screen).

## 단계 하나 만들기

[한 화면에 질문 하나로 시작하세요](https://design-system.service.gov.uk/patterns/question-pages/). 서로 관련된 입력란은 여러 개를 함께 둘 수 있습니다. 위에서부터 차례로 둡니다.

1. **뒤로 가기.** 모든 단계에 [돌아가는 방법](https://design-system.service.gov.uk/patterns/question-pages/)이 있어야 합니다.
2. **제목.** 질문이나, 무엇에 관한 단계인지 말하는 [짧은 문구](https://design-system.service.gov.uk/patterns/question-pages/)입니다. 이 지침은 “Name of the shared space”처럼 명사구로 쓰도록 정했습니다.
3. **이유.** 답하는 데 도움이 되거나 답을 어디에 쓰는지 알려 주는 [짧은 한 문장](https://design-system.service.gov.uk/patterns/question-pages/)입니다. “Everyone you invite sees this name.”은 이유입니다. “더 나은 경험을 위해서입니다.”는 [이유가 아닙니다](https://www.nngroup.com/articles/permission-requests/). 마침표를 찍은 완전한 문장으로 쓰세요. 이 지침에서 정한 규칙입니다.
4. **답.** 되도록 [입력하는 대신](https://developer.apple.com/design/human-interface-guidelines/entering-data) 고르게 하세요. [적당한 값](https://developer.apple.com/design/human-interface-guidelines/entering-data)을 미리 채우되, 비밀번호는 절대 채우지 않습니다. 슬라이더가 주된 방법이라면 [입력란을 더하세요](https://design-system.service.gov.uk/patterns/question-pages/). 슬라이더를 쓰기 어려운 사람도 있기 때문입니다.
5. **주요 버튼.** 다음 단계로 넘어가기만 하는 단계에서는 **계속**처럼 [진행을 뜻하는 말 하나](https://developer.apple.com/design/human-interface-guidelines/writing)를 매번 똑같이 씁니다. 무언가를 실행하는 단계에서는 **Create space**처럼 무엇을 하는지 말하는 [동사](https://developer.apple.com/design/human-interface-guidelines/buttons)를 씁니다. 답이 비어 있는 동안 버튼이 어떻게 동작하는지는 [컨트롤](controls.md#when-the-button-cannot-work-yet)에서 설명합니다.

- **골랐다고 해서 저절로 넘어가지 않게 하세요.** 무언가를 골랐을 때 예고 없이 [다음으로 넘기면 안 됩니다](https://www.w3.org/WAI/WCAG22/Understanding/on-input.html). 버튼을 눌러야 넘어갑니다.
- **같은 것을 두 번 묻지 마세요.** 같은 과정에서 앞서 입력한 내용은 [미리 채우거나 고를 수 있게 합니다](https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html).
- **잘못된 것은 바로 알려 주세요.** 무엇이 잘못됐고 어떻게 고치는지 [입력란 옆에](https://developer.apple.com/design/human-interface-guidelines/writing) 씁니다.

<!-- figure: onboarding-question -->

## 단계가 실패했을 때

실패는 경고가 아니라 그 단계 안에서 보여 주세요. 제목은 [무슨 일이 일어났는지](https://design-system.service.gov.uk/components/error-message/) 말하고, 이유는 무엇을 하면 되는지 말하고, 주요 버튼은 그 일을 합니다. 셋은 원래 그 단계의 제목, 이유, 버튼이 있던 자리에 그대로 놓이므로, 사람들은 이미 보고 있던 곳에서 답을 찾습니다. 이 자리와 아래의 표는 이 지침에서 정한 규칙입니다.

주요 버튼을 정하려면 이렇게 물어보세요. **지금 가진 것을 아직 쓸 수 있나요?**

| 코드나 키처럼 지금 가진 것 | 주요 버튼 | 보조 버튼 |
| --- | --- | --- |
| 아직 쓸 수 있지만 아무도 응답하지 않음 | 같은 것으로 다시 시도 | 새것으로 시작 |
| 이미 썼거나 기한이 지남 | 새로 받기 | 이미 있는 것 가져오기 |
| 읽지 못함 | 다시 가져오기 | 새로 받기 |
| 접근 권한이 꺼져 있음 | **설정 열기** | 권한이 필요 없는 방법 |
| 이 기기에서 할 수 있는 일이 없음 | 없음. 누가 도와줄 수 있는지 알려 줍니다 | 처음부터 다시 시작 |

- **아는 것만 말하세요.** 쓸 말은 [글쓰기](writing.md#errors)에 있습니다. 거부하는 것이 옳을 때도 있습니다. 두 숫자가 달랐다면 연결하지 않은 것이 맞다고 알려 주세요.
- **원인이 사라지면 이어서 진행하세요.** 사람들이 설정을 켜거나 네트워크가 다시 연결되면, 버튼을 또 누르지 않아도 한 번 더 시도합니다. 그렇게 한다는 것을 사람들이 떠나기 전에 알려 주세요. “설정에서 켜 주세요. 돌아오면 연결을 계속합니다.” 제품이 그렇게 할 수 없다면 어떤 버튼을 눌러야 하는지 알려 줍니다. 결제나 이미 승인된 코드처럼 한 번만 처리돼야 하는 것은 제품이 절대 저절로 되풀이하지 않습니다. 이 지침에서 정한 규칙입니다.
- **사람들이 읽는 시간은 제한 시간에 넣지 마세요.** 사람에 따라 [시간이 더 필요하기도](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html) 합니다. 시스템이 무언가를 묻는 동안에는 오래 걸렸다는 이유로 실패로 처리하지 않으며, 뒤에 있는 페이지는 어떤 답을 골라야 계속할 수 있는지 알려 줍니다. 코드의 유효 시간처럼 사람을 보호하는 제한 시간만 계속 흐릅니다.
- **화면을 켜 두세요.** 화면이 잠길 때 단계가 중단된다면, 사람들이 기기를 들고 기다리는 동안 화면이 꺼지지 않게 합니다. 이 지침에서 정한 규칙입니다.

## 다른 사람의 도움이 필요할 때

코드나 키, 승인할 권한이 다른 사람에게 있을 때가 있습니다. 기다리는 사람이 상대가 할 일까지 설명하게 하지 마세요. 이 절은 이 지침에서 정한 규칙입니다.

1. **완성된 메시지를 준비하세요.** 버튼 하나로 시스템의 공유 시트를 엽니다. 메시지에는 무엇이 필요한지, 언제 해야 하는지, 다른 기기에서 할 일을 한 단계씩 적습니다. 메뉴 이름은 그 기기에 보이는 그대로 씁니다.
2. **부탁했다는 것을 기억하세요.** 돌아온 사람에게도 같은 첫 페이지를 보여 주되, 문장은 받은 답으로 무엇을 하면 되는지 알려 주는 말로 바꾸고 답을 가져오는 방법도 바로 보이게 합니다. 메시지가 도착했다고 말하지는 마세요. 보냈다는 것만 알 수 있습니다.
3. **답을 쉽게 가져올 수 있게 하세요.** 답장에는 코드와 그 코드로 할 일을 담습니다. 메시지를 통째로 붙여 넣으면 제품이 그 안에서 코드를 찾습니다.
4. **시간제한은 시작되기 전에 알려 주세요.** 부탁하는 메시지에 적습니다. “초대는 10분 동안 쓸 수 있습니다. 함께 있거나 통화하고 있을 때 만들어 주세요.” 그런 다음 코드 옆에 남은 시간을 보여 줍니다.

## 두 기기를 함께 쓸 때

사람들은 두 화면을 번갈아 보므로 둘을 한 장면으로 계획하세요. [코드를 스캔해 연결하기](cases/scan.md#what-both-screens-show)처럼 순간마다 한 행을 두고 두 화면을 나란히 적습니다. 이 절은 이 지침에서 정한 규칙입니다. 행마다 다음을 확인하세요.

1. **한 번에 한 기기만 물어봅니다.** 다른 기기는 누가 무엇을 해야 하는지 알려 줍니다.
2. **같은 것은 같은 말로 부릅니다.** 휴대폰이 컴퓨터의 버튼을 기다린다면, 컴퓨터에 적힌 그대로 버튼 이름을 씁니다.
3. **바뀌는 것은 제자리에서 바뀝니다.** 코드가 숫자로 바뀌면 숫자는 코드가 있던 자리의 가운데에 놓입니다. 필요 없어진 것은 사라지지만 그 자리는 남습니다. 그래서 카메라나 손가락 아래에서 아무것도 밀리지 않습니다.
4. **변화는 보고 있는 화면에서 시작합니다.** 다른 화면은 조금 늦게 따라가므로 둘 다 볼 수 있습니다.
5. **비교는 기기가 하고, 허용은 사람이 합니다.** 다른 화면의 숫자처럼 기기가 직접 확인할 수 있는 것은 사람에게 맡기지 마세요. 기기가 할 수 없을 때만 부탁합니다. 동의는 접근을 허용하는 기기에서 한 번만 받고, 무엇이 들어오는지 밝힙니다. 기기의 종류와 이름, 그리고 누가 쓸 기기인지 알려 줍니다. 상대에게도 누구의 것에 접근하는지 보여 줍니다. 숫자가 같다고 해서 맞는 사람을 초대했다는 뜻은 아니기 때문입니다. 페이지를 쓸어 넘겨 닫는 것은 답으로 치지 않습니다.
6. **두 화면 모두 [어떻게 끝났는지](https://www.nngroup.com/articles/visibility-system-status/) 알려 줍니다.** 한 사람이 거절했다면 상대에게도 실패했다고만 하지 말고, 거절했다고 알려 줍니다.

여기에서는 디자인만 다룹니다. 방식이 안전한지는 보안을 아는 사람에게 확인받으세요.

## 화면의 틀 유지하기

단계가 바뀌면 질문과 답이 바뀌고, 단계를 잇는 것은 새 자리로 옮겨 갑니다. 나머지는 [사람들이 예상하는 자리에 그대로](https://developer.apple.com/design/human-interface-guidelines/design-principles) 있습니다. 옆으로 넘기는 캐러셀에서도 [버튼은 한자리에 있습니다](https://m1.material.io/growth-communications/onboarding.html).

| 부분 | 단계가 바뀔 때 | 움직임 |
| --- | --- | --- |
| 제목, 이유, 답 | 바뀝니다 | `refocus()`. 셋이 하나처럼 함께 바뀝니다 |
| 단계를 잇는 것 | 그대로 남고, 위치나 크기만 달라집니다 | `move` |
| 주요 버튼 | 그대로 있습니다. 그 안에서 새 단어가 또렷해집니다 | 없음. 단어에는 `refocus()` |
| 뒤로 가기와 진행 상황 | 그대로 있습니다. 진행 상황의 숫자만 바뀝니다 | 없음 |
| 이것들을 감싸는 시트나 열 | 그대로 있습니다. 짧은 두 번째 단계로 넘어가며 시트가 높아진다면 팝오버처럼 [애니메이션을 주어](https://developer.apple.com/design/human-interface-guidelines/popovers) 새 시트로 보이지 않게 합니다 | 높이에는 `move` |

움직임은 [스프링과 곡선](motion.md#spring-or-curve)에 나오는 것을 씁니다.

- **휴대폰:** 화면의 [가운데와 아래쪽에 손이 더 쉽게 닿으므로](https://developer.apple.com/design/human-interface-guidelines/designing-for-ios) 버튼을 그곳에 둡니다. [키보드가 열려 있을 때도](planning.md#plan-the-states) 마찬가지입니다.
- **직접 그린 시트:** 네 변의 여백이 서로 맞아야 합니다. 값은 [컨트롤](controls.md#sheets-and-menus)에 있습니다.
- **뒤로 가면 앞서 고른 답이 보입니다.** 단계는 [마지막으로 본 모습](https://design-system.service.gov.uk/patterns/question-pages/) 그대로입니다.

<!-- figure: onboarding-frame -->

## 진행 상황, 건너뛰기, 나가기

- **진행 상황은 도움이 될 때만 보여 주세요.** [먼저 없이 시험해 봅니다](https://design-system.service.gov.uk/patterns/question-pages/). 필요하다면 “4단계 중 2단계” 같은 간단한 한 줄로 충분하고, 숫자가 정확할 때만 씁니다. [설정 과정이 길면](https://developer.android.com/design/ui/mobile/guides/patterns/onboarding) 진행 상황을 [보여 주는 것](https://www.nngroup.com/articles/wizards/)이 좋습니다.
- **건너뛰는 방법은 늘 보이게 하세요.** 둘러보기를 지나치는 방법은 [분명하게, 항상](https://developer.android.com/design/ui/mobile/guides/patterns/onboarding) 있어야 합니다. 답을 받지 않으면 아무것도 보여 줄 수 없는 질문은 둘러보기가 아니므로 [답을 받으세요](#decide-whether-you-need-it).
- **건너뛴 것은 실제로 쓰이는 자리에 남겨 두세요.** [빈 상태](https://www.nngroup.com/articles/empty-state-interface-design/)나 설정에 둡니다.
- **나가도 답은 모두 남아 있어야 합니다.** [그만두었다가 나중에](https://www.nngroup.com/articles/wizards/) 같은 단계에서 이어 갈 수 있습니다.
- **대등한 두 선택지는 똑같이 보이게 하세요.** [크기가 같은](https://developer.apple.com/design/human-interface-guidelines/buttons) 버튼은 한 묶음의 선택지로 보입니다. 어느 쪽도 권하지 않는다면 스타일도 같게 합니다.
- **끝나면 끝났다고 알려 주세요.** **완료**처럼 [끝났음을 보여 주는 말](https://developer.apple.com/design/human-interface-guidelines/writing)로 마무리합니다.
- **기다림과 끝을 한 페이지에서 보여 주세요.** 주된 문장은 제자리에 둡니다. 그 아래 한 줄로 아직 무엇을 기다리는지 알려 줍니다. 기다리던 것이 끝나면 스피너 자리에 체크 표시가 나타나고, 이 줄만 바뀝니다. 이 지침에서 정한 규칙입니다.

## 한 가지를 직접 해 보며 익히게 하기

[이런 과정이 필요 없다면](https://developer.apple.com/design/human-interface-guidelines/onboarding) 가장 좋습니다. [정말로 새로운](https://www.nngroup.com/articles/mobile-app-onboarding/) 것이 있다면 다음과 같이 하세요.

1. 무엇을 하면 무엇을 얻는지 [한두 문장](https://developer.apple.com/design/human-interface-guidelines/offering-help)으로 말합니다. “탭을 아래로 끌면 보관됩니다.”
2. 잘못될 일이 없는 곳에서 [실제 컨트롤로](https://developer.apple.com/design/human-interface-guidelines/onboarding) 해 보게 합니다. 글은 [컨트롤 가까이](https://developer.apple.com/design/human-interface-guidelines/onboarding)에 둡니다.
3. [방금 익힌 것을 쓸 수 있는](https://m1.material.io/growth-communications/onboarding.html) 곳으로 이어 갑니다.

[표준 컨트롤이나 기기 사용법](https://developer.apple.com/design/human-interface-guidelines/onboarding)은 설명하지 마세요. [동작이 세 번을 넘으면](https://developer.apple.com/design/human-interface-guidelines/offering-help) 팁으로 알려 주기에는 많습니다. 어디에서나 쓰는 제스처는 [한 번 설명하면](https://developer.apple.com/videos/play/wwdc2018/803/) 쓰면서 익히게 됩니다. 드물게 쓰는 제스처는 잊어버립니다.

*아쉬운 예:* 페이지 다섯 장에 저마다 다른 그림, 기능 하나, **Next** 버튼. *나은 예:* 바로 쓸 수 있는 목록에 “Swipe this to finish it.”이라고 적힌 행 하나.

<!-- figure: onboarding-doing -->

## 계정과 접근 권한은 늦게 요청하기

**계정.** [로그인은 되도록 뒤로 미루세요](https://developer.apple.com/design/human-interface-guidelines/managing-accounts). 먼저 둘러보게 하고, 구매처럼 계정이 필요한 일을 하려 할 때 요청합니다. 시작부터 앞을 막는 것만큼 [사람들을 불쾌하게 하는 일](https://www.nngroup.com/articles/login-walls/)은 드뭅니다. 계정 없이는 아무것도 할 수 없다면 [그 화면에서](https://developer.apple.com/design/human-interface-guidelines/managing-accounts) 계정이 왜 필요한지 알려 주세요.

**접근 권한.** [기능을 쓸 때](https://developer.apple.com/design/human-interface-guidelines/privacy) 요청하세요. 그래야 왜 필요한지 압니다.

| 접근 권한 | 요청할 때 |
| --- | --- |
| 마이크, 카메라, 사진, 위치 | [권한이 필요한 것을 누를 때](https://www.nngroup.com/articles/permission-requests/) |
| 알림 | [앱을 어느 정도 알고](https://developer.android.com/develop/ui/views/notifications/notification-permission) 알림을 받을 이유가 생겼을 때 |
| 없으면 제품이 동작하지 않는 것 | [온보딩에서](https://developer.apple.com/design/human-interface-guidelines/onboarding), 이유와 함께 |

요청하는 자리만으로 이유를 알 수 없다면 시스템이 묻기 전에 화면 하나를 보여 줄 수 있습니다. 이 화면에는 시스템의 질문을 여는 **계속** 같은 [버튼 하나](https://developer.apple.com/design/human-interface-guidelines/privacy)만 두고, 빠져나가는 다른 방법은 두지 않습니다. 버튼 이름을 **허용**이라고 하지 말고, 시스템 질문을 그린 그림도 보여 주지 마세요. 허용하지 않았다면 [그 기능이 있어야 할 자리](https://www.nngroup.com/articles/permission-requests/)에 무엇이 빠졌는지 설명하고 [설정으로 가는 링크](https://developer.apple.com/design/human-interface-guidelines/writing)를 둡니다.

## 첫 화면 채우기

빈 화면은 [다음에 할 일을 알려 주고](https://developer.apple.com/design/human-interface-guidelines/writing) 그 일을 하는 버튼을 보여 줍니다. 오류로 오해하지 않도록 [비어 있다는 것도](https://www.nngroup.com/articles/empty-state-interface-design/) 알려 줍니다. 빈 화면에는 다음을 보여 줄 수 있습니다.

- **사용자의 콘텐츠.** 다른 곳에서 [가져오거나](https://developer.apple.com/design/human-interface-guidelines/entering-data) 답을 바탕으로 만듭니다.
- **실제로 할 일 하나.** [가장 중요한 첫 동작](https://m1.material.io/growth-communications/onboarding.html)을 앞에 둡니다.
- **[예시 콘텐츠](https://carbondesignsystem.com/patterns/empty-states-pattern/).** 이것저것 시험해 볼 수 있습니다.

화면이 비어 있는 동안, 그리고 채워지는 동안에는 다음을 지키세요.

- **다 불러오기 전에는 비어 있다고 말하지 마세요.** 잠시 뒤에 바뀌는 메시지는 [믿지 않게 됩니다](https://www.nngroup.com/articles/empty-state-interface-design/).
- **중요한 것을 빈 화면에만 두지 마세요.** 빈 상태는 첫 콘텐츠가 생기면 [사라집니다](https://developer.apple.com/design/human-interface-guidelines/writing).
- **첫 결과에 따로 메시지를 띄울 일은 거의 없습니다.** 그런 확인은 [중요한 동작](https://developer.apple.com/design/human-interface-guidelines/feedback)에만 쓰는 것이 좋습니다.

## 넣지 않을 것

- [기능을 늘어놓은](https://www.nngroup.com/articles/mobile-app-onboarding/) 페이지. 스토어나 그 기능 옆에 둡니다. 새로운 종류의 제품일 때만 [이점을 세 가지까지](https://m1.material.io/growth-communications/onboarding.html) 보여 줄 수 있습니다.
- 뜻이 없는 그래픽. 이 지침에서 정한 규칙입니다.
- [탭이나 검색](https://developer.apple.com/design/human-interface-guidelines/offering-help) 같은 표준 컨트롤을 설명하는 팁.
- 제품을 알기도 전에 나오는 [평가 요청과 구매 권유](https://developer.apple.com/design/human-interface-guidelines/onboarding). 제품이 열릴 때 구매 제안이 화면을 가리지 않게 합니다.
- [사용권 계약](https://developer.apple.com/design/human-interface-guidelines/onboarding). 스토어에서 보여 줄 수 있습니다.

## 예시

가계부 앱을 처음 실행하는 경우입니다. 위의 규칙을 적용했습니다.

- **온보딩이 필요한가요?** 아닙니다. 아직 비어 있는 달에도 할 일을 보여 줄 수 있습니다. 금액을 입력하는 것입니다. 그래서 단계가 없습니다.
- **기본값.** 통화는 기기의 지역 설정에서 가져와 금액 옆에 보여 줍니다. 한 달은 1일에 시작합니다. 합계 아래의 “12월 1일~31일”이 이 기간을 보여 주고, 여기에서 바꿀 수 있습니다.
- **첫 화면.** 합계가 들어갈 자리에 “아직 지출이 없습니다”라고 적혀 있습니다. 그 아래에 금액, 쓴 곳, **추가**가 있습니다.
- **첫 결과.** 목록에 새 행이 들어갈 자리가 벌어지고, 위의 글은 합계로 바뀝니다. **실행 취소**로 되돌릴 수 있습니다.
- **나중에.** *알림:* 미리 알림을 켤 때. *계정:* 두 번째 기기에서도 목록을 보거나 목록을 공유하려 할 때.
- **다른 길로 들어온 경우.** 공유 목록에 초대받은 사람에게는 그 목록이 바로 보입니다.

독서 앱을 처음 실행하는 경우는 반대입니다. 책과 페이지를 모르면 보여 줄 것이 없습니다.

| 단계 | 단계를 잇는 것 | 인터페이스 | 그래픽 요소 | 실제 이미지 |
| --- | --- | --- | --- | --- |
| 읽고 있는 책 | 책의 첫 페이지 | 페이지가 곧 선택지 | 가장자리에서 잘린 양옆의 페이지 | 페이지 자체 |
| 읽다가 멈춘 페이지 | 같은 책의 페이지. 이제 멈춘 곳을 보여 줌 | 쓸어 넘기는 페이지와 번호 입력란 | 가장자리에서 잘린 양옆의 페이지 | 마지막으로 읽은 줄이 있는 페이지 |
| 읽기 | 첫 행에 있는 같은 페이지 | 목록 | 진행 상황을 나타내는 가는 선 | 페이지 |

## 플랫폼별 고려 사항

**iOS와 iPadOS.** 사람들은 [쓸어 넘겨 뒤로 갈 수 있다고](https://developer.apple.com/design/human-interface-guidelines/designing-for-ios) 생각합니다. 단계가 `NavigationStack`의 화면이라면 기본 푸시 전환을 그대로 쓰세요. 실행 화면은 기기의 [방향과 화면 모드](https://developer.apple.com/design/human-interface-guidelines/launching)를 따릅니다.

**Android.** 시스템의 스플래시 화면은 [콜드 스타트나 웜 스타트 때](https://developer.android.com/develop/ui/views/launch/splash-screen) 나타납니다. 아이콘에 애니메이션을 준다면 1,000ms를 넘기지 마세요. 스플래시 화면이 사라지는 모습은 직접 디자인할 수 있습니다. 로그인과 설정 화면은 [앱의 시작 화면이 아닙니다](https://developer.android.com/guide/navigation/principles). 다시 찾아온 사람에게는 보이지 않습니다.

**macOS.** 창은 [지난번에 두었던 상태와 위치](https://developer.apple.com/design/human-interface-guidelines/launching)로 되살아납니다. 되살릴 창이 없으면 [시작 창](https://developer.apple.com/documentation/swiftui/scene/defaultlaunchbehavior(_:))을 대신 열 수 있습니다. 시작 창은 첫날의 환영 화면이 아닙니다. [Return 키](https://developer.apple.com/design/human-interface-guidelines/buttons)를 누르면 주요 버튼이 눌립니다.

**visionOS와 watchOS.** visionOS의 첫 창은 [기기](devices.md#apple-vision-pro)에서 설명합니다. 시계에서 콘텐츠를 불러오는 데 1~2초가 걸린다면, 그래도 [빈 화면보다는](https://developer.apple.com/design/human-interface-guidelines/loading#watchOS) 불러오는 중이라는 표시가 낫습니다. 화면의 단계는 [되도록 적게](https://developer.apple.com/design/human-interface-guidelines/designing-for-watchos) 두세요.

**웹.** 브라우저의 뒤로 버튼은 [한 단계 뒤로](https://design-system.service.gov.uk/patterns/question-pages/) 갑니다. 답을 [탭의 저장 공간](https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage)에 두면 새로고침해도 남아 있습니다.

**보조 기술.** 단계마다 [고유한 제목](https://developer.apple.com/design/human-interface-guidelines/voiceover)을 붙이세요. 가장 먼저 듣는 것이 제목이기 때문입니다. 단계의 숫자가 바뀌면 [초점을 옮기지 않고 읽어 줍니다](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html). [동작 줄이기](motion.md#reduced-motion)가 켜져 있으면 콘텐츠는 `fade`로 바뀌고, 단계를 잇는 것은 곧바로 새 자리에 있습니다. 분위기만 내는 이미지는 [화면 읽기 프로그램에서 숨깁니다](https://www.w3.org/WAI/tutorials/images/decorative/).

## 사양

| 부분 | 값 | 근거 |
| --- | --- | --- |
| 첫 결과까지의 단계 | 되도록 없음 | [온보딩](https://developer.apple.com/design/human-interface-guidelines/onboarding) |
| 아이콘에서 이어지는 화면 | 실행 화면이 있는 기기에서는 첫 화면과 거의 같게, 글자 없이 | [실행](https://developer.apple.com/design/human-interface-guidelines/launching) |
| 단계 사이 | 두 단계에 모두 나타나는 것 | [코레오그래피](https://carbondesignsystem.com/elements/motion/choreography/) |
| 한 단계의 눈에 띄는 버튼 | 최대 하나 | [색](color.md#the-dark-button) |
| 한 단계의 질문 | 하나로 시작 | [질문 페이지](https://design-system.service.gov.uk/patterns/question-pages/) |
| 진행 상황 | 시험해 보고 필요할 때만 | [질문 페이지](https://design-system.service.gov.uk/patterns/question-pages/) |
| 주요 버튼 | 모든 단계에서 같은 자리 | [디자인 원칙](https://developer.apple.com/design/human-interface-guidelines/design-principles) |

움직임에는 [모션](motion.md#specifications)의 값을 씁니다.

## 확인하기

1. 온보딩 없이 제품을 써 보세요. 처음 쓰는 사람에게 온보딩이 [정말 필요한가요](https://www.nngroup.com/articles/mobile-app-onboarding/)?
2. [그 기기에서 열 수 있는 모든 방법](devices.md#start-with-the-press)으로, 라이트와 다크에서, 이미 실행 중일 때도 열어 보세요. 실행 화면이 있다면 첫날에도 그 뒤에도 [번쩍이지 않고](https://developer.apple.com/design/human-interface-guidelines/launching) 첫 화면으로 이어지나요? 누른 심벌이 첫 화면까지 이어지고, 둘로 보이는 순간은 없나요? 아이콘에 있던 것이 다시 나온다면, [아이콘과 마찬가지로](https://developer.apple.com/design/human-interface-guidelines/app-icons) 라이트와 다크에서 같은 것인가요? 어느 길로 들어와도 맞는 곳으로 가나요?
3. 질문마다 [왜 묻는지](https://design-system.service.gov.uk/patterns/question-pages/) 말할 수 있나요?
4. 건너뛸 수 있는 것은 모두 건너뛰고, 접근 권한을 모두 거부하고, 네트워크를 끄고, 오래된 코드를 써 보세요. 그때마다 [이유를 알려 주고](https://www.nngroup.com/articles/permission-requests/), 주요 버튼이 도움이 되나요?
5. 단계가 바뀌어도 주요 버튼과 틀이 제자리에 있나요? 모든 컨트롤이 그 단계에 속한 것이고, 심벌은 한 번만 나오나요?
6. 마지막 단계에서 뒤로 가 보고, 나갔다가 돌아와 보세요. [답이 모두 남아 있나요](https://www.nngroup.com/articles/wizards/)?
7. 마지막 단계를 마치면 바로 쓸 수 있는 곳으로 이어지나요?
8. 장면이 [장면 점검하기](#test-the-scene)를 통과하나요?
9. 무언가 움직이는 동안 주요 버튼을 눌러 보세요. [동작하나요](https://developer.apple.com/design/human-interface-guidelines/motion)?

## 관련 문서

- [코드를 스캔해 연결하기](cases/scan.md): 두 기기에서 하는 첫 실행을 순간마다 보여 줌
- [화면 설계](planning.md#plan-the-states): 빈 상태, 단계가 들어갈 자리
- [기기](devices.md): 기기마다 제품을 열고, 쓰고, 떠나는 방식
- [모션](motion.md#from-one-screen-to-the-next): 한 화면이 다음 화면으로 바뀌는 방식
- [색](color.md), [형태와 깊이](shape-and-depth.md): 회색 위의 이미지, 모서리와 그림자
- [글쓰기](writing.md): 제목, 이유, 오류
- [컨트롤](controls.md): 입력란, 선택지, 아직 쓸 수 없는 버튼
- Apple: [온보딩](https://developer.apple.com/design/human-interface-guidelines/onboarding), [실행](https://developer.apple.com/design/human-interface-guidelines/launching)
- Nielsen Norman Group: [온보딩이 필요한 때](https://www.nngroup.com/articles/mobile-app-onboarding/)
- GOV.UK: [질문 페이지](https://design-system.service.gov.uk/patterns/question-pages/)
- Material: [온보딩](https://m1.material.io/growth-communications/onboarding.html). 더는 업데이트되지 않는 판입니다
