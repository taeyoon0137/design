# 플랫폼별 토큰

토큰의 뜻과 웹, SwiftUI, Compose 등 각 플랫폼에서 토큰을 쓰는 방법을 설명합니다.

대부분의 화면에 필요한 토큰은 [DESIGN.md](../DESIGN.md#tokens)의 맨 앞에 있습니다. 여기에는 나머지 토큰과 플랫폼마다 토큰을 쓰는 방법이 있습니다.

## 토큰 읽기

값이 아니라 하는 일을 보고 고르세요. 색이 하는 일은 DESIGN.md 맨 앞의 주석에, 나머지는 각 장에 있습니다. [글자](typography.md#specifications), [간격과 크기](layout.md#specifications), [모서리](shape-and-depth.md#specifications)를 보세요.

- **단위.** 1 px은 웹의 1 CSS px, Apple 플랫폼의 1 pt, Android의 1 dp입니다. 행간은 글자 크기의 배수입니다. 글자 크기 토큰은 웹에서, 그리고 시스템 스타일이 없는 곳에서 씁니다. [아래](#use-them)를 보세요.
- **묶음.** `light`와 `dark`는 옅은 푸른 기가 돌고, `light-neutral`과 `dark-neutral`은 중성 회색입니다. [제품 전체에 한 쌍만 쓰세요](color.md#two-palettes-of-gray). `cursor`는 마우스나 트랙패드를 쓸 때, `reading`은 [읽기 화면](layout.md#working-or-reading)에, `-more`는 대비를 높이도록 설정한 사람에게 씁니다. 묶음에 없는 값은 그대로 둡니다.
- **반투명한 색.** `rgb(8 30 53 / 4.5%)`는 sRGB에서 빨강 8, 초록 30, 파랑 53(최댓값 255)이고 불투명도가 0.045인 색입니다. `surface` 위, 채움 위, 다크 모드의 `floating` 위에서는 `on-surface`에 같은 이름의 색이 있으면 그 색을 쓰세요. 그래서 직접 만드는 요소에는 무엇 위에 놓이는지 밝혀 둬야 합니다.
- **`gray`.** 팔레트의 단계가 들어 있습니다. 맞는 역할이 없을 때만 쓰세요. 읽는 글에 쓰는 세 번째 회색인 [15단계](color.md#choose-a-gray)가 그런 예입니다. 대비를 높이도록 설정한 사람에게는 대신 `text`를 쓰세요.

{{table rest}}

### 중성 회색

제품 전체에 쓰거나 아예 쓰지 않습니다. 오류를 나타내는 색은 두 팔레트에서 같습니다.

{{table neutral}}

### 대비를 높였을 때

대비를 높이도록 설정한 사람에게 달라지는 색입니다. 나머지는 그대로 둡니다.

{{table contrast}}

### 단계

{{table gray}}

### 스프링, 디머, 블러

강성은 질량이 1일 때의 값입니다. 코드에서 컨트롤의 크기를 읽을 수 있으면 [그 크기에 맞춰 배율을 정하고](motion.md#how-far-it-goes-in), 그 위에 [디머](motion.md#choose-the-sign)를 얹습니다. 검은색 10%로 시작하되, 지금 어두운 부분에서는 흰색 20%로 시작하세요. 그런 다음 [눈으로 보고 정하세요](motion.md#where-to-get-it). CSS에서 `blur-` 토큰의 블러 값은 [표준편차](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/filter-function/blur) 그대로지만, 그림자의 블러 값은 표준편차의 [두 배](https://www.w3.org/TR/css-backgrounds-3/#shadow-blur)입니다. API가 표준편차를 요구하면 그림자 블러 값의 절반을 넣으세요.

## 토큰 쓰기

텍스트 스타일, 컨트롤, 전환은 시스템의 것을 먼저 쓰고, 시스템이 그리는 것은 모양을 그대로 둡니다. 시스템 목록이라면 선과 높이와 제목을, 시스템 버튼이라면 모양과 눌렀을 때의 반응을 바꾸지 않습니다. 토큰은 직접 그리는 것과 시스템에서 색을 지정할 수 있는 곳에 씁니다.

- **웹.** [웹 파일](../DESIGN.md#web-files)에는 모든 토큰이 `--design-text`, `--design-gap-item` 같은 변수로 있습니다. 이 변수는 테마, 포인터, 사용자의 설정에 따라 바뀝니다.
- **SwiftUI.** 글자에는 [시스템 스타일](typography.md#specifications)을 씁니다. 회색마다 라이트, 다크, 고대비용 색을 담은 [색상 세트](https://developer.apple.com/documentation/uikit/supporting-dark-mode-in-your-interface)를 만드세요. [일부 색](color.md#specifications)은 시스템의 것을 씁니다. iPhone에서 `List`는 회색 바탕을 함께 가져옵니다. 화면 바탕이 `canvas`로 남도록 [`.listStyle(.plain)`](https://developer.apple.com/documentation/swiftui/liststyle/plain)을 지정하세요. 설정 화면은 예외입니다. 이 지침에서 정한 규칙입니다. 스프링은 [`.spring(response:dampingFraction:)`](https://developer.apple.com/documentation/swiftui/animation/spring(response:dampingfraction:blendduration:)), 누르기는 [`ButtonStyle` 하나](motion.md#where-to-get-it)로 만듭니다.
- **Compose.** 글자에는 [`MaterialTheme`](https://developer.android.com/develop/ui/compose/designsystems/material3)의 스타일 중 크기가 가장 가까운 것을 씁니다. `title`은 `headlineMedium`, `heading`은 `titleLarge`, `label`과 `body`와 `read`는 `bodyLarge`, `caption`은 `bodyMedium`입니다. 굵기는 이 지침을 따릅니다. Compose의 컴포넌트는 시스템의 것으로 봅니다. 색은 [이름마다 정해진 쓰임](https://developer.android.com/reference/kotlin/androidx/compose/material3/ColorScheme)에 맞춰 지정하세요. `background`와 `surface`에는 `canvas`, 이름이 `surfaceContainer`로 시작하는 것에는 `floating`, `onSurface`에는 `text`, `onSurfaceVariant`에는 `muted`, `primary`에는 `action`, `onPrimary`에는 `on-action`, `outline`에는 `control`, `outlineVariant`에는 `line`, `error`에는 `alert`를 넣습니다. 지정하지 않은 색은 Material의 색으로 남습니다. 이 지침의 `surface`와 `fill`처럼 Material에 이름이 없는 것은 [`CompositionLocal`](https://developer.android.com/develop/ui/compose/designsystems/custom)에 넣으세요. 다이내믹 컬러는 배경화면에서 나오므로, 이 지침의 색을 유지하려면 끄세요. 스프링은 [`spring(dampingRatio, stiffness)`](https://developer.android.com/develop/ui/compose/animation/customize), 그림자는 [`Modifier.dropShadow`](https://developer.android.com/develop/ui/compose/graphics/draw/shadows)로 만듭니다. 손으로 누르는 영역은 Android에서 [48 dp 이상](https://developer.android.com/develop/ui/compose/accessibility/api-defaults)이어야 합니다. 그릴 때는 `size-` 값대로 그리고 누를 수 있는 영역만 넓히세요.
- **그 밖의 플랫폼.** 값은 여기에서 읽거나 [릴리스](https://github.com/taeyoon0137/design/releases)의 `tokens.json`에서 읽으세요. 코드를 만들어 주는 도구에 쓸 수 있도록 같은 묶음이 [DTCG 형식](https://www.designtokens.org/tr/2025.10/)으로 들어 있습니다.
