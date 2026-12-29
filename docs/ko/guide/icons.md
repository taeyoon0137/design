# 아이콘

아이콘은 동작, 종류, 상태를 글만 있을 때보다 빠르게 구별하도록 돕습니다.

[단순하고 익숙한](https://developer.apple.com/design/human-interface-guidelines/icons) 아이콘을 고르세요. 같은 그림도 [사람마다 다르게 해석할 수 있고](https://www.nngroup.com/articles/icon-usability/), 아이콘이 많으면 [화면이 복잡해집니다](https://atlassian.design/foundations/iconography). 아이콘이 필요한지 판단한 뒤 세트, 크기, 색, 정렬, 이름을 정하세요.

이 장에서는 인터페이스 안의 작은 그림을 아이콘이라고 합니다. 앱 아이콘에는 [별도 규칙](https://developer.apple.com/design/human-interface-guidelines/app-icons)을 적용하고 로고는 [원래 형태를 유지합니다](https://developer.apple.com/design/human-interface-guidelines/right-to-left). `코드`는 [색](color.md#specifications)의 역할입니다.

## 모범 사례

**알아보는 데 도움이 될 때만 아이콘을 쓰세요.** 메뉴에서는 자주 쓰는 동작, 이동할 곳, 항목에만 [선별해 사용하세요](https://developer.apple.com/design/human-interface-guidelines/menus). 화면 전체에서 [불필요한 아이콘](https://atlassian.design/foundations/iconography)을 빼세요. 익숙한 아이콘은 [자주 쓰는 동작의 레이블](https://github.com/Shopify/polaris/blob/main/polaris.shopify.com/content/design/icons/using-icons.mdx)을 대신할 수 있습니다.

**레이블이 먼저 보이게 하세요.** 아이콘이 글보다 눈에 띄기 쉬우므로 색을 몇 단계 낮춰 균형을 맞추세요. 회색은 옅게 하고 [의미가 있는 색](color.md#best-practices)은 색조를 유지하면서 강도만 낮추세요.

**크기로 위계를 나타내지 마세요.** 아이콘끼리, 또는 아이콘과 글의 균형을 맞출 때만 크기를 조정하세요. 강조를 줄일 때는 색을 조정하세요.

**행 끝의 상태 표시에도 채운 아이콘을 우선하세요.** 탭 바처럼 한 아이콘의 두 형태로 상태를 구분할 때는 다른 상태에 윤곽선을 쓰세요. 옅은 색은 가는 선이 [지정한 색보다 흐려 보일 수 있으므로](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) 채운 형태를 권장합니다. 윤곽선은 [글 옆에](https://developer.apple.com/design/human-interface-guidelines/sf-symbols) 쓸 수도 있습니다. 채운 형태가 더 강조됩니다.

**아이콘 세트의 일관성을 유지하세요.** 직접 만든 아이콘과 시스템 아이콘을 섞을 때도 [크기, 세부 묘사, 선 굵기, 원근감](https://developer.apple.com/design/human-interface-guidelines/icons)을 맞추세요. 세트마다 이 특성이 다릅니다. 필요한 아이콘이 없다면 [짧은 레이블이 더 명확할 수 있습니다](https://developer.apple.com/design/human-interface-guidelines/buttons).

**모양과 의미를 함께 고려하세요.** 뜻이 맞는 후보 중 형태가 뚜렷하고 간결한 아이콘을 고르세요. 작은 아이콘에 묘사가 많으면 [혼동하거나 알아보기 어렵습니다](https://developer.apple.com/design/human-interface-guidelines/icons).

**AI 기능을 포함해 반짝이 아이콘은 쓰지 마세요.** 한 연구에서 참여자 107명이 이 아이콘을 [다양하게 해석했습니다](https://www.nngroup.com/articles/ai-sparkles-icon-problem/). **요약하기**, **한국어로 번역하기**처럼 결과를 글로 표시하세요.

## 아이콘이 필요한지 정하기

레이블을 가리고 사용자에게 아이콘의 동작을 물어보세요. 바로 답하지 못하면 [익숙하지 않은 아이콘](https://www.nngroup.com/articles/icon-usability/)이므로 글을 덧붙이거나 글만 쓰세요.

| 자리 | 쓰는 것 | 이유 |
| --- | --- | --- |
| 닫기, 뒤로, 검색, 공유, 복사처럼 바나 행 끝에 있는 익숙한 동작 | 아이콘만. [이름](#give-it-a-name)을 붙임 | 바에는 [단순하고 익숙한 아이콘](https://developer.apple.com/design/human-interface-guidelines/toolbars)이 좋고, [흔한 동작](https://developer.apple.com/design/human-interface-guidelines/icons#Standard-icons)에는 다른 앱에서도 이런 아이콘을 씁니다 |
| **편집**처럼 아이콘으로 잘 나타낼 수 없는 동작 | 글자 | [추측하게 해서는 안 됩니다](https://developer.apple.com/design/human-interface-guidelines/toolbars) |
| 탭 바 | 아이콘과 글자 | 글자가 [탭에 무엇이 있는지 알려 줍니다](https://developer.apple.com/design/human-interface-guidelines/tab-bars) |
| 사진 편집기처럼 나란히 놓인 여러 도구 | 아이콘 아래에 짧은 글자 | [메뉴](https://developer.apple.com/design/human-interface-guidelines/menus)도 이런 줄로 시작할 수 있습니다 |
| 주요 버튼 | **파일 3개 삭제**처럼 동작을 나타내는 말로 끝나는 글자 | 짧은 레이블이 [아이콘보다 분명할 수 있습니다](https://developer.apple.com/design/human-interface-guidelines/buttons) |
| 장소, 폴더, 앱의 영역처럼 종류가 다른 행 | 글자 앞에 [익숙한 아이콘](https://developer.apple.com/design/human-interface-guidelines/sidebars) | [행을 더 빨리 찾도록](https://developer.apple.com/design/human-interface-guidelines/menus) 돕습니다 |
| 사람, 메시지, 노래처럼 종류가 같은 행 | 없음, 또는 해당 항목의 실제 사진이나 그림 | 행마다 같은 아이콘은 [알려 주는 것이 없습니다](https://github.com/Shopify/polaris/blob/main/polaris.shopify.com/content/design/icons/using-icons.mdx) |
| 상태 | 글자. 옆에 아이콘을 두어도 됨 | 바로 조치하지 않아도 되는 상태라면 [글자만으로](https://www.carbondesignsystem.com/building-blocks/core/patterns/status-indicators) 충분합니다 |

**메뉴 묶음에서 항목을 구분하는 아이콘은 [모든 항목에 쓰거나 모두 생략하세요](https://developer.apple.com/design/human-interface-guidelines/menus).** 의미가 분명한 세트를 구성할 수 없다면 생략하세요. 상태나 [경고](hierarchy.md#emphasize-rarely)를 나타내는 아이콘은 해당 항목에만 표시하세요.

<!-- figure: icons-need -->

## 세트와 그림 고르기

1. **Apple 플랫폼에서는** [되도록 SF Symbols를 쓰고](https://developer.apple.com/design/human-interface-guidelines/dark-mode) `.symbolVariant(.fill)`을 지정하세요. 흔한 동작에는 [Apple이 정리한 아이콘](https://developer.apple.com/design/human-interface-guidelines/icons#Standard-icons)을 쓰세요. [라이선스](https://www.apple.com/legal/sla/docs/xcode.pdf)는 Apple 시스템용 앱에만 적용되므로 웹사이트에는 쓰지 말고, 앱 아이콘과 로고에는 플랫폼과 관계없이 쓰지 마세요.
2. **웹에서는** 쓰려는 아이콘에 [채운 모양이 있는 공개 세트](https://github.com/phosphor-icons/core)를 고르세요. 프로젝트에 이미 세트가 있으면 [그 세트를 계속 쓰세요](https://atlassian.design/foundations/iconography).
3. **아이콘을 사물과 부호로 나누세요.** *사물*은 집, 종, 폴더처럼 안쪽 면이 있습니다. *부호*는 닫기, 체크, 더하기, 화살표처럼 안쪽 면이 없습니다. 사물은 채우고 부호는 선으로 그리세요. 채운 모양은 [도형의 안쪽 면](https://developer.apple.com/design/human-interface-guidelines/sf-symbols)만 채웁니다.
4. **쓰기 전에 파일을 열어 보세요.** [일부 세트](https://github.com/phosphor-icons/core/tree/main/assets/fill)에서는 닫기, 체크, 더하기, 점 세 개의 채운 모양이 부호를 파낸 사각형입니다. 이런 부호는 세트의 볼드 모양에서, 사물은 채운 모양에서 가져오세요.
5. **파일을 그대로 붙여 넣고** `controls.css`에 있는 `class="symbol"`을 더한 뒤 세트의 라이선스를 함께 배포하세요. [벡터 파일](https://developer.apple.com/design/human-interface-guidelines/icons)은 어떤 크기에서도 선명합니다.

**세트나 프로젝트 전체가 윤곽선만 쓰면 그대로 유지하세요.** 채운 아이콘보다 색을 덜 낮추세요. 매우 가는 선은 [지정한 색보다 흐려 보일 수 있으므로](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) 피하세요.

### 회사와 에이전트

**에이전트는 제공 업체의 아이콘으로 표시하세요.**

- 회사가 공개한 아이콘을 쓰고 [원래 형태를 유지하세요](https://developer.apple.com/design/human-interface-guidelines/right-to-left). 다시 그리지 말고, [색도 절대로 바꾸지 마세요](https://fluent2.microsoft.design/iconography).
- 파일이 없으면 이름을 글자로 쓰세요. 짧은 레이블이 [아이콘보다 분명할 수 있습니다](https://developer.apple.com/design/human-interface-guidelines/buttons).

## 크기의 균형 맞추기

세트마다 아이콘 내부 여백이 달라 같은 크기를 일괄 적용하기 어렵습니다.

1. {{size.symbol}} 정사각형에서 시작하세요.
2. 아이콘을 실제 글자 옆에 실제 크기로 놓아 보세요. 모두 너무 크거나 작아 보이나요? 한 제품의 아이콘은 [크기가 일정해야 하므로](https://developer.apple.com/design/human-interface-guidelines/icons) `--design-size-symbol`을 한 번만 바꾸세요.
3. 유독 눈에 띄는 아이콘만 조정하세요. 시각적 무게가 다른 그림은 [크기를 조금씩 달리해야](https://developer.apple.com/design/human-interface-guidelines/icons) 균형이 맞을 수 있습니다.

Apple 플랫폼에서는 아이콘에 레이블의 텍스트 스타일을 적용하세요. [글자 굵기](https://developer.apple.com/design/human-interface-guidelines/sf-symbols)와 정렬이 일치하고 [글자와 함께 확대됩니다](https://developer.apple.com/design/human-interface-guidelines/typography). 웹에서도 의미를 전달하는 아이콘은 글자와 함께 확대하세요.

## 색 낮추기

아이콘과 글자의 균형을 맞추는 방법은 두 가지입니다. 한 앱의 아이콘은 [선 두께와 세밀함이 같아야 하므로](https://developer.apple.com/design/human-interface-guidelines/icons) 제품 전체에서 한 가지만 쓰세요.

- **채우고, 몇 단계 옅게 합니다.** 기본값입니다.
- **외곽선으로 그리고, 한 단계 옅게 합니다.**

그다음에는 위에서부터 처음으로 해당하는 행을 따르세요. 두 번째 행을 뺀 나머지는 웹 파일이 아이콘에 색을 입히는 방식입니다.

| 아이콘 | 색 |
| --- | --- |
| 회사의 아이콘 | 아이콘의 원래 색 |
| 종류를 구별하는 등 색이 [하는 일](color.md#best-practices)이 있음 | 그 색. 이름이 먼저 읽힐 만큼 부드럽게 함 |
| 누르고 있거나 꺼진 것, 포인터를 올린 행, `action`, 삭제 버튼 위에 있음 | 거기에 있는 글자와 같은 색 |
| 글자 없이 상태를 보여 줌 | `text`. 조치할 것이 없으면 `muted`, 오류면 `alert` |
| 버튼 안에 아이콘만 있음 | `text`. 시트의 닫기 버튼처럼 눈에 덜 띄어야 하면 `muted` |
| 선택되었거나 열려 있는 것에서 글자를 도움 | `muted` |
| 옆 글자를 돕는 채운 아이콘 | `control` |
| 옆 글자를 돕는 선 아이콘 | `muted` |

- **`control`보다 옅게 하지 마세요.** 꼭 필요한 아이콘은 [대비가 3:1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)이어야 하고, 이 표에서 `control`을 쓰는 곳은 모두 이를 충족합니다. 사용할 수 없는 것만 더 옅어도 됩니다.
- **선택되었거나 열려 있는 행의 아이콘은 한 단계 진합니다.** 아래에 깔린 채움이 대비를 낮추기 때문에 웹 파일에서 이렇게 합니다.
- **색은 토큰에서 가져오세요.** 그래야만 [대비를 높이는 설정](https://developer.apple.com/design/human-interface-guidelines/accessibility)을 따릅니다.
- **아이콘에 고유한 색이 있다면 [색마다 목적이 있어야 합니다](https://developer.apple.com/design/human-interface-guidelines/sidebars).** 종류를 구별하는 것이 그 예입니다. 이때 종류마다 [그림도 다르게](https://www.nngroup.com/articles/visual-indicators-differentiators/) 하세요.
- **색은 없애기 전에 부드럽게 하세요.** 더 부드러운 색으로도 부족하면 아이콘의 더 작은 부분에만 색을 넣으세요.
- **사진 위의 아이콘에도 같은 대비가 필요합니다.** 밝은 사진 위의 투명한 Liquid Glass 아래에는 [어두운 레이어를 더하세요](https://developer.apple.com/design/human-interface-guidelines/materials).

<!-- figure: icons-color -->

### 채움 없이 상태 보여 주기

보통은 [채운 모양이 선택된 상태를 나타냅니다](https://developer.apple.com/design/human-interface-guidelines/sf-symbols). 모든 아이콘을 채우면 이 표시가 사라지지만, 상태의 차이는 여전히 [분명해야 합니다](https://developer.apple.com/design/human-interface-guidelines/toggles).

| 상태 | 할 것 | 하지 않을 것 |
| --- | --- | --- |
| 선택됨, 열림, 켜짐 | 채움이나 체크 표시처럼 [상태를 나타내는 표시](controls.md#specifications) | [색만 바꾸기](https://developer.apple.com/design/human-interface-guidelines/toggles) |
| 저장함, 좋아요 | 아직이면 같은 아이콘의 외곽선 모양, 했으면 [채운 모양](https://developer.apple.com/design/human-interface-guidelines/sf-symbols) | 같은 모양을 회색만 바꿔 쓰기 |

## 줄 맞추기

- **행에서는 모든 아이콘을 너비가 같은 열에 두세요.** 그러면 이름이 모두 한 선에서 시작해 [훑어보기 쉽습니다](https://developer.apple.com/design/human-interface-guidelines/layout). 웹 파일의 목록이 이렇게 합니다.
- **웹 파일에서 제목 옆의 버튼은** 버튼의 가장자리가 아니라 아이콘 그림의 가장자리를 글자의 시작선에 맞춥니다.
- **글자의 가운데에 맞추고,** [기준선에는 맞추지 마세요](https://www.carbondesignsystem.com/building-blocks/foundations/icons/guidelines). SF Symbols는 [글자에 자동으로 맞춰집니다](https://developer.apple.com/design/human-interface-guidelines/sf-symbols).
- **치우친 그림은 눈으로 보기에 가운데인 자리로 옮기세요.** 재생 삼각형이나 다운로드 화살표는 상자를 가운데에 두어도 어긋나 보일 수 있습니다. [아주 조금만 옮기면](https://developer.apple.com/design/human-interface-guidelines/icons) 됩니다.
- **오른쪽부터 읽는 언어에서는 뒤로 가기와 앞으로 가기 화살표를 뒤집으세요.** 시계, 체크 표시, 로고는 [원래 방향을 유지하세요](https://developer.apple.com/design/human-interface-guidelines/right-to-left).

<!-- figure: icons-line -->

## 이름 붙이기

- **아이콘만 있으면 [화면 읽기 프로그램이 읽을 이름](https://developer.apple.com/design/human-interface-guidelines/icons)을 붙이세요.** 옆의 글자가 같은 내용을 말하면 아이콘은 [화면 읽기 프로그램에서 숨기세요](https://www.w3.org/WAI/tutorials/images/decorative/). 이름을 쓰는 방법은 [접근성](accessibility.md#name-what-people-hear)에서 설명합니다.
- **포인터를 쓰는 기기에서는 아이콘만 있는 곳에 [툴팁](https://developer.apple.com/design/human-interface-guidelines/buttons)을 붙이세요.** 손가락으로 쓸 때는 [나타나지 않습니다](https://www.nngroup.com/articles/tooltip-guidelines/). 휴대폰에서 툴팁이 필요할 것 같으면 글자를 쓰세요.
- **한 동작에는 제품 전체에서 한 아이콘만 쓰세요.** 흔한 동작은 [모든 메뉴에서 똑같이](https://developer.apple.com/design/human-interface-guidelines/menus) 보여 주세요. WCAG는 사이트의 여러 페이지에서 [같은 기능을 알아볼 수 있어야 한다고](https://www.w3.org/WAI/WCAG22/Understanding/consistent-identification.html) 요구합니다. 한 아이콘이 두 가지를 나타낸다면 [이름을 다르게 하세요](https://www.w3.org/WAI/WCAG22/Understanding/consistent-identification.html).

## 플랫폼별 고려 사항

**iOS와 iPadOS.** 탭 바는 자동으로 [채운 모양](https://developer.apple.com/design/human-interface-guidelines/sf-symbols)을, 툴바는 외곽선 모양을 씁니다. 둘 다 그대로 두세요. 툴바에서는 시스템의 [뒤로와 닫기](https://developer.apple.com/design/human-interface-guidelines/toolbars)를 쓰고, 아이콘에 테두리를 더하지 마세요.

**macOS.** 사이드바의 아이콘은 사용자가 고른 [강조 색상](https://developer.apple.com/design/human-interface-guidelines/sidebars)을 따릅니다. 그대로 두세요. 아이콘 하나에 고유한 색을 써도 되는 때는 [데스크톱](desktop.md#the-sidebar)에서 설명합니다.

**웹.** 웹 파일처럼 아이콘을 [벡터 그림](https://developer.apple.com/design/human-interface-guidelines/icons)으로 페이지에 붙여 넣으세요.

## 사양

| 항목 | 값 |
| --- | --- |
| 아이콘이 들어가는 정사각형 | {{size.symbol}}, 시작값 |
| 색이 하는 일이 없을 때 글자 옆 아이콘의 회색 | 채운 아이콘은 `control`, 선 아이콘은 `muted` |

누를 수 있는 영역은 아이콘보다 큽니다. [레이아웃](layout.md#platform-considerations)을 보세요. 역할의 값과 필요한 대비는 [색](color.md#contrast)에 있습니다.

## 확인하기

- 모든 아이콘이 [도움이 되나요](#best-practices), 아니면 없어도 되나요?
- 글자 없이 쓴 아이콘마다, 무엇인지 사람들이 생각하지 않고도 말하나요?
- 라이트와 다크 모두에서, 행마다 아이콘보다 글자가 먼저 읽히나요?
- 모든 아이콘을 한 줄로 놓으면 한 세트처럼 보이나요?
- 목록의 이름이 모두 한 선에서 시작하나요?
- 종류를 구별해 주던 색이 지금도 모두 그 일을 하나요?
- 흑백으로 바꾼 화면에서도 무엇이 선택되었거나 켜져 있는지 알 수 있나요?
- 글자 없이 쓴 아이콘마다 누르면 어떻게 되는지 알려 주는 이름이 있나요?
- 에이전트마다 제공하는 회사의 아이콘이나 글자로 쓴 이름이 있나요?

## 관련 문서

[위계](hierarchy.md), [색](color.md), [컨트롤](controls.md), [접근성](accessibility.md), Apple의 [아이콘](https://developer.apple.com/design/human-interface-guidelines/icons)과 [SF Symbols](https://developer.apple.com/design/human-interface-guidelines/sf-symbols).
