# 색

검은색과 흰색, 그리고 옅은 푸른 기가 돌거나 중성인 회색 팔레트 하나를 써서, 색이 보이면 언제나 의미가 있게 하는 방법을 다룹니다.

이 지침에서는 밝기로 글자의 위계를 나누고, 어디까지가 한 요소인지 보여 주고, 다음에 할 동작을 표시합니다. 색은 어떤 종류인지, 어떤 상태인지, 누구의 사진인지처럼 밝기로 나타낼 수 없는 것을 위해 남겨 둡니다. 검은색과 흰색을 바탕으로 삼는 것은 이 지침에서 정한 규칙입니다.

## 모범 사례

**절제는 색을 없애는 것이 아닙니다.** 절제해서 쓴 색은 [상태를 보여 주고](https://developer.apple.com/design/human-interface-guidelines/color) 화면을 이해하도록 돕습니다. 색이 하는 일이 있는 곳에는 남겨 두세요.

- 긴 목록에서 어떤 종류인지 알아보게 합니다. 이때는 항상 형태나 글자를 함께 씁니다. [96명이 참여한 실험](https://www.nngroup.com/articles/visual-indicators-differentiators/)에서 색과 아이콘을 함께 쓰면 글자만 있을 때보다 약 37% 빨리 찾았습니다.
- 상태나 곧 확인해야 할 것을 알립니다.
- 콘텐츠에 속합니다. 사진, 로고, 사용자가 고른 색이 그렇습니다.

그다음에는 양을 조절합니다. 면적은 작게, 톤은 부드럽게 하고, 색마다 의미는 하나만 둡니다. 강한 색은 [눈에 띄고 부드러운 색은 물러납니다](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/). 그러니 이름보다 색이 먼저 보이면 없애기 전에 면적이나 세기부터 줄이세요. 색이 너무 많으면 [부담스럽지만](https://developer.apple.com/design/human-interface-guidelines/color) 모두 회색으로 바꾸는 것도 답이 아닙니다. 하는 일이 있는 색을 남기는 것은 이 지침에서 정한 규칙입니다.

**말없이 색을 없애지 마세요.** 이미 있는 화면을 고칠 때는 어떤 색을 왜 없애는지 밝히세요. 이 지침에서 정한 규칙입니다.

**색은 역할로 고르세요.** 무엇을 하는 요소인지 먼저 생각한 뒤 [표](#specifications)에서 역할을 가져옵니다. 두 역할의 값이 같더라도 다크 모드나 대비를 높인 상태에서는 달라지므로 구별해서 씁니다. 색은 [겉모습이 아니라 용도로](https://developer.apple.com/design/human-interface-guidelines/color) 정의하고, [값을 복사하지 말고 역할을](https://design-system.service.gov.uk/styles/colour/) 적으세요.

**위계는 밝기로 나누세요.** 배경과 차이가 클수록 [먼저 보이며](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/), 그런 단계가 셋을 넘으면 아무것도 눈에 띄지 않습니다. 그래서 글자에는 어느 화면에서나 `text`, `muted`, 15단계의 세 가지 회색을 씁니다. 어떤 글자에 무엇을 쓰는지는 [위계](hierarchy.md#rank-with-gray-first)에서 설명합니다.

**진한 채움은 버튼 하나에만 쓰세요.** `action`은 그 화면에서 [가장 많이 할 동작](https://developer.apple.com/design/human-interface-guidelines/buttons)을 표시합니다. 진한 버튼이 여러 개면 [다음에 무엇을 눌러야 할지 알 수 없습니다](https://design-system.service.gov.uk/components/button/). 이 지침의 기본값은 하나입니다. 프로젝트에 따라 한 화면에 둘까지 허용할 수 있지만 [툴바에는 하나만](https://developer.apple.com/design/human-interface-guidelines/toolbars) 둡니다. 할 가능성이 비슷한 동작이 셋 이상이면 [어느 것도 진하게 하지 않습니다](https://fluent2.microsoft.design/components/web/react/core/button/usage).

**한 색에는 한 가지 의미만 두세요.** 서로 다른 것에 [같은 색을 쓰지 않습니다](https://developer.apple.com/design/human-interface-guidelines/color). 색의 의미는 나라에 따라 다를 수 있습니다.

**색이 없어도 알 수 있게 하세요.** 상태에는 [색과 함께](https://developer.apple.com/design/human-interface-guidelines/color) 글자, 아이콘, 테두리, 형태 중 하나를 씁니다. WCAG는 색으로 정보를 전달할 때 이렇게 하도록 [요구합니다](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html).

**실제로 아래에 깔린 색 위에서 재세요.** 대비는 [글자와 눈에 보이는 배경 사이](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)의 값입니다. `fill`, `hover`, `chosen`은 반투명하므로 같은 회색 글자도 페이지 위에서보다 이 위에서 대비가 낮습니다. 이 가운데 둘이 겹치는 곳에서는 섞인 색으로 잽니다.

<!-- figure: roles -->

## 회색 고르기

아래 표는 각 역할을 어디에 쓰려고 만들었는지 알려 줍니다. Apple 플랫폼의 시스템 색상에도 [레이블, 보조 레이블, 구분선](https://developer.apple.com/design/human-interface-guidelines/color)처럼 비슷한 역할이 있습니다. 글자와 아이콘에는 위에서부터 처음으로 해당하는 줄을 따르세요.

| 대상 | 색 |
| --- | --- |
| `action` 위에 있는 것 | `on-action` |
| 오류를 알리거나 무언가를 삭제하는 것 | `alert`, 글자와 함께 |
| 지금은 쓸 수 없고 읽을 필요도 없는 것 | `disabled` |
| 이름, 가격, 크기처럼 찾거나 결정할 때 보는 것 | `text` |
| 제목 아래 줄이나 설정값처럼 한 번만 읽거나 이름 바로 다음에 읽는 것 | `muted` |
| 바로 윗줄을 보충하기만 하거나 이미 끝난 것 | 15단계 |
| 글자 옆의 아이콘 | [아이콘](icons.md) 참고 |

면과 가장자리에는 다음 표를 따르세요.

| 보여 주려는 것 | 쓰는 색 |
| --- | --- |
| 버튼, 입력란, 선택지, 묶음, 일정, 재생 중인 구절이 어디까지인지 | `fill` |
| 누르고 있거나 그 내용이 열려 있음 | `chosen` |
| 사이드바처럼 주요 영역을 보조하기만 하는 영역 전체 | `surface` |
| 메뉴나 지도 위의 입력란처럼 콘텐츠 위에 떠 있는 것 | `floating`. 반투명한 `fill`을 쓰면 콘텐츠가 비치기 때문입니다 |
| 행이나 영역의 구분 | `line` |
| 시간 축에서 한 시간마다 긋는 선이나 비교하는 정보 사이의 선처럼 여러 번 반복되며 시선을 이끌기만 하는 선 | 4단계, 대비를 높이도록 설정했다면 `line`. 이 지침에서 정한 규칙입니다 |

- **`fill`은 어디까지인지를 나타냅니다.** 누를 수 있다는 뜻은 아닙니다. 누를 수 있는지는 글자나 익숙한 아이콘, 자리가 알려 줍니다. 입력란이나 버튼을 알아볼 단서가 테두리뿐이라면 WCAG는 [3:1을 요구합니다](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).
- **이유 없이 회색 바탕을 깔지 마세요.** 회색 면에는 표에 있는 쓰임이 있어야 합니다. 이 지침에서 정한 규칙입니다. Apple Watch에서는 [무언가를 전달할 때만 배경에 색을 넣습니다](https://developer.apple.com/design/human-interface-guidelines/color).
- **`line`은 구분할 때만 쓰세요.** 색은 [정해진 용도대로](https://developer.apple.com/design/human-interface-guidelines/color) 씁니다. `line`은 입력란이나 버튼의 테두리로 쓰기에는 너무 옅습니다.
- **15단계는 읽는 글자에 쓸 수 있는 가장 옅은 회색입니다.** 라이트 모드와 다크 모드 모두 바탕 쪽으로 한 단계만 더 가면 글자에 필요한 [4.5:1](#contrast)을 겨우 넘거나, 회색 면 위에서는 그보다 낮아집니다. 이 지침에서 정한 규칙입니다.
- **`disabled`는 차분한 글자색이 아닙니다.** WCAG는 [사용할 수 없는](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) 부분의 글자만 이만큼 옅어도 된다고 봅니다. 지난 날짜나 다른 사람의 이름은 여전히 읽을 수 있어야 하므로 첫 번째 표에 따라 15단계나 더 진한 회색을 씁니다.
- **채움 위에 채움을 겹치지 마세요.** [상자 안에 상자](https://developer.apple.com/design/human-interface-guidelines/boxes)가 있으면 화면이 복잡해질 수 있으므로 묶음 안의 부분은 여백과 정렬로 구분합니다. 다만 웹 파일에서도 태그와 세그먼트 컨트롤의 트랙은 묶음의 채움 위에 놓입니다.

**좋은 예:** 청구서 목록에서 번호와 금액은 `text`이고, 번호 아래의 ‘3월 3일 결제’는 15단계입니다.

**나쁜 예:** 행이 더 차분해 보인다는 이유로 금액을 `muted`로 썼습니다. 이 목록은 금액을 찾으려고 여는 것이고, [옅은 글자는 놓치기 쉽습니다](https://www.nngroup.com/articles/low-contrast/). 금액 대신 날짜를 옅게 하세요.

## 두 가지 회색 팔레트

회색 팔레트는 두 가지입니다. 하나는 이 지침이 권장하는 옅은 푸른 기가 도는 팔레트이고, 다른 하나는 중성 팔레트입니다. **제품 전체에 하나만 골라 쓰고, 절대로 섞지 마세요.** 이 지침에서 정한 규칙입니다. 회색 면, 선, 글자, 진한 버튼은 모두 [같은 회색 단계](https://www.radix-ui.com/colors/docs/palette-composition/composing-a-palette)에서 가져옵니다. 새로 넣은 면은 사이드바처럼 이미 있는 회색과 나란히 놓고 보세요. 하나는 중성이고 다른 하나는 푸르스름하면 팔레트에서 오지 않은 쪽을 고칩니다. 시스템이 그리는 바는 [뒤에 있는 것의 색을 따라갑니다](#platform-considerations).

**평소에는 여덟 가지만 쓰세요.** 흰색, 검은색, 그리고 [표](#the-steps)에 표시한 여섯 단계입니다. 이 색들은 간격을 똑같이 맞춘 것이 아니라, 잘 알려진 시스템에서 회색을 어디에 쓰는지 보고 골랐습니다. 앞의 역할은 대부분 여기에서 회색을 가져옵니다. 예외는 셋입니다. 글자의 세 번째 회색은 두 모드 모두 15단계이고, 다크 모드의 `control`은 15단계, `grip`은 12단계입니다. 맞는 역할이 있으면 역할을 쓰세요. 차트처럼 여섯 단계로는 차이가 너무 클 때만 스무 단계 중 다른 것을 씁니다. 한 단계를 여러 곳에 쓸 수 있으므로 단계에는 이름 없이 번호만 있습니다.

**숫자의 간격은 고르지 않지만 눈에는 고르게 보여야 합니다.** 사람은 바탕에 가까운 색에서는 작은 차이도 구별하지만 바탕에서 멀어지면 같은 차이를 알아채지 못합니다. 그래서 단계는 흰 바탕이나 검은 바탕에서 [회색의 밝기를 느끼는 정도를 나타낸 곡선](https://pubmed.ncbi.nlm.nih.gov/1455722/)을 따릅니다. 바탕 쪽은 촘촘하고 가운데로 갈수록 넓어집니다. 그렇기 때문에 두 단계 사이의 회색은 두 숫자의 평균으로 구할 수 없고, 라이트와 다크의 단계도 따로 있습니다.

**푸른 기는 가운데에서 가장 강합니다.** 모든 단계에 푸른 기를 똑같이 넣으면 밝은 회색과 어두운 회색은 푸르스름해 보이는데 그 사이의 회색은 중성으로 보입니다. 그래서 푸른 기는 [가운데로 갈수록 강해지고](https://www.radix-ui.com/colors) [양 끝으로 갈수록 약해집니다](https://tailwindcss.com/docs/colors). 세기는 라이트와 다크를 따로 눈으로 보며 정했습니다. 흰색과 검은색은 두 팔레트 모두 색조가 없습니다.

그림에 쓸 회색처럼 직접 회색을 만들어야 한다면 단계 중에서 고르세요. 반투명해야 한다면 바탕 위에서 실제로 보이는 색을 확인합니다. 주변 단계와 색조가 같은가요? 웹에서 팔레트를 고르는 방법과 반투명한 회색에 필요한 처리는 [웹 파일 자세히 보기](web-files.md#the-grays)에서 설명합니다.

## 진한 버튼

어느 버튼을 진하게 할지는 다음 문장을 완성해 보면 알 수 있습니다. *이 화면을 읽고 나면 대부분 …을 누른다.* 진한 채움은 그 [가장 많이 할 동작](https://developer.apple.com/design/human-interface-guidelines/buttons)에 씁니다.

| 화면 | 진한 버튼 |
| --- | --- |
| 상품 페이지 | **장바구니에 담기** |
| 버튼이 하나씩 있는 요금제 세 가지를 나란히 놓은 화면 | [셋 다 아님](https://fluent2.microsoft.design/components/web/react/core/button/usage). 그다음에 나오는 계속하기 버튼 |
| 재생 화면 | 재생 또는 일시 정지 |
| 삭제하기 전의 확인 질문 | [삭제 버튼은 아님](https://developer.apple.com/design/human-interface-guidelines/buttons). 삭제 버튼의 글자는 `alert` |
| 진한 버튼이 있는 시트가 열렸을 때 뒤쪽 페이지 | 없음. 시트 안의 버튼이 진한 버튼 |

- **화면에서 할 수 있는 일이 아니라 화면의 목적에 씁니다.** 담당자가 필요한 일의 목록에서 주된 일은 **내가 맡기**이고, 항목을 더하는 일은 드뭅니다. 여기에 진한 **추가** 바를 두면 그것부터 눈에 들어옵니다. 드문 동작은 차분한 버튼이나 위쪽의 아이콘으로 두세요. 챙길 물건처럼 바로 그 화면에서 목록을 채워 나간다면 추가가 주된 일이므로 진한 둥근 버튼을 목록 위에 띄워도 됩니다. 행마다 버튼이 있으면 화면에 진한 버튼을 두지 않습니다. 이 지침에서 정한 규칙입니다.
- **크기로 대신할 수 없습니다.** 권장하는 버튼은 [크기가 아니라 스타일](https://developer.apple.com/design/human-interface-guidelines/buttons)로 구별합니다. 크기가 같은 버튼은 한 벌로 보입니다.
- **켜진 체크박스와 스위치도 진합니다.** [시간 축](arrangements.md#time-on-an-axis)에 있는 본인의 일정도 그렇습니다. 상태를 보여 주는 것이므로 동작으로 세지 않습니다. 체크 표시나 스위치 손잡이의 위치가 [색 없이도 같은 내용을 알려 줍니다](https://developer.apple.com/design/human-interface-guidelines/toggles).
- **위험한 동작에는 절대로 쓰지 않습니다.** 가장 많이 할 동작이어도 마찬가지입니다. 눈에 띄는 버튼은 [읽지 않고 누를 수 있습니다](https://developer.apple.com/design/human-interface-guidelines/buttons).
- **아직 쓸 수 없는 버튼에는 진한 채움이 없습니다.** 웹 파일에서는 `fill`과 `disabled`로 표시합니다.

## 의미가 있는 색

**`alert`는 오류와 삭제, 그리고 이미 잘못된 것에 씁니다.** 늦었거나 실패한 배송이 그 예입니다. 지연될 것 같은 배송처럼 앞으로 잘못될 수 있는 것은 회색으로 둡니다. 웹 파일에서는 [시간 축](arrangements.md#time-on-an-axis)의 현재 시각 선도 이 색으로 그립니다. 이 지침에서 정한 규칙입니다. 선명한 빨간색은 [경고와 오류에만 쓰는 것이 가장 좋습니다](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/). 데이터를 삭제하는 버튼은 [빨간색](https://developer.apple.com/design/human-interface-guidelines/buttons)이고, [오류와 오류가 난 입력란](https://design-system.service.gov.uk/components/error-message/)도 그렇습니다. 한도를 벗어난 값은 [글로도](accessibility.md#put-every-fact-into-words-or-structure) 알려 줍니다.

**상태는 태그로 보여 주세요.** 기한이 지났거나, 늦어질 것 같거나, 실패했다는 사실을 알면 도움이 될 때 [태그](https://design-system.service.gov.uk/components/tag/)를 붙입니다. 태그는 [상태를 나타내는 말이지 버튼이 아닙니다](https://design-system.service.gov.uk/components/tag/). 처음에는 꼭 필요한 상태만 둡니다. 태그가 없는 것이 무슨 뜻인지 알 수 있어서 하나로 충분할 때도 있습니다. 태그는 [버튼처럼 보이면 안 되므로](https://design-system.service.gov.uk/components/tag/) 어떤 버튼보다도 낮게 만듭니다. 높이 24 px의 작은 `chosen` 채움에 굵은 `caption` 글자를 씁니다. 이미 잘못된 것에는 같은 색조의 옅은 채움에 `alert` 글자를 씁니다. 웹 파일에서는 `.tag`와 `.tag.alert`입니다. 행 안에서 놓이는 자리는 [레이아웃](layout.md#pairs-on-one-line)에 있습니다.

- **바탕은 글자와 색조가 같습니다.** 일반 태그는 `chosen`에 `text`를 씁니다. 경고 태그는 옅은 `alert`에 `alert`를 씁니다. 회색에 빨간 글자를 쓰면 서로 다른 두 가지 표시로 보이기 때문입니다. 이 지침에서 정한 규칙입니다.
- **버튼으로 보이면 안 됩니다.** [세 가지 특징](controls.md#a-tag-is-not-a-button)으로 둘을 구별합니다.
- **글자는 실제 바탕 위에서 재세요.** 태그의 글자는 작고 굵지만, 낮은 기준을 적용할 만큼 [크지는 않으므로](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) 4.5:1이 필요합니다. 웹 파일은 화면 바탕에 `alert`를 8% 섞습니다. 흰색에서는 10%만 되어도 한계입니다. 글자의 대비가 모자라면 바탕을 옅게 하고, 글자는 절대로 옅게 하지 않습니다.
- **회색 묶음에서는 빨간 글자 밑에 회색 두 겹이 깔려 대비가 모자랍니다.** 그래서 `.tag.alert`의 바탕은 묶음의 회색이 아니라 화면의 색 위에 놓입니다. 화면 자체가 `surface`이면 라이트 모드에서는 이렇게 해도 모자랍니다. 그때는 일반 태그를 쓰고 무엇이 실패했는지를 글자로 알려 주세요.

**성공은 [초록색](https://design-system.service.gov.uk/components/notification-banner/)으로 나타내도 되지만 글자를 함께 쓰세요.** 토큰에는 초록색이 없으므로 프로젝트에서 두 테마의 값을 정해 추가합니다.

**다른 색에도 저마다 하는 일이 있어야 합니다.** 세 가지가 있습니다.

1. 사진, 표지, 국기, 회사 아이콘 같은 콘텐츠의 색입니다. 콘텐츠는 원래 색을 유지하고 주변 컨트롤은 색 없이 둡니다. [색이 화려한 콘텐츠 위의 바](https://developer.apple.com/design/human-interface-guidelines/toolbars)도 마찬가지입니다. 제품 아이콘의 [색은 절대로 바꾸지 않습니다](https://fluent2.microsoft.design/iconography).
2. 상태나 종류를 알려 주는 색입니다. 몇 가지는 써도 되며, 색마다 의미 하나, 두 테마의 값, [색이 아닌 두 번째 표시](https://www.carbondesignsystem.com/building-blocks/core/patterns/status-indicators)가 있어야 합니다.
3. 브랜드의 색입니다. 너무 넓게 쓰면 [효과가 사라지므로](https://developer.apple.com/design/human-interface-guidelines/branding) 대부분의 컨트롤에는 쓰지 않습니다.

**차트에서는 보러 온 데이터 계열이 눈에 띄게 하세요.** 그 계열에는 `text`나 의미가 있는 색을, 나머지에는 `control`을 씁니다. [덜 중요한 것에는 무채색이 맞기](https://atlassian.design/foundations/color/data-visualization-color) 때문입니다. 계열은 [모양이나 무늬로도](https://developer.apple.com/design/human-interface-guidelines/charts) 구별하고, 맞닿는 면 사이는 띄웁니다.

**얼마나 찼는지 보여 주는 막대도 같은 규칙을 따릅니다.** 찬 부분은 `control`, 나머지는 `fill`입니다. 웹 파일의 `progress`는 진행 중인 작업을 보여 주므로 진합니다. 얼마나 찼는지를 나타낼 때는 찬 부분을 `control`로 바꾸세요. 목록에서는 확인이 필요한 막대만 더 강하게 할 수 있습니다. 값이 아주 낮거나 아주 높아지면 [채움이 달라집니다](https://developer.apple.com/design/human-interface-guidelines/gauges#macOS). 막대만 보고 양을 읽는 사람은 없으므로 옆에 수치를 글자로 적습니다. 종류마다 색을 주는 것은 막대 하나에 여러 종류가 들어 있을 때뿐입니다. 종류마다 행이 따로 있으면 이름만으로도 구별됩니다. 이 지침에서 정한 규칙입니다.

**사진 위의 글자는** 뒤의 사진이 달라지므로 처리가 필요합니다. 글자에 [별도의 레이어나 그림자](https://developer.apple.com/design/human-interface-guidelines/image-views)를 주거나, 글자 뒤의 [사진을 어둡게 하거나 흐리게](https://www.nngroup.com/articles/text-over-images/) 하세요. 글자가 [사진과 충분히 대비되는지](https://developer.apple.com/design/human-interface-guidelines/image-views) 확인합니다.

## 다크 모드

다크 모드는 같은 역할에 다른 값을 넣은 것이며, [색을 반전한 것이 아닙니다](https://developer.apple.com/design/human-interface-guidelines/dark-mode).

- **시스템 설정을 따르세요.** 라이트와 다크를 바꾸는 [설정을 따로 만들지 않습니다](https://developer.apple.com/design/human-interface-guidelines/dark-mode). 영화를 보는 화면 같은 것만 항상 어둡게 둘 수 있습니다. 이때는 페이지나 해당 영역에 `data-design-theme="dark"`를 지정합니다.
- **가까울수록 밝습니다.** 어두운 화면에서는 [위에 있는 것이 더 밝으므로](https://developer.apple.com/design/human-interface-guidelines/dark-mode) `surface`와 `floating`은 `canvas`보다 밝습니다. 다크 모드에서는 둘의 값이 같아서, `surface` 위에 떠 있는 것은 그림자와 테두리로 구분합니다.
- **진한 버튼은 가장 밝은 면이 됩니다.** 여전히 하나만 둡니다.
- **작은 글자를 다시 확인하세요.** 시트 안의 회색 면에서 대비가 가장 낮습니다. [대비를 높인 상태와 투명도 줄이기를 켠 상태](https://developer.apple.com/design/human-interface-guidelines/dark-mode)를 따로따로, 그리고 함께 시험합니다.
- **배경이 흰 그림은 조금 어둡게 하세요.** 그래야 [빛나 보이지 않습니다](https://developer.apple.com/design/human-interface-guidelines/dark-mode). 로고나 그림은 모드마다 다른 버전이 필요할 수 있습니다.

## 대비

글자에는 4.5:1, 24 px부터는 3:1이 필요합니다. 꼭 필요한 아이콘과 테두리, 초점 테두리에는 3:1이 필요합니다. 이는 WCAG 2.2가 [글자](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)와 [그 밖의 요소](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)에 정한 요구 사항이며, 2.99는 통과하지 못합니다. 토큰은 `canvas`, `surface`, `floating`에서 이 기준을 충족합니다. `text`와 `muted`는 `fill`과 `chosen`에서도 충족합니다. 15단계는 페이지 위에 놓인 `fill`에서는 충족하지만, `chosen`이나 다크 모드 시트의 회색 면에서는 충족하지 못합니다. 그런 곳에서는 `muted`를 쓰세요. `alert`는 `chosen`에서 대비가 모자라므로 삭제 버튼은 누르고 있는 동안에도 `fill`을 유지합니다.

기준을 통과했다고 해서 읽기 편한 것은 아닙니다. 직접 정한 색은, 특히 작은 글자에서는 [7:1을 목표로 하세요](https://developer.apple.com/design/human-interface-guidelines/dark-mode). 15단계는 여기에 미치지 못하므로 길거나 중요한 작은 글자에는 `muted`나 `text`를 씁니다.

대비를 높이도록 설정하면 `muted`와 글자에 쓴 15단계, `control`은 `text`로 바뀌고 `line`은 더 진해집니다. 평소의 색으로 대비가 부족한 곳에는 [이런 색 세트가 필요합니다](https://developer.apple.com/design/human-interface-guidelines/accessibility). 이 설정은 토큰에서 가져온 색에만 적용됩니다.

[밝은 곳과 어두운 곳](https://developer.apple.com/design/human-interface-guidelines/color)에서, 그리고 여러 기기에서 화면을 보세요. 야외에서는 색이 더 어둡고 탁해 보입니다.

<!-- figure: contrast -->

## 플랫폼별 고려 사항

- **iOS, iPadOS, macOS.** 시스템이 그리는 것은 시스템의 색을 유지하고, 앱이 그리는 것은 앱의 팔레트에서 회색을 가져옵니다. 시스템에도 회색이 있어서 앱의 회색 옆에 쓰면 두 번째 팔레트가 됩니다. 이 지침에서 정한 규칙입니다. Apple은 자동으로 맞춰지는 [시스템 색상을 되도록 쓰라고](https://developer.apple.com/design/human-interface-guidelines/color) 권합니다. 직접 정한 회색은 자동으로 맞춰지지 않으므로 라이트, 다크, 고대비 값을 회색마다 정하세요. 회색은 하나씩 [색상 세트](https://developer.apple.com/documentation/uikit/supporting-dark-mode-in-your-interface)로 만듭니다. 반투명한 회색에는 [회색 바탕에 쓰는 두 번째 값](../DESIGN.md#tokens)이 있습니다. [표](#specifications)의 마지막 열에는 세 종류가 있습니다. `canvas`와 `text`처럼 시스템의 색이나 스타일 이름이 적혀 있으면 그것을 씁니다. *시스템 컨트롤에 들어 있음*처럼 *들어 있음*이라고 적혀 있으면 시스템이 그리는 것이므로 직접 그리는 부분에만 토큰을 씁니다. *고른 팔레트의 회색*이라고 적혀 있으면 함께 적힌 시스템 색상이 아니라 토큰을 씁니다. 시스템 목록의 선은 그대로 둡니다. 시스템 색상의 값을 코드에 복사하지 말고, 시스템 색상을 [다른 용도로](https://developer.apple.com/design/human-interface-guidelines/color) 쓰지도 마세요.
- **시스템의 바를 회색으로 칠하지 마세요.** 기본 상태의 Liquid Glass는 [고유한 색이 없고](https://developer.apple.com/design/human-interface-guidelines/color) 바로 뒤에 있는 색을 띱니다. 따라서 바의 색조는 화면에서 나옵니다. 바에 색을 입히려고 뒤에 색 띠를 깔지 마세요. 컨트롤 아래에는 [배경 대신 스크롤 가장자리 효과](https://developer.apple.com/design/human-interface-guidelines/layout)를 씁니다. 바에서 주요 동작을 표시하려면 아이콘이나 글자가 아니라 [버튼의 배경](https://developer.apple.com/design/human-interface-guidelines/color)에 색을 넣습니다.
- **Mac에서는** 사용자가 [강조 색상](https://developer.apple.com/design/human-interface-guidelines/color)을 직접 골랐을 수 있습니다. 그대로 두세요. 앱의 색을 그 옆에 쓰는 방법은 [데스크톱](desktop.md#the-accent-color)에서 설명합니다.
- **웹.** 웹 파일은 초점 테두리와 체크박스에 쓰이는 브라우저의 파란색을 바꿉니다. 문장 안의 링크는 밑줄을 유지하고 글자와 같은 색을 씁니다. 밑줄이 없으면 색으로만 글과 구별되어 [WCAG를 통과하지 못합니다](https://www.w3.org/WAI/WCAG22/Techniques/failures/F73).

## 사양

{{table color}}

### 회색 단계

라이트는 흰색부터, 다크는 검은색부터 셉니다.

{{table gray}}

## 확인하기

- 색을 뺀 화면에서도 중요한 순서가 그대로인가요?
- 진한 버튼은 많아야 하나이고, 다음에 누를 버튼인가요?
- 결정할 때 보는 정보를 모두 쉽게 읽을 수 있나요?
- 회색이 아닌 색마다 의미가 하나이고, 색이 아닌 두 번째 표시가 있나요?
- 이전에 색으로 보여 주던 종류와 상태를 여전히 쉽게 구별할 수 있나요?
- 회색은 모두 한 팔레트에서 왔고, 회색 면마다 쓰임이 있나요?
- 흰색과 검은색에 색조가 전혀 없나요?
- 다크 모드에서도, 대비를 높이거나 투명도 줄이기를 켜도 위의 질문을 통과하나요?

## 관련 문서

- [위계](hierarchy.md): 어떤 글자를 물러나게 할지
- [아이콘](icons.md): 아이콘의 색
- [컨트롤](controls.md): 상태마다 쓰는 색
- [형태와 깊이](shape-and-depth.md): 레이어와 그림자
- [접근성](accessibility.md): 고대비와 색각 이상
- Apple의 [색상](https://developer.apple.com/design/human-interface-guidelines/color)과 [다크 모드](https://developer.apple.com/design/human-interface-guidelines/dark-mode)
