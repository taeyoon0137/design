# 타이포그래피

타이포그래피는 글마다 읽는 방식에 맞는 크기와 굵기, 행간을 정하는 일입니다.

몇 가지 역할을 어디서나 똑같이 쓰면 제목인지, 행인지, 덧붙이는 말인지 바로 알아볼 수 있습니다. 이런 역할을 한 벌 갖추고 그 위에서 디자인하세요. Apple 플랫폼에서는 이 역할을 [텍스트 스타일](https://developer.apple.com/design/human-interface-guidelines/typography)이라고 합니다.

글이 어느 위계 단계에 놓이는지는 [위계](hierarchy.md)에서 정합니다. 이 장에서는 역할마다 어떤 모양이고 어떻게 적용하는지 설명합니다.

## 모범 사례

**크기가 아니라 역할을 고르세요.** 역할은 [크기, 굵기, 행간을 하나로 묶은 것](https://developer.apple.com/design/human-interface-guidelines/typography)입니다. 터치인지 마우스인지, 글자 크기를 얼마로 설정했는지에 따라 이 값들이 함께 바뀝니다. 웹에서는 역할 하나가 `font: var(--design-type-body)`처럼 값 하나입니다. 네이티브 앱에서는 [표](#specifications)의 마지막 열에 있는 텍스트 스타일을 쓰세요.

**크기는 몇 가지만 쓰고, 가장 중요한 글을 가장 크게 하세요.** 한 화면에 [두세 가지 크기](https://www.nngroup.com/articles/principles-visual-design/)면 무엇이 가장 중요한지 충분히 보여 줄 수 있습니다. 숫자와 단위를 포함해 [한 줄에 놓인 글](hierarchy.md#give-each-rank-its-look)은 크기를 하나로 맞춥니다.

**행간은 읽는 방식에 맞추세요.** 폭이 넓거나 긴 글에는 읽던 줄을 놓치지 않도록 [행간을 넓게](https://developer.apple.com/design/human-interface-guidelines/typography) 주고, 목록의 행처럼 높이가 부족한 곳에는 좁게 줍니다.

**자간은 조정하지 마세요.** 시스템 서체는 [크기마다 자간을 자동으로 조절하고](https://developer.apple.com/design/human-interface-guidelines/typography), 알맞은 값은 [서체마다 다릅니다](https://developer.mozilla.org/en-US/docs/Web/CSS/letter-spacing). 원칙적으로 `letter-spacing`, `tracking`, `kerning`을 지정하지 않습니다. 이 지침에서 정한 규칙입니다.

**글이 커지고 줄이 바뀔 수 있게 하세요.** 글은 [두 배로 키워도](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html) 문제가 없어야 하고, 번역문은 원문보다 [길 때가 많습니다](https://www.w3.org/International/articles/article-text-size). 행은 글에 맞춰 [높이가 늘어나게](https://developer.apple.com/design/human-interface-guidelines/layout) 합니다.

**글자가 커질 때는 중요한 것부터 커지게 하세요.** 글자를 크게 설정한 사람은 내용을 읽고 싶은 것이지, [화면의 모든 글자](https://developer.apple.com/design/human-interface-guidelines/typography)를 그 크기로 보려는 것이 아닙니다. 어떤 크기에서도 위계 단계를 그대로 유지하고, 뜻이 있는 아이콘은 글과 함께 키웁니다. 바에 있는 제목이나 아이콘은 일정한 크기까지만 커져도 됩니다. 바가 커지면 [내용이 놓일 자리가 줄기](https://developer.apple.com/documentation/swiftui/view/accessibilityshowslargecontentviewer%28%29) 때문입니다. 크기를 제한한 곳은 길게 누르면 크게 볼 수 있게 합니다. SwiftUI에서는 `accessibilityShowsLargeContentViewer`를 씁니다. 이 방법이 글자를 키우는 일을 대신하지는 못하므로 목록, 질문, 답은 언제나 글자 크기 설정을 따라 커져야 합니다. 가장 큰 크기에서는 화면 아래쪽 입력란을 더 적은 줄까지만 늘어나게 해서, 무엇에 답하고 있는지 계속 보이게 합니다. 마지막에 말한 입력란에 관한 내용은 이 지침에서 정한 규칙입니다.

**Apple 플랫폼에서는 시스템 서체를 쓰고, 시스템 서체가 없는 곳에서만 Pretendard를 쓰세요.** 그 이유와 순서는 [서체](#typeface) 절에 있습니다.

## 서체

**서체는 Apple 플랫폼의 시스템 서체입니다.** 로마자와 숫자에는 SF Pro, 한글에는 Apple SD Gothic Neo를 씁니다. 둘 다 중립적이고 매우 공들여 만든 서체입니다. 이 지침에서 정한 규칙입니다. 네이티브 앱에서는 서체 이름을 지정하지 않으면 이 서체가 나옵니다. 앱에 [넣어 배포하지](https://developer.apple.com/design/human-interface-guidelines/typography) 마세요. 이 지침은 서체 하나로 충분합니다. 서체가 너무 많으면 [위계가 드러나지 않습니다](https://developer.apple.com/design/human-interface-guidelines/typography).

**Pretendard는 시스템 서체를 대신할 때만 씁니다.** 다른 운영체제에는 이 서체들이 없으므로 그곳에서는 [Pretendard](https://github.com/orioncactus/pretendard)를 씁니다. 이 지침이 정한 Pretendard의 역할은 이것뿐입니다. 이 지침의 서체도 아니고, 브랜드 서체도 아니며, 시스템 서체와 나란히 놓고 고르는 서체도 아닙니다. 맨 앞에 두지 마세요. 모양이 마음에 든다는 이유로 Apple 기기에서 써서도 안 됩니다.

웹에서는 `--design-font-family`에 이미 순서가 담겨 있습니다. 코드에 쓰는 [고정폭 서체](#choose-the-role) 말고는 다른 곳에서 서체 이름을 지정하지 마세요.

```css
-apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Pretendard JP", Pretendard, sans-serif
```

- **Apple 서체를 가리키는 이름 세 개를 모두 두세요.** `-apple-system`은 WebKit에서 [플랫폼 서체](https://webkit.org/blog/3709/using-the-system-font-in-web-content/)를 가리키는 이름이고, 다른 브라우저는 다음 이름으로 넘어갑니다. Mac의 Chrome에서 시험했을 때 첫 번째 이름은 인식되지 않았고, 세 번째 이름이 없으면 한글이 Pretendard로 나왔습니다.
- **`system-ui`는 넣지 마세요.** 페이지가 열린 [시스템의 인터페이스 서체](https://developer.mozilla.org/en-US/docs/Web/CSS/font-family)를 가리키는 이름이어서, 다른 운영체제에서는 Pretendard보다 먼저 쓰입니다.
- **서체 파일은 이 패키지에 들어 있지 않습니다.** 파일이 없으면 브라우저는 맨 끝의 일반 서체 이름을 씁니다. [그럴 때 쓰라고 있는 이름](https://developer.mozilla.org/en-US/docs/Web/CSS/font-family)입니다. 그런 환경에서도 Pretendard를 쓰려는 제품은 [프로젝트 페이지](https://github.com/orioncactus/pretendard)의 안내대로 불러옵니다.
- **어느 서체가 나왔는지는 `ㅊ`의 맨 위를 보면 알 수 있습니다.** 획이 가로로 누워 있으면 Apple SD Gothic Neo, 세로로 서 있으면 Pretendard입니다. 이 지침의 그림에는 Apple 서체를 썼습니다.

## 역할 고르기

제목과 주요 숫자, 입력란이나 값의 이름은 [위계 단계에 따라 역할이 정해집니다](hierarchy.md#give-each-rank-its-look). 그 밖의 글은 표를 위에서부터 읽어 처음으로 맞는 줄을 고르세요. 줄마다 그 역할이 어떤 글을 위한 것인지 적었습니다.

| 글 | 역할 |
| --- | --- |
| [읽기 화면](layout.md#working-or-reading)에서 이어서 읽는 여러 문단의 일부 | `read` |
| 시간 축에 놓여 [글 길이만큼 늘어날 수 없는](arrangements.md#time-on-an-axis) 항목의 글, 또는 다른 줄이나 그림에 덧붙이는 글. 설정 이름 아래의 문장도 포함 | `caption` |
| 문장이거나 두 줄을 넘을 수 있는 글 | `body` |
| 행, 버튼, 입력하는 글 등 나머지 모두 | `label` |

- **`read`는 터치와 마우스에서 모두 {{type-size.read}}이고,** `body`보다 행간이 넓습니다. 이 지침에서 정한 규칙입니다. 읽는 글은 [적어도 16px](https://designsystem.digital.gov/components/typography/)이어야 하고, 길수록 행간을 넓혀야 합니다.
- **`label`과 `body`는 크기가 같고** 행간만 다릅니다. 세 줄부터는 [좁은 행간을 피해야](https://developer.apple.com/design/human-interface-guidelines/typography) 하므로, 더 긴 글에는 `body`를 씁니다.
- **`caption`은 덧붙이는 글에만 쓰세요.** [큰 글이 먼저 눈에 띄므로](https://www.nngroup.com/articles/principles-visual-design/) 가장 작은 역할은 덜 중요한 글에 어울립니다. `caption` 옆에 놓인 [경고](hierarchy.md#emphasize-rarely)는 예외이고, 시간 축의 글도 예외입니다. 시간 축의 항목은 이어지는 시간만큼만 길어서, 작은 역할을 써야 글이 더 많이 들어갑니다. 이 글은 다른 내용만큼 중요하므로 색은 `text`를 유지합니다.
- **`caption`이 가장 작은 역할입니다.** 앱에서는 [iOS에서 11포인트, Mac에서 10포인트](https://developer.apple.com/design/human-interface-guidelines/typography)보다 작게 쓰지 마세요.

코드, 명령어, 키에는 따로 정한 역할이 없습니다. 주변 글의 역할을 그대로 따르고 플랫폼의 [고정폭 서체](#set-code-a-little-smaller)를 씁니다.

### 코드는 조금 작게

**고정폭 서체는 주변 글보다 조금 작게 하세요.** 크기가 같으면 더 커 보여서 글보다 먼저 눈에 띕니다. 같은 크기라도 서체마다 실제로 보이는 크기가 다르고, 두 서체를 섞으면 [한쪽이 훨씬 커 보일 수 있습니다](https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/visually-stable-mixed-fonts). 다른 곳에서도 이렇게 합니다. GitHub는 줄 안의 코드를 [93%](https://github.com/primer/primitives/blob/main/src/tokens/functional/typography/typography.json5)로, 문서의 코드를 [85%](https://github.com/primer/css/blob/main/src/markdown/code.scss)로 씁니다.

**크기는 습관이 아니라 두 서체를 비교해서 정하세요.** 다음은 이 지침이 정한 방법입니다.

1. 같은 글을 같은 크기의 두 서체로 써 놓고, `x`의 높이와 줄의 길이를 비교합니다.
2. 높이와 길이가 각각 몇 %에서 같아지는지 계산합니다. 둘 중 작은 값이 하한이고 100%가 상한입니다.
3. 가운데 값을 고른 뒤 눈으로 판단합니다. 문장 속의 코드가 도드라져 보여도 안 되고, 덧붙인 말처럼 작아 보여도 안 됩니다.

Apple 플랫폼의 서체도 이 방법으로 쟀습니다. 소문자의 높이는 같지만, 고정폭 서체는 모든 글자의 폭이 같아서 줄이 5분의 1쯤 깁니다. 높이로는 100%, 폭으로는 80%를 조금 넘는 값이 나오므로 코드는 주변 글의 **90%로** 정했습니다. 웹 파일에서는 `code`, `kbd`, `samp`, `pre`에 `.9em`으로 들어 있습니다. 코드에 다른 서체를 쓴다면 다시 재세요.

- **[한 줄에는 한 크기](hierarchy.md#give-each-rank-its-look)라는 규칙에 어긋나지 않습니다.** 두 서체가 같은 크기로 보이게 하는 보정일 뿐, 위계 단계를 나누는 것이 아닙니다.
- **보정은 한 번만 하세요.** `pre` 안의 `code`는 `pre`의 크기를 그대로 씁니다. 그러지 않으면 두 번 작아집니다.
- **플랫폼의 가장 작은 크기보다 작아지지 않게 하세요.** 앱에서는 [iOS에서 11포인트, Mac에서 10포인트](https://developer.apple.com/design/human-interface-guidelines/typography)입니다.
- **행간은 역할의 값을 그대로 쓰세요.** 그래야 코드가 있는 줄도 다른 줄과 높이가 같습니다.

## 굵기

일반적으로 쓰는 굵기는 세 가지입니다. 레귤러는 내용에, 강한 굵기({{font.weight.strong}})는 [눈에 띄어도 되는 몇 군데](hierarchy.md#emphasize-rarely)에, 볼드({{font.weight.bold}})는 `title`에만 씁니다. 네 번째인 미디엄(500)은 [묶음의 작은 제목](hierarchy.md#choose-the-title-of-a-group)에만 쓰며 토큰이 없습니다. `font-weight: 500`으로 쓰고, SwiftUI에서는 `.fontWeight(.medium)`으로 씁니다. 굵은 글자는 [필요한 곳에만 써야](https://atlassian.design/foundations/typography) 효과가 유지되고, [단계를 하나 더](https://developer.apple.com/design/human-interface-guidelines/typography) 만들 수 있습니다.

**얼마나 굵게 할지는 선택입니다.** 아래 내용은 기본값입니다. 프로젝트에서 더 가벼운 제목처럼 다른 성격을 골랐다면 모든 화면에서 그대로 따르고, 이를 문제로 지적하지 않습니다. 무엇을 고르든 지킬 것이 있습니다. 화면을 흐리게 해서 보아도 제목과 이름이 먼저 보여야 하고, 서로 거의 구별되지 않는 굵기만으로 위계 단계를 나누면 안 됩니다. 이 지침에서 정한 규칙입니다.

**기본값에서 제목은 웹과 iOS 모두 [세미볼드나 볼드](https://fluent2.microsoft.design/typography)입니다.** 이 지침에서 정한 규칙입니다. Apple 플랫폼의 텍스트 스타일은 제목이 기본으로 레귤러이고, 스타일마다 더 굵은 형태가 따로 있습니다. 미디엄도 [읽기에는 문제가 없지만](https://developer.apple.com/design/human-interface-guidelines/typography) 토큰에는 없습니다. 국문에서는 영문에서보다 레귤러와 구별하기 어려우므로, 미디엄만으로 위계 단계를 나타내지 않습니다. 묶음의 작은 제목은 크기와 회색, 위쪽 여백으로도 구별됩니다. 서체에 세미볼드가 없으면 브라우저가 [그보다 한 단계 굵은 것](https://www.w3.org/TR/css-fonts-4/#font-style-matching)을 쓰므로 제목은 여전히 제목으로 보입니다.

**레귤러보다 가늘게 쓰지 마세요.** [가는 굵기](https://developer.apple.com/design/human-interface-guidelines/typography)는 작은 크기에서 잘 보이지 않으므로 피하세요. 레귤러부터 볼드까지의 굵기를 권합니다.

**문장 안에서는 몇 단어만 굵게 하세요.** [길게 이어지는 볼드](https://designsystem.digital.gov/components/typography/)는 읽기 어렵습니다.

**이탤릭체나 대문자로 위계 단계를 나타내지 마세요.** 한글 서체에는 [이탤릭체가 거의 없고](https://developer.mozilla.org/en-US/docs/Web/CSS/font-synthesis), 브라우저가 억지로 기울인 글자는 읽기에 방해가 될 수 있습니다. [모두 대문자로 쓰는 것](https://fluent2.microsoft.design/typography)도 피합니다.

<!-- figure: typography-weight-ko -->

## 행간

행간은 글자 크기에 대한 비율로 정하므로 [글자와 함께 커집니다](https://developer.mozilla.org/en-US/docs/Web/CSS/line-height). CSS에서는 단위 없는 숫자로 쓰는 것이 보통 [권장하는 방법](https://developer.mozilla.org/en-US/docs/Web/CSS/line-height)입니다. 국문의 행간도 글자 크기에 [비례하게 정할 수 있습니다](https://www.w3.org/TR/klreq/).

| 글 | 행간 | 이유 |
| --- | --- | --- |
| 제목, 행, 버튼 | {{font.line-height.tight.range}} | 줄 수가 적고 [높이를 덜 차지합니다](https://developer.apple.com/design/human-interface-guidelines/typography) |
| 문장과 캡션 | {{font.line-height.body.range}} | 눈이 [다음 줄을 찾아야](https://developer.apple.com/design/human-interface-guidelines/typography) 합니다 |

이 범위는 이 지침에서 정한 규칙입니다. [제목은 1~1.35, 긴 글은 1.5 이상](https://designsystem.digital.gov/components/typography/)이라는 기준에 가깝습니다. 역할에는 범위 안에서 고른 값이 이미 들어 있습니다.

- **제목은 짧게 쓰세요.** 제목은 행간이 좁고, [세 줄부터는](https://developer.apple.com/design/human-interface-guidelines/typography) 좁은 행간을 피해야 합니다.
- **행간 때문에 글 위아래에 생기는 공간은 간격이 아닙니다.** 어디서부터 재는지는 [레이아웃](layout.md#measure-what-people-see)에서 설명합니다.

## 줄 길이와 줄바꿈

**문장의 폭은 {{measure}}를 넘지 않게 하세요.** 토큰은 `measure`입니다. 한글로 50자쯤이며 글자 크기에 따라 함께 늘어납니다. `read`와 `body`에 쓰고, 목록과 입력란, 버튼은 [열](layout.md#narrow-and-wide)을 따릅니다. 이 값은 이 지침에서 정한 규칙입니다. 국문 웹 페이지로 한 [작은 실험](https://koreascience.or.kr/article/JAKO200310103403108.pdf)에서는 50자가 30자보다 조금 빨리 읽혔지만, 사람들은 30자를 더 좋아했습니다. 영문은 [45~90자](https://designsystem.digital.gov/components/typography/)가 좋습니다. WCAG의 가장 엄격한 수준에서는 [80자 이하](https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html)를, 한국어와 중국어, 일본어에서는 40자 이하를 요구합니다. 이 수준을 지켜야 하는 프로젝트에서는 `measure`를 더 작게 정합니다.

**줄이 어디서 바뀔지 정하세요.**

- 국문은 어절 사이에서도, 어절 안에서도 [줄을 바꿀 수 있습니다](https://www.w3.org/TR/klreq/). 웹 파일은 `word-break: keep-all`로 어절 사이에서 줄을 바꾸고, 긴 주소나 파일 이름은 `overflow-wrap: anywhere`로 중간에서 바꿉니다.
- 제목은 `text-wrap: balance`로 줄 길이를 비슷하게 맞추고, 문장에는 `text-wrap: pretty`를 쓰세요. [둘은 그 용도로 만든 값](https://developer.mozilla.org/en-US/docs/Web/CSS/text-wrap-style)입니다.
- 숫자와 단위는 [줄이 나뉘지 않는 공백](https://developers.google.com/style/units-of-measure)으로 한 줄에 묶으세요. 국문에서도 [둘을 다른 줄로 나누지 않습니다](https://www.w3.org/TR/klreq/).
- 글은 시작 쪽에 맞추고 양쪽 정렬은 하지 마세요. [너비가 일정하지 않은 공백](https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html)이 읽기를 방해합니다.

**글을 줄이기 전에 줄부터 바꾸세요.** [글을 줄여 보여 주는 일은 되도록 적어야](https://developer.apple.com/design/human-interface-guidelines/typography) 합니다. 스크롤되는 화면이라 아래에 자리가 있다면 더욱 그렇습니다.

| 글 | 자리가 없을 때 |
| --- | --- |
| 제목, 이름, 오류, 알림 | 줄을 바꿉니다. [절대 줄이지 않습니다](https://carbondesignsystem.com/patterns/overflow-content/) |
| 목록의 행 | 줄을 바꾸고 행을 [높입니다](https://developer.apple.com/design/human-interface-guidelines/layout). [행의 글은 짧게](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables) 쓰고 나머지는 상세 화면에서 보여 줍니다 |
| 촘촘한 표처럼 한 줄만 쓸 수 있는 글 | 줄임표로 끝내고, 전체 글을 [열어 보거나](https://developer.apple.com/design/human-interface-guidelines/typography) [툴팁으로 볼 수 있게](https://developer.apple.com/design/human-interface-guidelines/entering-data) 합니다 |
| 그런 자리에 놓인 파일 이름이나 경로 | [가운데를 줄입니다](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables). 앞과 끝이 남아 있어야 서로 구별할 수 있습니다 |

<!-- figure: typography-long-names -->

**쓸모 있는 글은 복사할 수 있게 하세요.** 오류 메시지, 주소, 주문 번호는 [선택할 수 있어야](https://developer.apple.com/design/human-interface-guidelines/labels) 합니다.

## 숫자

**숫자가 바뀌거나 숫자끼리 비교하는 곳에는 폭이 같은 숫자를 쓰세요.** 타이머, 올라가는 합계, 가격이 늘어선 열이 그렇습니다. 폭이 같은 숫자는 [표와 실시간으로 바뀌는 수](https://design-system.service.gov.uk/styles/font-override-classes/)에 어울립니다. `font-variant-numeric: tabular-nums`로 쓰고, SwiftUI에서는 [`.monospacedDigit()`](https://developer.apple.com/documentation/swiftui/font/monospaceddigit())을 씁니다.

**비교하는 숫자는 줄을 맞추세요.** 열에 놓인 숫자는 [오른쪽에 맞추고](https://design-system.service.gov.uk/components/table/) [소수 자릿수를 같게](https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-tables/) 해서 십의 자리 아래에 십의 자리가 오게 합니다. `12km` 아래에 `8.5km`가 아니라 `12.0km` 아래에 `8.5km`입니다.

**날짜, 시간, 금액, 구분 기호의 형식은 시스템에 맡기세요.** 이 형식은 [지역마다 다릅니다](https://developer.apple.com/design/human-interface-guidelines/inclusion). 영문에서 범위는 `10–15`처럼 [앞뒤 공백 없이 엔 대시](https://learn.microsoft.com/en-us/style-guide/punctuation/dashes-hyphens/)로 씁니다. 양쪽에 날짜와 시간이 모두 있으면 앞뒤를 띄웁니다.

## 국문과 영문 함께 쓰기

- **어떤 언어인지 밝히세요.** 페이지와 다른 언어로 된 글에 `lang`을 지정합니다. 이 값에 따라 [서체와 줄바꿈](https://www.w3.org/International/questions/qa-lang-why)이 정해지고, 화면 읽기 프로그램도 이 값이 있어야 [제대로 읽습니다](https://www.w3.org/WAI/WCAG22/Understanding/language-of-parts.html).
- **조사는 앞의 영문이나 숫자에 붙여 쓰세요.** `PDF를`, `486,300원을`처럼 [띄우지 않습니다](https://www.w3.org/TR/klreq/).
- **[지원하는 언어마다 화면을 미리 보세요](https://developer.apple.com/design/human-interface-guidelines/layout).** 같은 문장도 언어에 따라 [길이가 다릅니다](https://www.w3.org/International/articles/article-text-size).

## 프로젝트에 고유한 서체가 있을 때

브랜드 서체를 쓸지는 프로젝트가 정합니다. 쓰기로 하면 위의 서체 순서 전체를 대신합니다. `:root`에 `--design-font-family`를 지정하고, 네이티브 앱에서는 텍스트 스타일마다 서체를 지정하세요. 그 전에 다음을 확인합니다.

- 사람들이 쓰는 모든 크기와 거리에서 [읽기 쉬운가](https://developer.apple.com/design/human-interface-guidelines/typography)
- 제품에서 쓰는 문자를 모두 갖추었거나, 없는 문자를 맡을 두 번째 서체가 있는가. 브라우저는 글자마다 [목록에서 서체를 찾습니다](https://developer.mozilla.org/en-US/docs/Web/CSS/font-family)
- {{font.weight.regular}}, {{font.weight.strong}}, {{font.weight.bold}} 굵기가 실제로 그려져 있는가. 없는 굵기는 브라우저가 [글자를 억지로 굵게](https://developer.mozilla.org/en-US/docs/Web/CSS/font-synthesis) 만들 수 있습니다
- [폭이 같은 숫자](https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric)가 있는가
- 설정한 글자 크기에 따라 커지고, Apple 플랫폼에서 [볼드체 텍스트를 켜면 굵어지는가](https://developer.apple.com/design/human-interface-guidelines/typography). 시스템 서체는 둘 다 저절로 되지만 직접 넣은 서체는 그렇지 않습니다

## 플랫폼별 고려 사항

**iOS와 iPadOS.** 텍스트 스타일은 설정한 글자 크기를 따릅니다. 가장 큰 크기에서는 나란히 있던 것을 [위아래로 놓고](https://developer.apple.com/design/human-interface-guidelines/typography) 열의 수를 줄이세요. 사양 표의 크기는 웹에서 쓰는 값입니다. 네이티브 앱에서는 텍스트 스타일에 정해진 크기를 씁니다.

**macOS.** Mac에서는 Apple의 텍스트 스타일이 [Dynamic Type을 따르지 않고](https://developer.apple.com/design/human-interface-guidelines/typography) 크기도 더 작습니다. 본문은 13포인트입니다.

**SwiftUI.** 강한 굵기는 `.fontWeight({{font.weight.strong.apple}})`이고, 강한 `label`은 `.headline`입니다. 문장의 행간은 [`.lineHeight(.multiple(factor:))`](https://developer.apple.com/documentation/swiftui/view/lineheight(_:))에 표의 값을 넣어 지정하며, 시스템 버전 26부터 쓸 수 있습니다. 그 전 버전에서는 텍스트 스타일의 행간을 그대로 씁니다. 직접 살펴본 한 앱에서는 늘어난 높이가 줄 아래에만 붙어서 말풍선과 버튼 안, 아이콘 옆의 글이 위로 치우쳤습니다. 공식 문서에는 없는 내용이므로 만들고 있는 앱의 화면을 캡처해 확인합니다. 같은 현상이 보이면 늘린 높이의 절반만큼 글을 아래로 내립니다. 이 값은 글자 크기에서 계산하고, 쓰는 곳마다 넣지 말고 역할에 한 번만 넣습니다. 이 지침에서 정한 규칙입니다. 시스템 `List`나 `Form`의 머리글은 원래 모양을 그대로 둡니다.

**앱의 국문 줄바꿈.** 먼저 어절 안에서 줄이 바뀌는지 보세요. UIKit과 AppKit에는 이를 위한 줄바꿈 방식인 [`hangulWordPriority`](https://developer.apple.com/documentation/uikit/nsparagraphstyle/linebreakstrategy-swift.struct/hangulwordpriority)가 있고, 인터페이스의 글에는 이 방식을 권합니다. SwiftUI의 `Text`에서는 이런 설정을 찾지 못했습니다. 대신 도우미 함수 하나를 두어 어절의 글자 사이에 [단어 결합자](https://www.unicode.org/reports/tr14/)(U+2060)를 넣을 수 있습니다. 화면에 그리는 글에만 넣고, 복사하거나 검색하거나 소리로 듣는 글에는 넣지 않습니다. 긴 주소와 파일 이름은 제외합니다. 그러지 않으면 줄이 전혀 바뀌지 않습니다. 이 도우미 함수는 이 지침에서 정한 방법입니다.

**웹.** 역할에는 `rem`을 쓰므로 브라우저에서 설정한 글자 크기를 따릅니다. 강한 굵기는 `var(--design-font-weight-strong)`입니다. `font`가 [굵기를 초기화하므로](https://developer.mozilla.org/en-US/docs/Web/CSS/font) 그 뒤에 쓰세요. 글이 들어가는 요소에는 높이를 고정하지 마세요. 200%에서 글이 잘리면 [WCAG 기준에 어긋납니다](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html).

## 사양

{{table type}}

마우스를 쓸 때 `title`은 한 단계 작아지지만 `heading`보다는 여전히 큽니다.

## 확인하기

- 모든 글이 크기나 굵기, 간격을 따로 지정하지 않고 역할을 쓰고, 볼드는 `title`에만 쓰나요?
- 문장의 행간이 제목과 행보다 넓고, `measure`보다 긴 줄이 없나요?
- 언어마다 가장 긴 이름을 넣고 글자를 200%로 키워도 잘리거나 가려지는 것이 없나요?
- 가장 큰 글자에서도 위계 단계가 그대로인가요?
- 비교하는 숫자의 끝이 세로로 나란하고 소수 자릿수가 같나요?

## 관련 문서

[위계](hierarchy.md) · [레이아웃](layout.md) · [색](color.md) · [글쓰기](writing.md) · [접근성](accessibility.md) · Apple의 [타이포그래피](https://developer.apple.com/design/human-interface-guidelines/typography)
