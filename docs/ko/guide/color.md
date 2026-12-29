# 색

제품 전체에 회색 팔레트 하나를 쓰세요. 명도 차이로 글자의 위계와 요소의 경계를 나타내고 다음 동작을 강조합니다. 색조는 종류와 상태를 구분하거나 사진 등 콘텐츠의 색을 표현할 때 씁니다.

요소에 맞는 [역할](#choose-a-gray)이나 [컴포넌트 색](#component-colors)을 먼저 고르세요. HEX 값으로 쓰임을 찾으려면 [단계별 표](#the-steps)를 보세요.

## 모범 사례

**색은 용도가 분명할 때 쓰세요.** 색은 [상태를 알리고](https://developer.apple.com/design/human-interface-guidelines/color) 내용을 이해하는 데 도움이 됩니다. 다음 세 경우에 색을 유지하세요.

- 긴 목록에서 어떤 종류인지 알아보게 합니다. 이때는 항상 형태나 글자를 함께 씁니다. [96명이 참여한 실험](https://www.nngroup.com/articles/visual-indicators-differentiators/)에서 색과 아이콘을 함께 쓰면 글자만 있을 때보다 약 37% 빨리 찾았습니다.
- 상태나 곧 확인해야 할 것을 알립니다.
- 콘텐츠에 속합니다. 사진, 로고, 사용자가 고른 색이 그렇습니다.

색마다 의미를 하나만 부여하세요. 색이 이름보다 먼저 보이면 [색의 강도](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/)나 면적부터 줄이세요. 유용한 단서를 유지하면서 [시각적 부담](https://developer.apple.com/design/human-interface-guidelines/color)을 덜 수 있습니다.

**색을 삭제한 이유를 기록하세요.** 기존 화면에서 뺀 색과 이유를 함께 적으세요.

**시맨틱 역할로 색을 고르세요.** [역할별 표](#specifications)에서 [용도](https://developer.apple.com/design/human-interface-guidelines/color)에 맞는 색을 찾으세요. 두 색의 값이 같아도 [각각의 역할을 참조하세요](https://design-system.service.gov.uk/styles/colour/). 다크 모드나 고대비 설정에서는 값이 달라질 수 있습니다.

**글자의 강조 수준은 세 단계로 제한하세요.** 배경과 대비가 클수록 [먼저 보입니다](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/). [주요 정보와 보조 정보](hierarchy.md#rank-with-gray-first)를 구분할 수 있도록 `text`, `muted`, `pale`을 쓰세요.

**진한 채움은 버튼 하나에만 쓰세요.** `action`은 그 화면에서 [가장 많이 할 동작](https://developer.apple.com/design/human-interface-guidelines/buttons)을 표시합니다. 진한 버튼이 여러 개면 [다음에 무엇을 눌러야 할지 알 수 없습니다](https://design-system.service.gov.uk/components/button/). 이 지침의 기본값은 하나입니다. 프로젝트에 따라 한 화면에 둘까지 허용할 수 있지만 [툴바에는 하나만](https://developer.apple.com/design/human-interface-guidelines/toolbars) 둡니다. 할 가능성이 비슷한 동작이 셋 이상이면 [어느 것도 진하게 하지 않습니다](https://fluent2.microsoft.design/components/web/react/core/button/usage).

**한 색에는 한 가지 의미만 두세요.** 서로 다른 것에 [같은 색을 쓰지 않습니다](https://developer.apple.com/design/human-interface-guidelines/color). 색의 의미는 나라에 따라 다를 수 있습니다.

**색이 없어도 알 수 있게 하세요.** 상태에는 [색과 함께](https://developer.apple.com/design/human-interface-guidelines/color) 글자, 아이콘, 테두리, 형태 중 하나를 씁니다. WCAG는 색으로 정보를 전달할 때 이렇게 하도록 [요구합니다](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html).

**실제로 아래에 깔린 색 위에서 재세요.** 대비는 [글자와 눈에 보이는 배경 사이](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)의 값입니다. `hover`와 `pressed`는 반투명하므로 같은 회색 글자도 페이지 위에서보다 이 위에서 대비가 낮습니다. 이 가운데 둘이 겹치는 곳에서는 섞인 색으로 잽니다.

<!-- figure: roles -->

## 회색 고르기

글자와 아이콘에는 위에서부터 처음 해당하는 역할을 쓰세요. Apple의 [레이블, 보조 레이블, 구분선](https://developer.apple.com/design/human-interface-guidelines/color)도 같은 방식으로 용도를 구분합니다.

| 대상 | 역할 | 선택 이유 |
| --- | --- | --- |
| 주요 동작 버튼 위의 글자와 아이콘 | `on-action` | 테마가 바뀌어도 버튼 바탕과 구분돼야 합니다. |
| 오류나 뜻밖의 손실 | `alert` | 색을 구별하지 않아도 알 수 있도록 문제를 글로 명시하세요. |
| 삭제 등 되돌리기 어려운 동작 | `destructive` | 동작명에 대상을 명시하고 뜻밖의 손실을 경고할 때만 경고색을 쓰세요. |
| 화면이나 작업 공간의 이름 | `title` | 배경과 명도 차이가 커서 현재 위치를 바로 알 수 있습니다. |
| 사용할 수 없고 이름을 읽을 필요도 없는 컨트롤 | `disabled` | 읽지 않아도 되는 정보만 흐리게 표시합니다. |
| 이름, 가격, 크기 등 판단에 필요한 정보 | `text` | 목록을 훑을 때 찾는 값이 눈에 잘 띕니다. |
| 부제나 이름에 이어 읽는 설정값 | `muted` | 이름을 먼저 읽고 보조 정보도 쉽게 확인할 수 있습니다. |
| 윗줄을 보충하는 짧은 설명이나 완료 항목 | `pale` | 진행 중인 항목이 먼저 보입니다. 실제 바탕에서 대비를 확인하세요. |
| 글자 옆의 보조 [아이콘](icons.md) | `symbol`, `filled` | 선 아이콘에는 `symbol`, 채움 아이콘에는 `filled`를 쓰세요. 채움은 면적이 넓어 대비가 낮아도 비슷하게 보입니다. |
| 필수 아이콘이나 컨트롤 경계 | `control` | 모양만으로 컨트롤을 식별해야 할 수 있습니다. 배경과 3:1 이상인지 확인하세요. |

배경, 경계, 상태 표시

| 대상 | 역할 | 선택 이유 |
| --- | --- | --- |
| 페이지 | `canvas` | 본문과 반투명 요소의 대비를 재는 기준입니다. |
| 사이드바 등 보조 영역 | `surface`, `material` | 불투명 배경을 쓰거나 시스템 소재에 색을 덧입혀 구분선을 추가하지 않고 영역을 나눕니다. |
| 버튼, 선택지, 묶음, 일정 | `fill` | 같은 바탕으로 항목이나 묶음의 범위를 표시합니다. |
| 입력란, 말풍선, 칩, 설정 카드 | `compact-fill` | 옅은 배경으로 반복되는 항목마다 테두리를 그리지 않고도 구분합니다. |
| 배경색이 있는 행 안의 작은 컨트롤이나 아바타 | `strong-fill` | 행과 안쪽 요소의 윤곽이 구분돼야 합니다. |
| 포인터를 올린 행, 누르는 행, 현재 행 | `hover`, `pressed`, `chosen` | 포인터를 올린 행보다 현재 행을 더 강조하세요. 누름 효과는 누르는 동안만 덧입히세요. |
| 선택한 글자 | `selection` | 글자와 기존 강조 표시가 보이도록 반투명하게 덧입힙니다. |
| 시트, 떠 있는 컨트롤, 메뉴 | `floating`, `menu` | 시트와 컨트롤에 별도 바탕을 쓰고 메뉴의 배경은 독립적으로 조절합니다. |
| 시트나 대화상자 뒤 | `shade`, `shade-sharp` | 비활성 페이지를 어둡게 합니다. 투명도 줄이기 설정에서는 더 진하게 덮습니다. |
| 행과 영역 사이, 보조 경계 | `line`, `outline` | 이웃한 항목은 선으로 나누고 한 요소의 외곽은 테두리로 표시합니다. |
| 시간 축의 매시 안내선이나 비교표 | `guide` | 선이 반복되어도 값이 먼저 보여야 합니다. 고대비에서는 `line`을 씁니다. |
| 주요 동작 | `action` | 가장 가능성 높은 다음 동작 하나를 눈에 띄게 합니다. |
| 키보드 초점 | `focus` | 선택 상태와 별개로 키 입력을 받을 대상을 테두리로 표시합니다. |
| 꺼진 스위치와 켜진 스위치 | `track`, `active-track` | 트랙의 색과 손잡이 위치를 함께 바꿔 색 없이도 상태를 구분합니다. |
| 선택한 세그먼트 | `grip` | 여러 선택지 중 활성 항목이 바탕에서 도드라집니다. |
| 검색 결과 | `match`, `current-match` | 현재 일치 항목을 더 강조해 다음 검색을 이어갈 위치를 표시합니다. |
| 측정 막대 | `meter-base`, `meter-ink` | 값이 0이어도 전체 범위를 표시하고 채운 길이로 측정값을 나타냅니다. |

- **`fill`은 어디까지인지를 나타냅니다.** 누를 수 있다는 뜻은 아닙니다. 누를 수 있는지는 글자나 익숙한 아이콘, 자리가 알려 줍니다. 입력란이나 버튼을 알아볼 단서가 테두리뿐이라면 WCAG는 [3:1을 요구합니다](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).
- **이유 없이 회색 바탕을 깔지 마세요.** 회색 면에는 표에 있는 쓰임이 있어야 합니다. Apple Watch에서는 [무언가를 전달할 때만 배경에 색을 넣습니다](https://developer.apple.com/design/human-interface-guidelines/color).
- **`line`은 구분할 때만 쓰세요.** 색은 [정해진 용도대로](https://developer.apple.com/design/human-interface-guidelines/color) 씁니다. `line`은 입력란이나 버튼의 테두리로 쓰기에는 너무 옅습니다.
- **짧은 설명에는 `pale`을 쓰세요.** 실제 바탕 위에서 [4.5:1](#contrast)을 확인하세요. 선택한 행이나 다크 모드 시트의 회색 면에서는 `muted`를 씁니다.
- **`disabled`는 비활성 컨트롤에만 쓰세요.** WCAG는 [사용할 수 없는](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) 부분의 글자만 이만큼 옅어도 된다고 봅니다. 지난 날짜나 다른 사람의 이름은 여전히 읽을 수 있어야 하므로 첫 번째 표에 따라 `pale`나 더 진한 회색을 씁니다.
- **채움 위에 채움을 겹치지 마세요.** [상자 안에 상자](https://developer.apple.com/design/human-interface-guidelines/boxes)가 있으면 화면이 복잡해질 수 있으므로 묶음 안의 부분은 여백과 정렬로 구분합니다. 다만 웹 파일에서도 태그와 세그먼트 컨트롤의 트랙은 묶음의 채움 위에 놓입니다.

**좋은 예:** 청구서 목록에서 번호와 금액은 `text`이고, 번호 아래의 ‘3월 3일 결제’는 `pale`입니다.

**나쁜 예:** 행이 더 차분해 보인다는 이유로 금액을 `muted`로 썼습니다. 이 목록은 금액을 찾으려고 여는 것이고, [옅은 글자는 놓치기 쉽습니다](https://www.nngroup.com/articles/low-contrast/). 금액 대신 날짜를 옅게 하세요.

## 컴포넌트 색

**기능에 맞는 컴포넌트 색을 쓰세요.** 팔레트의 색은 고정됩니다. 시맨틱 역할은 테마와 대비 설정에 따라 팔레트 단계를 선택합니다. 컴포넌트는 이 역할을 참조합니다. CSS에서는 표의 이름 앞에 `--design-`을 붙입니다.

예를 들어 `component-message-bubble`과 `component-field-background`는 모두 `compact-fill`을 참조합니다. 쿨그레이에서 일반 대비의 라이트 배경은 `007`(`#f7f7f9`), 다크 배경은 `086`(`#161719`)입니다. 고대비에서는 각각 `015`와 `075`로 바뀝니다. 입력란만 바꾸려면 입력란의 참조를, 두 요소를 함께 바꾸려면 공통 역할을 수정하세요.

**바탕은 그 영역을 그린 곳에서 정하세요.** 페이지는 `canvas`에서 시작합니다. 사이드바에는 `surface`, 시트에는 `floating`을 씁니다. 덮개와 상단 그라디언트, 하단 바는 가장 가까운 영역의 바탕색을 이어받습니다. 글 한 줄을 그 아래로 스크롤해 보세요. 다른 회색 띠가 생기지 않고 글만 서서히 사라져야 합니다. 현재 행 옆에 포인터를 올려도 선택한 행이 더 또렷해야 합니다.

{{table components}}

## 두 가지 회색 팔레트

회색 팔레트는 두 가지입니다. 하나는 이 지침이 권장하는 옅은 푸른 기가 도는 팔레트이고, 다른 하나는 중성 팔레트입니다. **제품 전체에 하나만 골라 쓰고, 절대로 섞지 마세요.** 회색 면, 선, 글자, 진한 버튼은 모두 [같은 회색 단계](https://www.radix-ui.com/colors/docs/palette-composition/composing-a-palette)에서 가져옵니다. 새로 넣은 면은 사이드바처럼 이미 있는 회색과 나란히 놓고 보세요. 하나는 중성이고 다른 하나는 푸르스름하면 팔레트에서 오지 않은 쪽을 고칩니다. 시스템이 그리는 바는 [뒤에 있는 것의 색을 따라갑니다](#platform-considerations).

**[고정된 단계](#the-steps)에서 고르세요.** 두 테마 모두 흰색 `000`부터 검정 `100`까지 5의 배수를 씁니다. 쿨그레이에만 네 단계가 더 있습니다. 비치는 사이드바에 덧입힐 때는 `002`, 작은 면에는 `007`과 `086`, 어두운 영역의 바탕에는 `092`를 씁니다. 중성 팔레트에서 해당 역할은 각각 `000`, `010`, `085`, `090`을 씁니다. 기존 색을 보존하려고 단계를 끼워 넣지 마세요. 대비가 부족하면 색 조합을 바꾸세요. 단계별 색을 재현하려면 [팔레트 계산식](#how-the-palette-is-calculated)을 쓰세요.

**실제 크기와 배경에서 비교하세요.** [Whittle의 실험(1992)](https://pubmed.ncbi.nlm.nih.gov/1455722/)에서 참가자들은 밝기 차이가 일정해 보이도록 조절할 때 배경과 휘도가 비슷한 구간의 간격을 더 좁혔습니다. 두 단계의 산술 평균이 눈에도 중간색으로 보인다고 단정할 수 없습니다.

**흰색과 검은색에 가까울수록 푸른 기를 줄입니다.** 모든 단계에 같은 양의 파란색을 더하면 양 끝에서 푸른 기가 더 두드러질 수 있습니다. 쿨그레이는 [단계마다 색조를 조절하고](https://www.radix-ui.com/colors) [양 끝에서 줄입니다](https://tailwindcss.com/docs/colors). 강도는 라이트와 다크 모드에서 직접 비교해 정했습니다. 두 팔레트 모두 양 끝은 순백과 순흑입니다.

그림에도 팔레트에 있는 단계를 쓰세요. 반투명한 면은 배경에 합성한 색을 주변 회색과 비교하세요. [웹 팔레트 설정](web-files.md#the-grays)을 참고하세요.

## 진한 버튼

어느 버튼을 진하게 할지는 다음 문장을 완성해 보면 알 수 있습니다. *이 화면을 읽고 나면 대부분 …을 누른다.* 진한 채움은 그 [가장 많이 할 동작](https://developer.apple.com/design/human-interface-guidelines/buttons)에 씁니다.

| 화면 | 진한 버튼 |
| --- | --- |
| 상품 페이지 | **장바구니에 담기** |
| 버튼이 하나씩 있는 요금제 세 가지를 나란히 놓은 화면 | [셋 다 아님](https://fluent2.microsoft.design/components/web/react/core/button/usage). 그다음에 나오는 계속하기 버튼 |
| 재생 화면 | 재생 또는 일시 정지 |
| 삭제하기 전의 확인 질문 | [삭제 버튼은 아님](https://developer.apple.com/design/human-interface-guidelines/buttons). 삭제는 `destructive`, 뜻밖의 손실은 `alert` |
| 진한 버튼이 있는 시트가 열렸을 때 뒤쪽 페이지 | 없음. 시트 안의 동작만 강조 |

- **화면의 주된 동작을 강조하세요.** 담당자가 없는 일의 목록에서는 **내가 맡기**가 주된 동작입니다. 드물게 쓰는 **추가**를 진한 바로 표시하면 먼저 눈에 띄므로 강조가 약한 버튼이나 상단 아이콘을 쓰세요. 짐 싸기 목록처럼 항목 추가가 주된 작업이면 목록 위에 진한 원형 버튼을 띄울 수 있습니다. 행마다 버튼이 있으면 진한 버튼을 쓰지 마세요.
- **버튼 크기는 통일하세요.** 같은 크기로 묶음을 나타내고 [스타일](https://developer.apple.com/design/human-interface-guidelines/buttons)로 권장 동작을 구분하세요.
- **켜진 체크박스와 스위치도 진합니다.** [시간 축](arrangements.md#time-on-an-axis)에 있는 본인의 일정도 그렇습니다. 상태를 보여 주는 것이므로 동작으로 세지 않습니다. 체크 표시나 스위치 손잡이의 위치가 [색 없이도 같은 내용을 알려 줍니다](https://developer.apple.com/design/human-interface-guidelines/toggles).
- **위험한 동작에는 절대로 쓰지 않습니다.** 가장 많이 할 동작이어도 마찬가지입니다. 눈에 띄는 버튼은 [읽지 않고 누를 수 있습니다](https://developer.apple.com/design/human-interface-guidelines/buttons).
- **아직 쓸 수 없는 버튼에는 진한 채움이 없습니다.** 웹 파일에서는 `fill`과 `disabled`로 표시합니다.

## 의미가 있는 색

**`alert`는 오류와 뜻밖의 손실, 그리고 이미 잘못된 것에 씁니다.** 늦었거나 실패한 배송이 그 예입니다. 지연될 것 같은 배송처럼 앞으로 잘못될 수 있는 것은 회색으로 둡니다. 웹 파일에서는 [시간 축](arrangements.md#time-on-an-axis)의 현재 시각 선도 이 색으로 그립니다. 선명한 빨간색은 [경고와 오류에만 쓰는 것이 가장 좋습니다](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/). 시스템이 그리는 삭제 버튼은 [빨간색](https://developer.apple.com/design/human-interface-guidelines/buttons)이고, [오류와 오류가 난 입력란](https://design-system.service.gov.uk/components/error-message/)도 그렇습니다. 한도를 벗어난 값은 [글로도](accessibility.md#put-every-fact-into-words-or-structure) 알려 줍니다.

**상태는 태그로 보여 주세요.** 기한이 지났거나, 늦어질 것 같거나, 실패했다는 사실을 알면 도움이 될 때 [태그](https://design-system.service.gov.uk/components/tag/)를 붙입니다. 태그는 [상태를 나타내는 말이지 버튼이 아닙니다](https://design-system.service.gov.uk/components/tag/). 처음에는 꼭 필요한 상태만 둡니다. 태그가 없는 것이 무슨 뜻인지 알 수 있어서 하나로 충분할 때도 있습니다. 태그는 [버튼처럼 보이면 안 되므로](https://design-system.service.gov.uk/components/tag/) 어떤 버튼보다도 낮게 만듭니다. 높이 24 px의 작은 `chosen` 채움에 굵은 `caption` 글자를 씁니다. 이미 잘못된 것에는 같은 색조의 옅은 채움에 `alert` 글자를 씁니다. 웹 파일에서는 `.tag`와 `.tag.alert`입니다. 행 안에서 놓이는 자리는 [레이아웃](layout.md#pairs-on-one-line)에 있습니다.

- **바탕은 글자와 색조가 같습니다.** 일반 태그는 `chosen`에 `text`를 씁니다. 경고 태그는 옅은 `alert`에 `alert`를 씁니다. 회색에 빨간 글자를 쓰면 서로 다른 두 가지 표시로 보이기 때문입니다.
- **버튼으로 보이면 안 됩니다.** [세 가지 특징](controls.md#a-tag-is-not-a-button)으로 둘을 구별합니다.
- **글자는 실제 바탕 위에서 재세요.** 태그의 글자는 작고 굵지만, 낮은 기준을 적용할 만큼 [크지는 않으므로](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) 4.5:1이 필요합니다. 웹 파일은 화면 바탕에 `alert`를 8% 섞습니다. 흰색에서는 10%만 되어도 한계입니다. 글자의 대비가 모자라면 바탕을 옅게 하고, 글자는 절대로 옅게 하지 않습니다.
- **회색 묶음에서는 빨간 글자 밑에 회색 두 겹이 깔려 대비가 모자랍니다.** 그래서 `.tag.alert`의 바탕은 묶음의 회색이 아니라 화면의 색 위에 놓입니다. 화면 자체가 `surface`이면 라이트 모드에서는 이렇게 해도 모자랍니다. 그때는 일반 태그를 쓰고 무엇이 실패했는지를 글자로 알려 주세요.

**성공은 [초록색](https://design-system.service.gov.uk/components/notification-banner/)으로 나타내도 되지만 글자를 함께 쓰세요.** 토큰에는 초록색이 없으므로 프로젝트에서 두 테마의 값을 정해 추가합니다.

**그 밖의 색은 다음 세 가지 용도로 제한하세요.**

1. 사진, 표지, 국기, 회사 아이콘 같은 콘텐츠의 색입니다. 콘텐츠는 원래 색을 유지하고 주변 컨트롤은 색 없이 둡니다. [색이 화려한 콘텐츠 위의 바](https://developer.apple.com/design/human-interface-guidelines/toolbars)도 마찬가지입니다. 제품 아이콘의 [색은 절대로 바꾸지 않습니다](https://fluent2.microsoft.design/iconography).
2. 상태나 종류를 알려 주는 색입니다. 몇 가지는 써도 되며, 색마다 의미 하나, 두 테마의 값, [색이 아닌 두 번째 표시](https://www.carbondesignsystem.com/building-blocks/core/patterns/status-indicators)가 있어야 합니다.
3. 브랜드의 색입니다. 너무 넓게 쓰면 [효과가 사라지므로](https://developer.apple.com/design/human-interface-guidelines/branding) 대부분의 컨트롤에는 쓰지 않습니다.

**차트에서는 주요 데이터 계열을 강조하세요.** 그 계열에는 `text`나 의미가 있는 색을, 나머지에는 `control`을 씁니다. [덜 중요한 것에는 무채색이 맞기](https://atlassian.design/foundations/color/data-visualization-color) 때문입니다. 계열은 [모양이나 무늬로도](https://developer.apple.com/design/human-interface-guidelines/charts) 구별하고, 맞닿는 면 사이는 띄웁니다.

**값이 0일 때도 얼마나 남았는지 보이게 하세요.** `meter-base` 위에 `meter-ink`를 씁니다. 목록에서는 확인이 필요한 막대만 더 강하게 할 수 있습니다. 값이 아주 낮거나 아주 높아지면 [채움이 달라집니다](https://developer.apple.com/design/human-interface-guidelines/gauges#macOS). 값을 짐작할 필요가 없도록 막대 옆에 정확한 수치를 표시합니다. 종류마다 색을 주는 것은 막대 하나에 여러 종류가 들어 있을 때뿐입니다. 종류마다 행이 따로 있으면 이름만으로도 구별됩니다.

**사진마다 배경이 달라져도 글자를 읽을 수 있어야 합니다.** 글자에 [별도의 레이어나 그림자](https://developer.apple.com/design/human-interface-guidelines/image-views)를 주거나, 글자 뒤의 [사진을 어둡게 하거나 흐리게](https://www.nngroup.com/articles/text-over-images/) 하세요. 글자가 [사진과 충분히 대비되는지](https://developer.apple.com/design/human-interface-guidelines/image-views) 확인합니다.

## 다크 모드

다크 모드는 같은 역할에 다른 값을 넣은 것이며, [색을 반전한 것이 아닙니다](https://developer.apple.com/design/human-interface-guidelines/dark-mode).

- **시스템 설정을 따르세요.** 라이트와 다크를 바꾸는 [설정을 따로 만들지 않습니다](https://developer.apple.com/design/human-interface-guidelines/dark-mode). 영화를 보는 화면 같은 것만 항상 어둡게 둘 수 있습니다. 이때는 페이지나 해당 영역에 `data-design-theme="dark"`를 지정합니다.
- **가까울수록 밝습니다.** 어두운 화면에서는 [위에 있는 것이 더 밝으므로](https://developer.apple.com/design/human-interface-guidelines/dark-mode) `surface`와 `floating`은 `canvas`보다 밝습니다. 다크 모드에서는 둘의 값이 같아서, `surface` 위에 떠 있는 것은 그림자와 테두리로 구분합니다.
- **진한 버튼은 가장 밝은 면이 됩니다.** 여전히 하나만 둡니다.
- **작은 글자를 다시 확인하세요.** 시트 안의 회색 면에서 대비가 가장 낮습니다. [대비를 높인 상태와 투명도 줄이기를 켠 상태](https://developer.apple.com/design/human-interface-guidelines/dark-mode)를 따로따로, 그리고 함께 시험합니다.
- **배경이 흰 그림은 조금 어둡게 하세요.** 그래야 [빛나 보이지 않습니다](https://developer.apple.com/design/human-interface-guidelines/dark-mode). 로고나 그림은 모드마다 다른 버전이 필요할 수 있습니다.

## 대비

글자에는 4.5:1, 24 px부터는 3:1이 필요합니다. 꼭 필요한 아이콘과 테두리, 초점 테두리에는 3:1이 필요합니다. 이는 WCAG 2.2가 [글자](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)와 [그 밖의 요소](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)에 정한 요구 사항입니다. WCAG 적합성은 반올림 전 값으로 판단합니다. 이 지침의 자체 검사는 소수점 둘째 자리에서 반올림해 한 자리로 비교합니다. 예를 들어 4.49:1은 여기서는 4.5:1이지만 WCAG 기준에는 미달합니다. `canvas`, `surface`, `floating`, `fill`, `chosen` 위에서 `text`와 `muted`를 확인하세요. `chosen` 위에는 `alert`를 쓰지 마세요.

기준을 통과했다고 해서 읽기 편한 것은 아닙니다. 직접 정한 색은, 특히 작은 글자에서는 [7:1을 목표로 하세요](https://developer.apple.com/design/human-interface-guidelines/dark-mode). `pale`는 여기에 미치지 못하므로 길거나 중요한 작은 글자에는 `muted`나 `text`를 씁니다.

대비를 높이면 같은 역할에 [더 강한 색상 쌍](https://developer.apple.com/design/human-interface-guidelines/accessibility)을 쓰세요. 두 테마에서 확인하세요. 팔레트 단계는 바뀌지 않습니다.

[밝은 곳과 어두운 곳](https://developer.apple.com/design/human-interface-guidelines/color)에서, 그리고 여러 기기에서 화면을 보세요. 야외에서는 색이 더 어둡고 탁해 보입니다.

<!-- figure: contrast -->

## 플랫폼별 고려 사항

- **iOS, iPadOS, macOS.** 시스템이 그리는 것은 시스템의 색을 유지하고, 앱이 그리는 것은 앱의 팔레트에서 회색을 가져옵니다. 시스템에도 회색이 있어서 앱의 회색 옆에 쓰면 두 번째 팔레트가 됩니다. Apple은 자동으로 맞춰지는 [시스템 색상을 되도록 쓰라고](https://developer.apple.com/design/human-interface-guidelines/color) 권합니다. 직접 정한 회색은 자동으로 맞춰지지 않으므로 라이트, 다크, 고대비 값을 회색마다 정하세요. 회색은 하나씩 [색상 세트](https://developer.apple.com/documentation/uikit/supporting-dark-mode-in-your-interface)로 만듭니다. 반투명한 회색에는 [회색 바탕에 쓰는 두 번째 값](../DESIGN.md#tokens)이 있습니다. [표](#specifications)의 마지막 열에는 세 종류가 있습니다. `canvas`와 `text`처럼 시스템의 색이나 스타일 이름이 적혀 있으면 그것을 씁니다. *시스템 컨트롤에 들어 있음*처럼 *들어 있음*이라고 적혀 있으면 시스템이 그리는 것이므로 직접 그리는 부분에만 토큰을 씁니다. *고른 팔레트의 회색*이라고 적혀 있으면 함께 적힌 시스템 색상이 아니라 토큰을 씁니다. 시스템 목록의 선은 그대로 둡니다. 시스템 색상의 값을 코드에 복사하지 말고, 시스템 색상을 [다른 용도로](https://developer.apple.com/design/human-interface-guidelines/color) 쓰지도 마세요.
- **시스템의 바를 회색으로 칠하지 마세요.** 기본 상태의 Liquid Glass는 [고유한 색이 없고](https://developer.apple.com/design/human-interface-guidelines/color) 바로 뒤에 있는 색을 띱니다. 따라서 바의 색조는 화면에서 나옵니다. 바에 색을 입히려고 뒤에 색 띠를 깔지 마세요. 컨트롤 아래에는 [배경 대신 스크롤 가장자리 효과](https://developer.apple.com/design/human-interface-guidelines/layout)를 씁니다. 바에서 주요 동작을 표시하려면 아이콘이나 글자가 아니라 [버튼의 배경](https://developer.apple.com/design/human-interface-guidelines/color)에 색을 넣습니다.
- **Mac에서는** 사용자가 [강조 색상](https://developer.apple.com/design/human-interface-guidelines/color)을 직접 골랐을 수 있습니다. 그대로 두세요. 앱의 색을 그 옆에 쓰는 방법은 [데스크톱](desktop.md#the-accent-color)에서 설명합니다.
- **웹.** 웹 파일은 초점 테두리와 체크박스에 쓰이는 브라우저의 파란색을 바꿉니다. 문장 안의 링크는 밑줄을 유지하고 글자와 같은 색을 씁니다. 밑줄이 없으면 색으로만 글과 구별되어 [WCAG를 통과하지 못합니다](https://www.w3.org/WAI/WCAG22/Techniques/failures/F73).

## 사양

{{table color}}

### 팔레트 계산식

단계 번호로 명도 간격을 정한 뒤 sRGB 값으로 변환합니다. 명도 곡선의 비율과 푸른 기의 강도는 이 팔레트에서 정한 값입니다. 명도와 RGB 사이의 변환에는 아래 표준을 적용합니다.

1. **명도를 정합니다.** 세 자리 번호를 십진수로 읽고 100으로 나누면 `t`가 됩니다. 양 끝에서 기울기가 완만해지는 곡선 `S`에 선형 간격을 섞습니다. 선형 25%, 곡선 75%로 섞으면 배경에 가까운 양 끝에서는 간격이 좁고 중간에서는 넓습니다. `000`에서 `005`로 갈 때 명도는 약 1.79, `045`에서 `050`으로 갈 때는 약 6.86 낮아집니다.
2. **명도를 빛의 양으로 환산합니다.** [Newhall·Nickerson·Judd의 연구(1943)](https://opg.optica.org/josa/abstract.cfm?uri=josa-33-7-385)는 사람이 눈으로 판단한 먼셀 명도와 측정한 휘도율의 관계를 다뤘습니다. [CIELAB](https://cie.co.at/eilvterm/17-23-076)은 사람이 느끼는 명도를 `L*`로 근사합니다. 명도식을 거꾸로 풀면 흰색을 1로 둔 상대 휘도 `Y`가 나옵니다. 검은색 부근의 선형식과 나머지 구간의 세제곱식은 `L* = 8`에서 이어집니다.
3. **중성 회색의 RGB 값을 구합니다.** 중성 회색의 선형 RGB 세 채널은 모두 `Y`와 같습니다. [sRGB 변환식](https://www.w3.org/TR/css-color-4/#color-conversion-code)을 적용한 뒤 255를 곱하고 가장 가까운 정수로 반올림합니다. `L* = 50`인 회색의 휘도는 흰색의 약 18.4%이고(`Y ≈ 0.184`), 채널 값은 119입니다.
4. **푸른 기를 더합니다.** 초록 채널은 `g`로 유지합니다. `k`의 사인 항은 양 끝에서 색조를 0으로 줄이고, 5제곱 항은 밝은 쪽에 색조를 더합니다. 파란색 보정항 `h`는 `000`부터 `005`까지 커지고 `030`까지 유지되다가 `065`에서 0이 됩니다. 사인 함수에는 라디안을 씁니다. 빨강과 파랑의 보정량은 각각 반올림한 뒤 적용합니다. 목표 명도는 색조를 더하기 전의 중성 회색을 기준으로 합니다.

```text
t = step / 100
u(x) = min(1, max(0, x))
S(x) = u(x)² × (3 − 2u(x))
L* = 100 × (1 − 0.25t − 0.75S(t))
Y = L* × 27 / 24389                 if L* ≤ 8
    ((L* + 16) / 116)³             otherwise
c = 12.92Y                         if Y ≤ 0.0031308
    1.055 × Y^(1/2.4) − 0.055     otherwise
g = round(255c)
k = sin(πt) × (1 + 0.2(1 − 2t)⁵)
h = S(t / 0.05) × S((0.65 − t) / 0.35)
gray = (g, g, g)
coolGray = (g − round(1.6k), g, g + round(5k + h))
```

`050`에서는 `L* = 50`, `g = 119`, `k = 1`, `h ≈ 0.394`입니다. 보정량을 반올림하면 2와 5입니다. 중성 회색은 `(119, 119, 119)`, 즉 `#777777`이고 쿨그레이는 `(117, 119, 124)`, 즉 `#75777c`입니다.

### 회색 단계

단계별로 쿨그레이의 역할을 확인하세요. 마지막 두 열은 고대비 설정입니다. 백분율은 배경과 합성하기 전의 불투명도입니다. 줄표는 해당 단계나 직접 연결된 역할이 없다는 뜻입니다. 중성 팔레트의 대체 단계는 [팔레트 선택](#two-palettes-of-gray), 배경에 따라 달라지는 색과 오류 색은 [역할별 값](#specifications)을 보세요.

{{table palette}}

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
