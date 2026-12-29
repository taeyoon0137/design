# 위계

시각적 위계는 읽는 순서를 정하고 부가 정보를 필요할 때만 보여 줍니다.

위치, 크기, 굵기, 색, 간격이 함께 [시선을 유도합니다](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/). 제목만으로 위계를 나타내기는 어렵습니다.

[계획](planning.md)에서 정한 첫째, 둘째, 셋째 답의 순서를 위계 단계로 나타냅니다. `코드`는 [타이포그래피](typography.md#specifications)와 [색](color.md#specifications)의 역할입니다. *컴포넌트*는 [웹 파일](../DESIGN.md#web-files)에서 제공하는 요소입니다.

## 모범 사례

**눈에 띄는 글에 핵심 정보를 담으세요.** 사용자는 [제목만 훑고 본문을 건너뛰기도 합니다](https://www.nngroup.com/articles/layer-cake-pattern-scanning/). 제목만 읽어도 뜻이 통하도록 [구체적으로](https://www.nngroup.com/articles/headings-pickup-lines/) 쓰세요. `상태`와 `날짜`는 종류를 나타내고 `내일 마감`은 질문에 답합니다.

**핵심 정보를 먼저 배치하세요.** 사용자는 대개 [위쪽의 시작 지점에서](https://developer.apple.com/design/human-interface-guidelines/layout) 읽기 시작하므로 위치만으로도 우선순위가 드러납니다.

**강조할 대상을 제한하세요.** [모든 것을 강조하면](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/) 우선순위를 구분하기 어렵습니다.

**필수 정보는 잘 보이게 하세요.** 밝은 아이콘 사이의 어두운 아이콘은 [더 늦게 발견됐습니다](https://ntrs.nasa.gov/api/citations/20040082236/downloads/20040082236.pdf). 대비가 낮으면 [가독성도 떨어집니다](https://www.nngroup.com/articles/principles-visual-design/).

**중요도에 맞춰 강조하세요.** [필요할 때만 찾는 정보](https://developer.apple.com/design/human-interface-guidelines/feedback)의 강조는 줄이세요. 손실 경고는 [대응할 시간 안에](https://developer.apple.com/design/human-interface-guidelines/feedback) 보여 주세요.

**같은 위계 단계의 모양을 통일하세요.** 같은 단계의 제목에 같은 스타일을 쓰세요. 크기와 모양이 비슷하면 [중요도와 종류가 같은 것](https://www.nngroup.com/articles/gestalt-similarity/)으로 보입니다.

**제목은 굵게 쓰세요.** 크기와 굵기는 [역할](typography.md#specifications)에 따르세요. [묶음의 작은 제목](#choose-the-title-of-a-group)만 강조를 줄이세요.

**글자를 확대해도 [위계](https://developer.apple.com/design/human-interface-guidelines/typography)를 유지하세요.** 핵심 정보는 위쪽에 두세요.

<!-- figure: hierarchy-kind-or-answer -->

## 위계 단계 정하기

1. **계획에서 첫 번째 답을 가져와** [맨 앞](https://developer.apple.com/design/human-interface-guidelines/writing)에 두세요.
2. **나머지 글은 모두 셋 중 하나로 나누세요.** 차이를 쉽게 알아볼 수 있는 단계는 [셋까지](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/)입니다.

   | 글 | 위계 단계 |
   | --- | --- |
   | 첫 질문의 답이거나, 사람들이 지금 결정할 것 | 중심 |
   | 그 결정에 필요하거나, 사람들이 읽고 고치는 것 | 내용 |
   | 틀을 잡거나 설명하거나 덧붙이기만 하는 것 | 보조 |

3. **중심이 둘 이상인지 살펴보세요.** 한 화면에서 크게 보이는 것은 [둘을 넘지 않아야](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/) 합니다.
4. **아무에게도 필요 없는 글은 빼세요.** 글이 하나 늘 때마다 [중요한 글이 덜 눈에 띕니다](https://www.nngroup.com/articles/aesthetic-minimalist-design/).
5. **단계마다 모양을 정하세요.** [아래 표](#give-each-rank-its-look)를 따릅니다.

문서에서 중심을 정해 둔 화면은 다음과 같습니다.

| 화면 | 중심 | 뒤로 물러나는 것 |
| --- | --- | --- |
| 차트 | [데이터](https://developer.apple.com/design/human-interface-guidelines/charts) | 축, 이름, 설명 |
| 전체 화면으로 보는 문서, 사진, 비디오 | [콘텐츠](https://developer.apple.com/design/human-interface-guidelines/going-full-screen) | 바와 도구. 사용자가 부를 때까지 가려 둡니다 |
| 비교 | [사람들이 중요하게 보는 정보](https://www.nngroup.com/articles/comparison-tables/) | 중요하게 보는 사람이 적은 정보. 화면에서 뺍니다 |
| 양식 | [질문이나 입력란의 이름](https://design-system.service.gov.uk/get-started/labels-legends-headings/) | 안내 |

## 제목마다 할 일 주기

**제목을 하나씩 가려 보세요.** 정보가 줄지 않으면 [중복되는 창 제목](https://developer.apple.com/design/human-interface-guidelines/toolbars)까지 화면에서 생략할 수 있습니다. 화면 읽기 프로그램을 위해 묶음 이름은 [코드에](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html) 남기세요.

**제목을 아래에서 반복하지 마세요.** `미납` 아래의 행에서는 글과 태그 모두에서 이 말을 빼세요. 할 일 문구도 맥락상 뜻이 분명하면 [줄이세요](https://developer.apple.com/design/human-interface-guidelines/carekit#Tasks).

**화면 제목 아래에 두 번째 제목이나 제목처럼 보이는 요약을 두지 마세요.** 개수나 `개요` 같은 말은 제목과 행의 정보를 반복합니다. 이 위치에 둘 내용은 [레이아웃](layout.md#keep-the-head-short)을 참고하세요.

**제목과 별개로 묶음과 순서를 정하세요.** [레이아웃](layout.md#decide-the-groups)을 따르세요.

**정보를 담은 제목을 쓰세요.** [짧은](https://developer.apple.com/design/human-interface-guidelines/toolbars) 명사구로 쓰고 표에서 처음 해당하는 행을 따르세요.

| 조건 | 제목 | 예 |
| --- | --- | --- |
| 화면에서 묻는 것이 하나뿐일 때 | [묻는 내용](https://design-system.service.gov.uk/get-started/labels-legends-headings/). 한 번만 쓰고 입력란 위에 되풀이하지 않습니다 | `환불 사유` |
| 차트 위에 있을 때 | [차트에서 알 수 있는 것](https://developer.apple.com/design/human-interface-guidelines/charting-data) | `1시간 안에 약한 비` |
| 화면이 더 큰 것의 한 단계나 일부일 때 | 화면 자체의 이름. 더 큰 단위는 [위에 옅은 줄로](https://design-system.service.gov.uk/styles/headings/) 씁니다 | `환불`, 위에는 `주문 1042` |
| 모두 해당하지 않을 때 | [그 구역에 들어 있는 것](https://www.w3.org/WAI/WCAG22/Understanding/headings-and-labels.html) | `연락처` |

**앱 이름을** [창의 제목](https://developer.apple.com/design/human-interface-guidelines/toolbars)으로 쓰지 마세요. 앱 이름으로는 지금 어디에 있는지 알 수 없습니다.

**컨트롤이기도 한 제목에는** [누를 수 있다는 표시](controls.md#specifications)가 필요합니다. 컨트롤은 [내용과 달라 보여야](https://developer.apple.com/design/human-interface-guidelines/layout) 하기 때문입니다.

### 묶음의 제목 고르기

여러 행을 묶을 때는 사용자가 묶음과 항목 이름 중 무엇을 먼저 찾는지 확인하고 처음 해당하는 행을 따르세요.

| 조건 | 제목 | 예 |
| --- | --- | --- |
| 묶음이 하나뿐이거나, 행만 봐도 어떤 종류인지 알 수 있을 때 | 화면에 두지 않습니다. 여백이면 충분합니다 | 목록 하나, 아이콘이 있는 폴더 아래 아이콘이 없는 메모 |
| 묶음을 먼저 찾고 그 안을 들여다볼 때 | 큰 제목: `heading`, 색은 `muted` | 상태별 배송, 달력의 달 |
| 이름을 찾고, 묶음은 거들기만 할 때 | 작은 제목: `caption`, 미디엄, 색은 `pale` | 사이드바, 검색 결과, 긴 파일 목록 |

**한 단계에는 한 가지 제목 스타일을 쓰세요.** 스타일이 다르면 한 묶음이 다른 묶음에 속하는 것처럼 보입니다.

**실제 질문으로 확인하세요.** *늦은 것은 무엇인가요?*, *세금 메모는 어디에 있나요?* 같은 질문입니다. 화면을 캡처해 답을 찾으면서 제목과 이름 중 무엇을 먼저 읽는지 살펴보세요. 그런 다음 캡처한 화면을 흐리게 만드세요. 큰 제목은 이름보다 먼저, 작은 제목은 이름보다 나중에 보입니다. 반대라면 다른 종류로 바꾸세요.

## 서로 포함하는 정보의 위계

상위 항목과 하위 항목은 위계 단계를 구분하세요. 월과 일과 시각, 국가와 도시, 주문과 주문 항목이 그 예입니다.

1. **나머지를 포함하는 것은 한 번만 말하세요.** 모두를 아우르는 자리에 씁니다. 행마다 되풀이하면 다른 부분을 찾으려고 같은 말을 읽고 또 읽게 됩니다.
2. **자리로 위계를 보여 주세요.** 윗줄에 딸린 것은 [들여 쓰고](https://developer.apple.com/design/human-interface-guidelines/layout#Visual-hierarchy), 함께 있어야 하는 것은 [그렇지 않은 것보다 가까이](layout.md#one-owner-for-each-distance) 둡니다. 크기와 굵기는 거들 뿐입니다. 위아래 구분이 없는 목록 위에 큰 글자만 얹는다고 위계가 생기지는 않습니다.
3. **가장 낮은 단계에는 새로운 것만 쓰세요.** 날짜 아래의 행에는 시간만 필요하고 날짜는 필요 없습니다.

4. **그런 다음 회색은 포함 관계가 아니라 사람들에게 필요한 순서에 맞추세요.** 구조는 자리로 이미 보여 줬으므로, [회색](#rank-with-gray-first)으로는 읽는 순서를 보여 줄 수 있습니다. 일정 목록에서는 이름이나 날짜의 숫자를 찾으므로 둘 다 `text`입니다. 달은 한 번만 읽으므로 모두를 포함하더라도 `muted`이고, 제목이므로 굵기는 세미볼드입니다. 시간과 요일은 찾은 것에 덧붙이는 정보이므로 `pale`를 씁니다. 시간표에서는 시간을 찾으므로 시간이 `text`입니다.

여러 값 중 하나를 고르는 화면이라면 고른 값이 그 묶음의 제목이 될 수 있습니다. 날짜가 늘어선 행 위의 `12월 23일 수요일`이 그런 예입니다. 이때는 제목에 달도 들어갑니다. 날짜를 고르는 구역과 시간을 고르는 구역은 그대로 나누어 둡니다.

<!-- figure: hierarchy-contained -->

## 회색으로 먼저 위계 만들기

화면마다 크기나 굵기를 키우기 전에 각 글이 필요한 시점을 확인하세요. 글이 모두 똑같이 진하면 전부 읽어야 합니다. [크기, 굵기와 함께 색](https://developer.apple.com/design/human-interface-guidelines/typography)으로 순서를 나타내고 [두 번째와 세 번째 단계의 정보](https://developer.apple.com/design/human-interface-guidelines/color)에는 옅은 색을 쓰세요.

| 사람들이 | 예 | 색 |
| --- | --- | --- |
| 찾는 것, 또는 보고 결정하는 것 | 이름, 화면 제목, 비교하는 값 | `text` |
| 한 번만 읽거나, 이름 바로 다음에 읽는 것 | 행을 묶은 큰 제목, 화면 제목 아래의 줄, 묶음 제목 아래의 안내, 이름에 딸린 값 | `muted` |
| 덧붙인 정보로만 읽거나, 더는 필요 없는 것 | 이름 아래의 설명, 캡션, 묶음의 작은 제목, 끝난 일 | [`pale`](color.md#choose-a-gray) |

- **결정에 필요한 정보는 `text`로 둡니다.** 기한을 보고 어느 주문을 먼저 처리할지 정한다면, 기한을 옅은 설명에 넣지 마세요.
- **같은 종류의 정보는 모든 행에서 같은 회색으로 씁니다.** 끝난 일만 뒤로 물러나며, 이때는 이름까지 행 전체가 물러납니다.
- **그런 다음 화면을 흐리게 보거나** 한 걸음 떨어져 [눈을 가늘게 뜨고](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/) 보세요. 제목, 묶음, 이름의 순서로 보여야 하고, [작은 제목](#choose-the-title-of-a-group)은 이름보다 나중에 보여야 합니다. 전체가 균일한 회색으로 보인다면 `text`를 너무 많이 쓴 것입니다.

## 위계 단계마다 모양 정하기

**화면이나 분할된 각 영역에 `title`을 한 번만 쓰세요.** [가장 큰 글자](https://www.nngroup.com/articles/principles-visual-design/)는 핵심 정보에 쓰세요. 이번 달 지출이나 기온처럼 숫자가 핵심이면 그 숫자를 `title`이자 화면 머리글로 쓰세요. 행 개수는 제외하세요. 그 외에는 화면 제목에 `title`을 쓰되 [생략해도 정보가 줄지 않으면](#let-each-title-do-a-job) 쓰지 마세요.

나머지 글에는 다음 컴포넌트의 역할을 적용하세요.

| 위계 단계 | 모양 |
| --- | --- |
| 시트의 제목, 화면이나 글에 있는 묶음의 제목. 시트 안에서는 아래에 다른 제목이 있는 묶음의 제목만 | `heading`. 행 위에서는 [큰 제목이나 작은 제목](#choose-the-title-of-a-group) |
| 그런 묶음 안의 제목, 시트에 있는 그 밖의 묶음 제목, 빈 상태에서 문장 위에 오는 이름, 대화상자나 상단 바의 제목, 열의 이름 | `label`, 세미볼드 |
| 내용 | `label`, `body`, `read` 중에서 [타이포그래피](typography.md#choose-the-role)에 따라 |
| 같은 줄에 있는 이름과 값 | 둘 다 `label`, 값은 `muted`. 가격처럼 값을 비교한다면 `text` |
| 입력란의 이름 | `caption` |
| 줄에 덧붙이기만 하는 글, 값이나 숫자 하나 위에 오는 이름 | `caption`, `pale` |

- **한 줄에 있는 글은 크기가 같습니다.** 회의실 이름 뒤의 `6명`처럼 덜 중요한 부분은 색을 옅게 하거나 굵기를 가늘게 하고, 크기를 줄이지는 마세요. 작은 글자는 설명이나 입력란의 이름처럼 따로 한 줄을 차지할 때만 씁니다. [태그](controls.md#a-tag-is-not-a-button)에는 바탕이 있으므로 줄의 일부가 아니라 행 옆에 붙은 표시입니다.
- **표에 없는 제목은 바로 아래 내용과 같은 역할을 세미볼드로 씁니다.** [macOS](https://developer.apple.com/design/human-interface-guidelines/typography)에서도 헤드라인과 본문은 굵기만 다릅니다. 그래서 글의 세 번째 수준 제목은 세미볼드 `read`입니다. 내용이 `caption`인 시간 축에서는 레인의 이름이 세미볼드 `caption`입니다.
- **버튼의 위계는 스타일로 나타내고,** [크기로 나타내지 마세요](https://developer.apple.com/design/human-interface-guidelines/buttons). 눈에 띄는 버튼을 몇 개까지 둘지는 [색](color.md#the-dark-button)에 있습니다.

## 강조 절제하기

[굵은 글자가 너무 많으면](https://www.gov.uk/guidance/style-guide/a-to-z) 눈여겨봐야 할 것이 묻힙니다. 한 실험에서는 색을 넣은 단어가 하나일 때 [건너뛰는 일이 줄었지만](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0210900), 셋일 때는 그 효과가 사라졌습니다.

**바로 찾아야 하는 정보에 굵은 글자를 쓰세요.** 제목은 항상 강조하세요. 화면에 따라 현재 선택, 주요 버튼, 본인의 항목도 강조할 수 있습니다. 굵은 글만 읽어 보세요. 제목 외에는 레귤러로 바꿔도 필요한 정보를 찾을 수 있다면 레귤러를 쓰세요.

**경고는 주변 글과 같은 크기로 쓰세요.** 색과 아이콘으로 구별하고 [글로도 경고 내용을 알리세요](https://developer.apple.com/design/human-interface-guidelines/color).

**글의 위계를 낮추려면** 이렇게 하세요.

1. 없어도 화면을 쓸 수 있으면 [빼세요](https://developer.apple.com/design/human-interface-guidelines/writing).
2. 필요한 사람이 적으면 [찾을 때만](https://www.nngroup.com/articles/progressive-disclosure/) 보여 주세요.
3. [더 중요한 것](https://developer.apple.com/design/human-interface-guidelines/layout) 뒤로 옮기세요.
4. [더 옅은 회색](#rank-with-gray-first)을 쓰고, 줄에 덧붙이기만 하는 글이면 `caption` 역할을 쓰세요.

옅은 글도 [읽을 수 있어야](color.md#contrast) 합니다.

<!-- figure: hierarchy-quiet-first -->

## 숫자와 단위

**단위는 [일관되게](https://analysisfunction.civilservice.gov.uk/policy-store/releasing-statistics-in-spreadsheets/) 표시하세요.** 두 숫자의 단위가 다르면 `2상자, 16컵`처럼 각각 씁니다.

**함께 쓰는 단위는 한 번만 쓰세요.** 자리가 좁은 차트에서는 숫자마다 `km`를 붙이는 대신 [제목](https://developer.apple.com/design/human-interface-guidelines/charts)에 한 번 쓸 수 있습니다.

## 아이콘과 글자의 균형

작고 진한 아이콘은 레이블보다 두드러질 수 있습니다. **크기는 유지하고 레이블이 먼저 보일 때까지 아이콘 색을 옅게 하세요.** [굵기는 레이블과 맞추세요](https://developer.apple.com/design/human-interface-guidelines/icons). 단계와 예외는 [아이콘](icons.md#lower-the-color)을 참고하세요.

## 예: 도서관의 책

오늘 이 책을 빌릴 수 있나요?

- **아쉬운 예.** 제목이 `도서 정보`입니다. 그 아래에 `저자`, `상태`, `지점`, `서가`가 세미볼드로 있고 값은 회색입니다. 이름만 모두 눈에 띄고 답은 눈에 띄지 않습니다.
- **나은 예.** 책 이름이 `title`이고 저자가 그 아래에 `muted`로 있습니다. 첫 구역의 제목은 `중앙도서관 서가에 있음`이고 서가 번호가 `text`로 있습니다. 이어서 `다른 지점`에 지점마다 한 행씩 있습니다. 주요 버튼은 **중앙도서관에 예약**입니다.

## 확인하기

- 굵은 단어만 읽어 보세요. [이 화면이 무엇을 위한 것인지](https://www.nngroup.com/articles/layer-cake-pattern-scanning/) 알 수 있나요?
- [흐리게 봤을 때](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/)도 제목, 묶음, 이름의 순서로 보이나요? 작은 제목을 썼다면 이름이 묶음보다 먼저 보이나요?
- 제목과 많아야 설명 하나 다음에 바로 내용이 시작되나요?
- 한 줄에 있는 글은 모두 크기가 같나요?
- 제목을 하나씩 가려 보세요. 가릴 때마다 알 수 없게 되는 것이 있나요?
- 위계 단계가 같은 제목은 모양이 같고, 묶음의 작은 제목이 아니면 모두 세미볼드나 볼드인가요?
- 옅은 글만 읽어 보세요. 여전히 읽기 쉬운가요?
- 무언가를 잃을 수 있다는 경고를 [늦지 않게 알아볼 수](#best-practices) 있나요?
- 이 화면에서 사람들이 찾는 것을 말해 보세요. 그 글이 한 번만 읽거나 나중에 읽는 글보다 모두 진한가요?
- 아이콘보다 글자가 먼저 읽히나요?

## 관련 문서

[화면 설계](planning.md) · [레이아웃](layout.md) · [타이포그래피](typography.md) · [색](color.md) · [아이콘](icons.md) · [글쓰기](writing.md) · Apple의 [레이아웃](https://developer.apple.com/design/human-interface-guidelines/layout)과 [타이포그래피](https://developer.apple.com/design/human-interface-guidelines/typography)
