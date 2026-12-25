# 아이콘

아이콘은 동작, 종류, 상태를 글자보다 빨리 알아보게 해 줍니다.

좋은 아이콘은 [단순하고 익숙합니다](https://developer.apple.com/design/human-interface-guidelines/icons). 하지만 그림은 대부분 [보는 사람마다 다른 뜻으로 읽히고](https://www.nngroup.com/articles/icon-usability/), 너무 많으면 [화면이 어수선하고 헷갈립니다](https://atlassian.design/foundations/iconography). 이 장은 아이콘이 필요한지부터 시작해 세트, 크기, 색, 정렬, 이름의 순서로 설명합니다.

이 장에서 아이콘은 인터페이스 안에 쓰는 작은 그림을 말합니다. 앱 아이콘에는 [따로 정한 규칙](https://developer.apple.com/design/human-interface-guidelines/app-icons)이 있고, 로고는 [원래 형태를 유지합니다](https://developer.apple.com/design/human-interface-guidelines/right-to-left). `코드`로 표시한 말은 [색](color.md#specifications)에서 정한 역할입니다.

## 모범 사례

**아이콘은 도움이 되는 곳에만 쓰고, 그렇지 않으면 빼세요.** 메뉴에서는 가장 자주 쓰는 동작, 장소, 사물에만 [목적에 맞게 절제해서 쓰세요](https://developer.apple.com/design/human-interface-guidelines/menus). [불필요한 아이콘](https://atlassian.design/foundations/iconography)은 어디에서든 빼세요. 절제해서 쓰라는 말은 쓰지 말라는 뜻이 아닙니다. 누구나 아는 아이콘은 [흔한 동작의 글자](https://github.com/Shopify/polaris/blob/main/polaris.shopify.com/content/design/icons/using-icons.mdx)를 대신할 수 있습니다.

**글자가 먼저 읽히게 하세요.** 아이콘은 옆에 있는 글자보다 눈에 더 띕니다. 둘이 균형을 이룰 때까지 아이콘의 색을 몇 단계 낮추세요. 회색은 더 옅게 하고, [하는 일이 있는 색](color.md#best-practices)은 부드럽게 하되 남겨 두세요. 이 지침에서 정한 규칙입니다.

**크기로 위계를 나타내지 마세요.** 크기는 아이콘끼리, 그리고 아이콘과 글자가 고르게 보이도록 맞출 때만 조절합니다. 너무 눈에 띄는 아이콘은 색을 부드럽게 하세요. 이 지침에서 정한 규칙입니다.

**채운 아이콘을 먼저 쓰세요.** 이 지침에서 정한 규칙입니다. 행 끝의 상태 표시에도 적용됩니다. 외곽선 아이콘이 맡는 일은 하나입니다. 탭 바처럼 한 아이콘의 두 가지 모양으로 두 상태를 구별할 때, 채운 모양과 반대되는 상태를 나타냅니다. 얇은 선은 [지정한 색보다 옅어 보일 수 있으므로](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) 부드러운 색에는 채운 아이콘이 더 알맞습니다. 외곽선 아이콘은 [글자 옆에](https://developer.apple.com/design/human-interface-guidelines/sf-symbols) 두어도 되고, 아이콘을 채우면 더 강조됩니다.

**모든 아이콘이 한 세트처럼 보이게 하세요.** 한 제품의 아이콘은 [크기, 세밀함, 선 두께, 시점](https://developer.apple.com/design/human-interface-guidelines/icons)이 모두 같아야 합니다. 직접 만든 아이콘과 시스템의 아이콘을 섞어 쓸 때도 마찬가지입니다. 세트가 다르면 이런 점이 다를 때가 많습니다. 맞는 아이콘이 없으면 [짧은 레이블이 더 분명할 수 있습니다](https://developer.apple.com/design/human-interface-guidelines/buttons).

**뜻과 함께 생김새도 보세요.** 뜻이 맞는 그림 가운데 보기 좋고 빽빽하지 않은 것을 고르세요. 이 지침에서 정한 규칙입니다. 작은 아이콘이 너무 세밀하면 [헷갈리거나 알아볼 수 없습니다](https://developer.apple.com/design/human-interface-guidelines/icons).

**반짝이 아이콘은 절대로 쓰지 마세요.** AI 기능에도 쓰지 마세요. 이 지침에서 정한 규칙입니다. 한 연구에서 107명은 이 아이콘의 뜻을 [제각각 다르게 읽었습니다](https://www.nngroup.com/articles/ai-sparkles-icon-problem/). 대신 **요약하기**, **한국어로 번역하기**처럼 결과를 글자로 쓰세요.

## 아이콘이 필요한지 정하기

글자를 가리고 사람들에게 아이콘이 무엇을 하는지 물어보세요. 생각해야 답할 수 있다면 [익숙한 아이콘이 아닙니다](https://www.nngroup.com/articles/icon-usability/). 그때는 글자를 함께 쓰거나 글자만 쓰세요.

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

**메뉴에서는 [한 묶음의 항목에 아이콘을 모두 넣거나 모두 빼세요](https://developer.apple.com/design/human-interface-guidelines/menus).** 분명하게 맞는 아이콘이 없는 항목이 있으면 아무 항목에도 넣지 마세요. 이는 항목의 이름을 나타내는 아이콘에 관한 규칙입니다. 상태나 [경고](hierarchy.md#emphasize-rarely)를 나타내는 아이콘은 해당하는 항목에만 두세요.

<!-- figure: icons-need -->

## 세트와 그림 고르기

1. **Apple 플랫폼에서는** [되도록 SF Symbols를 쓰고](https://developer.apple.com/design/human-interface-guidelines/dark-mode) `.symbolVariant(.fill)`을 지정하세요. 흔한 동작에는 [Apple이 정리한 아이콘](https://developer.apple.com/design/human-interface-guidelines/icons#Standard-icons)을 쓰세요. [라이선스](https://www.apple.com/legal/sla/docs/xcode.pdf)는 Apple 시스템용 앱에만 적용되므로 웹사이트에는 쓰지 말고, 앱 아이콘과 로고에는 플랫폼과 관계없이 쓰지 마세요.
2. **웹에서는** 쓰려는 아이콘에 [채운 모양이 있는 공개 세트](https://github.com/phosphor-icons/core)를 고르세요. 프로젝트에 이미 세트가 있으면 [그 세트를 계속 쓰세요](https://atlassian.design/foundations/iconography).
3. **아이콘을 사물과 부호로 나누세요.** *사물*은 집, 종, 폴더처럼 안쪽 면이 있습니다. *부호*는 닫기, 체크, 더하기, 화살표처럼 안쪽 면이 없습니다. 사물은 채우고 부호는 선으로 그리세요. 채운 모양은 [도형의 안쪽 면](https://developer.apple.com/design/human-interface-guidelines/sf-symbols)만 채웁니다.
4. **쓰기 전에 파일을 열어 보세요.** [일부 세트](https://github.com/phosphor-icons/core/tree/main/assets/fill)에서는 닫기, 체크, 더하기, 점 세 개의 채운 모양이 부호를 파낸 사각형입니다. 이런 부호는 세트의 볼드 모양에서, 사물은 채운 모양에서 가져오세요.
5. **파일을 그대로 붙여 넣고** `controls.css`에 있는 `class="symbol"`을 더한 뒤 세트의 라이선스를 함께 배포하세요. [벡터 파일](https://developer.apple.com/design/human-interface-guidelines/icons)은 어떤 크기에서도 선명합니다.

**세트에 외곽선 아이콘만 있거나** 프로젝트 전체에서 외곽선을 쓰고 있다면 외곽선을 유지하고 색을 덜 낮추세요. 아주 얇은 선은 [지정한 색보다 옅어 보일 수 있으므로](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) 피하세요.

### 회사와 에이전트

**에이전트는 제공하는 회사의 아이콘으로 나타내세요.** 이 지침에서 정한 규칙입니다.

- 회사가 공개한 아이콘을 쓰고 [원래 형태를 유지하세요](https://developer.apple.com/design/human-interface-guidelines/right-to-left). 다시 그리지 말고, [색도 절대로 바꾸지 마세요](https://fluent2.microsoft.design/iconography).
- 파일이 없으면 이름을 글자로 쓰세요. 짧은 레이블이 [아이콘보다 분명할 수 있습니다](https://developer.apple.com/design/human-interface-guidelines/buttons).

## 크기의 균형 맞추기

아이콘 둘레의 빈 공간은 세트마다 다르므로 모든 세트에 맞는 숫자는 없습니다.

1. {{size.symbol}} 정사각형에서 시작하세요. 이 지침에서 정한 규칙입니다.
2. 아이콘을 실제 글자 옆에 실제 크기로 놓아 보세요. 모두 너무 크거나 작아 보이나요? 한 제품의 아이콘은 [크기가 일정해야 하므로](https://developer.apple.com/design/human-interface-guidelines/icons) `--design-size-symbol`을 한 번만 바꾸세요.
3. 하나만 튀어 보이나요? 그 아이콘만 고치세요. 무거운 그림과 가벼운 그림은 [크기가 조금 달라야](https://developer.apple.com/design/human-interface-guidelines/icons) 같아 보일 때도 있습니다.

Apple 플랫폼에서는 아이콘에 옆 글자와 같은 텍스트 스타일을 지정하세요. 그러면 [글자의 굵기](https://developer.apple.com/design/human-interface-guidelines/sf-symbols)를 따르고, 글자와 줄이 맞으며, [글자와 함께 커집니다](https://developer.apple.com/design/human-interface-guidelines/typography). 웹에서도 의미가 있는 아이콘은 글자와 함께 커지게 하세요.

## 색 낮추기

아이콘과 글자의 균형을 맞추는 방법은 두 가지입니다. 이 지침에서 정한 규칙입니다. 한 앱의 아이콘은 [선 두께와 세밀함이 같아야 하므로](https://developer.apple.com/design/human-interface-guidelines/icons) 제품 전체에서 한 가지만 쓰세요.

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
- **색은 없애기 전에 부드럽게 하세요.** 더 부드러운 색으로도 부족하면 아이콘의 더 작은 부분에만 색을 넣으세요. 이 지침에서 정한 규칙입니다.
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
- **오른쪽에서 왼쪽으로 쓰는 언어에서는** 뒤로와 앞으로 화살표의 좌우를 뒤집으세요. 시계, 체크 표시, 로고는 [그대로 두세요](https://developer.apple.com/design/human-interface-guidelines/right-to-left).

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
