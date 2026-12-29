# 구조

페이지, 창, 화면별로 표시할 내용과 뒤로 가기 및 닫기 동작을 정하세요.

웹, 데스크톱, 모바일 앱은 화면 구조가 달라 같은 뒤로 가기나 닫기 명령도 다르게 작동할 수 있습니다.

각 규칙에 출처를 연결했습니다. [기기](devices.md)에서는 기기를 열고 잡는 방식, 작업 중단과 재개를 다룹니다. 이 비교에서 제외한 시계, Apple Vision Pro, Apple TV, 자동차도 그 장에서 설명합니다.

## 구조의 차이

| | 브라우저의 웹 페이지 | 데스크톱 앱 | iPhone 앱 | Android 앱 |
| --- | --- | --- | --- | --- |
| **담는 것** | 탭 하나가 방문 기록 가운데 [활성 페이지 하나](https://html.spec.whatwg.org/multipage/document-sequences.html)를 보여 줍니다 | 창이 여러 개일 수 있습니다. 같은 그룹의 창도 [저마다 상태를 유지합니다](https://developer.apple.com/documentation/swiftui/windowgroup) | [한 번에 화면 하나](https://developer.apple.com/documentation/uikit/uinavigationcontroller#Overview)를 보여 줍니다. 새 화면은 앞 화면을 덮고 스택에 쌓입니다. 별도의 창은 [지원하지 않습니다](https://developer.apple.com/design/human-interface-guidelines/windows#Platform-considerations) | [화면의 스택](https://developer.android.com/guide/navigation/principles)이며, 맨 아래에는 정해진 시작 화면이 있습니다 |
| **같은 것을 두 번 열기** | 비교하거나 [서로 다른 두 가지 일](https://html.spec.whatwg.org/multipage/webstorage.html)을 하려고 한 사이트를 [여러 탭](https://www.nngroup.com/articles/multi-tab-page-parking)에 엽니다 | [한 파일을 여러 보기로](https://developer.apple.com/design/human-interface-guidelines/the-menu-bar) 보여 주는 앱도 있습니다 | Apple의 지침을 찾지 못했습니다 | 같은 화면이 스택에 [두 번 이상](https://developer.android.com/guide/components/activities/tasks-and-back-stack) 쌓일 수 있습니다 |
| **더 열기** | 링크는 대부분 [같은 탭에서](https://www.nngroup.com/articles/new-browser-windows-and-tabs) 열립니다 | 앱에 [새 창](https://developer.apple.com/design/human-interface-guidelines/windows#Best-practices)이 어울리는 경우가 아니면 그 자리에서 엽니다 | 더 깊이 들어갈 때는 [푸시](https://developer.apple.com/videos/play/wwdc2022/10001/), 그 자체로 완결된 작업에는 모달 화면을 씁니다 | [스택](https://developer.android.com/guide/navigation/principles) 맨 위에 쌓습니다 |
| **뒤로 가기의 뜻** | [이 탭에서 이전에 방문한 페이지](https://developer.mozilla.org/en-US/docs/Web/API/History_API)로 갑니다 | Mac에서는 [계층의 위 단계로 갑니다](https://developer.apple.com/design/human-interface-guidelines/toolbars) | 아래에 있는 화면, 곧 [계층의 위 단계로 갑니다](https://developer.apple.com/design/human-interface-guidelines/toolbars#Navigation) | 아래에 있는 화면으로 가고, 마지막에는 [앱에서 나갑니다](https://developer.android.com/guide/navigation/principles) |
| **뒤로 가기를 제공하는 곳** | [브라우저의 틀](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/What_is_a_progressive_web_app) | 앱 | 앱이 [상단 툴바에](https://developer.apple.com/design/human-interface-guidelines/gestures#Custom-gestures) 제공합니다. 쓸어 넘기기는 추가 방법입니다 | 기기가 제공합니다. 앱에는 [버튼을 넣지 않습니다](https://developer.android.com/guide/navigation/navigation-custom-back) |
| **중간으로 들어오기** | 쉽습니다. 사용자가 [안쪽 페이지로 바로 들어옵니다](https://www.nngroup.com/articles/mobile-native-apps) | [Finder에서 문서를 엽니다](https://developer.apple.com/documentation/swiftui/documentgroup) | 유니버설 링크가 [앱에서 해당 콘텐츠를](https://developer.apple.com/documentation/xcode/allowing-apps-and-websites-to-link-to-your-content) 엽니다 | 딥 링크가 직접 이동했을 때와 같은 [스택을 만듭니다](https://developer.android.com/guide/navigation/principles) |
| **떠나기** | 탭을 닫으면 [그 탭에 속한 것도 끝납니다](https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage) | 창 닫기, 문서 닫기, 종료는 [서로 다른](https://developer.apple.com/design/human-interface-guidelines/the-menu-bar) [명령입니다](https://developer.apple.com/design/human-interface-guidelines/keyboards) | 앱이 백그라운드로 가고, 시스템이 [종료할 수 있습니다](https://developer.apple.com/documentation/uikit/preserving-your-app-s-ui-across-launches#Overview) | 뒤로 가면 [그 화면의 상태가 사라집니다](https://developer.android.com/guide/components/activities/tasks-and-back-stack). Android 12부터 시작 화면에서는 상태를 지우는 대신 앱을 백그라운드로 보냅니다. 홈으로 가면 스택이 모두 유지됩니다 |
| **돌아오기** | 페이지가 [떠날 때 모습 그대로](https://web.dev/articles/bfcache) 돌아올 수 있지만, 입력하던 글이 남는지는 [브라우저에 달려 있습니다](https://html.spec.whatwg.org/multipage/browsing-the-web.html) | 사용자가 이 기능을 끄지 않았다면 종료할 때 열려 있던 창이 [다시 열립니다](https://support.apple.com/guide/mac-help/quit-apps-mchl834d18c2/mac). 앱은 [창의 상태와 보던 위치](https://developer.apple.com/design/human-interface-guidelines/launching#Best-practices)를 복원합니다 | 화면을 [같은 순서로](https://developer.apple.com/documentation/uikit/uinavigationcontroller) 복원할 수 있습니다 | 스택은 [그대로입니다](https://developer.android.com/guide/components/activities/tasks-and-back-stack). 다만 오래 떠나 있으면 시스템이 첫 화면만 남기고 지웁니다 |

iPad에서는 [창 크기를 조절](https://developer.apple.com/design/human-interface-guidelines/windows#iPadOS)할 수 있습니다. 창이 좁아지면 여러 열이 [스택 하나로 합쳐집니다](https://developer.apple.com/documentation/swiftui/navigationsplitview).

<!-- figure: structure-back-and-close -->

## 모범 사례

**사용 가능한 공간에 맞춰 배치하세요.** iOS와 iPadOS에서는 기기 종류나 방향 대신 [크기 클래스](https://developer.apple.com/design/human-interface-guidelines/layout#Size-classes)를 기준으로 삼으세요. 기능은 유지하면서 표시할 콘텐츠 양을 조절하세요.

**배치가 바뀌어도 작업 상태를 유지하세요.** 창 크기를 조절하거나 기기를 돌리거나 펼칠 때는 기존 구조 안에서 콘텐츠를 재배치하고 작성 중인 글, 커서와 스크롤 위치, 진행 중인 검색을 유지하세요. [창 크기가 바뀌어도 기기 종류는 같으므로](https://developer.apple.com/design/human-interface-guidelines/layout#Size-classes) 처음에 탭과 사이드바 중 무엇을 쓸지는 기기 종류에 따라 정해도 됩니다. 표시할 영역 수는 공간에 맞추세요. 넓은 창에서 탭을 사이드바로 전환할 때도 작업 상태를 유지하세요.

### 웹에서

- **새 탭을 열지는 사용자가 결정하게 하세요.** 탭은 [나중에 비교할 항목을 모아 두거나](https://www.nngroup.com/articles/multi-tab-page-parking) 여러 자료를 동시에 볼 때 유용합니다. 새 탭이 자동으로 열리면 화면이 복잡해지고 [뒤로 가기가 끊깁니다](https://www.nngroup.com/articles/new-browser-windows-and-tabs). 링크 종류보다 작업을 기준으로 판단하세요.
- **같은 사이트의 탭을 구별하기 쉽게 만드세요.** 탭이 많으면 제목이 몇 글자만 보이므로 [구별되는 단어를 앞에 두고](https://www.nngroup.com/articles/multi-tab-page-parking) 알아보기 쉬운 파비콘을 쓰세요.
- **진행 중인 작업은 탭별로 구분하세요.** 그렇지 않으면 두 창에서 진행한 주문이 [뒤섞일 수 있습니다](https://html.spec.whatwg.org/multipage/webstorage.html). 로그아웃은 해당 사이트의 [열린 탭 모두에 적용됩니다](https://web.dev/articles/sign-out-best-practices).
- **새 화면으로 인식되는 상태를 방문 기록에 추가하세요.** 콘텐츠만 바뀌어도 사용자는 [새 페이지로 여기고](https://developer.mozilla.org/en-US/docs/Web/API/History_API/Working_with_the_History_API) 뒤로 가기로 이전 화면을 볼 수 있다고 기대합니다. [책갈피와 방문 기록을 지원](https://html.spec.whatwg.org/multipage/nav-history-apis.html)하려면 상태마다 주소를 지정하세요.
- **모든 페이지에서 지금 어디인지 알려 주세요.** [첫 페이지를 거치지 않고](https://www.nngroup.com/articles/mobile-native-apps) 들어오거나, [많은 것을 잊은 뒤](https://www.nngroup.com/articles/multi-tab-page-parking) 탭을 다시 볼 수도 있습니다.
- **페이지가 가려질 때 저장하세요.** 그때가 [확실히 저장할 수 있는 마지막 순간](https://developer.chrome.com/docs/web-platform/page-lifecycle-api)일 때가 많습니다.
- **돌아온 페이지를 확인하세요.** 장바구니나 로그인 여부처럼 복원된 내용이 [예전 것일 수 있습니다](https://web.dev/articles/bfcache).
- **설치한 웹 앱**은 [주소 표시줄이 없는 자체 창과 아이콘](https://www.w3.org/TR/appmanifest/)을 가집니다. [이 방식으로 열렸을 때만](https://web.dev/learn/pwa/app-design) 보이는 뒤로 버튼을 직접 만드는 것도 한 방법입니다.
- **페이지의 뒤로 버튼은 브라우저의 뒤로 버튼과 똑같이 동작하게 하세요.** 직전 페이지로 돌아가 떠날 때 보던 위치를 보여 주며, 상위 페이지를 맨 위부터 새로 열지 않습니다. 상위 페이지는 다른 곳의 링크로 들어와 돌아갈 페이지가 없는 사용자에게만 엽니다. 웹 파일에서는 `.top`의 첫 번째 링크가 이렇게 동작하며, 그런 사용자에게 열 페이지를 `href`에 적습니다.

### 데스크톱 앱에서

사이드바, 툴바, 메뉴, 설정 등 데스크톱 창을 만드는 방법은 [데스크톱](desktop.md)에서 설명합니다.

- **새 창은 이유가 있을 때만 여세요.** 새 창은 [두 가지 일을 함께 하거나 하던 일의 맥락을 지키는 데](https://developer.apple.com/design/human-interface-guidelines/windows#Best-practices) 도움이 됩니다. 너무 많으면 어수선해집니다. 컨텍스트 메뉴나 파일 메뉴에 콘텐츠를 새 창에서 여는 명령을 두는 것도 고려하세요.
- **창마다 알아보기 쉬운 제목을 붙이세요.** 사용자는 제목으로 [창을 구별합니다](https://developer.apple.com/design/human-interface-guidelines/toolbars).
- **이미 연 것을 다시 열면 어떻게 할지 정하세요.** SwiftUI에서 값을 여는 창 그룹은 [그 값을 이미 보여 주고 있는 창을 앞으로 가져옵니다](https://developer.apple.com/documentation/swiftui/windowgroup).
- **너비를 활용하세요.** 큰 디스플레이에서는 [단계와 모달 화면을 줄이고 콘텐츠를 더 많이](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos) 보여 주세요.
- **창 하나에서 모든 작업을 지원하세요.** [창 하나로 앱의 모든 기능을 사용](https://learn.microsoft.com/en-us/windows/apps/design/layout/show-multiple-views)할 수 있어야 합니다. 추가 창은 편의를 위한 기능입니다.
- **메뉴 막대에 [모든 명령](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos)을 넣으세요.** [툴바의 명령](https://developer.apple.com/design/human-interface-guidelines/toolbars)도 포함하세요. 지금 쓸 수 없는 명령은 [비활성화한 채 표시하세요](https://developer.apple.com/design/human-interface-guidelines/the-menu-bar).
- **네 가지 명령을 구별하세요.** Command-W는 창을 닫고, Command-M은 창을 최소화하고, Command-H는 앱을 가리고, Command-Q는 [앱을 종료합니다](https://developer.apple.com/design/human-interface-guidelines/keyboards). 탭이 있는 창에서는 **탭 닫기**가 [**닫기**의 자리를 대신합니다](https://developer.apple.com/design/human-interface-guidelines/the-menu-bar).
- **시트는 창 하나만 막습니다.** [다른 창은 계속 쓸 수 있습니다](https://developer.apple.com/design/human-interface-guidelines/sheets).

### 모바일 앱에서

- **하위 화면은 푸시로, 별도 작업은 모달로 여세요.** 두 전환은 [다른 목적을 전달합니다](https://developer.apple.com/videos/play/wwdc2022/10001/). 푸시는 콘텐츠의 다음 단계를 열고, 모달은 사용자가 완료하거나 취소할 작업을 엽니다.
- **iPhone에서는 돌아가는 방법이 늘 보이게 하세요.** 쓸어 넘길 수 있더라도 사용자는 [상단 툴바에 뒤로 버튼](https://developer.apple.com/design/human-interface-guidelines/gestures#Custom-gestures)이 있으리라 기대합니다.
- **Android 앱에는 뒤로 버튼을 따로 넣지 마세요.** 모든 Android 기기가 [뒤로 가기를 지원합니다](https://developer.android.com/guide/navigation/navigation-custom-back).
- **뒤로 가면 어디로 가는지 보여 주세요.** Android에서는 쓸어 넘기는 동안 시스템이 [돌아갈 곳을 미리 보여 줄 수 있어](https://developer.android.com/design/ui/mobile/guides/patterns/predictive-back), 그때 마음을 바꿀 수 있습니다.
- **구역마다 떠날 때 모습을 그대로 두세요.** iOS의 탭 바는 [구역마다 보던 위치를 유지합니다](https://developer.apple.com/design/human-interface-guidelines/tab-bars). 탭 바를 숨기면 사용자가 [어느 구역에 있는지 잊을 수 있습니다](https://developer.apple.com/design/human-interface-guidelines/tab-bars#Best-practices). 모달 화면이 떠 있을 때는 숨겨도 됩니다.
- **모달 화면 안에 또 화면을 둘 때는 조심하세요.** 사용자가 [돌아가는 길을 잃을 수 있습니다](https://developer.apple.com/design/human-interface-guidelines/modality#Best-practices). 꼭 필요하다면 그 안의 경로를 하나로 만드세요.
- **앱 안에서 모두 할 수 있게 하세요.** 휴대폰에서는 대부분 [한 번에 창 하나](https://www.nngroup.com/articles/mobile-ux)만 보이므로, 앱이 묻는 것에 답하려고 앱을 떠나게 해서는 안 됩니다.

## 예시: 세 가지 구조로 만든 한 앱

가상의 레시피 수집 앱에 적용한 예입니다. 각 칸에서 해당 규칙을 확인할 수 있습니다.

| 하려는 일 | 웹 | Mac | iPhone |
| --- | --- | --- | --- |
| 목록에서 레시피 열기 | 같은 탭에서 페이지가 바뀝니다. 레시피마다 주소가 있습니다. [같은 탭](https://www.nngroup.com/articles/new-browser-windows-and-tabs), [주소](https://html.spec.whatwg.org/multipage/nav-history-apis.html) | 목록 옆에 나타나고, 목록에는 무엇을 골랐는지 계속 표시됩니다. [분할 보기](https://developer.apple.com/design/human-interface-guidelines/split-views) | 새 화면이 목록을 덮습니다. [스택](https://developer.apple.com/documentation/uikit/uinavigationcontroller#Overview) |
| 두 레시피 비교하기 | 항목이 모두 실제 링크라서 탭 두 개로 열 수 있습니다. 제목은 요리 이름으로 시작합니다. [탭에 모아 두기](https://www.nngroup.com/articles/multi-tab-page-parking) | **새 창에서 열기**가 컨텍스트 메뉴와 파일 메뉴에 있습니다. 창마다 요리 이름이 붙습니다. [창](https://developer.apple.com/design/human-interface-guidelines/windows#Best-practices), [제목](https://developer.apple.com/design/human-interface-guidelines/toolbars) | 기억에 기대지 않아도 되도록 앱 안에서 비교할 수 있습니다. [창 하나](https://www.nngroup.com/articles/mobile-ux) |
| 레시피 추가하기 | 양식에 자체 주소가 있고, 초안은 그 탭에 속합니다. [주소](https://html.spec.whatwg.org/multipage/nav-history-apis.html), [두 개의 창](https://html.spec.whatwg.org/multipage/webstorage.html) | 다른 레시피를 옮겨 적으면서 쓴다면 새 창을 엽니다. [맥락 지키기](https://developer.apple.com/design/human-interface-guidelines/windows#Best-practices) | 그 자체로 완결된 작업이므로 모달 화면을 씁니다. [WWDC22](https://developer.apple.com/videos/play/wwdc2022/10001/) |
| 목록으로 돌아가기 | 브라우저의 뒤로 버튼을 누릅니다. [브라우저의 틀](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/What_is_a_progressive_web_app) | 할 일이 없습니다. 목록이 그대로 있습니다. [단계 줄이기](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos) | 뒤로 버튼을 누르거나 쓸어 넘깁니다. [제스처](https://developer.apple.com/design/human-interface-guidelines/gestures#Custom-gestures) |
| 내일 이어 하기 | 브라우저가 탭을 정리할 수 있으므로 탭이 가려질 때 초안을 저장해 둡니다. [페이지 수명 주기](https://developer.chrome.com/docs/web-platform/page-lifecycle-api) | 창이 있던 자리에 다시 열립니다. [실행](https://developer.apple.com/design/human-interface-guidelines/launching#Best-practices) | 시스템이 앱을 종료했더라도 레시피가 보던 줄에서 열립니다. [실행](https://developer.apple.com/design/human-interface-guidelines/launching#Best-practices), [복원](https://developer.apple.com/documentation/uikit/preserving-your-app-s-ui-across-launches#Overview) |

iPad에서는 창이 넓으면 목록과 레시피가 나란히 놓입니다. 창이 좁으면 iPhone처럼 [스택 하나로 합쳐집니다](https://developer.apple.com/documentation/swiftui/navigationsplitview).

<!-- figure: structure-one-app -->

## 확인하기

질문마다 위의 규칙을 하나씩 다시 묻습니다.

- 단계마다 뒤로 가 보세요. 이 플랫폼에서 가야 할 곳으로 가나요? ([구조의 차이](#how-the-structures-differ))
- 사이트를 탭 두 개로 열고 서로 다른 작업을 시작해 보세요. 탭마다 자기 작업을 유지하나요? 로그아웃하면 두 탭에 모두 적용되나요? ([웹에서](#on-the-web))
- 문장을 반쯤 입력한 다음 창 크기를 바꾸거나, 기기를 돌리거나 펼쳐 보세요. 모든 기능이 그대로 있고, 쓰던 문장과 그 안의 커서도 그대로인가요? ([크기 클래스](https://developer.apple.com/design/human-interface-guidelines/layout#Size-classes))

## 관련 문서

- [기기](devices.md): 기기마다 열고, 쓰고, 떠나고, 돌아오는 방법
- [화면 설계](planning.md): 할 일, 정보, 방문의 경로
- [레이아웃](layout.md#narrow-and-wide): 너비에 따라 바뀌는 것
- [모션](motion.md#from-one-screen-to-the-next): 한 화면이 다음 화면으로 바뀌는 방법
- [컨트롤](controls.md#sheets-and-menus): 시트와 메뉴
- Apple: [창](https://developer.apple.com/design/human-interface-guidelines/windows), [모달 방식](https://developer.apple.com/design/human-interface-guidelines/modality), [탭 바](https://developer.apple.com/design/human-interface-guidelines/tab-bars)
- Android: [내비게이션 원칙](https://developer.android.com/guide/navigation/principles)
- 웹: [페이지 수명 주기](https://developer.chrome.com/docs/web-platform/page-lifecycle-api), [뒤로·앞으로 가기 캐시](https://web.dev/articles/bfcache)
