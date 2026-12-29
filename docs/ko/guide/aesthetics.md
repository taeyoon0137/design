# 심미성

기능을 갖춘 화면을 다듬을 때는 불필요한 요소를 줄이고 비례와 일관성을 조정하세요.

필요한 정보를 모두 제공해도 사용자는 [화면의 모양으로 완성도를 판단합니다](https://developer.apple.com/design/human-interface-guidelines/design-principles). 이 장에서는 시각적 문제를 구체적으로 파악하고 원인을 바로잡는 방법을 다룹니다. 수치와 규칙은 각 주제의 장을 참고하세요.

## 모범 사례

**더하기 전에 덜어 내세요.** 불필요한 것이 하나 늘 때마다 [중요한 것이 덜 보입니다](https://www.nngroup.com/articles/aesthetic-minimalist-design/). 다만 필요한 것까지 없애기 전에 멈추세요. 단순한 화면에서도 [중요한 것은 가까이에 있어야](https://developer.apple.com/design/human-interface-guidelines/design-principles) 합니다.

**한 요소를 강조하되 [다른 요소도 보이게](https://www.nngroup.com/articles/principles-visual-design/) 하세요.** 강조 대상은 [위계](hierarchy.md#give-each-rank-its-look)에 따라 정하세요.

**차이를 명확하게 표현하세요.** 동등한 요소는 일치시키고 구별해야 하는 요소에는 [눈에 띄는 차이](https://www.nngroup.com/articles/principles-visual-design/)를 두세요.

**같은 기준을 일관되게 적용하세요.** 같은 요소는 [제품 어디에서나](https://developer.apple.com/design/human-interface-guidelines/design-principles) 모양과 동작이 같아야 합니다.

**실제 내용으로 설계하세요.** 화면에 잘 들어맞지 않는 경우까지 포함해 [실제 분량과 길이](https://www.nngroup.com/articles/closeness-of-actions-and-objects-gui/)로 확인하세요.

**눈으로 보정하는 작업은 마지막에 조금만 하세요.** 토큰을 먼저 적용하고 필요한 부분만 [미세 조정하세요](https://atlassian.design/foundations/spacing). [여러 안을 비교하고](https://developer.apple.com/design/human-interface-guidelines/design-principles) 효과 없는 변경은 버리세요.

<!-- figure: restraint -->

## 절제

눈에 보이는 것 가운데 내용이 아닌 것을 하나씩 살펴보세요.

1. **사람들에게 도움이 되나요?** [장식일 뿐이면](https://www.nngroup.com/articles/aesthetic-minimalist-design/) 뺍니다. [하는 일이 없는](color.md#choose-a-gray) 회색 면도 뺍니다.
2. **여백만으로도 묶음이 똑같이 잘 보이나요?** 그렇다면 [테두리나 배경](https://www.nngroup.com/articles/common-region/)을 뺍니다. [없으면 묶음이 흩어져 보일 때](layout.md#look-at-the-groups)는 남깁니다.
3. **빼면 필요한 것이 사라지나요?** 그렇다면 남깁니다. [너무 적게](https://www.nngroup.com/articles/aesthetic-minimalist-design/) 보여 줘도 쓰기 불편합니다.
4. **필요하지만 너무 두드러지나요?** 그렇다면 빼지 말고 [채도를 낮추는](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/) 식으로 누그러뜨립니다.

**정보를 전달하는 색은 유지하세요.** 색은 [종류, 상태, 누를 수 있는 요소를 구별하는 데](https://developer.apple.com/design/human-interface-guidelines/color) 유용합니다. 조정 방법은 [색](color.md#best-practices)을 참고하세요.

**화면의 내용과 관련 있는 그래픽을 고르세요.** 화면의 글자를 키우기만 해서는 그래픽 역할을 할 수 없습니다. 의미 없는 추상적인 모양도 정보를 전달하지 못합니다. 예시는 [온보딩](onboarding.md#when-there-is-no-graphic)을 참고하세요.

**좋은 예:** 계정 페이지의 행을 여백으로 나누고, 설정 묶음 하나만 채움 위에 두었습니다. **나쁜 예:** 같은 페이지에서 모든 부분에 상자를 둘렀습니다. 제목과 여백으로 이미 나뉘어 있으니 상자는 [어수선하게 할 뿐입니다](https://www.nngroup.com/articles/common-region/). **이것도 나쁜 예:** 같은 페이지에서 현재 값을 뺐습니다. 무엇으로 설정되어 있는지 알려면 눌러 봐야 하니, 절제한 것이 아니라 빈 것입니다.

## 비례

- **크기의 가짓수를 줄이세요.** 보기 좋은 디자인에는 [보통 크기가 세 가지를 넘지 않고](https://www.nngroup.com/articles/principles-visual-design/), 가장 중요한 것이 가장 큽니다. 이 지침의 [역할](typography.md#specifications)에는 덧붙이는 정보에만 쓰는 작은 네 번째 크기 `caption`이 더 있습니다. 여기에 없는 크기는 쓰지 마세요.
- **입력란의 너비는 내용에 맞추세요.** 연도를 적는 입력란은 [짧습니다](https://developer.apple.com/design/human-interface-guidelines/text-fields). 본문의 너비는 창이 아니라 [읽기 편한 줄 길이](typography.md#line-length-and-wrapping)에 맞춥니다.
- **차트의 크기는 담긴 내용에 맞추세요.** 읽을 수 있을 만큼 [충분히 크게](https://developer.apple.com/design/human-interface-guidelines/charting-data) 하고, 그보다 키우지 않습니다.
- **그래픽의 크기는 비율로 정하세요.** 고정된 수치가 아니라 [그래픽이 놓인 창이나 열에서 차지하는 비율](https://developer.apple.com/documentation/swiftui/view/containerrelativeframe(_:alignment:))로 정합니다. [큰 것일수록 눈길을 끄니](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/), 사람들이 보러 온 것보다 먼저 보이면 줄이세요.
- **한 줄에 놓인 사진은** [비율을 똑같이](https://developer.android.com/design/ui/mobile/guides/layout-and-content/grids-and-units) 맞추세요.
- **상자는 [주변](https://developer.apple.com/design/human-interface-guidelines/boxes)보다 훨씬 작게 두세요.** 화면만 한 상자는 무엇도 제대로 나누지 못합니다.
- **나란히 놓을 때는 내용에 맞춰 너비를 정하세요.** 영역이 너무 좁으면 내용이 [여러 줄로 꺾이거나 잘려서](https://developer.apple.com/design/human-interface-guidelines/split-views) 읽기 어렵습니다. 그러니 영역마다 실제 내용에 필요한 너비를 주세요. 그런 다음 가장 넓은 창에서만 보지 말고 [여러 창 너비](https://developer.apple.com/design/human-interface-guidelines/split-views)에서 확인하세요.

## 리듬

요소와 간격이 만드는 [리듬](https://atlassian.design/foundations/spacing)은 화면을 훑는 순서를 안내합니다.

- **같은 것끼리는 간격을 똑같이 두세요.** 목록이나 표가 그렇습니다. 간격이 같으면 [중요한 정도가 같다](https://atlassian.design/foundations/spacing)는 뜻이 되고, 다음에 어디를 볼지도 알 수 있습니다.
- **뜻이 달라지는 곳에서 간격을 바꾸세요.** 간격이 달라지면 [눈길이 갑니다](https://atlassian.design/foundations/spacing). 어디에서 바꿀지는 [묶음](layout.md#decide-the-groups)이 정합니다.
- **글이 늘어나면 행도 따라 커지게 하세요.** [글자를 키웠을 때](https://developer.apple.com/design/human-interface-guidelines/layout)도 마찬가지입니다.

위에서 아래로 각 간격에 [레이아웃](layout.md#group-with-space)의 다섯 관계 중 하나를 토큰 이름으로 적으세요. 예를 들어 *title, item, item, part, title, detail* 순입니다. 모든 간격은 관계로 정하세요. 이름이 같은데 간격이 다르면 [두 요소의 여백이 더해졌는지](layout.md#one-owner-for-each-distance) 확인하세요.

## 빈 공간

여백의 [용도](https://www.nngroup.com/articles/aesthetic-minimalist-design/)는 세 가지입니다.

| 하는 일 | 뜻 | 물어볼 것 |
| --- | --- | --- |
| [나누기](https://www.nngroup.com/articles/gestalt-proximity/) | 서로 다른 묶음입니다 | [묶음 안의 간격보다 넓은가요](layout.md#group-with-space)? |
| [돋보이게 하기](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/) | 이 하나가 중요합니다 | 돋보이는 것이 첫 번째 답인가요? |
| 남은 자리 | 내용이 여기서 끝납니다 | 내용의 중간이 아니라 내용이 끝난 뒤에 있나요? |

- **함께 있어야 할 것 사이가 비면 구멍이 됩니다.** 멀리 떨어진 것은 [관계없어 보여서](https://www.nngroup.com/articles/gestalt-proximity/) 못 보고 넘어가게 됩니다. 고치는 방법은 [레이아웃](layout.md#pairs-on-one-line)에 있습니다.
- **버튼 주변은 비워 두세요.** 다른 면 안에 있을 때도 [둘레에 여백을 충분히](https://developer.apple.com/design/human-interface-guidelines/buttons) 둡니다.

## 균형과 긴장

- **대칭이 아니어도 균형을 이룰 수 있습니다.** 양쪽의 모양이 달라도 [무게가 비슷하면](https://www.nngroup.com/articles/principles-visual-design/) 됩니다. 대칭은 고요하고 멈춰 있는 듯 보이고, 비대칭은 움직이는 느낌을 줍니다.
- **글이 시작하는 가장자리를 하나로 맞추세요.** 웹사이트는 대부분 모든 글을 [시작 쪽에 맞추는](https://designsystem.digital.gov/components/typography/) 편이 좋습니다. 가운데 정렬이 어울리는 곳도 있습니다.
- **차분한 화면에는 강약을 주세요.** 모두 [똑같이 중요해 보이면](https://atlassian.design/foundations/spacing) 어디를 봐야 할지 알 수 없습니다. [먼저 회색으로](hierarchy.md#rank-with-gray-first) 위계를 나누고, 그다음에 크기와 여백을 씁니다.

<!-- figure: tension -->

## 하나로 어울리게 하기

같은 기능에는 [같은 모양](https://www.nngroup.com/articles/gestalt-similarity/)을 쓰고 다른 기능은 시각적으로 구분하세요.

1. 화면에 보이는 글자 크기, 굵기, 회색, 간격, 모서리, 테두리, 그림자, 아이콘 스타일, 컨트롤 높이에서 서로 다른 값을 모두 적습니다.
2. 값마다 하는 일을 적습니다.
3. 한 가지 일에는 값을 하나만 씁니다. 한번 정한 모양은 [디자인 전체에서 지켜야](https://developer.apple.com/design/human-interface-guidelines/design-principles) 하기 때문입니다. 하는 일이 다른 둘이 [같은 것으로 보일 만큼](https://www.nngroup.com/articles/gestalt-similarity/) 비슷하면 차이를 둡니다.
4. 같은 제품의 완성된 화면을 옆에 놓고 되풀이합니다. 이렇게 [점검](https://www.nngroup.com/articles/consistency-and-standards/)하면 일관성이 유지됩니다. 순서는 [완성된 예제와 비교하기](../DESIGN.md#beside-a-finished-sample)에 있습니다.

**나쁜 예:** 둥근 말풍선, 모서리가 각진 사진, 외곽선 마이크, 채운 카메라가 섞인 대화 화면입니다. 아이콘은 [크기, 세밀한 정도, 선, 시점이 모두 같아야](https://developer.apple.com/design/human-interface-guidelines/icons) 합니다.

## 시각 보정

요소마다 [시각적 무게가 달라](https://atlassian.design/foundations/spacing) 치수가 같아도 다르게 보일 수 있습니다. 대표적인 경우는 다음과 같습니다.

| 보이는 모습 | 이유 | 보정 |
| --- | --- | --- |
| 재생 아이콘이 가운데에 있지 않은 것 같음 | [무게](https://developer.apple.com/design/human-interface-guidelines/icons)가 한쪽으로 쏠려 있습니다 | 가운데로 보일 때까지 한쪽에 여백을 더합니다 |
| 크기가 같은 두 아이콘이 달라 보임 | 하나가 [더 무거워 보입니다](https://developer.apple.com/design/human-interface-guidelines/icons) | [아이콘](icons.md)에서 설명하듯 달라 보이는 쪽의 크기를 조절합니다 |
| 버튼 안의 글자가 위나 아래로 치우쳐 보임 | 줄 전체를 가운데에 맞췄는데, [줄이 차지하는 자리는 서체마다 다릅니다](https://developer.mozilla.org/en-US/docs/Web/CSS/text-box-trim) | 대문자 윗선부터 기준선까지를 가운데에 맞춥니다. 웹 파일은 이렇게 되어 있습니다. SwiftUI에서는 [넓힌 행간](typography.md#platform-considerations)이 원인일 수 있습니다 |
| 화면 가운데에 혼자 있는 것이 아래로 처져 보임 | 세로선의 절반을 눈으로 짚으면 [실제보다 위를 짚는 경향이 있습니다](https://www.cambridge.org/core/journals/journal-of-the-international-neuropsychological-society/article/agerelated-changes-in-the-allocation-of-vertical-attention/3B0E5DAB3F7695C3A5F2B6275C84CB6E). 그래픽 디자인에서는 영역의 [시각적 중심](https://sites.math.duke.edu/education/ccp/resources/write/design/graphic7.html)이 실제 중심보다 조금 위에 있다고 봅니다 | 요소가 놓인 화면, 창, 영역이나 시트에서 요소를 빼고 남는 높이의 1~2%만큼 올립니다. 어떤 크기에도 맞도록 고정된 거리가 아니라 비율을 씁니다. 앱을 열 때 보이는 심벌, 내용이 없을 때의 메시지, 가운데에 둔 로그인에 모두 해당합니다. |
| 큰 제목이 아래 행보다 안쪽에서 시작함 | 첫 글자에 빈 공간이 들어 있습니다. 빈 공간의 크기는 서체와 글자마다 다릅니다 | 아래 글의 첫 획에서 위로 선을 긋고, 제목의 첫 획이 선에 닿을 때까지 제목을 바깥으로 옮깁니다. 첫 글자를 여러 가지로 바꿔 보고, 옮길 거리를 글자 크기의 일정한 비율로 하나만 정합니다. 웹 파일에는 눈으로 보고 정한 비율이 들어 있습니다. 서체를 바꾸면 다시 확인합니다 |
| 모서리가 둥근 묶음이 위의 글보다 좁아 보임 | 둥근 모서리는 더 일찍 끝나는 것처럼 보입니다. 한 실험에서는 타원이 [직사각형보다 좁아 보였습니다](https://pmc.ncbi.nlm.nih.gov/articles/PMC12497920/) | 더 작은 모서리를 써 봅니다 |

시각적 보정은 [최소화하세요](https://developer.apple.com/design/human-interface-guidelines/icons). 간격이 토큰 값보다 넓어 보이면 이 표를 적용하기 전에 [다른 여백이 더해졌는지](layout.md#one-owner-for-each-distance) 확인하세요.

**수치로도 확인하세요.** 높이가 비슷한 두 바의 차이는 [눈으로 구분하기 어렵습니다](https://deardeer.github.io/pub/VIS21_LSD.pdf). 일치해야 하는 가장자리와 간격을 직접 측정하세요.

## 마무리

시안에서 빠진 상태도 확인하세요.

- **큰 글자와 긴 이름.** 글이 잘리지 않고 행이 [커지나요](https://developer.apple.com/design/human-interface-guidelines/layout)?
- **아직 아무것도 없을 때.** [다음에 할 일](https://developer.apple.com/design/human-interface-guidelines/writing)을 알려 주나요?
- **불러오는 중일 때.** [자리 표시자](https://developer.apple.com/design/human-interface-guidelines/loading)가 바로 나타나고, 내용이 들어올 때 화면이 [갑자기 밀리지](https://web.dev/articles/cls) 않나요?
- **실패했을 때.** 메시지가 [원인 가까이에](https://developer.apple.com/design/human-interface-guidelines/writing) 있나요?
- **키보드로 쓸 때.** 초점이 있는 요소가 바 아래에 [절대로 가려지지 않나요](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html)?
- **사진 위의 글.** [대비가 충분한가요](https://developer.apple.com/design/human-interface-guidelines/image-views)?

## 스스로 비평하기

개인 취향과 별개로 디자인이 [목표를 충족하는지](https://www.nngroup.com/articles/design-critiques/) 평가하세요. AI 모델은 문제를 찾으라는 요청에 [결함이 없는 화면에서도 문제를 지적했습니다](https://arxiv.org/abs/2611.10234). 개별 채점보다 두 화면을 비교할 때 [전문가와 더 자주 일치했지만](https://arxiv.org/abs/2510.18560), 이미지만 제시하면 일치율은 약 60%였습니다. 한 번에 한 질문만 검토하고 결과를 기록한 뒤 [완성된 예제와 화면을 비교하세요](../DESIGN.md#beside-a-finished-sample).

1. **흐리게 보기.** 글을 막 읽을 수 없게 될 때까지만 [그림을 흐리게 합니다](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/). 더 흐리게 하지는 않습니다. 블러 반경은 그림의 크기에 따라 다릅니다. *무엇이 눈에 띄고, 어떤 묶음이 남나요?* 둘 다 [계획](planning.md)과 비교합니다.
2. **강한 글자만 보기.** *[여기에 무엇이 있는지 알 수 있나요](https://www.nngroup.com/articles/layer-cake-pattern-scanning/)?*
3. **간격.** *각각 [다섯 가지 관계](layout.md#group-with-space) 가운데 무엇인가요?*
4. **목록 만들기.** *어떤 두 값이 [같은 일을 하나요](#one-family)?*
5. **가장자리.** *거의 같은 선에 있지만 어긋난 것은 무엇인가요?* [계산해서 확인합니다](https://arxiv.org/abs/2410.08885).
6. **가려 보기.** *[없어도 되는 것](https://www.nngroup.com/articles/aesthetic-minimalist-design/)은 무엇인가요?*
7. **써 보기.** *[누를 때마다](https://developer.apple.com/design/human-interface-guidelines/buttons) 반응이 있나요?* 멈춘 그림으로는 알 수 없습니다. 보는 방법은 [모션](motion.md#check)에 있습니다.

문제의 원인만 바로잡으세요. 수정 전후를 비교하고 [효과가 없는 변경은 버리세요](https://developer.apple.com/design/human-interface-guidelines/design-principles). [디자인 선택](../DESIGN.md#level-and-choice)이 취향과 다르다는 이유만으로 오류로 판단하지 마세요.

**시안이 둘이라고 아이디어가 둘인 것은 아닙니다.** 정말로 다른 대안을 찾는 방법은 [화면 설계](planning.md#offer-alternatives)에 있습니다.

**인상에서 원인 찾기:**

| 보이는 인상 | 찾아볼 것 |
| --- | --- |
| 어수선함 | [한꺼번에 눈에 띄는 것](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/)이 너무 많은지, 여백으로 대신할 수 있는 [테두리와 배경](https://www.nngroup.com/articles/common-region/), [장식](https://www.nngroup.com/articles/aesthetic-minimalist-design/), [두 번째 제목이나 요약](layout.md#keep-the-head-short), [행마다](layout.md#pairs-on-one-line) 되풀이되는 같은 표시가 있는지 |
| 밋밋함 | 모두 [똑같이 중요해 보이는지](https://atlassian.design/foundations/spacing). 빠진 위계 단계나 묶음을 찾고, [장식](https://www.nngroup.com/articles/aesthetic-minimalist-design/)은 더하지 않습니다 |
| 약함 | 필요한 정보의 [대비가 너무 낮은지](https://www.nngroup.com/articles/principles-visual-design/), [묶음부터 찾는](hierarchy.md#choose-the-title-of-a-group) 화면에서 묶음에 작은 제목을 썼는지 |
| 헐거움 | [두 요소](layout.md#one-owner-for-each-distance)가 준 간격이 더해졌는지, 묶음 안의 간격이 묶음 사이만큼 넓은지 |
| 답답함 | 버튼 둘레의 [여백이 너무 좁은지](https://developer.apple.com/design/human-interface-guidelines/buttons) |
| 여러 사람이 만든 것 같음 | 같은 일을 하는데 [모양이 다른지](https://www.nngroup.com/articles/consistency-and-standards/), 아이콘이 [서로 다른 세트](https://developer.apple.com/design/human-interface-guidelines/icons)에서 왔는지 |

이 과정을 점수로 대신하지 마세요. 한 연구에서 계산한 대칭 점수는 사람들의 평가와 맞았지만, [계산한 균형 점수는 맞지 않았습니다](https://doi.org/10.14236/ewic/HCI2016.25).

<!-- figure: critique -->

## 플랫폼별 고려 사항

- **iOS, iPadOS, macOS.** 제품은 [플랫폼마다 그곳에 원래 있던 것처럼](https://developer.apple.com/design/human-interface-guidelines/design-principles) 자연스러워야 하니 시스템의 성격을 따르세요. Mac에서는 넓은 화면을 살려 [편안한 밀도로 더 많은 내용](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos)을 보여 주세요. 휴대폰 레이아웃을 늘리기만 해서는 그렇게 되지 않습니다.
- **웹.** 사용자에게 실제로 보이는 서체로 시각 보정을 다시 하세요. [줄 높이는 서체마다 다릅니다](https://developer.mozilla.org/en-US/docs/Web/CSS/text-box-trim).

## 확인하기

- 화면의 중심이 되는 것 하나를 짚을 수 있고, 그것이 사람들이 보러 온 것인가요?
- 모든 간격에 이름이 있고, 이름이 같은 간격은 똑같아 보이나요?
- 크기, 회색, 모서리를 둘씩 비교했을 때 같거나 확실히 다른가요?
- 같은 일을 하는 것은 모양이 같고, 이웃한 화면과 나란히 놓아도 그런가요?
- 내용이 가장 길 때, 가장 짧을 때, 비어 있을 때도 완성된 화면으로 보이나요?

## 관련 문서

- [레이아웃](layout.md): 간격과 가장자리
- [위계](hierarchy.md): 강하게 보일 것과 물러날 것
- [색](color.md), [형태와 깊이](shape-and-depth.md), [아이콘](icons.md): 화면을 하나로 어울리게 하는 값
- Apple: [디자인 원칙](https://developer.apple.com/design/human-interface-guidelines/design-principles)
