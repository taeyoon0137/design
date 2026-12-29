# 화면 설계

화면을 구성하기 전에 사용자의 목표, 필요한 정보, 작업 순서를 정하세요.

계획 없이 구성한 화면은 단순해 보여도 필수 정보가 빠질 수 있습니다.

이 장 끝의 계획서에는 배치만 명시합니다. 크기, 색, 컴포넌트는 [레이아웃](layout.md#choose-an-arrangement) 단계에서 정합니다.

## 모범 사례

**먼저 글로 계획하세요.** 시각적 표현을 정하기 전에 사용자의 시선과 필요한 행동을 검토하세요. 화면을 그리기 전에 [계획](#specifications)을 작성하고 `Layout`은 마지막에 채우세요.

**문제를 구체적으로 쓰세요.** [해결 방법을 미리 정하지 마세요](https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs). “시간 칸 고르기”는 격자를 전제로 합니다. “두 일정 사이에 가능한 시간 찾기”는 배치를 열어 두면서 종료 시각도 중요하다는 점을 드러냅니다.

**기기와 시스템도 계획에 포함하세요.** 사용자 경험은 첫 화면이 나타나기 전, 앱을 열려는 순간부터 시작됩니다. 레이아웃을 정하기 전에 [기기별 질문](devices.md#answer-these-before-the-layout)에 답하세요.

**필수 정보는 빠짐없이 보여 주세요.** [필요한 정보만](https://developer.apple.com/design/human-interface-guidelines/design-principles) 남기세요. [부가 정보가 많으면 정작 중요한 정보가 눈에 덜 띄지만](https://www.nngroup.com/articles/ten-usability-heuristics/) 필요한 내용까지 빼면 찾는 시간이 늘어날 수 있습니다. 실제 화면 900개를 조사한 연구에서 [찾는 대상이 화면에 있는지](https://jyx.jyu.fi/jyx/Record/jyx_123456789_101939)가 시각적 복잡성보다 검색 시간에 더 큰 영향을 미쳤습니다.

**가정을 표시하세요.** 사용자에게 필요한 사항은 [조사로 확인하기 전까지 가정입니다](https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs). 요청이나 프로젝트에서 근거를 찾을 수 없는 답에는 “가정”이라고 표시하세요.

## 할 일 찾기

다음 문장을 채우세요. *…할 때, 사용자는 …하고 싶어 합니다. 그래야 …할 수 있습니다.* [필요한 것과 그 이유](https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs)를 적는 형식 앞에 상황을 붙인 것입니다. [사용자가 이루려는 일](https://www.nngroup.com/articles/personas-jobs-be-done/)에는 그 일을 왜 하는지나 어디에서 하는지도 적기 때문입니다. 문장의 마지막 부분을 보면 어떤 정보가 중요한지 알 수 있습니다.

- **할 일이 여러 가지인가요?** [가장 중요한 일을 앞에 두고](https://developer.apple.com/design/human-interface-guidelines/design-principles), [드문 경우보다 흔한 경우를 먼저](https://www.gov.uk/service-manual/design/form-structure) 계획하세요. 바로 보이지 않는 것도 [쉽게 찾을 수 있어야](https://developer.apple.com/design/human-interface-guidelines/designing-for-ios#Best-practices) 합니다.
- **결제 실패처럼 심각한 일이 생길 수 있나요?** [중요한 만큼만 사용자를 방해하세요](https://developer.apple.com/design/human-interface-guidelines/feedback#Best-practices). 일상적인 상태는 그 상태가 가리키는 대상 옆에 두세요.
- **처음 온 사용자에게 다른 것이 필요한가요?** 그런 사용자를 위해 [빈 화면](#plan-the-states)을 계획하세요. 빈 화면은 [화면의 쓰임을 알려 주고 첫 단계로 안내할 수 있습니다](https://www.nngroup.com/articles/empty-state-interface-design/).
- **사용자는 어디에 있고 기기를 어떻게 들고 있나요?** 콘텐츠의 크기와 밀도는 [보는 거리와 입력 방식에 따라](https://developer.apple.com/design/human-interface-guidelines/designing-for-ipados#Best-practices) 정합니다.

## 생각의 흐름 따라가기

목표만으로는 사용자가 화면을 열 때 무엇을 기대하고 어떻게 결정할지 알기 어렵습니다. 정보를 고르기 전에 두 가지를 먼저 검토하세요. 오래 쓰이는 디자인은 [사람이 생각하고 느끼고 세상과 상호작용하는 방식](https://developer.apple.com/design/human-interface-guidelines/design-principles)을 반영합니다.

화면이 단순하고 정보가 충분해도 데이터 구조를 그대로 따르면 결정하기 어려울 수 있습니다. 날짜와 시각은 별도 항목이지만 퇴근길 사용자에게는 “퇴근하고 가도 될까?”라는 한 가지 질문입니다.

### 화면에 들어온 순간

정보를 나열하기 전에 다음 네 가지에 답하세요.

| 질문 | 화면이 달라지는 이유 |
| --- | --- |
| **무엇 때문에, 왜 지금 왔나요?** 메시지, 링크, 습관, 문제 | 필요한 것을 적을 때는 [그 계기와 사용자를 제약하는 상황](https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs#writing-user-needs)도 적습니다. 급한 사용자와 둘러보는 사용자에게는 서로 다른 첫 번째 답이 필요합니다 |
| **바로 전에 무엇을 보았나요?** 사용자가 누른 문구 | 화면은 [링크를 보고 기대한 내용을 보여 주어야](https://www.nngroup.com/articles/information-scent/) 합니다. 제대로 찾아왔다는 것을 빨리 보여 주지 않으면 사용자는 떠납니다 |
| **이미 아는 것은 무엇이고, 짐작하는 것은 무엇인가요?** | 아는 내용은 다시 묻거나 설명할 필요가 없습니다. 사용자의 기대는 [대부분 다른 제품에서 생긴 것](https://www.nngroup.com/articles/mental-models/)이며, 사실이 아니라 짐작입니다 |
| **화면이 알 수 없는 어떤 사정이 있나요?** 일정, 예산, 답을 기다리는 사람 | 사용자는 선택지를 이런 사정과 견주어 봅니다. 선택지도 그 사정과 바로 견줄 수 있는 말로 보여 주세요 |

### 첫 생각에서 결정까지

사용자의 생각을 사용자의 말로 한 줄에 하나씩 기록하세요. 여정 지도처럼 단계별로 [생각, 질문, 동기, 필요한 정보](https://www.nngroup.com/articles/journey-mapping-101/)를 정리하고 각각에 답할 화면 내용을 정하세요.

1. **"제대로 찾아왔나?"** 제목과 첫 줄에서 사용자가 찾던 것을 보여 주어 답합니다. [현재 상태를 알아야 행동할 수 있습니다](https://www.nngroup.com/articles/two-ux-gulfs-evaluation-execution/).
2. **"그냥 이걸로 하면 되나?"** 크게 중요하지 않은 선택이라면 사람들은 [이만하면 됐다 싶은 첫 선택지](https://www.nngroup.com/articles/satisficing/)를 고르고 넘어갑니다. 그러니 대부분에게 맞는 답이 하나 있다면 미리 골라 두세요. [적절한 기본값](https://developer.apple.com/design/human-interface-guidelines/entering-data#Best-practices)이 있으면 결정할 일이 줄어듭니다. 한 번만 보고도 좋다고 할 수 있도록 기본값을 완성된 답으로 보여 주세요.
3. **"나한테 안 맞는 게 뭐지?"** 맞지 않는 부분만 바꾸고 나머지 선택은 그대로 둘 수 있게 하세요. 선택지를 가장 많이 걸러 내는 것부터 물으세요. 그날이 안 된다면 그날의 시간은 볼 필요가 없습니다.
4. **"다른 건 뭐가 있지?"** [고를 수 있는 것](https://www.nngroup.com/articles/date-input/)만 보여 주거나, 고를 수 없는 것을 표시하세요. 선택지가 늘 때마다 [비교하는 수고](https://www.nngroup.com/articles/simplicity-vs-choice/)도 늘어납니다.
5. **"잘못 고르면 어떡하지?"** 버튼을 누르기 전에 걱정을 덜어 주세요. 다음에 무슨 일이 일어나는지, 비용은 얼마인지, 언제까지 바꿀 수 있는지 알려 주세요. [되돌릴 수 있다](https://developer.apple.com/design/human-interface-guidelines/design-principles#Agency)는 것을 알면 더 편하게 결정합니다.
6. **"이걸 누르면 정확히 어떻게 되는 거지?"** 버튼에 사용자가 고른 값과 함께 [결과를 적으세요](writing.md#best-practices).

화면마다 필요한 답은 다릅니다. 읽기 화면은 여섯 가지 중 첫 번째 답만 필요할 수 있습니다.

**사용자에게 이로운 기본값을 선택하세요.** [데이터 세트 58개](https://www.cambridge.org/core/product/identifier/S2398063X1800043X/type/journal_article)를 종합한 결과, 미리 선택된 항목을 고르는 비율이 뚜렷하게 높았습니다. 사용자에게 불리한 기본값도 선택률이 높아질 수 있습니다. 가장 비싼 항목을 기본값으로 정하면 [제품의 신뢰도가 떨어집니다](https://www.nngroup.com/articles/the-power-of-defaults/).

**서로 영향을 주는 선택지는 함께 배치하세요.** 단계를 분리하면 사용자가 [여러 단계를 오가야](https://www.nngroup.com/articles/progressive-disclosure/) 할 수 있습니다. 날짜에 따라 가능한 시간이 달라지면 두 항목을 함께 표시하고, 하나를 바꿔도 가능하면 다른 선택은 유지하세요.

**사용자의 선택을 임의로 바꾸지 마세요.** 선택한 항목을 더 이상 이용할 수 없으면 그 사실을 알리고 다시 선택하게 하세요. 사용자가 직접 선택하지 않은 기본값만 자동으로 변경할 수 있습니다.

**결정의 영향에 맞춰 검토 시간을 주세요.** 되돌릴 수 있는 일은 한눈에 결정하게 하세요. 비용이 크거나 영향이 오래가는 일은 결정을 재촉하지 말고 비교할 정보와 [확인할 기회](https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html)를 제공하세요.

**사용자의 질문에 맞춰 선택지를 묶으세요.** 사용자가 원하는 답을 얻으려고 선택지를 재해석해야 한다면 화면이 데이터 구조를 따르고 있는지 확인하세요. 면이나 선, 색을 바꿔도 의미가 달라지지는 않으므로 시각적 표현을 정하기 전에 묶음을 다시 구성하세요.

### 누르는 수고와 정보량 견주기

사용자가 무엇을 고려하는지 파악한 뒤에는 한 번에 보여 줄 정보량을 정하세요. 보이는 항목은 읽고 비교해야 하고, 숨긴 항목은 위치를 찾아 열고 기억해야 합니다. 작업 전반에 드는 [정신적 부담과 신체적 부담을 함께](https://www.nngroup.com/articles/interaction-cost-definition/) 평가하세요.

전체 수고를 줄이세요. 누르는 횟수를 줄이려고 모두 보여 주면 [메뉴가 길고 복잡해집니다](https://www.nngroup.com/articles/flat-vs-deep-hierarchy/). 단순하게 보이려고 모두 숨기면 내용을 확인하려고 일일이 열어야 합니다. 적정 횟수는 정해져 있지 않으며 [세 번으로 제한할 근거를 제시한 연구도 없습니다](https://www.nngroup.com/articles/3-click-rule/).

행동과 항목에 따라 필요한 수고가 다릅니다.

| | 가벼움 | 무거움 |
| --- | --- | --- |
| **누르기** | 무엇이 나올지 알고 있고, 바로 나오며, 보고 있던 것이 그대로 남습니다 | 무엇이 있는지 알아보려고 누르거나, 기다려야 하거나, 가려진 것을 기억해야 합니다 |
| **보이는 항목** | 날짜, 시간, 이름처럼 이미 아는 순서로 놓여 있어 원하는 것을 바로 찾습니다 | 하나를 읽고 이해해야 다음 것과 비교할 수 있습니다 |

1. **선택하거나 비교할 항목을 먼저 표시하세요.** 숨긴 항목은 [기억해야 비교할 수 있으므로](https://www.nngroup.com/articles/working-memory-external-memory/) 계속 보이게 두세요. [모든 선택지를 항상 볼 필요가 없다면](https://developer.apple.com/design/human-interface-guidelines/pop-up-buttons#Best-practices) 팝업 버튼을 쓰세요.
2. **한눈에 보기 어렵다면 사용자의 기준에 따라 나누세요.** 선택지를 가장 많이 걸러 내는 질문부터 시작하세요. 답을 모두 보여 주고 다음 단계에서는 선택한 답에 해당하는 항목만 표시하세요. 한 번의 간단한 조작으로 검색 시간을 줄일 수 있습니다.
3. **숨기기 전에 선택지를 정리하세요.** 선택할 수 없는 항목은 빼고 나머지는 익숙한 순서로 정렬한 뒤 묶음과 기본값을 정하세요.
4. **이번 작업에 드물게 쓰는 항목은 나중에 보여 주세요.** [자주 쓰지 않는 선택지는 두 번째 단계에](https://www.nngroup.com/articles/progressive-disclosure/) 두고 내용을 알 수 있는 이름을 붙이세요.
5. **상황별로 눌러야 할 항목과 읽어야 할 내용을 적으세요.** 일반적인 작업, 목적이 다른 경우, 첫 선택이 불가능한 경우를 확인하세요. 한 번 덜 누르는 이점보다 읽는 부담이 더 커지거나 그 반대라면 변경을 되돌리세요.

수고의 크기는 [사용자에 따라 다르므로](https://www.nngroup.com/articles/interaction-cost-definition/) 알맞은 균형도 달라집니다. 화면이 작거나, 급하거나, 처음 온 경우에는 한 번에 보여 주는 양을 줄입니다. 창이 크거나 매일 같은 일을 하는 사용자라면 한 번에 더 많이 볼 수 있고, 한 번 더 누르는 일도 번거롭게 느낍니다.

### 예시: 책을 언제 찾으러 갈까

- **들어온 순간:** "《나의 안토니아》가 도착했습니다"라는 알림을 보고 들어왔습니다. 쉬는 시간이거나 나가는 길입니다. *가정*
- **아는 것:** 어떤 책인지 압니다. **화면이 모르는 사정:** 하루 일정 사이사이에 비는 시간이 있습니다.
- **생각:** "책이 와 있나?" → 중앙 도서관 서가에 있습니다. "언제까지 맡아 주지?" → 12월 31일까지입니다. "오늘 갈 수 있나?" → 오늘은 문을 열며, 그 아래에 가능한 시간이 모두 보이고 오후 2:30이 골라져 있습니다. "퇴근하고 가는 게 낫겠다." → 오후 5:30을 누릅니다. "아니면 토요일?" → 토요일을 누르자 오후 3:30까지라는 것이 바로 보입니다. "그럼 오늘 가자." → **오늘 오후 5:30에 찾으러 가기**
- **견주기:** 7일 동안 가능한 시간 33개를 보여 주는 방법은 세 가지입니다.

  | | 보이는 것 | 다른 날의 시간을 보려면 | 수고 |
  | --- | --- | --- | --- |
  | 모든 날의 모든 시간 | 시간 33개 | 누르지 않지만 길게 스크롤해야 합니다 | 답 하나를 찾기에는 읽을 것이 너무 많습니다 |
  | 날짜 메뉴와 시간 메뉴 | 값 2개 | 세 번 누르고, 처음 본 날은 사라집니다 | 차분하지만 비교할 때마다 짐작해야 합니다 |
  | **날짜 전체와 하루의 시간** | 날짜 7개와 많아야 시간 8개 | 한 번 누르고, 날짜는 그대로 보입니다 | 둘 다 아는 순서라 원하는 것을 바로 찾습니다 |

- **결론:** 날짜는 계속 보이게 두고, 그 아래에 고른 날의 가능한 시간을 놓습니다. 가장 빠른 시간은 따로 누르지 않아도 되고, 오늘의 다른 시간은 한 번, 다른 날의 시간은 두 번 누르면 됩니다.

여기 적은 생각은 계획일 뿐 조사 결과가 아닙니다. 할 수 있다면 사용자가 평소 환경에서 [실제로 하는 모습을 관찰하고](https://www.gov.uk/service-manual/user-research/contextual-research-and-observation), 나머지는 가정으로 표시하세요.

## 질문을 정보로 바꾸기

행동 전에 떠올릴 질문과 답이 되는 정보를 짝지어 중요도순으로 정리하세요. [가장 중요한 정보부터 보여 주고 나머지는 차례로 공개하세요](https://developer.apple.com/design/human-interface-guidelines/layout#Visual-hierarchy).

| 정보의 종류 | 둘 곳 |
| --- | --- |
| 필요한 정보: 이것을 보고 고르거나 행동합니다 | 바로 보이는 곳 |
| 도움이 되는 정보: 더 알고 싶어 하는 사람이 있습니다 | 한 단계 안쪽, [쉽게 찾을 수 있는 곳](https://developer.apple.com/design/human-interface-guidelines/designing-for-ios#Best-practices) |
| 없어도 되는 정보: 빠져도 달라지는 것이 없습니다 | 넣지 않습니다 |

**기억하게 하지 말고 보여 주세요.** 한 화면에서 필요한 정보를 [다른 화면에서 외워 오게 해서는 안 됩니다](https://www.nngroup.com/articles/ten-usability-heuristics/).

**항목마다 필요한 정보를 모두 보여 주세요.** [빠진 값이 없어야](https://www.nngroup.com/articles/comparison-tables/) 비교할 수 있으므로 모든 행에 넣습니다.

<!-- figure: planning-facts -->

## 답의 순서 정하기

**첫 번째 답**은 가장 흔한 방문 목적에 맞추세요. 읽는 순서에 따라 [화면 상단의 시작 쪽](https://developer.apple.com/design/human-interface-guidelines/layout#Visual-hierarchy)에 배치하세요. [가장 작고 큰 레이아웃](https://developer.apple.com/design/human-interface-guidelines/layout#Adaptability)에서 확인한 뒤 두 번째와 세 번째 답을 정하세요.

- **사진이나 문서처럼 콘텐츠가 곧 답이라면** 콘텐츠에 자리를 내주세요. 보는 동안에는 [바가 물러나도 됩니다](https://developer.apple.com/design/human-interface-guidelines/going-full-screen#Best-practices).
- **다시 돌아온 사용자는 멈춘 곳으로 데려가세요.** [스크롤 위치도 되살립니다](https://developer.apple.com/design/human-interface-guidelines/launching#Best-practices).
- **대부분이 원하는 기본값이 있다면** [그 값을 보여 주는](https://developer.apple.com/design/human-interface-guidelines/pop-up-buttons#Best-practices) 한 줄로 충분합니다.
- **함께 볼 것은 함께 두세요.** [레이아웃](layout.md#decide-the-groups)에서 설명하는 대로 [여백, 배경, 선으로 묶으세요](https://developer.apple.com/design/human-interface-guidelines/layout#Visual-hierarchy).
- **주요 동작**은 그 동작에 필요한 것 뒤에 둡니다. 다음이나 계속 버튼은 [필요한 데이터가 있을 때](https://developer.apple.com/design/human-interface-guidelines/entering-data#Best-practices) 누를 수 있습니다. 휴대폰에서는 [가운데와 아래쪽이 가장 닿기 쉽습니다](https://developer.apple.com/design/human-interface-guidelines/designing-for-ios#Best-practices).

**이제 한 번의 방문을 경로로 적으세요.** 앱을 열려고 홈 화면이나 Dock의 아이콘, 파일, 알림 등을 누르는 순간부터 눈과 손을 따라가세요. 앱이 열리는 과정은 [온보딩](onboarding.md#start-at-the-icon)에서 설명합니다. *… 읽음 → … 누름 → …에서 답을 봄 → … 누름*의 형식으로 적으세요. 눈이 되돌아가야 한다면 [읽는 순서](https://developer.apple.com/design/human-interface-guidelines/layout#Visual-hierarchy)에 맞게 순서를 바꾸세요.

- **나쁜 예:** 요금제를 읽음 → 그 아래에 있는 월간·연간 스위치를 누름 → 바뀐 가격을 보러 다시 위로 올라감
- **좋은 예:** 월간과 연간 가운데 무엇이 골라져 있는지 봄 → 가격을 읽음 → 요금제를 누름

경로는 의도일 뿐입니다. 사용자가 실제로 보는 곳이라고 보고하지 마세요. 비전 모델의 예측도 실제 시선 추적 결과와 [중간 정도로만 일치했습니다](https://arxiv.org/abs/2604.26352).

<!-- figure: planning-path -->

## 동작마다 계획하기

누를 수 있는 요소마다 한 줄씩 적으세요. *누르기 전 단서 → 결과 → 성공 여부를 확인할 위치 → 되돌리는 방법과 결과를 확인할 위치*

**누르기 전.** 누르거나 입력할 수 있다는 것을 알려 주는 [표시](controls.md#best-practices)를 적습니다. [모바일 화면을 조사한 연구](https://arxiv.org/abs/1902.11247)에서 사람들은 누를 수 없는 것의 39%를 누를 수 있다고 여겼습니다.

**결과가 보이는 곳.** 결과는 [그 결과와 관련된 것 가까이](https://developer.apple.com/design/human-interface-guidelines/feedback#Best-practices)에 보여 주세요. 사용자는 동작이 당연히 되었으리라 여기므로 성공은 중요할 때만 알리고, 실패는 반드시 알리세요. **예전 값에 따라 정해진 것도 함께 바꾸세요.** 상태, 합계, 예상값 등이 그렇습니다. 사용자는 [현재 상태](https://www.nngroup.com/articles/visibility-system-status/)를 보고 결정하기 때문입니다. 새 값을 아직 알 수 없다면 [모른다고 알리세요](writing.md#numbers-times-and-states).

**적용되는 때.**

| 바꾸는 것 | 적용되는 때 |
| --- | --- |
| 스위치, 세그먼트 컨트롤, 메뉴처럼 한 번에 하나씩 고르는 것 | 저장 버튼 없이 [바로](https://primer.style/product/ui-patterns/saving/) |
| 슬라이더로 정하는 양 | 효과를 볼 수 있도록 [끄는 동안](https://developer.apple.com/design/human-interface-guidelines/sliders#macOS) |
| 문서에 쓰거나 그린 것 | 묻지 않고 [앱이 저장](https://developer.apple.com/design/human-interface-guidelines/file-management#Saving-work) |
| 양식의 여러 입력란 | 결과를 적은 [버튼을 누를 때](https://primer.style/product/ui-patterns/saving/) |
| 결제, 계약, 사용자의 데이터 삭제 | [확인하고, 고치고, 되돌릴](https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html) 기회를 준 뒤 |

[한 양식 안에서](https://primer.style/product/ui-patterns/saving/) 바로 저장하는 방식과 버튼으로 저장하는 방식을 섞지 마세요.

**되돌리는 방법.** 잘못 누르는 일은 생기기 마련이므로 [눈에 띄는 출구](https://www.nngroup.com/articles/user-control-and-freedom/)가 필요합니다. 되도록 실행 취소를 제공하세요. [동작을 되돌릴 수 있다](https://developer.apple.com/design/human-interface-guidelines/design-principles#Agency)는 것을 알면 마음 놓고 살펴봅니다. 먼저 묻는 것은 [잃을 줄 몰랐던 것을 잃을 수 있고](https://developer.apple.com/design/human-interface-guidelines/feedback#Best-practices) 되찾을 수도 없을 때뿐입니다. 두 방법은 [컨트롤](controls.md#deleting-and-undoing)에서 설명합니다. [시트를 끝내는 방법](controls.md#sheets-and-menus)도 같은 장에 있습니다.

## 상태 계획하기

상태별로 발생한 일, 이용 가능한 항목, 다음에 할 수 있는 일을 기록하세요. 오류가 발생하면 [원인과 해결 방법을 설명하고 입력한 내용을 모두 유지하세요](https://design-system.service.gov.uk/components/error-message/).

| 상태 | 정할 것 |
| --- | --- |
| 처음 와서 비어 있음 | [여기에 무엇이 들어오는지와 다음 단계](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices), 그 단계로 가는 버튼 |
| 일치하는 항목이 없음 | [일치하는 것이 없다는 사실과 계속하는 방법](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states). 빈 목록이 [아직 불러오는 중](https://www.nngroup.com/articles/empty-state-interface-design/)인 목록처럼 보이면 안 됩니다. 검색은 [맞는 결과가 없을 때](search.md#when-nothing-matches)를 참고하세요 |
| 지금은 할 수 없음 | [할 수 없는 이유](https://developer.apple.com/design/human-interface-guidelines/feedback#Best-practices)와 [다음에 할 일](https://design-system.service.gov.uk/patterns/validation/) |
| 불러오는 중 | 나중에 콘텐츠로 바뀌는 자리 표시자처럼 [바로 보여 줄 수 있는 것](https://developer.apple.com/design/human-interface-guidelines/loading#Best-practices)과 그동안 할 수 있는 일 |
| 볼 권한이 없음 | [권한이 없다는 사실](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states)과 권한을 요청하는 방법 |
| 내보내기나 다운로드처럼 진행 중 | [얼마나 진행되었는지와 멈추는 방법](https://developer.apple.com/design/human-interface-guidelines/progress-indicators#Best-practices) |
| 전화 등으로 중단됨 | [무엇이 멈추고 어떻게 이어지는지](https://developer.apple.com/design/human-interface-guidelines/multitasking#Best-practices) |
| 실패 | [무슨 일이 있었고 어떻게 해결하는지](https://design-system.service.gov.uk/components/error-message/). 입력한 내용은 그대로 둡니다 |
| 앱을 열 때 연결이 없고 이전 콘텐츠가 있음 | 이전 콘텐츠와, 문제를 알리는 [옅은 레이블](https://developer.apple.com/design/human-interface-guidelines/alerts#Best-practices). 경고는 띄우지 않습니다 |
| 연결이 없고 보여 줄 것도 없음 | 보여 줄 수 없는 [콘텐츠 자리에](https://developer.apple.com/documentation/swiftui/contentunavailableview) 상태를 표시합니다. 그 위에 폼 시트를 띄우는 경우는 [온보딩](onboarding.md#keep-it-apart-from-the-working-screen)에서 설명합니다. 화면 틀에 연결 상태를 늘 보여 주는 줄이 있다면 [같은 말](writing.md#numbers-times-and-states)을 씁니다. [탭은 비활성화하지 않습니다](controls.md#when-the-button-cannot-work-yet) |
| 다시 로그인해야 계속할 수 있음 | 필요한 것을 시트가 아니라 [화면 한가운데에 바로](onboarding.md#a-sheet-or-the-middle) 보여 줍니다 |
| iPhone이나 iPad에서 키보드가 열려 있음 | 키보드 위에 [계속 보이는 것](devices.md#iphone): 입력란, 무엇을 입력하는지, 버튼. 시트가 [입력란에 초점을 둔 채 열린다면](accessibility.md#where-focus-goes) 이 상태가 사용자가 처음 보는 모습입니다 |

**실패마다 메시지를 따로 쓰세요.** [오류가 다르면 메시지도 달라야 하므로](https://design-system.service.gov.uk/components/error-message/) 요청에 나온 원인을 각각 밝히세요. 여러 단계로 된 흐름에서는 [그 단계가 있던 자리](onboarding.md#when-a-step-fails)에 보여 주세요.

**입력한 내용과 보던 위치를 지키세요.** 오류가 나도 [입력한 내용은 남습니다](https://design-system.service.gov.uk/components/error-message/). 뒤로 가면 페이지가 [마지막으로 본 모습 그대로](https://design-system.service.gov.uk/patterns/question-pages/) 나타납니다. 사용자가 떠난 앱은 [언제든 하던 일을 저장하고 복원](https://developer.apple.com/design/human-interface-guidelines/multitasking#Best-practices)할 수 있고, 창은 크기를 바꾸어도 [익숙한 모습을 유지](https://developer.apple.com/design/human-interface-guidelines/layout#Adaptability)합니다.

## 여러 화면 연결하기

### 화면을 담는 틀 알기

같은 일이라도 브라우저, 데스크톱, 휴대폰에서 구조가 다릅니다. 화면 하나를 무엇이 담는지, 여러 화면이 어떻게 나란히 놓이는지, 뒤로 가기가 무엇을 뜻하는지 계획에 적으세요. 페이지, 창, 스택의 차이는 [구조](structure.md#how-the-structures-differ)에서 비교합니다.

웹에서는 두 가지를 더 계획하세요.

- **뒤로 가기가 계속 동작하게 하세요.** 데스크톱에서는 [열 번 중 한 번, 휴대폰에서는 다섯 번 중 한 번](https://web.dev/articles/bfcache)꼴로 뒤로 가기나 앞으로 가기로 이동합니다.
- **두 탭이 서로 무엇을 알려 줄지 정하세요.** 한 사이트의 탭이라도 화면에 보이는 내용은 공유하지 않습니다. 한 탭에서 무언가를 바꾸면 다른 탭에 [알려 줄 수 있습니다](https://developer.mozilla.org/en-US/docs/Web/API/Broadcast_Channel_API).

<!-- figure: planning-structures -->

### 한 가지 일에 기기 두 대

휴대폰과 컴퓨터를 연결할 때처럼 두 기기를 함께 쓰는 작업은 화면 두 개를 표 하나에 정리하세요. 시점별로 행을 나눠 각 기기에 표시할 내용과 누가 무엇을 할지 적으세요. 화면마다 문제가 없어도 어느 쪽을 봐야 할지 헷갈릴 수 있습니다. 행별 질문은 [온보딩](onboarding.md#when-two-devices-take-part), 전체 예는 [스캔 사례](cases/scan.md)를 참고하세요. 다른 사람이 행동해야 한다면 [그 사람에게 보낼 메시지](onboarding.md#when-someone-else-has-to-help)도 계획하세요.

### 최상위 단계 정하기

앱의 구역에 이름을 붙이세요. 구역은 [동작이 아니라 장소](https://developer.apple.com/design/human-interface-guidelines/tab-bars#Best-practices)입니다.

| 앱의 구역 | 쓸 것 |
| --- | --- |
| 몇 개뿐일 때 | [휴대폰에서는 탭](https://developer.apple.com/design/human-interface-guidelines/tab-bars#Best-practices). 적을수록 고르기 쉽습니다 |
| 많거나, 구역마다 항목이 따로 있을 때 | 자리가 있으면 [사이드바](https://developer.apple.com/design/human-interface-guidelines/sidebars#Best-practices). 많아야 두 단계까지 |
| 두 단계보다 깊을 때 | 사이드바와 콘텐츠 사이에 목록을 둔 [분할 보기](https://developer.apple.com/design/human-interface-guidelines/sidebars#Best-practices) |

분할 보기는 [좁은 창이 아니라 넓은 창에](https://developer.apple.com/design/human-interface-guidelines/split-views#iOS) 알맞으며, 고른 항목은 [영역마다 계속 표시합니다](https://developer.apple.com/design/human-interface-guidelines/split-views#Best-practices).

### 단계 잇기

**단계를 어디에서 처리할지 고르세요.** 위에서부터 보아 처음으로 맞는 행을 따르세요.

| 단계 | 둘 곳 |
| --- | --- |
| 한 대상에 쓰는 짧은 동작 여럿 가운데 하나 | [메뉴](https://developer.apple.com/design/human-interface-guidelines/pull-down-buttons#Best-practices) |
| 짧고, 지금 보는 것과 관련된 단계 | [시트](https://developer.apple.com/design/human-interface-guidelines/sheets) |
| 결과를 보면서 되풀이해 입력하는 단계 | 결과 옆: macOS에서는 [패널](https://developer.apple.com/design/human-interface-guidelines/sheets#macOS), iPhone과 iPad에서는 [뒤의 화면을 계속 쓸 수 있는 시트](https://developer.apple.com/design/human-interface-guidelines/sheets#Best-practices) |
| 길거나 복잡한 단계 | 시트가 아니라 [별도의 화면이나 창](https://developer.apple.com/design/human-interface-guidelines/sheets#Best-practices) |

시트 위에 시트가 또 필요하다면 그 단계를 화면으로 만드세요. [시트는 한 번에 하나만 보여 줍니다](https://developer.apple.com/design/human-interface-guidelines/sheets#Best-practices). 시트로 사용자의 작업을 중단시키는 것은 [분명한 이점이 있을 때](https://developer.apple.com/design/human-interface-guidelines/modality#Best-practices)로 한정하세요.

**긴 양식에서는 한 번에 하나씩 물으세요.** [한 페이지에 한 가지로 시작합니다](https://www.gov.uk/service-manual/design/form-structure). 비교할 것은 [한곳에 두어](https://www.nngroup.com/articles/comparison-tables/) 값을 기억하지 않아도 되게 하세요.

**되도록 늦게, 한 번만 물으세요.** [시스템이 알려 줄 수 있는 것](https://developer.apple.com/design/human-interface-guidelines/entering-data#Best-practices)이나 같은 과정에서 [이미 답한 것](https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html)은 절대 묻지 마세요. 접근 권한은 [기능에 필요한 순간에](https://developer.apple.com/design/human-interface-guidelines/privacy#Requesting-permission) 요청하고, 계정은 [되도록 나중에](https://developer.apple.com/design/human-interface-guidelines/managing-accounts#Best-practices) 만들게 하세요.

**끝나면 어디에 와 있는지 알려 주세요.** 항목을 삭제한 뒤에는 [그 항목이 있던 목록](https://www.carbondesignsystem.com/building-blocks/core/patterns/common-actions)으로 돌아갑니다. 주문이나 신청을 마친 뒤에는 [다음에 일어날 일, 접수 번호, 연락처](https://design-system.service.gov.uk/patterns/confirmation-pages/)를 보여 줍니다.

**어디로든 들어오고 어디서든 나갈 수 있게 하세요.** 알림이나 링크를 누르면 [바로 그 대상이 열립니다](devices.md#best-practices). 거기서 뒤로 가면 어디로 가는지는 [구조](structure.md#how-the-structures-differ)에서 설명합니다.

**이름을 하나로 유지하세요.** 누른 것의 이름과 열린 화면의 제목에는 [같은 말을 씁니다](writing.md#best-practices).

## 예시

카드로 결제하는 구독을 모아 보는 화면입니다.

- **할 일:** 새 달이 시작될 때, 사용자는 어떤 구독에서 요금이 나가는지 보고 싶어 합니다. 그래야 더는 쓰지 않는 구독을 해지할 수 있습니다.
- **정보:** 이번 달에 얼마를 내나요? 합계, *첫 번째 답*. 무엇에, 언제 내나요? 행마다 이름, 금액, 다음 결제일. 곧 요금이 나가기 시작하는 구독이 있나요? "1월 4일에 무료 체험 종료", 행 끝에 15,000원. 마지막으로 언제 썼나요? 데이터에 없어 알 수 없습니다.
- **순서:** 합계, 그다음 결제일이 가까운 순서로 놓은 행.
- **묶음:** 이번 달(합계와 그 내역), 구독 목록. 두 개.
- **경로:** 합계를 읽음 → 행을 따라 내려가며 읽음 → 하나를 누름 → 언제까지 쓸 수 있는지 읽음 → **구독 해지**를 누름 → 같은 화면에서 "1월 4일에 종료"를 봄.
- **되돌리는 방법:** 그날까지 **구독 해지**가 있던 자리에 **구독 계속하기**가 있습니다.
- **상태:** 해지에 실패하면 그 행에 예정대로 갱신되는 날짜를 보여 주고 **다시 시도**를 제공합니다.
- **구조:** 웹에서는 구독마다 주소가 있고 저마다 다른 탭에서 열립니다. 휴대폰에서는 목록 위에 겹쳐 열리고, 뒤로 가면 보던 행으로 돌아갑니다.

<!-- figure: planning-example -->

## 대안 제시하기

아직 결정하지 않은 사항은 대안을 비교해 [서로 다른 방향을 검토하세요](https://www.nngroup.com/articles/parallel-and-iterative-design/).

1. **대안마다 고유한 아이디어를 담으세요.** 배치가 같고 그림만 다른 두 안은 하나의 대안입니다.
2. **변형을 새 대안으로 세지 마세요.** 앞의 대안을 조금 바꾼 것은 또 하나의 대안이 아닙니다.
3. **[세 개에서 다섯 개](https://www.nngroup.com/articles/parallel-and-iterative-design/)를 간략하게 만드세요.** 와이어프레임이면 충분합니다.
4. **이미 있는 해결책부터 살펴보고** [새 대안은 무엇이 다른지 밝히세요](https://developer.apple.com/design/human-interface-guidelines/design-principles).
5. **좋은 부분을 합치세요.** 네 가지 안을 합친 디자인이 [가장 좋은 안 하나보다 쓰기 쉬웠습니다](https://www.nngroup.com/articles/parallel-and-iterative-design/).

<!-- figure: planning-alternatives -->

## 계획 시험하기

1. 작업별로 단계를 따라가며 [인지적 워크스루](https://www.nngroup.com/articles/cognitive-walkthroughs/)의 네 가지 질문에 답하세요. 사용자가 이 행동을 시도할까요? 가능하다는 점을 알아챌까요? 목적에 맞는 행동임을 알까요? 진행 상황을 확인할 수 있을까요?
2. 필요한 정보가 어디에 있는지 하나씩 짚어 보세요.
3. [가장 작은 레이아웃과 가장 큰 레이아웃](https://developer.apple.com/design/human-interface-guidelines/layout#Adaptability), 가장 긴 언어, 가장 큰 글자로 되풀이하세요. 레이아웃이 좁아져도 [정보와 기능은 하나도 빠지지 않아야 합니다](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html).

워크스루에는 [사용자가 참여하지 않으므로](https://www.nngroup.com/articles/cognitive-walkthroughs/) 사용자가 실제로 무엇을 했는지는 알 수 없습니다.

## 플랫폼별 고려 사항

기기별 내용은 [기기](devices.md)에서 하나씩 살펴보고, 웹 페이지와 데스크톱 앱, 휴대폰 앱의 차이는 [구조](structure.md)에서 비교합니다. 둘 다 [계획에 들어갑니다](#best-practices).

## 사양

다음 형식에 따라 요청부터 적으세요. 요청한 결과가 [최종 확인 목록](https://www.gov.uk/service-manual/agile-delivery/writing-user-stories)이 됩니다.

```text
Request:    요청의 모든 문장을 그대로 → 화면에서의 자리 → 사용자가 누르는 것 → 그때 보이는 것
Data:       요청에 나온 값마다 → 필요: 모든 항목에서의 자리, 도움: 찾을 수 있는 곳, 없어도 됨: 빼기
Failures:   요청에 나온 표현 → 그사이 바뀐 것 → 이 사용자가 무엇을 누를 때 실패하는지 → 메시지: 그 원인, 남아 있는 것, 할 일
Job:        …할 때, 사용자는 …하고 싶어 합니다. 그래야 …할 수 있습니다.
Reach:      어떻게, 어떤 기기로, 손에 무엇을 든 채 들어오는지 → 어떻게 떠나고 돌아오는지
Structure:  탭, 창, 스택 가운데 무엇인지 → 여러 개를 함께 여는지 → 뒤로 가기의 뜻
Arrival:    찾아온 계기 → 바로 전에 본 것 → 아는 것 → 화면이 모르는 사정   (가정인지?)
Thoughts:   "…" → 화면의 답 → "…" → … → 버튼의 문구
Weight:     있을 법한 방문마다 → 누르는 것, 알아보려고 여는 것 → 읽어야 하는 것
Facts:      질문 → 정보 → 필요 또는 도움   (가정인지? 모르는지?)
Order:      첫 번째, 두 번째, 세 번째 답
Groups:     이름 (함께 볼 것), 이름 (…), …   순서대로
Path:       아이콘, 파일, 링크를 누름 → … 읽음 → … 누름 → …에서 … 봄 → …
Layout:     레이아웃 장의 "배치 고르기"에서 할 일에 맞는 행
Actions:    누르기 전의 표시 → 일어나는 일 → 더는 맞지 않게 되는 것 → 결과가 보이는 곳 → 되돌리는 방법 → 되돌린 것이 보이는 곳
States:     무슨 일이 있었는지, 무엇이 남아 있는지, 지금 할 일
Screens:    단계 → 둘 곳 → 끝나는 곳          (화면이 여러 개일 때만)
Devices:    순간 → 각 기기가 보여 주는 것 → 누가 무엇을 하는지   (기기 두 대가 필요할 때만)
```

## 확인하기

그림을 보고 답하세요. 어디인지 짚을 수 없다면 답은 "아니요"입니다.

- 요청의 모든 문장과 필요한 모든 값에 자리가 있고, 실패마다 요청에 나온 원인을 밝힌 메시지가 있나요?
- 사용자가 무엇 때문에 왔고 바로 전에 무슨 생각을 했는지 말할 수 있으며, 첫 줄이 그 생각에 답하나요?
- 사용자의 생각을 순서대로 소리 내어 읽어 보세요. 그때마다 눈이 머무는 곳에서 돌아가지 않고 바로 답을 얻나요?
- 고르거나 비교하러 온 것이 모두 보이나요? 무엇이 있는지 알아보려고 열어야 하는 것이 있나요?
- 화면의 모든 것이 한 가지 할 일에 속하나요? 계획에 할 일이 여러 가지라면 [가장 중요한 일](#find-the-job)이 먼저 나오나요?
- 이번 방문에 필요 없는 것이나, 아는 순서로 놓으면 더 빨리 읽을 수 있는 것이 보이나요?
- 알맞은 답이 이미 골라져 있고, 나머지를 그대로 둔 채 한 부분만 바꿀 수 있나요?
- 가장 작은 화면에서도 첫 번째 답이 위쪽에 있나요?
- 여기까지 오려고 누르는 것부터 계획이 시작되고, 첫 화면이 그 누르기에 답하나요?
- 휴대폰과 넓은 창 모두에서 필요한 정보가 그림에 다 있나요?
- 값을 기억하지 않고도 비교할 것을 비교할 수 있나요?
- 동작을 한 뒤에, 그리고 실행 취소나 취소를 한 뒤에 잘되었다는 것이 그림 어딘가에 보이나요? 그 화면의 내용은 모두 여전히 맞나요?
- 계획한 상태마다 무슨 일이 있었고 다음에 무엇을 할지 알려 주나요?
- 같은 페이지를 두 번 열거나, 창이 좁아지거나, 뒤로 가면 어떻게 되는지 분명한가요?

## 관련 문서

- [기기](devices.md): 기기마다 열고, 쓰고, 떠나고, 돌아오는 방법
- [구조](structure.md): 페이지, 창, 화면, 뒤로 가기와 닫기
- [레이아웃](layout.md): 할 일에 맞는 배치
- [위계](hierarchy.md): 앞세울 것과 물러날 것
- [컨트롤](controls.md): 누를 수 있다는 표시, 입력란, 시트
- [글쓰기](writing.md): 이름, 빈 상태, 오류
- Apple: [디자인 원칙](https://developer.apple.com/design/human-interface-guidelines/design-principles), [피드백](https://developer.apple.com/design/human-interface-guidelines/feedback), [실행](https://developer.apple.com/design/human-interface-guidelines/launching), [불러오기](https://developer.apple.com/design/human-interface-guidelines/loading)
