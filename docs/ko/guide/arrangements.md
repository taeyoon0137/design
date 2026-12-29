# 배치

여러 배치가 적합할 때의 선택 기준과 시간 축, 나란히 놓고 비교하는 배치의 규칙을 다룹니다.

배치 선택과 묶음, 간격, 선은 [레이아웃](layout.md#choose-an-arrangement)의 기준을 따릅니다. `코드`는 토큰이나 [색](color.md#specifications)과 [타이포그래피](typography.md#specifications)의 역할을 나타냅니다. *컴포넌트*는 [웹 파일](../DESIGN.md#web-files)에서 제공하는 요소입니다.

## 두 가지 배치가 모두 맞을 때

- **검색과 비교에는 목록을, 둘러보기에는 카드를 쓰세요.** 목록은 정보가 [예상한 위치](https://www.nngroup.com/articles/cards-component/)에 있습니다. 카드는 여러 종류의 내용을 둘러보기에 적합합니다.
- **내용에 따라 목록과 격자를 구분하세요.** 글에는 [목록](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables), 그림에는 [컬렉션](https://developer.apple.com/design/human-interface-guidelines/collections)을 쓰세요.
- **작업에 따라 파일 미리보기와 행을 구분하세요.** 받은 문서는 첫 페이지로 알아볼 수 있으므로 같은 비율과 옅은 테두리의 미리보기를 쓰세요. 이름, 날짜, 크기를 비교할 때는 행을 쓰세요.
- **항목마다 중요한 정보가 여러 개면 표를 쓰세요.** [열별 정렬](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables)을 지원하세요.
- **[데이터의 의미](https://developer.apple.com/design/human-interface-guidelines/charting-data)를 전달하려면 차트를 쓰세요.** 값만 찾을 때는 목록이나 표를 쓰세요.
- **소요 시간과 간격을 비교하려면 시간 축을 쓰세요.** 사용자는 [길이와 위치](https://www.nngroup.com/articles/dashboards-preattentive/)를 빠르고 정확하게 파악합니다. 크기가 같은 격자 칸에서는 둘 다 드러나지 않습니다.
- **개별 항목을 수정할 때 주변 배치를 유지하세요.** 캘린더 일정의 날짜나 시각처럼 일부만 바꿀 때는 항목 옆에 [팝오버](https://developer.apple.com/design/human-interface-guidelines/popovers)를 띄우세요. 좁은 화면에서는 [시트](https://developer.apple.com/design/human-interface-guidelines/popovers)를 쓰세요.

## 시간 축

[길이와 위치](https://www.nngroup.com/articles/dashboards-preattentive/)로 시간을 나타냅니다. 글이 다 들어가지 않아도 일정 길이는 소요 시간에 비례해야 합니다. 컴포넌트에서는 시간이 위에서 아래로 흐르고 레인은 나란히 놓입니다.

- **일정은 블록으로, 빈 시간은 바탕으로 표시하세요.** 주변 정보보다 일정을 [강조하세요](https://developer.apple.com/design/human-interface-guidelines/charts). [색만으로는](https://developer.apple.com/design/human-interface-guidelines/charts) 부족하므로 `fill`과 글을 함께 쓰세요. 레인이 좁으면 [앞부분만 보이므로](https://www.nngroup.com/articles/first-2-words-a-signal-for-scanning/) 제목 뒤에 소유자 이름을 쓰세요. 일정과 빈 시간 모두 다음 줄에 `2:00–3:30`처럼 시작과 끝 시각을 쓰세요. 축으로도 시간을 알 수 있으므로 한 줄에 들어가지 않으면 생략하되 `aria-label`에는 항상 넣으세요.
- **빈 시간에는 테두리를 두지 마세요.** 정각마다 [`guide`](color.md#two-palettes-of-gray) 색으로 가는 선을 긋고 **비어 있음** 같은 옅은 글과 더하기 아이콘으로 [테두리 없이도](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) 누를 수 있음을 알리세요. 컴포넌트는 지나간 빈 시간을 숨깁니다. 이미 시작된 빈 시간은 축, 레이블, 선택하면 열리는 입력란의 시작 시각을 모두 현재로 옮겨 [불가능한 시간을 선택하지 못하게](https://www.nngroup.com/articles/slips/) 하세요.
- **빈 시간을 누르면** [시작과 끝을 정하는](controls.md#choosing) 곳이 열립니다. 평소 길이처럼 [적절한 기본값](https://developer.apple.com/design/human-interface-guidelines/entering-data)을 넣어 두고, [고를 수 있는 범위](https://www.nngroup.com/articles/slips/)는 그 빈 시간 안으로 한정합니다.
- **본인 일정만 강한 색으로 강조하세요.** 바탕에 `action`, 글에 `on-action`을 쓰세요. 제목 뒤나 `aria-label`에 **내 일정**을 표시하세요. 수정 권한이 없는 일정은 [읽기 전용](controls.md#when-the-button-cannot-work-yet)입니다.
- **현재 시각**은 캘린더처럼 모든 레인을 가로질러 일정 위에 겹쳐 놓이는 가는 선으로 보여 주고, 선의 시작에 점과 시각을 둡니다. 페이지, `fill`, 본인의 일정 어디에서나 보여야 하므로 `text`가 아니라 빨간색을 씁니다. 컴포넌트에서는 `alert`로 그립니다. 빈 시간에서는 글을 선 아래에 놓습니다.
- **처음에는 페이지의 맨 위를 보여 주세요.** 현재 시각이 더 아래에 있으면 그 시각이 보일 만큼만 [스크롤합니다](https://developer.apple.com/design/human-interface-guidelines/scroll-views). 방법은 웹 파일에 있습니다.
- **눈금 간격:** 컴포넌트에서는 30분의 높이가 컨트롤의 높이와 같습니다. 가장 짧은 일정이 그보다 짧다면 축 전체의 눈금 간격을 넓히세요. 누르는 것은 [충분히 커야](layout.md#platform-considerations) 합니다.
- **연속된 일정을 구분하세요.** 컴포넌트에서는 [맞닿은 면을 구분하려고](https://developer.apple.com/design/human-interface-guidelines/charts) 일정의 끝을 {{space.1}}만큼 짧게 그립니다.
- **레인**은 일정에 필요한 만큼 넓게 만듭니다. 휴대폰에서는 스크롤하지 않고 세 개를 나란히 비교할 수 있도록 컴포넌트가 레인을 좁힙니다. 그보다 많으면 옆으로 스크롤하고, 시각은 [제자리에 남습니다](https://www.nngroup.com/articles/mobile-tables/).
- **이름:** 정각은 레인 옆에 `muted`로 쓰고 제목과 같은 선에서 시작합니다. 레인 이름은 레인 위에 굵은 `caption`으로 씁니다. `6인실`처럼 이름에 덧붙이는 말은 [같은 크기](hierarchy.md#give-each-rank-its-look)의 레귤러로 더 옅게 이어 씁니다. 레인 이름과 첫 번째 정각의 선 사이에는 여백을 두세요. 컴포넌트에서는 20 px입니다. 더 가까우면 이름이 선 위에 얹힌 것처럼 보입니다.
- **가장 중요한 내용이 축에서 한눈에 보이지 않으면 글로 쓰세요.** [제목이나 그 아래 설명](https://developer.apple.com/design/human-interface-guidelines/charting-data)에 **3:00까지 비어 있음**처럼 넣으세요. [두 번째 제목](layout.md#keep-the-head-short)으로 만들지는 마세요. 이 내용을 보려고 [무언가를 눌러야](https://developer.apple.com/design/human-interface-guidelines/charts) 해서는 안 됩니다.

**나쁜 예:** 두 사람의 회의를 높이가 같은 카드로 보여 줍니다. 30분이 2시간처럼 보이고, 빈 시간은 보이지 않습니다. **좋은 예:** 축 하나에 회의마다 걸리는 시간만큼의 길이로 놓고, 그 사이에 **둘 다 비어 있음 오후 2:00–3:30**이라고 씁니다.

<!-- figure: layout-time-axis -->

## 나란히 놓고 비교하기

- **비교 대상을 최대 다섯 개로 제한하세요.** 사용자는 [대안이 적을 때만](https://www.nngroup.com/articles/comparison-tables/) 항목별로 비교합니다. 정보가 복잡하면 다섯 개도 많을 수 있습니다. 실제 값으로 확인하고 대상이 더 많으면 먼저 필터로 줄일 수 있게 하세요.
- **휴대폰에서는** [확대하지 않고 읽을 수 있는 열의 너비](https://www.nngroup.com/articles/mobile-tables/)에 따라 열의 수를 정하세요. 가장 긴 값을 큰 글자로 넣어 보고 거기서부터 세어 보세요. 글이면 두 열일 때가 많고, 짧은 숫자면 더 놓을 수 있습니다. 비교 대상이 네 개 이하이면 컴포넌트가 정보 이름을 값 위에 놓아 모든 대상을 한 번에 보여 줍니다. 값은 `104만`처럼 짧게 쓰고, 단위를 정보 이름에 적을 수 있다면 값마다 되풀이하지 마세요. [어떤 대상이나 정보를 볼지](https://www.nngroup.com/articles/mobile-tables/) 사용자가 고를 수 있게 하세요.
- **비교 대상의 이름은 맨 위에 두고 [스크롤 중에도 보이게 하세요](https://www.nngroup.com/articles/comparison-tables/).**
- **결정에 가장 중요한 값은 이름 바로 아래에 가장 크게 표시하세요.** 예를 들어 추가 비용을 포함한 합계를 `heading`으로 쓰고 그 아래에 `예산 이내` 같은 평가를 작게 쓰세요. 나머지는 [중요한 순서대로](https://www.nngroup.com/articles/comparison-tables/) 놓으세요. [결정에 도움이 되지 않는 정보](https://www.nngroup.com/articles/comparison-tables/)는 빼거나 모든 대상의 값이 같은 항목을 숨길 수 있게 하세요.
- **정보 이름**은 [행의 왼쪽](https://www.nngroup.com/articles/comparison-tables/)에 둡니다. 휴대폰에서는 값을 스크롤하는 동안 [제자리에 남습니다](https://www.nngroup.com/articles/mobile-tables/). 컴포넌트는 정보 이름을 [`pale`](color.md#choose-a-gray)의 `caption`으로 값 위에 그릴 수도 있습니다. 그러면 값이 너비를 모두 쓰지만 표를 [훑어보기는 더 어렵습니다](https://www.nngroup.com/articles/comparison-tables/). 이름이 첫 번째 열 위에만 있으면 그 열의 제목처럼 보입니다. 그래서 이름 위에 [`guide`](color.md#two-palettes-of-gray)의 가는 선을 표 끝까지 그어 행 전체의 이름으로 읽히게 합니다.
- **선택한 열은 이름부터 마지막 값까지 하나의 `fill`로 채우세요.**
- **열이 다 들어가지 않으면 가장자리에 다음 열 일부를 보여 주세요.** [더 볼 내용이 있음](https://www.nngroup.com/articles/mobile-tables/)을 알리는 표시입니다. 컴포넌트에서는 `div.scroll`을 씁니다.
- **값은 짧게 쓰고 열마다 [정렬을 통일하세요](https://www.nngroup.com/articles/comparison-tables/).** 완전한 문장을 피하세요. 숫자가 일부만 보여 다른 값으로 읽히지 않도록 단위와 함께 한 줄에 쓰세요. 공간이 부족하면 표기를 줄이거나 열 수를 줄이세요.
- **행과 행을 구분하세요.** [선이나 여백](https://www.nngroup.com/articles/comparison-tables/)을 쓰세요. 컴포넌트에서는 두 정보 사이에 `guide`의 선을 긋습니다.
- **모든 대상에 같은 비교 기준을 적용하세요.** 값이 [빠지거나 비교할 수 없으면](https://www.nngroup.com/articles/comparison-tables/) 표의 효용이 떨어집니다. 빠진 값은 [해당 위치에](https://analysisfunction.civilservice.gov.uk/policy-store/releasing-statistics-in-spreadsheets/) `muted`로 [글을 써서](writing.md#numbers-times-and-states) 표시하세요.

비교 대상을 행으로 놓는다면 첫 번째 열에는 [사용자가 아는 이름](https://www.nngroup.com/articles/data-tables/)을 넣고 그 열을 제자리에 고정하세요. 다른 열은 중요한 순서로 놓고, 관련된 열끼리 붙여 두세요. 열 이름을 누르면 [그 열을 기준으로 정렬하고](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables), 숫자는 [끝을 맞춥니다](https://design-system.service.gov.uk/components/table/). 처음에는 행 사이에 선을 넣지 마세요. 마지막 열까지 읽다가 눈이 다른 행으로 넘어간다면 먼저 표를 좁히세요. 그래도 넘어간다면 [행마다 번갈아 칠한 색](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables)이나 옅은 선 가운데 하나만 쓰세요.

## 확인하기

- 축에서 모든 일정과 빈 시간의 길이가 실제 걸리는 시간과 같나요?
- 현재 시각의 선이 모든 일정 위에 겹쳐 놓이고, 어느 일정 위에서나 보이나요?
- 오늘을 열었을 때 현재 시각이 보이고, 함께 들어갈 자리가 있다면 제목도 보이나요?
- 흐리게 보았을 때 일정이 그 사이의 빈 시간보다 강해 보이나요?
- 색이 없어도 일정이 있는 시간과 빈 시간을 구별할 수 있나요?
- 비교할 때 정보 이름이 첫 번째 열이 아니라 행 전체의 이름으로 읽히나요?
- 휴대폰에서 모든 숫자가 단위와 함께 한 줄에 있나요?
- 휴대폰에서 스크롤해도 비교 대상과 정보의 이름이 계속 보이나요?
- 옆에 비교 대상이 하나 더 있다는 것을 알 수 있나요?

## 관련 문서

- [레이아웃](layout.md): 배치 고르기, 묶음, 거리
- [화면 설계](planning.md): 각각 보여 주어야 하는 정보
- [위계](hierarchy.md): 비교할 때 앞세울 것
- [글쓰기](writing.md#numbers-times-and-states): 시간, 숫자, 빠진 값
- Apple: [차트](https://developer.apple.com/design/human-interface-guidelines/charts), [데이터를 차트로 나타내기](https://developer.apple.com/design/human-interface-guidelines/charting-data), [목록과 표](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables)
