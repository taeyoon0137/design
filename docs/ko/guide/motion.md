# 모션

모션은 누른 것이 전달됐는지, 무엇이 바뀌었는지, 화면의 요소가 어디로 갔는지를 보여 줍니다.

모션은 [상태를 전하고, 반응을 보여 주고, 방법을 알려 줍니다](https://developer.apple.com/design/human-interface-guidelines/motion). 사람은 [한순간에 일어난 변화를 놓칠 수 있고](https://www.nngroup.com/articles/animation-purpose-ux/), 보고 있지 않던 곳의 변화는 더욱 놓치기 쉽기 때문에 모션이 중요합니다. 하지만 잘못 쓰면 없는 것만 못합니다. 이치에 맞지 않는 움직임은 [방향 감각을 잃게 하고](https://developer.apple.com/design/human-interface-guidelines/motion), 끝나기를 기다려야 하는 움직임은 사용을 가로막습니다.

작은 인터랙션을 매우 중요하게 다룹니다. 이 지침에서 정한 규칙입니다.

`코드`로 표시한 이름은 [표](#specifications)에 있는 값이거나, 웹 파일 가운데 하나인 `moves.js`의 함수입니다.

## 모범 사례

**시스템의 움직임을 먼저 쓰세요.** 어떤 변화에 쓸 움직임이나 전환이 시스템에 이미 있다면 그대로 쓰고, 따로 만들지 마세요. 그 이유와 시스템의 움직임이 나타나지 않을 때 할 일은 [시스템에 움직임 맡기기](#let-the-system-move-it)에서 설명합니다. 이 장의 값과 표는 직접 만드는 부분에 씁니다.

**움직임마다 목적이 있게 하세요.** [그저 움직이게 하려고 모션을 넣지 마세요](https://developer.apple.com/design/human-interface-guidelines/motion). 움직임은 누르기에 반응하거나, 상태가 바뀐 것을 보여 주거나, 무엇이 어디에 있는지 알려 주거나, 쓸 수 있는 제스처를 넌지시 알려 줄 수 있습니다. 모두 사람에게 [도움이 되는 쓰임](https://www.nngroup.com/articles/animation-purpose-ux/)입니다. 어디에도 해당하지 않으면 빼세요. 판단하는 방법은 [움직일지 정하기](#decide-whether-to-move-it)에서 설명합니다.

**100ms 안에 반응하세요.** 약 0.1초까지는 반응이 [즉각적으로 느껴집니다](https://www.nngroup.com/articles/response-times-3-important-limits/). 한 실험에서는 150ms 뒤에 불이 켜지는 버튼이 100ms 뒤에 켜지는 버튼보다 [낮은 평가를 받았습니다](https://eprints.gla.ac.uk/104653). 앱 화면이 아니라 작은 조명으로 한 실험입니다. 직접 만든 버튼에는 모두 [눌린 상태](https://developer.apple.com/design/human-interface-guidelines/buttons)를 넣으세요. 눌린 상태가 없으면 반응하지 않는 것처럼 느껴질 수 있습니다. [모든 탭과 누르기](https://developer.apple.com/videos/play/wwdc2018/803/)에는 즉시 반응해야 합니다. 방법은 [누르기에 반응하기](#answer-the-press)에서 설명합니다.

**그대로인 것은 움직이고, 달라지는 것은 바꾸세요.** 이미 화면에 있는 요소의 자리가 바뀔 때는 없앴다가 다시 보여 주지 말고 [새 자리로 움직이게 하세요](https://developer.apple.com/design/human-interface-guidelines/live-activities). 차트의 표식은 한순간에 바뀔 때보다 1.25초 동안 움직일 때 [눈으로 좇기 쉬웠습니다](https://homes.cs.washington.edu/~jheer/files/2007-AnimatedTrans-InfoVis.pdf). 앱 화면의 더 짧은 움직임은 실험하지 않았습니다. 내용이 달라지는 곳에서는 웹 파일이 [블러](#several-movements-at-once)를 거쳐 이전 내용을 새 내용으로 바꿉니다.

**위치 관계를 일관되게 유지하세요.** 한쪽에서 들어온 것은 [같은 쪽으로 나갑니다](https://developer.apple.com/videos/play/wwdc2018/803/). 버튼으로 여는 것은 그 버튼에서 커져 나올 수 있고, 그러면 [둘이 어떻게 이어지는지 보입니다](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md). 화면 위에서 끌어 내린 것을 [옆으로 밀어서 닫을 것이라고는 생각하지 않습니다](https://developer.apple.com/design/human-interface-guidelines/motion). 나가는 움직임은 들어오는 움직임보다 [대체로 짧습니다](https://www.nngroup.com/articles/animation-duration/).

**자주 일어나는 움직임은 작게 하세요.** 자주 하는 일에는 [추가 모션을 대체로 피하세요](https://developer.apple.com/design/human-interface-guidelines/motion). 자주 보는 애니메이션일수록 [더 짧고 은은해야](https://www.nngroup.com/articles/animation-duration/) 합니다.

**움직임이 끝나기를 기다리게 하지 마세요.** 되도록 [애니메이션이 끝나기 전에도](https://developer.apple.com/design/human-interface-guidelines/motion) 조작할 수 있게 하세요. 움직이는 도중에 다시 누르면 [그 자리에서 방향을 바꿉니다](https://developer.apple.com/videos/play/wwdc2018/803/).

**손가락 밑에 나타나는 버튼이 잘못 눌리지 않게 하세요.** **예**, **결제**, **삭제** 버튼이 다른 버튼의 자리에 들어서거나 저절로 나타나면, 원래 있던 것을 누르려다 그 버튼을 누를 수 있습니다. 이런 버튼은 다른 곳에 두세요. 그럴 수 없으면 두 번 탭하는 동작이 끝날 만한 시간, 약 0.7초가 지난 뒤부터 눌리게 하세요. 터치, 키보드, 화면 읽기 프로그램에 똑같이 적용합니다. 다음으로 넘어가기만 하는 버튼은 기다리게 하지 마세요. 이 지침에서 정한 규칙입니다.

**모션으로만 알리지 마세요.** 모션을 볼 수 없거나 원하지 않는 사람도 있으니 [중요한 내용은 다른 방법으로도 알리세요](https://developer.apple.com/design/human-interface-guidelines/motion). 어떤 변화는 [촉각으로도](#let-people-feel-it) 알릴 수 있습니다.

**뜻이 같으면 움직임도 같게 하세요.** 같은 종류의 변화가 [어디서나 똑같이 움직이면](https://carbondesignsystem.com/elements/motion/choreography/) 한 번만 익히면 됩니다.

## 움직일지 정하기

움직임이 없는 상태에서 시작하고, 부족한 곳에만 더하세요. 움직임을 뺀 완성된 화면을 보면서 아래 질문에 답하고, 모두 그렇다고 답할 수 있을 때만 움직임을 남기세요. 이 순서는 이 지침에서 정한 규칙입니다.

1. **움직임이 없으면 놓치는 것이 있나요?** 무엇을 놓치는지 한 문장으로 말해 보세요. 누른 것이 전달됐는지, 무엇이 바뀌었는지, 어디로 갔는지, 무엇을 할 수 있는지 가운데 하나여야 합니다. “더 부드러워 보여서”나 “브라우저가 지원해서”는 이유가 되지 않습니다. [지나친 모션은 주의를 흩뜨립니다](https://developer.apple.com/design/human-interface-guidelines/motion).
2. **바로 그 순간에 필요한가요?** 페이지를 연 사람은 내용을 읽으려고 합니다. 제목만 봐도 어디인지 알 수 있다면, 목록에서 제목이 날아와도 새로 알게 되는 것이 없습니다.
3. **백 번째에도 괜찮은가요?** 페이지 열 개를 연달아 열거나 같은 일을 열 번 해 보세요. 앱에서 자주 일어나는 일에는 [추가 모션을 피하세요](https://developer.apple.com/design/human-interface-guidelines/motion). 내용보다 움직임이 먼저 눈에 띄면 지나친 것입니다.
4. **바로 읽고 누를 수 있나요?** 나중에 나타난 것이 이미 있던 것을 밀어내지 않게 하고, 장면이 끝나기를 기다리게 하지 마세요. 글이 갑자기 움직이면 [읽던 곳을 놓치거나 엉뚱한 것을 누르게 됩니다](https://web.dev/articles/cls).
5. **화면이 비는 순간이 없나요?** 새 내용이 위를 덮을 때까지 이전 내용을 읽을 수 없을 만큼 흐리게 남겨 두세요. 이전 내용을 먼저 완전히 없애면 그 사이에 빈 배경이 번쩍입니다.

아니라는 답이 나왔다고 해서 뚝 바뀌게 하라는 뜻은 아닙니다. 먼저 움직임을 줄이세요. 아무것도 옮기지 말고 달라지는 것만 제자리에서 [블러를 거쳐 바꾸세요](#several-movements-at-once). 그것마저 없어도 놓치는 것이 없을 때만 움직임을 모두 빼세요.

**움직임을 빼기 전에 그 움직임이 하던 일을 적으세요.** 지적은 제목이 너무 늦게 나온다는 것처럼 한 가지 문제를 가리킵니다. 그 움직임은 첫인상처럼 여전히 필요한 일을 하고 있을 수 있습니다. 문제만 없애고 하던 일은 남기세요. 그런 다음 첫 방문, 새로 고침, 다음 페이지로 갈 때, 돌아올 때를 하나씩 따로 보세요. 한 순간을 고치면서 다른 순간을 망칠 수 있습니다.

이미 있는 움직임도 한데 놓고 같은 질문을 하세요. 하나씩은 괜찮아도 모이면 화면이 어수선할 수 있습니다.

**웹사이트에서 페이지를 옮길 때는 본문만 바꾸세요.** [행을 눌러 목록 옆의 상세 내용을 바꿀 때](#choose-the-transition)처럼, 이전 본문은 흐려지고 새 본문은 제목까지 함께 그 위에서 또렷해집니다. 옆의 목록은 가만히 두고, 제목이나 이름은 이동시키지 마세요. 두 글은 [둘 다 읽을 수 없을 때만](#let-a-text-come-into-focus) 한자리에서 만납니다. 브라우저에서는 [페이지 사이의 뷰 전환](https://developer.chrome.com/docs/web-platform/view-transitions/cross-document)으로 만들 수 있습니다. 빈 배경이 보이지 않도록 이전 페이지는 투명해지지 않고 흐려지기만 하게 하고, 목록에는 이름을 따로 붙이세요. 이 지침에서 정한 규칙입니다.

**첫 화면은 등장하게 하세요.** 첫인상을 주는 화면이고, 백 번이 아니라 한 번 봅니다. 갑자기 툭 나타나면 그 기회를 버리게 됩니다. 모든 요소를 처음부터 제자리에 두고 그 자리에서 또렷해지게 하세요. 제목이 [읽는 순서대로](#let-a-text-come-into-focus) 앞서고, 그다음 묶음이 하나씩 뒤따릅니다. 묶음마다 제목과 항목이 함께 나타나고, 앞의 묶음이 아직 나타나는 동안 다음 묶음이 시작합니다. 나머지가 한꺼번에 나오면 조금 부드러울 뿐 역시 툭 나타난 것입니다. 이동하거나 밀려나는 것이 없고, 1초쯤이면 모두 끝나며, 언제든 누를 수 있습니다. 이 지침에서 정한 규칙입니다.

## 시스템에 움직임 맡기기

탭을 바꾸고, 화면을 열고, 시트를 올리고, 메뉴를 열고, 스위치를 켜는 움직임은 모두 시스템에 있습니다. 직접 따라 만든 움직임은 녹화 영상에서는 똑같아 보여도 실제로는 더 나쁠 수 있습니다. 이유는 네 가지입니다.

- **이미 아는 움직임입니다.** 시스템 컴포넌트를 쓰면 기기의 다른 앱처럼 [익숙하고 일관된](https://developer.apple.com/design/human-interface-guidelines/motion) 앱이 됩니다. 움직임의 뜻을 다시 익힐 필요가 없습니다. 따라 만든 움직임은 조금만 달라도 익숙한 것이 낯설어집니다.
- **녹화 영상에 나오지 않는 상황까지 처리합니다.** 움직이는 도중에 [잡고, 늦추고, 되돌릴 수 있습니다](https://developer.apple.com/documentation/uikit/enhancing-your-app-with-fluid-transitions). [접근성 설정과 입력 방식에도](https://developer.apple.com/design/human-interface-guidelines/motion) 맞춰 달라집니다. 따라 만든 움직임은 만든 사람이 떠올린 상황만 처리합니다.
- **늘 최신 상태를 유지합니다.** 표준 컴포넌트는 새 시스템의 도구로 빌드하면 [새 시스템의 모습을 갖춥니다](https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass). 따라 만든 것은 바와 시트가 모두 바뀐 뒤에도 예전 모습으로 남습니다.
- **변화 전체를 함께 움직입니다.** 시스템은 바, 내용, 초점을 하나로 움직입니다. 그 일부에 직접 만든 움직임을 넣으면 시간도 스프링도 다른 움직임이 따로 돌아갑니다.

**iOS의 탭 바에서 확인해 보세요.** iOS 27의 빈 앱에서는 손가락을 대자마자 선택 표시가 탭 바에서 떠오릅니다. 선택 표시는 손가락을 따라가며 지나는 아이콘을 키우고, 손가락을 뗀 자리에 내려앉습니다. 짧게 탭하는 모습만 보고 따라 만들면 손가락을 뗀 뒤에야 회색 도형이 움직일 뿐, 손가락에 반응하는 부분은 모두 사라집니다. 그러니 컴포넌트를 살필 때는 탭만 하지 말고 천천히 누르고 끌어도 보세요.

<!-- figure: system-tab-bar -->

아래 순서대로 살펴보고, 필요한 일을 할 수 있는 첫 번째 방법을 쓰세요.

1. **표준 컴포넌트를 그대로 쓰세요.** 탭 바, 내비게이션 스택, 시트, 메뉴, 스위치는 저마다 움직임을 갖추고 있습니다. 아무것도 더하지 마세요. 예외가 하나 있습니다. 시스템은 탭 바 위의 화면을 움직임 없이 바꾸므로, 여기에는 [모든 앱에서 같은 전환](#from-one-tab-to-another)을 넣으세요.
2. **시스템이 제공하는 전환을 쓰세요.** 무엇과 무엇이 이어지는지 알려 주면 시스템이 움직입니다. 사진에서 상세 화면으로 이어지는 [확대](#on-each-platform), `.blurReplace`, `.numericText`, 브라우저의 [뷰 전환](https://developer.chrome.com/docs/web-platform/view-transitions/same-document)이 그 예입니다.
3. **직접 만든 부분에는 표준 스프링을 쓰세요.** SwiftUI에서는 [기본값](https://developer.apple.com/videos/play/wwdc2023/10158/)입니다.
4. **움직임을 직접 만드세요.** 직접 만든 부분이면서 앞의 방법으로는 보여 줄 수 없는 변화에만 해당합니다. [첫 실행 장면](onboarding.md#compose-the-scene)이 그 예입니다. 이때는 시스템이 해 주었을 일도 직접 해야 합니다. 도중에 방향 바꾸기, 동작 줄이기, 모든 입력 방식, 되돌아가는 움직임을 모두 갖추세요.

**시스템에 해당하는 컴포넌트가 없을 때만 직접 만든 부분으로 봅니다.** 지금 코드로 직접 그리고 있다고 해서 직접 만들어야 하는 부분인 것은 아닙니다. 시스템 탭 바 위에서 화면을 직접 바꾸고 있다면 탭 바를 반만 쓰는 것입니다. 먼저 화면을 컴포넌트 안에 넣어, 컴포넌트가 화면을 바꾸고 화면마다 쓰던 상태도 유지하게 하세요. 그런 다음 [화면이 바뀔 때의 전환](#from-one-tab-to-another)을 넣으세요. 푸시로 열지 않고 숨겼다가 보여 주는 목록이나, 시트로 띄우지 않고 밀어 올리는 패널도 마찬가지입니다.

웹에서는 브라우저가 제공하는 컨트롤의 움직임이 많지 않습니다. 그래서 웹 파일이 첫 번째 단계를 대신합니다. 움직임을 직접 만들기 전에 웹 파일의 컴포넌트와 함수를 쓰세요.

**시스템의 움직임이 나타나지 않으면 무엇이 막는지 찾으세요.** 대신할 움직임을 만들지 마세요. 같은 표준 컴포넌트를 빈 화면에 넣고 써 보면 원래 어떻게 움직이는지 알 수 있습니다. 빈 화면에서는 움직이는데 앱에서 움직이지 않으면 앱 안의 무언가가 막고 있는 것입니다. 다음 가운데 하나일 때가 많습니다.

- 표준 컴포넌트가 있을 자리에 직접 그린 것이 있습니다. 표준 컴포넌트를 쓰세요.
- 내용을 바꿔야 할 컴포넌트 밖에서 내용을 바꾸거나, 내용을 매번 새로 만듭니다. 내용을 컴포넌트 안으로 옮기세요.
- 컴포넌트를 감싼 곳에서 애니메이션을 껐거나, 직접 만든 움직임이 덮고 있습니다. 걷어 내세요.

원인이 둘 이상일 수 있으니 셋 다 확인하세요. 제대로 고치면 코드가 전보다 줄고, 없던 시간이나 곡선이 생기지 않습니다. 코드가 늘었다면 대체품을 만든 것입니다. 빈 화면에서도 움직이지 않으면 먼저 기기에 동작 줄이기가 켜져 있는지 확인하세요. 켜져 있지 않다면 시스템이 움직임이 필요 없는 변화로 정한 것입니다. 그대로 두세요.

이유와 순서는 이 지침에서 정한 규칙입니다. 저마다 무엇을 근거로 삼았는지는 링크에 있습니다.

## 누르기에 반응하기

누를 수 있는 것은 모두 손가락 밑에서 눌려 들어가고, 손가락이 닿아 있는 동안 눌린 채로 있다가, 손가락이 떠나면 다시 올라옵니다. 버튼뿐 아니라 행, 카드, 사진, 아이콘, 동작이 있는 글자도 마찬가지입니다.

### 누르기가 본뜨는 것

키보드의 키는 누르면 실제로 움직입니다. 들어간 것이 눈에 보이고 손에 느껴지며, 뗄 때까지 눌려 있다는 것을 압니다. 유리에는 이런 느낌이 전혀 없으므로, 손가락이 느끼지 못하는 것을 화면이 보여 주어야 합니다. 사람은 어느 화면에서나 [현실에서 얻은 지식](https://developer.apple.com/design/human-interface-guidelines/design-principles)을 바탕으로 삼고, 움직임은 [이런 공통된 직관](https://developer.apple.com/videos/play/wwdc2018/803/)을 활용할 수 있습니다. 그러니 탭한 뒤에 재생되는 효과로 생각하지 마세요. 눌리는 면을 떠올리고, 그 면이라면 어떻게 움직일지 생각해 보세요.

| 실물에서 | 화면에서 | 빠뜨리면 생기는 문제 |
| --- | --- | --- |
| 누르자마자 들어갑니다 | 탭이 끝났을 때가 아니라 [손가락이 닿았을 때](https://developer.apple.com/videos/play/wwdc2018/803/) 반응합니다 | [입력이 됐는지 몰라](https://developer.apple.com/design/human-interface-guidelines/buttons) 다시 누릅니다 |
| 몸에서 멀어지는 쪽으로 들어갑니다 | 가운데를 향해 조금 작아지고, 빛을 덜 받으므로 어두워집니다. 그림자도 작아집니다. 어두운 면은 더 어두워질 수 없으므로 밝아집니다 | 번쩍임처럼 방향이 없는 변화는 무슨 일이 일어났다는 것만 알리고, 눌려 들어갔다는 것은 알리지 못합니다 |
| 누르고 있는 동안 눌려 있습니다 | 손가락이 닿아 있는 동안 똑같은 모습을 유지합니다. 되돌아가거나 되풀이되는 것이 없습니다 | 눌렸다가 저절로 올라오는 움직임은 손가락이 아직 닿아 있는데도 뗐다고 알립니다 |
| 제 스프링의 힘으로 올라옵니다 | 손을 떼면 들어갈 때보다 조금 느리게, 제 속도로 돌아옵니다 | 곧바로 원래 모습이 되면 짧은 탭에서는 아무것도 보이지 않습니다 |
| 키는 충분히 눌렸을 때 동작하고, 그 순간이 손에 느껴집니다 | [손을 뗄 때 동작하므로](https://developer.apple.com/videos/play/wwdc2018/803/) 마음을 바꿀 시간이 있습니다 | 손가락이 미끄러져도 되돌릴 수 없습니다 |
| 손가락이 미끄러져 벗어나면 올라옵니다 | 올라오고, 동작하지 않습니다. 손가락이 돌아오면 [다시 눌려 들어갑니다](https://developer.apple.com/videos/play/wwdc2018/803/) | 손을 떼면 동작할지 알 수 없습니다 |
| 올라오는 도중에 다시 누르면 그 자리에서 들어갑니다 | 다시 누르면 지금 있는 자리에서 시작합니다 | 원래 자리로 건너뛴 다음 움직이고, 빠르게 거듭 누른 입력이 사라집니다 |
| 키만 움직입니다 | 옆에 있는 것은 제자리에 있고, 글자는 누른 것과 함께 움직입니다 | 손가락 밑에서 레이아웃이 흔들립니다 |

**누르기는 한순간의 일이 아니라 상태입니다.** 눌려 있거나 올라와 있거나 둘 중 하나이고, 손가락이 정합니다. 눌린 모습은 뒤따르는 탭이 아니라 지금 눌려 있는지에 연결하세요. 동작과 함께 시작하는 애니메이션은 언제나 늦고, 눌린 채로 멈춰 있을 수 없습니다.

**작게 하세요.** 키는 조금만 움직이고, 움직였다는 것만 알면 충분합니다. 누르기는 끊임없이 일어나므로 [눈길을 끌어서는 안 됩니다](https://developer.apple.com/design/human-interface-guidelines/motion).

**공통 스타일 하나로 모든 곳에 넣으세요.** 한 버튼은 눌려 들어가고 옆 버튼은 그대로라면, 반응 없는 버튼은 고장 났거나 꺼진 것처럼 보입니다.

### 눌려 들어가는 정도

**컨트롤의 종류가 아니라 크기에 따라 정합니다.** 모든 것에 같은 비율을 쓰면 양쪽 끝에서 어긋나 보입니다. 작은 아이콘은 거의 움직이지 않고, 화면만큼 넓은 버튼은 가장자리가 출렁입니다. 모든 것에 같은 거리를 쓰는 것도 맞지 않습니다. 같은 3px이 아이콘에는 크고 카드에서는 거의 드러나지 않습니다. 비슷하게 보이는 값은 둘 사이에 있습니다. 큰 것일수록 가장자리가 더 움직이지만, 크기에 견주면 덜 움직입니다.

그러니 가장자리가 움직이는 거리를 긴 변의 제곱근에 비례해 늘리세요.

`scale = 1 - 0.4 / √(longer side in pt or CSS px)`

| 긴 변 | 줄어든 크기 | 각 가장자리가 움직이는 거리 |
| --- | --- | --- |
| 28, 작은 아이콘 | 92.4% | 1.1 |
| 44, 버튼 | 94% | 1.3 |
| 170, 두 열로 놓인 카드 | 96.9% | 2.6 |
| 360, 휴대폰 화면만큼 넓은 버튼 | 97.9% | 3.8 |
| 1000, 데스크톱의 넓은 카드 | 98.7% | 6.3 |

크기는 컨트롤이 화면에 있을 때 읽으세요. 그러면 글이 길어지거나, 글자를 키우거나, 창이 넓어져도 값을 따로 둘 필요가 없습니다. 표는 이 식으로 계산한 결과입니다. 숫자를 그대로 옮겨 쓰지 마세요.

### 눌림을 나타내는 방법

면은 크기, 디머, 불투명도의 세 가지로 눌림을 나타낼 수 있습니다. 방법마다 효과를 낼 대상이 있어야 하므로, 컨트롤이 무엇으로 이루어졌는지 보고 고르세요.

| 컨트롤 | 반응 | 이유 |
| --- | --- | --- |
| 채움, 색, 사진이 있음 | 작아지고, 컨트롤의 모양대로 자른 디머가 전체를 덮습니다 | 디머는 어떤 색에서나 보입니다. 밝은 면에는 어두운 디머를, 어두운 면에는 밝은 디머를 씁니다 |
| 아이콘이나 글자만 있음 | 뒤에 채움이 나타나고 함께 작아집니다. 채움을 넣을 자리가 없으면 불투명도를 낮춥니다 | 눌려 들어갈 면이 없습니다 |
| 목록의 행 | 채움이 바뀝니다. 웹 파일처럼 채움이 조금 안으로 줄어들어도 됩니다. 글자는 제자리에 있습니다 | 움직이지 않는 더 큰 면의 일부입니다 |
| 슬라이더나 시트처럼 끄는 것 | 손가락을 따라갑니다 | 따라가는 것이 이미 반응입니다 |

- **바탕과 컨트롤이 비슷해 보이는 곳에서는 불투명도에 기대지 마세요.** 흰 바탕 위의 밝은 버튼은 흰색이 비쳐도 달라 보이지 않습니다. iOS 27의 시험용 앱에서 SwiftUI의 `.plain` 스타일은 밝은 회색 버튼을 255단계 가운데 4단계만 바꾸었고, 이 정도는 아무도 알아보지 못합니다. 어두운 버튼에서는 같은 스타일이 뚜렷했습니다.
- **컨트롤의 지금 색을 확인하세요.** 라이트 모드에서 검은 버튼은 다크 모드에서 흰색일 때가 많습니다. 이때는 디머도 함께 뒤집혀야 합니다. 흰색이 된 버튼 위에서는 밝은 디머가 전혀 보이지 않습니다.
- **색으로 알리고 크기로 거드세요.** [동작 줄이기](#reduced-motion)를 켠 사람에게는 색만 바꿉니다.
- **다른 상태와 구별되게 하세요.** 눌린 상태는 포인터를 올린 상태보다 진하고 손가락과 함께 끝납니다. 선택된 상태는 계속 남습니다. 글자는 [읽을 수 있어야 합니다](color.md#contrast).
- **쓸 수 없는 것은 눌려 들어가지 않습니다.** 선택된 것은 누를 수 있으므로 눌려 들어갑니다.
- **카드 안에 버튼이 있으면 손가락 밑에 있는 하나만 반응합니다.** 다른 하나는 눌리지 않았기 때문입니다.
- **햅틱은 눌린 모습을 대신하지 못합니다.** 평범한 누르기에는 [햅틱을 따로 넣을 필요가 없습니다](#let-people-feel-it).

<!-- figure: press-signs -->

### 짧은 탭도 보이게 하기

색은 페이드 없이 바로 바뀝니다. 페이드를 넣으면 눈에 보여야 할 시간을 다 써 버립니다. 크기는 스프링 `press`로 뒤따르고, 손을 떼면 둘 다 돌아옵니다.

스크롤되는 목록은 스크롤하려는 것인지 알아보려고 [터치를 바로 전달하지 않고 잠시 기다립니다](https://developer.apple.com/documentation/uikit/uiscrollview/delayscontenttouches). 그래서 짧은 탭은 전달되는 순간 이미 끝나 있습니다. 시험용 앱에서는 반응이 0.05초 만에 사라져 거의 보이지 않았습니다. 그러니 한 번 눌려 들어간 면은 적어도 약 0.1초 동안 눌린 채로 두세요. 동작은 이 시간을 기다리지 않습니다. 스크롤이 시작되면 면은 올라오고 아무 동작도 하지 않습니다. 아래 스타일은 시험용 앱에서 이 모두를 지켰습니다. 2초 동안 변함없이 눌려 있었고, 손가락이 벗어나면 올라왔고, 돌아오면 다시 눌려 들어갔습니다.

### 구현 방법

1. **시스템 컨트롤을 쓰세요.** [상태가 이미 들어 있습니다](https://developer.apple.com/design/human-interface-guidelines/buttons#Style). 아무것도 더하지 마세요.
2. **직접 그리는 것에는 모두 공통 스타일 하나를 쓰세요.** SwiftUI에서는 [지금 눌려 있는지](https://developer.apple.com/documentation/swiftui/buttonstyleconfiguration/ispressed) 아는 [`ButtonStyle`](https://developer.apple.com/documentation/swiftui/buttonstyle)을 씁니다. 웹에서는 웹 파일의 `:active`를 쓰고, 배율은 `moves.js`가 구합니다.
3. **탭 처리만 따로 붙이지 마세요.** `onTapGesture`나 `div`의 클릭은 탭이 끝났다는 것만 알기 때문에 눌려 있는 상태를 보여 줄 수 없습니다. 버튼으로 만들고 스타일을 입히세요. 그러면 이름과 역할, 키보드 조작도 함께 갖추게 됩니다.

```swift
struct PressStyle: ButtonStyle {
    var shape = AnyShape(.rect(cornerRadius: 14))   // 컨트롤의 모양, 여기서는 모서리 sm
    var onDark = false                              // 컨트롤 자체가 지금 어두움: 라이트에서는 주요 버튼, 다크에서는 나머지 버튼
    var row = false                                 // 행은 채움만 바뀌고 글자는 그대로 있음

    func makeBody(configuration: Configuration) -> some View {
        Pressed(configuration: configuration, style: self)
    }

    struct Pressed: View {
        let configuration: Configuration, style: PressStyle
        @Environment(\.accessibilityReduceMotion) private var reduceMotion
        @State private var down = false
        @State private var since = Date.distantPast

        var body: some View {
            let shrinks = down && !reduceMotion && !style.row
            configuration.label
                .background { if style.row { dimmer } }
                .overlay { if !style.row { dimmer } }
                .visualEffect { content, geometry in
                    let side = max(geometry.size.width, geometry.size.height, 16)
                    return content.scaleEffect(shrinks ? 1 - 0.4 / side.squareRoot() : 1)
                }
                .animation(.spring(response: 0.22, dampingFraction: 0.7), value: down)   // press
                .contentShape(style.shape)
                .task(id: configuration.isPressed) {
                    if configuration.isPressed {
                        since = .now
                        down = true
                    } else if down {
                        try? await Task.sleep(for: .seconds(max(0, 0.1 + since.timeIntervalSinceNow)))
                        if !Task.isCancelled { down = false }
                    }
                }
        }

        private var dimmer: some View {
            style.shape.fill(style.onDark ? .white : .black)
                .opacity(down ? (style.onDark ? 0.2 : 0.1) : 0)
                .animation(down ? nil : .easeOut(duration: 0.15), value: down)   // fade
                .allowsHitTesting(false)
        }
    }
}
```

디머의 진하기는 눈으로 보고 정하세요. 라이트와 다크에서 가만히 있을 때와 누르고 있을 때를 캡처해 나란히 놓으세요. 차이를 찾아야 보인다면 너무 약하고, 글자가 읽기 어려워졌다면 너무 진합니다.

배율을 구하는 식, 0.1초, 눌림을 나타내는 방법을 고르는 기준은 이 지침에서 정한 규칙입니다.

## 움직임 확인하기

**정지 이미지로는 움직임을 볼 수 없습니다.** 정지 이미지는 어디서 시작했는지, 어디서 끝났는지만 보여 줍니다. 둘 다 맞아도 그 사이는 모두 어긋나 있을 수 있습니다. 갑자기 건너뛰거나, 화면이 비거나, 두 움직임이 차례로 이어지거나, 깜박일 수 있습니다. 그러니 전환이나 누르기를 전후 화면의 이미지로 판단하지 마세요. 아래 단계와 표는 이 지침에서 정한 규칙입니다.

1. **녹화하세요.** iOS 시뮬레이터는 `xcrun simctl io booted recordVideo --codec h264 out.mov`로 녹화합니다. 녹화하는 동안 0.5초 누르고 있기, 짧게 탭하기, 손가락을 밖으로 빼기, 앞으로 갔다가 돌아오기, 움직이는 도중에 돌아오기를 모두 해 보세요.
2. **프레임을 나란히 놓으세요.** `node film.mjs out.mov`가 녹화에서 변화를 모두 찾습니다. `ffmpeg`가 필요합니다. 바뀐 부분만 잘라 프레임을 이어 붙인 이미지를 만들고, 순간마다 변화가 얼마나 진행됐는지 보여 줍니다. 이 도구가 없으면 `ffmpeg`로 16ms마다 프레임을 하나씩 뽑으세요.
3. **숫자를 읽으세요.** 실제 속도로 볼 때 눈이 놓치는 것을 숫자로 찾을 수 있습니다. 도구는 건너뛴 곳, 빈 순간, 도중에 멈춘 곳, 뒤로 돌아간 곳을 알려 줍니다.
4. **이어 붙인 프레임을 모두 살펴보세요.** 첫 프레임과 마지막 프레임을 가리고도 무엇이 어디로 가는지 알 수 있나요? 하나가 움직이나요, 아니면 하나가 사라지고 다른 하나가 나타나나요? 움직임이 끝난 자리가 정지 화면의 자리와 같나요?
5. **실제 속도로 재생하세요.** 그래야 반응처럼 느껴지는지 말할 수 있습니다.

| 이어 붙인 프레임에서 보이는 것 | 뜻 | 할 일 |
| --- | --- | --- |
| 처음과 마지막 상태 사이에 아무것도 없음 | 한순간에 바뀝니다. 누를 때의 색이라면 맞고, 이동하는 것이라면 틀립니다 | [움직임을 막는 것](#let-the-system-move-it)을 찾으세요 |
| 두 상태가 모두 없는 프레임이 있음 | 새것이 나타나기 전에 이전 것이 사라졌습니다 | 둘을 겹치거나, 그대로인 것을 움직이세요 |
| 같은 프레임이 여러 번 나온 뒤 이어짐 | 두 움직임이 차례로 이어집니다 | [읽을 시간을 주는 멈춤](#pace-a-scene-that-plays-once)이 아니라면 [함께 시작하거나 두 번째를 더 일찍 시작하세요](#several-movements-at-once) |
| 같은 것이 둘로 보임 | 움직이지 않고 페이드로 사라졌다가 나타났습니다 | [그대로인 것은 움직이세요](#best-practices) |
| 누르고 있는데 눌린 모습이 옅어짐 | 눌린 모습이 손가락이 아니라 시간에 연결돼 있습니다 | [지금 눌려 있는지](#answer-the-press)에 연결하세요 |
| 제자리를 지나쳤다가 돌아오거나 떨림 | 감쇠가 너무 작거나, 한 값을 두 곳에서 바꿉니다 | [튕김](#bounce)을 확인하고, 그 값을 바꾸는 곳이 또 있는지 찾으세요 |

움직임을 보고할 때는 끝난 모습의 이미지가 아니라 이어 붙인 프레임이나 녹화 영상을 함께 내세요. 웹에서는 마우스 버튼을 누른 채로 확인하세요. 스크립트가 보낸 터치에서는 눌린 모습이 나타나지 않을 수 있습니다. `document.getAnimations()`를 일시 정지하고 `currentTime`을 바꿔 가며 한 순간씩 볼 수도 있습니다.

<!-- figure: film-strip -->

## 스프링과 곡선

이 절은 직접 만드는 부분에 적용합니다. 무엇을 고르느냐에 따라 손에 붙어 있는 것처럼 느껴지기도 하고, 녹화한 것을 재생하는 것처럼 느껴지기도 합니다.

- **곡선은 미리 정한 계획입니다.** 시작하기 전에 시간과 경로가 정해집니다. [속도를 이어받을 수 없어서](https://developer.apple.com/videos/play/wwdc2023/10158/) 이미 움직이던 것에 쓰면 덜컥거립니다.
- **스프링은 목표로 끌어당기는 힘입니다.** *응답*은 얼마나 빨리 끌어당기는지, *감쇠*는 목표를 지나치는 움직임을 얼마나 줄이는지를 정합니다. 지금의 [자리와 속도에서](https://developer.apple.com/videos/play/wwdc2023/10158/) 이어지므로 도중에 목표가 바뀌어도 됩니다.

그래서 손으로 잡거나 방향을 바꿀 수 있는 곳에서는 [위치, 크기, 모양](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md)에 스프링을 씁니다. 정지 상태에서 시작해 정지 상태로 끝나도록 재생하는 움직임에는 시작과 끝이 똑같이 부드러운 [곡선을 씁니다](#acceleration). 색과 불투명도에는 [목표를 지나치지 않는](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md) 움직임을 씁니다. SwiftUI에서는 단순히 눌렀을 때도 스프링이 [기본값](https://developer.apple.com/videos/play/wwdc2023/10158/)입니다.

아래에서 처음으로 들어맞는 행을 쓰세요. 한 요소에 위치와 색을 위한 두 행이 필요할 수도 있습니다.

| 일어나는 일 | 쓸 것 | 출처 |
| --- | --- | --- |
| 시스템이나 공통 컴포넌트가 이미 움직이거나 움직일 수 있음 | [원래 있는 움직임](#let-the-system-move-it)만 쓰고 아무것도 더하지 않습니다. 여기서 멈추세요 | [모션](https://developer.apple.com/design/human-interface-guidelines/motion) |
| 손가락이나 포인터로 끎 | 애니메이션을 쓰지 않습니다. 손가락과 [일대일로](https://developer.apple.com/videos/play/wwdc2018/803/) 움직입니다 | Designing Fluid Interfaces |
| 손에서 놓거나 던짐 | 손의 속도로 시작하는 스프링 | [Animate with springs](https://developer.apple.com/videos/play/wwdc2023/10158/) |
| 다른 내용이 그 자리에 들어옴 | 사이에 블러를 넣습니다. `refocus()`, SwiftUI에서는 [`.blurReplace`](https://developer.apple.com/documentation/swiftui/blurreplacetransition) | 웹 파일 |
| 짧은 글을 읽으려고 엶 | 읽는 순서대로 [또렷해집니다](#let-a-text-come-into-focus). `giveWay()` 또는 `read()` | [Custom visual effects](https://developer.apple.com/videos/play/wwdc2024/10151/) |
| 확인을 마친 번호가 반가운 소식으로 바뀌듯, 짧은 한 줄이 그 결과로 바뀜 | [읽는 순서대로 바뀝니다](#let-a-text-come-into-focus) | 이 지침 |
| 숫자가 바뀜 | 숫자가 이어서 올라가거나 내려갑니다. `count()`, SwiftUI에서는 [`.numericText`](https://developer.apple.com/documentation/swiftui/contenttransition/numerictext(value:)) | [실시간 현황](https://developer.apple.com/design/human-interface-guidelines/live-activities) |
| 작업이 계속되고 있음을 보여 줌 | [스피너처럼](https://developer.apple.com/videos/play/wwdc2023/10158/) 일정한 속도 | Animate with springs |
| 누르거나 손을 뗌 | 크기에는 `press`를 씁니다. 색은 누를 때 [바로 바뀌고](#keep-a-quick-tap-visible), 돌아올 때 `fade`를 씁니다. 포인터 밑의 행에는 [페이드가 없습니다](desktop.md#the-pointer) | 웹 파일 |
| 색, 불투명도, 블러만 바뀌거나 제자리에서 사라짐 | `fade` | [Material](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md) |
| 화면을 떠나 돌아오지 않음 | `leave` | [Carbon](https://carbondesignsystem.com/elements/motion/overview/) |
| 스위치의 손잡이나 자리를 내주는 행처럼, 누르면 위치나 크기가 바뀜 | `move` | 웹 파일 |
| 이름이 제목이 되듯, 화면의 한 곳에서 다른 곳으로 감 | 정지에서 정지로 가는 [`travel`](#acceleration) | 이 지침 |
| 없던 것이 나타남 | 위치와 크기에는 `enter`, 불투명도에는 `fade` | 웹 파일 |

다음은 틀리기 쉬운 경우입니다. 여기서 시트, 메뉴, 스위치는 웹에서처럼 직접 만든 것을 말합니다. 시스템이 제공하는 것은 스스로 움직입니다.

| 상황 | 결정 | 이유 |
| --- | --- | --- |
| 시트를 버튼으로 닫을 때가 있고, 아래로 던져 닫을 때가 있음 | 버튼으로 닫으면 `leave`, 던지면 스프링 | 손으로 던질 때만 속도가 생기고, [곡선은 그 속도를 잃습니다](https://developer.apple.com/videos/play/wwdc2023/10158/) |
| 메뉴가 닫힘 | `leave`가 아니라 `fade` | 화면 가장자리를 지나지 않습니다. 메뉴처럼 화면 안에서 나타났다 사라지는 것은 [페이드됩니다](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md) |
| 설정을 켬 | 손잡이는 `move`, 트랙은 `fade` | 색은 목표를 지나치면 안 되므로 [모양과 색의 움직임을 나눕니다](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md) |
| 고른 크기에 따라 가격이 바뀜 | 숫자가 이어서 바뀝니다 | 여전히 같은 가격이고, [숫자가 움직이면 바뀐 것을 알 수 있습니다](https://developer.apple.com/design/human-interface-guidelines/live-activities) |

<!-- figure: curve-and-spring -->

### 가속

자연에서는 무엇도 단번에 빨라지거나 단번에 멈추지 않습니다. 공을 밀면 점점 빨라졌다가, 차츰 느려지며 굴러가다 멈춥니다. 속도가 줄곧 같거나 첫 순간에 가장 빠른 것은 기계가 미는 것처럼 보입니다. 그러니 무게가 있는 물건처럼 속도가 바뀌게 하세요. 출처를 링크한 부분을 빼면 이 절은 이 지침에서 정한 규칙입니다.

**기울기에서 속도를 읽으세요.** 곡선에서 가로는 시간이고 세로는 움직인 거리입니다. 가파른 곳에서는 빠르고, 평평한 곳에서는 느리거나 멈춰 있습니다. 정지에서 정지로 가는 곡선은 양쪽 끝이 평평합니다.

**조절점이 아니라 속도와 영향을 정하세요.** 베지어 곡선의 숫자 네 개로는 어떤 느낌인지 알 수 없습니다. 다음 두 값을 시작과 끝에 하나씩 정하면 알 수 있습니다.

- **속도**는 그 지점에서 얼마나 빠른지입니다. 멈춰 있으면 0입니다.
- **영향**은 그 속도의 효과가 전체 시간 가운데 얼마 동안 이어지는지입니다. 속도가 0일 때 영향이 클수록 더 길고 부드럽게 출발하거나 멈춥니다. 60%에서 시작하세요.

첫 번째 조절점은 시작의 (영향, 속도)이고, 두 번째 조절점은 끝의 (1 − 영향, 1 − 속도)입니다.

| 보이는 움직임 | 시작: 속도, 영향 | 끝: 속도, 영향 | 곡선 |
| --- | --- | --- | --- |
| 화면의 한 곳에서 다른 곳으로 감 | 0, 60% | 0, 60% | `cubic-bezier(.6, 0, .4, 1)`, 곧 `travel` |
| 밖에서 들어와 멈춤 | 60%, 0 | 0, 60% | `cubic-bezier(0, .6, .4, 1)`. 웹 파일에서는 시트를 손으로 잡을 수 있으므로 `enter`가 스프링으로 움직입니다 |
| 화면 안에서 출발해 밖으로 나감 | 0, 60% | 60%, 0 | `cubic-bezier(.6, 0, 1, .4)`, 곧 `leave` |

- **화면 밖에서 일어나는 부분은 빼세요.** 들어오는 것은 보이지 않는 곳에서 이미 속도를 얻었고, 나가는 것은 보이지 않는 곳에서 느려집니다. 이 부분을 화면 안에서 보여 주면 가장자리에서 머뭇거립니다. [가까이 머물다 돌아올 수 있는 것](https://carbondesignsystem.com/elements/motion/overview/)은 도착할 때처럼 느려집니다.
- **곡선은 지속 시간이 아닙니다.** 곡선은 속도가 어떻게 바뀌는지를 나타냅니다. 시간은 이동 거리와 변화의 크기에 따라 달라지므로 화면에서 보고 정하세요. 눈으로 좇을 만큼 길고, 아무도 기다리지 않을 만큼 짧아야 합니다.
- **이동하기 전에 누르기에 먼저 반응하세요.** 정지에서 출발하면 [반응이 느리게 느껴질](https://www.nngroup.com/articles/animation-duration/) 수 있습니다. 그래서 누른 것은 [바로 눌려 들어가고](#answer-the-press), 뒤따르는 것은 천천히 속도를 붙여도 됩니다. 스위치의 손잡이나 자리를 내주는 행은 움직임 자체가 반응입니다. 첫 순간부터 빠른 스프링 `move`를 쓰세요.
- **지금 속도에서 이어 가세요.** 움직이는 도중에 방향을 바꾸면 속도가 0이 아닙니다. 새 곡선을 그 속도로 시작하고, 속도가 빠를수록 영향을 줄이세요. 그러지 않으면 너무 멀리 나갑니다. `follow()`가 이렇게 합니다. 던진 다음에는 스프링을 쓰세요. 곡선은 [갑자기 멈춥니다](https://developer.apple.com/videos/play/wwdc2023/10158/).
- **[스피너](https://developer.apple.com/videos/play/wwdc2023/10158/)처럼 목표 지점이 없는 것만 속도를 일정하게 유지하세요.**

CSS의 `ease-in-out`과 `ease-in`은 출발과 멈춤이 더 짧은 다른 곡선입니다. 숫자로 쓰세요. SwiftUI에서는 [`.timingCurve(0.6, 0, 0.4, 1, duration: 0.45)`](https://developer.apple.com/documentation/swiftui/animation/timingcurve(_:_:_:_:duration:))를 씁니다. 색과 불투명도는 이동하지 않으므로 `fade`에는 평범한 `ease-out`을 그대로 씁니다.

[한 실험](https://cs.au.dk/~elm/pdf/timedistort.pdf)의 결과도 같습니다. 점은 천천히 출발해 천천히 멈출 때 눈으로 좇기 가장 쉬웠습니다.

### 튕김

- **튕김 없이 시작하세요.** [감쇠 100%](https://developer.apple.com/videos/play/wwdc2018/803/)에서 시작하고, 확신이 없으면 [튕김을 넣지 마세요](https://developer.apple.com/videos/play/wwdc2023/10158/).
- **튕김은 제스처의 끝에 어울립니다.** 제스처에 운동량이 있었다면 [감쇠를 약 80%까지 낮추세요](https://developer.apple.com/videos/play/wwdc2018/803/). 탭에는 운동량이 없으므로 [목표를 지나치지 않습니다](https://developer.apple.com/videos/play/wwdc2018/803/).
- **bounce 값이 0.4를 넘으면 주의하세요.** 인터페이스 요소에는 [과장되게 느껴질](https://developer.apple.com/videos/play/wwdc2023/10158/) 수 있습니다.
- **색과 불투명도는 목표를 지나치면 안 됩니다.** [감쇠를 1](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md)로 두세요.

웹 파일에서 `press`의 감쇠는 0.7이고 `move`의 감쇠는 0.88입니다. 튕김은 작습니다. `move`는 이동 거리의 약 0.3%만큼 목표를 지나칩니다. `press`는 이동 거리의 약 5%를 지나치지만, 거리가 매우 짧아 컨트롤 크기의 약 0.3%에 그칩니다. 그러니 이동하는 것에 `press`의 감쇠를 쓰지 마세요. 시트처럼 먼 거리를 움직이면 같은 5%가 누구나 알아볼 만큼 출렁입니다. 스프링을 직접 만들 때는 감쇠 1에서 시작하고, 제스처로 속도가 생긴 경우에만 낮추고, 움직일 수 있는 가장 먼 거리에서 확인하세요.

## 인터랙션 하나 설계하기

다음 다섯 가지 질문으로 인터랙션 하나를 설명할 수 있습니다. 개발에 넘길 때는 [요소마다 시간과 곡선](https://www.nngroup.com/articles/animation-duration/)을 적고 녹화 영상을 덧붙이세요.

1. **계기.** 무엇이 시작하게 하고, [얼마나 자주](https://developer.apple.com/design/human-interface-guidelines/motion) 일어나나요?
2. **반응.** [무엇이 바로 바뀌나요](https://developer.apple.com/design/human-interface-guidelines/buttons)? 손가락이 닿아 있는 동안 [눌려 들어가 그대로 있습니다](#answer-the-press). [얼마나 들어가는지](#how-far-it-goes-in)는 크기에 따라 정합니다.
3. **진행.** 무엇이 새 상태로 움직이나요? 기다려야 한다면 [양을 알 때는](https://developer.apple.com/design/human-interface-guidelines/progress-indicators) 진행률 막대를, 모를 때는 스피너를 보여 줍니다. 움직이지 않으면 멈춘 것처럼 보이므로 계속 움직이게 합니다.
4. **끝.** [움직임이 없어도](https://developer.apple.com/design/human-interface-guidelines/motion) 남는 것은 무엇인가요?
5. **되돌아가기.** [실행 취소](https://developer.apple.com/design/human-interface-guidelines/undo-and-redo)를 하거나, 실패하거나, [도중에 다시 누르면](https://developer.apple.com/videos/play/wwdc2018/803/) 어떻게 되나요?

| 인터랙션 | 반응 | 진행 | 끝 | 되돌아가기 |
| --- | --- | --- | --- | --- |
| 크기 선택 | 누른 크기가 작아지고 채움이 나타납니다 | 선택 표시가 이동하고, 가격의 숫자가 이어서 바뀝니다 | 선택 표시와 새 가격 | 다른 크기를 누르면 선택 표시가 지금 자리에서 방향을 바꿉니다 |
| 앨범 삭제 | 버튼이 작아집니다 | 앨범이 페이드로 사라지고 나머지가 빈자리를 채워 [삭제됐음을 보여 줍니다](https://developer.apple.com/design/human-interface-guidelines/collections) | 실행을 취소할 방법 | 실행 취소하면 자리가 열리고 앨범이 그 자리에 [다시 나타납니다](https://developer.apple.com/design/human-interface-guidelines/undo-and-redo) |
| 문서 저장 | 버튼이 작아집니다 | [버튼 안에](https://developer.apple.com/design/human-interface-guidelines/buttons) 스피너가 나타납니다 | 문서가 저장돼 있습니다 | 실패하면 [문제가 생긴 곳 가까이에](https://developer.apple.com/design/human-interface-guidelines/writing) 이유가 나타납니다 |

<!-- figure: deleted-row -->

### 기기가 스스로 진행할 때

카메라, 센서, 연결을 쓰는 단계는 누르지 않아도 완료되기도 합니다. 찾는 중인지, 찾았는지, 끝났는지 [지금 상태를 보여 주고](https://developer.apple.com/design/human-interface-guidelines/feedback) 빠져나갈 방법을 두세요. 나머지는 이 지침에서 정한 규칙입니다.

- **처음 인식할 때보다 유지하기 쉽게 하세요.** 대상을 한번 인식했으면 더 많이 움직여도 되게 하고, 아주 잠깐 놓치는 것은 넘어가세요. 그러지 않으면 경계에서 화면이 깜박입니다.
- **실제로 성공했을 때만 성공을 보여 주세요.** 눈으로 따라갈 수 있도록 기기가 찾은 것보다 천천히 보여 주어도 됩니다. 그사이 대상을 놓치면 표시를 거두고 처음부터 다시 시작하세요.
- **떨리는 손은 짧고 튕김 없는 스프링으로 따라가세요.**
- **같은 단계를 직접 할 수 있게 하세요.** 몇 초가 지나도 성공하지 못하면 같은 자리에 그 방법을 보여 주세요. 기기가 할 수 없거나 화면 읽기 프로그램이 켜져 있으면 처음부터 보여 주세요.

### 스크롤 따라가기와 스스로 재생하기

스크롤하는 동안 바뀌는 것은 스크롤 위치를 그대로 따라갈 수도 있고, 어느 지점에서 시작해 스스로 재생될 수도 있습니다. 어느 쪽을 쓸지는 이 지침에서 정한 다음 규칙을 따릅니다.

- **중간 상태에도 뜻이 있으면 스크롤을 따라가게 하세요.** 바 뒤의 글자는 깊이 들어갈수록 옅어지고, 어디서 멈추든 그 모습이 맞습니다.
- **상태가 둘뿐이면 재생하세요.** 제목은 상단 바에 있거나 없거나 둘 중 하나입니다. 스크롤에 연결하면 빠르게 쓸어 넘길 때 한 프레임 만에 변화가 끝나, 아무 움직임 없이 튀어나온 것처럼 보입니다. 천천히 움직이면 반쯤 흐려진 채로 멈춥니다. 그러니 스크롤은 시점만 정하고, 제목은 정해진 시간에 따라 움직이게 하세요.

재생하는 경우에는 다음을 지키세요.

1. **눈에 보이는 것을 기준으로 지점을 정하세요.** 작은 제목은 큰 제목이 상단 바의 한가운데를 지나 뒤로 들어갔을 때 나타납니다. 그래야 같은 글자가 동시에 두 번 읽히지 않고, 제목이 없는 순간도 거의 없습니다.
2. **`enter`로 나타나고 `leave`로 사라지게 하세요.** 사라질 때는 큰 제목이 이미 돌아와 있으므로 더 빠릅니다.
3. **도중에 방향을 바꿀 수 있게 하세요.** 스크롤은 그 지점을 위아래로 오갑니다. 지금 자리에서 이어 가고, 처음부터 다시 시작하지 마세요.
4. **사라진 적이 없는 것은 재생하지 마세요.** 뒤로 돌아왔을 때처럼 페이지가 아래쪽에서 열리면 제목은 처음부터 상단 바에 있습니다.

Apple 플랫폼에서는 시스템의 바가 이렇게 합니다. 웹 파일에서는 `h1` 위에 있는 모든 `.top`에서 `moves.js`가 처리합니다. 확인할 때는 맨 위에서 최대한 빠르게 쓸어 넘겨 보고, 그 지점을 손가락으로 아주 천천히 지나가 보세요.

### 촉각으로 알리기

햅틱은 일어난 일에 맞춰 고르세요. 시스템 햅틱에는 [이미 알려진 뜻](https://developer.apple.com/design/human-interface-guidelines/playing-haptics)이 있으므로 다른 뜻으로 쓰지 마세요.

| 일어나는 일 | 햅틱 |
| --- | --- |
| [제자리에 딱 맞춰짐](https://developer.apple.com/design/human-interface-guidelines/playing-haptics#Impact) | 단단한 충격 한 번 |
| 가벼운 것이 내려앉거나 메시지를 보냄 | 가벼운 충격 한 번 |
| 질문이 나타남 | 중간 세기의 충격 한 번. 질문은 오류가 아닙니다 |
| 작업이 [끝남](https://developer.apple.com/design/human-interface-guidelines/playing-haptics#Notification) | 결과에 따라 성공, 경고, 오류 |

- **닿는 것이 보이는 순간에 한 번만 재생하세요.** 가는 도중에 재생하지 말고, [세기를 움직임에 맞추세요](https://developer.apple.com/design/human-interface-guidelines/playing-haptics).
- **평범한 누르기에는 햅틱을 따로 넣지 마세요.** 자주 일어나면 [성가십니다](https://developer.apple.com/design/human-interface-guidelines/playing-haptics).
- **[카메라와 마이크](https://developer.apple.com/design/human-interface-guidelines/playing-haptics)를 방해하지 마세요.** 카메라나 마이크가 작동하는 동안에는 짧고 가볍게 하고, 제대로 작동하는지 실제 기기에서 확인하세요.
- **[끌 수 있게 하고](https://developer.apple.com/design/human-interface-guidelines/playing-haptics),** 같은 내용을 화면에서도 알리세요.

각 행에 어떤 충격을 쓰는지는 이 지침에서 정한 규칙입니다.

## 여러 움직임 함께 쓰기

- **움직임끼리 부딪치지 않게 하세요.** 한꺼번에 많은 애니메이션이 나오면 [감당하기 어렵습니다](https://www.nngroup.com/articles/animation-purpose-ux/). 실시간 현황의 목록에서는 [자리가 바뀌는 항목만 움직이고](https://developer.apple.com/design/human-interface-guidelines/live-activities) 나머지는 페이드로 바꾸세요.
- **함께 움직이는 것은 함께 시작합니다.** 행이 자리를 내줄 때는 같은 때에 같은 스프링으로 움직입니다. [한 실험](https://inria.hal.science/hal-01054408)에서 점마다 출발을 조금씩 늦추는 것은 눈으로 좇는 데 도움이 되지 않았고, 어느 점끼리 한 묶음인지 가려서 더 어려워지기도 했습니다. 그래서 웹 파일에서는 행이 [시차를 두지 않고](https://carbondesignsystem.com/elements/motion/choreography/) 함께 나타납니다.
- **추가하고, 삭제하고, 순서를 바꾼 것을 보여 주세요.** [행에 애니메이션을 넣는 것](https://developer.apple.com/design/human-interface-guidelines/collections)을 고려하세요. 웹 파일에서는 새 행이 제자리를 열면서 또렷해지고, 삭제한 행은 자리를 닫습니다.
- **하나가 다른 하나를 가릴 때만 두 단계로 나누세요.** 차트 연구자들은 [움직임을 단순하게 하고](https://homes.cs.washington.edu/~jheer/files/2007-AnimatedTrans-InfoVis.pdf) 복잡한 변화는 단순한 단계로 나누라고 권합니다.
- **다음 단계는 들어갈 자리가 비면 시작하세요.** 서로 겹치면 [눈으로 좇기 어려우므로](https://homes.cs.washington.edu/~jheer/files/2007-AnimatedTrans-InfoVis.pdf), 무엇이 먼저 비켜야 하는지 따져 보세요. 글자는 그 위로 무언가 지나가기 전에 사라지고, 새 글자는 주변 요소가 거의 자리를 잡았을 때 또렷해집니다. 단계마다 앞의 스프링이 완전히 멈추기를 기다리면 흐름이 뚝뚝 끊기고, 그 순간은 [예측하기도 어렵습니다](https://developer.apple.com/videos/play/wwdc2023/10158/). 아무것도 기다리지 않으면 읽을 것이 한꺼번에 둘이 됩니다. 자리가 비었는지로 정하는 것은 이 지침에서 정한 규칙입니다.
- **계속 움직이는 것은 일시 정지할 수 있게 하세요.** 저절로 시작해 다른 내용 옆에서 5초 넘게 움직이는 것에는 [일시 정지할 방법이 있어야 합니다](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html). 작업이 계속되고 있다는 표시는 그동안 거기서 다른 일을 할 수 없을 때만 예외입니다.

**블러를 거쳐 바꾸세요.** 글이나 묶음이 제자리에서 바뀔 때는 `refocus()`가 이전 내용을 흐리게 하고 새 내용을 또렷하게 합니다. 그대로인 것은 움직이거나 숫자가 이어서 바뀝니다. 글자만 흐리게 하고, 글자를 담은 카드나 버튼은 흐리게 하지 마세요. 바탕이 페이드되면 뒤에 있는 것이 비칩니다. 규칙과 다른 쓰임은 [형태와 깊이](shape-and-depth.md#blur)에 있습니다.

**글자가 바뀌는 동안 자리를 유지하세요.** [예측할 수 있는 위치](https://developer.apple.com/design/human-interface-guidelines/design-principles)에 두어 뜻만 바뀌게 하세요. 나머지는 이 지침에서 정한 규칙입니다.

- **자리를 미리 잡아 두세요.** 이전 글과 새 글은 둘 가운데 긴 쪽에 맞춘 한 자리를 함께 씁니다. 버튼은 작업하는 동안 너비를 유지합니다. 실패한 이유는 [버튼이나 해당 항목 가까이에](controls.md#feedback) 나타납니다. [첫 실행](onboarding.md#when-a-step-fails)처럼 단계 전체가 실패했을 때만 제목 자리에 들어갑니다.
- **넓은 것일수록 바뀔 때 덜 줄어듭니다.** 아이콘 하나는 뚜렷하게, 짧은 단어는 조금 줄어들고, 한 줄 전체는 전혀 줄어들지 않습니다. 줄이면 양쪽 끝이 이동하기 때문입니다.
- **볼 수 있었던 변화에만 움직임을 넣으세요.** 화면이 열릴 때부터 있는 것은 처음부터 그 자리에 있습니다. [방문의 첫 화면](#decide-whether-to-move-it)만 등장합니다.
- **가운데에 한 줄만 있던 곳에 둘째 줄이 들어오면,** 첫 줄은 같은 움직임으로 함께 올라가고 두 줄이 가운데에 놓입니다.

<!-- figure: same-or-different -->

### 글이 차례로 또렷해지게 하기

짧은 글을 읽으려고 열면 첫 단어부터 마지막 단어까지 차례로 또렷해지게 하세요. 이 효과는 [줄마다, 글자마다](https://developer.apple.com/videos/play/wwdc2024/10151/) 적용할 수도 있습니다. 단어마다 적용하는 방식은 스크롤할 때 나타나는 글에 [널리 쓰입니다](https://motion.dev/docs/text-animation). 블러가 있어서 이미 있던 것에서 글이 서서히 드러나는 것처럼 보입니다.

- **순서는 읽는 순서를 따릅니다.** 어디서부터 읽을지 보여 줍니다. 여기서는 이동하는 것이 없어 눈으로 좇을 것도 없으므로, 앞에서 말한 실험은 이 시차를 반대하는 근거가 되지 않습니다.
- **움직임은 눈보다 앞서갑니다.** 마지막 단어가 아직 나타나는 동안 첫 단어는 이미 또렷합니다. 성인은 영문을 [1분에 약 240단어](https://gwern.net/doc/psychology/linguistics/2019-brysbaert.pdf), 곧 한 단어를 0.25초에 소리 내지 않고 읽습니다. 단어 사이의 시차는 이보다 훨씬 짧아야 합니다. 글이 길면 시차를 줄여 전체 시간이 늘어나지 않게 합니다.
- **사라지는 글은 한꺼번에,** 더 빠르게 사라집니다. 이전 글을 더는 읽을 수 없을 때 새 글이 시작합니다.
- **블러는 글자 크기에 맞춥니다.** 글자 크기의 절반쯤이면 단어를 읽을 수 없지만 자리는 보입니다. 더 크면 뿌연 얼룩이 될 뿐입니다.
- **드물게 쓰세요.** 소개 글, 인사말, 첫 화면에 어울립니다. [자주 하는 일](https://developer.apple.com/design/human-interface-guidelines/motion)에는 모션을 더하지 않아야 하므로 행, 값, 설정, 누르기의 반응에는 쓰지 마세요.
- **나머지는 모두 제자리에 있습니다.** 이런 글이 동시에 둘이면 첫 단어가 어디인지 알 수 없습니다. 첫 화면에서는 제목이 나타나는 동안 아래의 묶음들이 차례로 또렷해집니다.

**짧은 한 줄은 새 줄이 이전 줄의 결과일 때만 다른 줄로 바꾸세요.** 확인을 마친 번호가 맞는 번호였다는 소식으로 바뀌는 경우입니다. 변화는 읽는 순서대로 줄을 따라갑니다. 각 부분이 흐려지고, 새 글자로 바뀌고, 또렷해지는 동안 나머지는 계속 읽을 수 있습니다. 두 글이 한자리에 겹쳐도 되는 때는 둘 다 흐려져 있을 때뿐입니다. 레이블처럼 결과가 아닌 새 글은 [이전 글을 통째로 바꿉니다](#several-movements-at-once). 그러지 않으면 이 표현이 뜻을 잃습니다. 웹 파일에서는 `refocus.letters(element, text)`를 씁니다. 이 지침에서 정한 규칙입니다.

웹에서는 두 내용을 `.layers`에 넣고 `giveWay(from, to)`를, 돌아올 때는 `giveWay(from, to, true)`를 호출하세요. 혼자 나타나는 글에는 `read(element)`를 쓰세요. 큰 블러를 한꺼번에 여럿 쓰면 [브라우저에 부담이 크므로](https://motion.dev/docs/text-animation) 문단 몇 개까지만 쓰세요. SwiftUI에서는 [`TextRenderer`](https://developer.apple.com/documentation/swiftui/textrenderer)가 글의 부분마다 다른 블러를 넣어 그립니다. 단어가 차례로 또렷해지는 효과를 다룬 연구는 찾지 못했습니다. 그래서 순서, 시간, 블러의 크기는 [소개 글 사례](cases/about.md)를 바탕으로 이 지침에서 정한 규칙입니다.

### 한 번 재생되는 장면의 속도 정하기

연결에 성공하는 순간처럼 저절로 이어지는 장면이 있습니다. **이동을 느리게 하지 말고 멈춤을 넣어 속도를 늦추세요.** 제자리로 날아가는 것은 계속 빨라야 합니다. 시간은 움직임과 움직임 사이에 둡니다.

- **멈춤은 읽는 데 걸리는 시간만큼 둡니다.** 차트의 단계 사이에는 [변화를 따라갈 만큼만 멈추고 더 길게는 멈추지 말라](https://homes.cs.washington.edu/~jheer/files/2007-AnimatedTrans-InfoVis.pdf)고 연구자들은 권합니다. 짧은 영문 한 줄이라면 [한 단어에 0.25초](https://gwern.net/doc/psychology/linguistics/2019-brysbaert.pdf)로 시작하고, 줄을 찾는 시간을 조금 더하세요. 이 값은 평균이므로 더 오래 걸리는 사람도 많습니다. 언어마다 소리 내어 읽어 보고 가장 오래 걸리는 언어에 맞추세요.
- **일이 일찍 끝나도 다 읽을 때까지 기다리세요.** 아직 읽고 있을 때 다른 기기의 응답이 오면 그 줄을 다 읽게 두세요. 뒤에서 하는 작업은 계속합니다.
- **나중에 필요한 내용을 이런 멈춤 동안에만 보여 주지 마세요.** 눌러야 넘어가는 곳에는 멈춤을 두지 마세요.

시간을 계산하는 방법은 이 지침에서 정한 규칙입니다.

## 화면 사이의 전환

전환은 두 가지 질문에 답합니다. 어디로 왔고, 어떻게 돌아가나요? 먼저 [새 화면이 놓일 곳](#what-holds-the-screens)을 정하고, [두 화면에 모두 있는 것](https://carbondesignsystem.com/elements/motion/choreography/)을 찾으세요. 모두 있는 것은 이어지고 나머지는 바뀝니다.

- **하나를 이어 가세요.** 사진, 카드, 제목처럼 두 화면에 모두 있는 것이 [변화를 이어 줍니다](https://carbondesignsystem.com/elements/motion/choreography/). 두 화면의 관계가 뚜렷하지 않으면 [페이드로 바꾸세요](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md). 첫 실행에서 어떻게 쓰는지는 [온보딩](onboarding.md#carry-it-from-step-to-step)에 있습니다.
- **면은 이어 가고 내용은 바꾸세요.** 카드나 버튼이 커져 화면이 될 때 [면은 그대로 이어지고](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md), 이전 내용은 페이드로 사라지고 새 내용은 페이드로 나타납니다.
- **자리가 바뀌지 않는 것은 가만히 두세요.** 컨트롤은 [예측할 수 있는 자리](https://developer.apple.com/design/human-interface-guidelines/design-principles)에 두세요. 밀려 나갔다가 곧바로 다시 밀려 들어오는 머리글은 [어색해 보이므로](https://developer.chrome.com/docs/web-platform/view-transitions/same-document) [머리글은 나머지와 따로 움직이세요](https://developer.chrome.com/docs/web-platform/view-transitions/same-document).
- **전환을 기다리지 마세요.** [언제든 다음 전환을 받을](https://developer.apple.com/videos/play/wwdc2024/10145/) 준비를 하세요. 움직임이 끝날 때까지 누르기나 작업을 붙잡아 두지 마세요.
- **무거운 작업은 움직이지 않는 화면 뒤에서 하세요.** 큰 화면을 만들거나 카메라를 켜면 모든 움직임이 잠깐 멈출 수 있습니다. 이전 화면의 마지막 줄을 그대로 두고, 그 뒤에서 새 화면을 만든 다음에 그 줄을 내보내세요. 그렇다고 시간을 더 들이지는 마세요. 실시간 영상은 페이지의 색 속으로 사라지게 한 뒤에 끄세요. 저절로 재생되는 장면에서 프레임이 늦게 나오면 앞으로 건너뛰지 말고 마지막으로 보인 모습에서 이어 가세요. 이 지침에서 정한 규칙입니다.

### 화면을 담는 곳

같은 제품이 브라우저 탭, 창, 휴대폰에서 모두 쓰일 수 있습니다. 저마다 무엇을 담고 뒤로 가기가 어떻게 작동하는지는 [구조](structure.md)에서 설명합니다. 전환을 고를 때는 다음을 먼저 확인하세요.

| | 새 화면 | 그래서 |
| --- | --- | --- |
| 웹 페이지 | 탭 안에서 이전 페이지를 [대신합니다](https://html.spec.whatwg.org/multipage/document-sequences.html) | [방문 기록](https://developer.mozilla.org/en-US/docs/Web/API/History_API/Working_with_the_History_API)에 남겨, 브라우저의 뒤로 가기가 [이전 페이지로 여겼던 곳](https://baymard.com/blog/back-button-expectations)으로 이어지게 합니다. 페이지처럼 보이는 레이어는 [뒤로 가기로도 닫혀야 합니다](https://baymard.com/blog/back-button-expectations) |
| 데스크톱 앱 | [창의 한 부분이나 별도의 창](https://developer.apple.com/design/human-interface-guidelines/windows)로 다른 화면 옆에 놓입니다 | 선택에 따라 달라지는 부분만 바꿉니다. 목록은 그대로 있고 [선택한 행의 표시도 남습니다](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables). 이미 그 항목을 보여 주는 창이 있으면 [앞으로 가져옵니다](https://developer.apple.com/documentation/swiftui/openwindowaction) |
| 휴대폰 앱 | [스택 위에](https://developer.apple.com/documentation/swiftui/navigationstack) 쌓입니다 | 한 단계 들어가면 화면이 하나 쌓이고, 한 단계 돌아가면 하나가 빠집니다. 시트는 스택의 단계가 아닙니다. [짧은 작업 하나](https://developer.apple.com/design/human-interface-guidelines/sheets)에 쓰고, 나가는 방법을 따로 둡니다 |

### 전환 고르기

표는 무엇이 보여야 하는지를 정리한 것입니다. 누가 움직일지를 먼저 정하세요. 시스템에 컴포넌트가 있으면 [시스템이 모두 처리하고](#let-the-system-move-it), `코드`로 표시한 이름은 쓰지 않습니다. 이 이름은 웹과, 시스템에 컴포넌트가 없는 부분에 씁니다.

| 어디서 → 어디로 | 이어지는 것 | 바뀌는 것 | 출처 |
| --- | --- | --- | --- |
| iPhone과 iPad에서 앱 아이콘 → 첫 화면 | 바탕과 [심벌](onboarding.md#start-at-the-icon)처럼 실행 화면과 첫 화면에 [모두 있는 것](onboarding.md#start-at-the-icon). 아이콘은 시스템이 움직입니다 | 첫날에는 심벌이 제자리로 간 뒤 글자가 나타납니다. 그 뒤로는 쓰던 상태가 처음부터 그대로 있습니다 | [실행](https://developer.apple.com/design/human-interface-guidelines/launching) |
| 큰 사진이나 카드 → 상세 화면 | 사진, `move`로. iOS에서는 시스템의 확대 전환 | 글과 바, `fade`로 | [Zoom transition](https://developer.apple.com/videos/play/wwdc2024/10145/), [container transform](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md) |
| 글로 된 행 → 상세 화면 | 휴대폰에서는 시스템의 푸시. 웹에서는 `follow()`: 행의 이름이 `move`로 제목이 됩니다 | 나머지 전부 | [`NavigationStack`](https://developer.apple.com/documentation/swiftui/navigationstack) |
| 행 → 목록 옆의 상세 내용 | 목록. 선택 표시는 바로 바뀝니다 | 항목, `refocus()`로 | [목록과 표](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables) |
| 버튼 → 패널 같은 작은 면. 시스템 메뉴는 스스로 열립니다 | 버튼에서 `enter`로 커져 나오는 면 | 글자, `fade`로 | [Container transform](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md) |
| 버튼 → 짧은 독립 작업 | 없음. 시트가 가장자리에서 올라옵니다 | 내용 | [시트](https://developer.apple.com/design/human-interface-guidelines/sheets) |
| 버튼 → 긴 작업 | 없음. 별도의 화면, Mac에서는 창 | 내용 | [시트](https://developer.apple.com/design/human-interface-guidelines/sheets) |
| 단계 → 다음 단계 | 틀, 주요 버튼, 단계를 이어 주는 것, `move`로 | 질문, `refocus()`로 | 웹 파일. [단계를 옆으로 미는 것](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md)도 한 방법입니다 |
| 마지막 단계 → 제품 | 단계를 이어 주던 것, `move`로 제자리에 | 단계, `fade`로 | [Shared elements](https://carbondesignsystem.com/elements/motion/choreography/) |
| 탭 → 다른 탭 | 탭 바. 선택 표시는 시스템이 움직이고, 웹에서는 `choose()`로 움직입니다 | 화면: [흐려지고, 탭 바를 따라 조금 움직이고, 다시 또렷해집니다](#from-one-tab-to-another) | 이 지침 |
| 검색 버튼 → 검색 | 버튼, [커져서 검색란이 됩니다](https://developer.apple.com/design/human-interface-guidelines/search-fields) | 아래의 내용 | 검색란 |
| 불러오는 중 → 내용 | 이미 아는 것 | 자리 표시자, [내용이 오는 대로 하나씩](https://developer.apple.com/design/human-interface-guidelines/loading) | 불러오기 |
| 동작 → 완료 | 버튼, 또는 그 버튼으로 바꾼 것 | 상태, [바로 그 자리에서](https://developer.apple.com/design/human-interface-guidelines/feedback) | 피드백 |

다음은 틀리기 쉬운 경우입니다.

| 상황 | 결정 | 이유 |
| --- | --- | --- |
| 사진을 열고, 다음 사진으로 쓸어 넘긴 뒤 닫음 | 지금 보고 있는 사진의 자리로 돌아갑니다 | 닫을 때 상세 화면이 [그 사진](https://developer.apple.com/videos/play/wwdc2024/10145/)을 출발한 곳으로 지정합니다 |
| 결제한 뒤 뒤로 감 | 양식이 아니라 결제가 끝났음을 보여 줍니다 | [양식이 보이면 다시 결제할 수 있습니다](https://design-system.service.gov.uk/patterns/question-pages/) |
| 누른 뒤에도 작업이 이어짐 | 화면을 떠날 수 있게 하고 백그라운드에서 끝냅니다 | 시작한 작업은 [화면을 떠나도 계속될 것으로](https://developer.apple.com/design/human-interface-guidelines/multitasking) 기대합니다 |
| 이전에 받은 내용이 있는데 연결에 실패함 | 이전 내용을 그대로 두고 눈에 띄지 않는 레이블을 붙입니다 | [경고](https://developer.apple.com/design/human-interface-guidelines/alerts)는 방해만 됩니다 |

<!-- figure: transition-surface -->

### 그림과 컨트롤 사이

그림이 인터페이스의 일부로 바뀔 수 있습니다. [첫 실행](onboarding.md#compose-the-scene)에서는 이 방법으로 제품 안까지 이끕니다.

- **둘 사이에 공통점이 있어야 합니다.** 아무 관계 없는 것으로 바뀌면 움직임이 [없는 관계를 있는 것처럼 보이게 합니다](https://homes.cs.washington.edu/~jheer/files/2007-AnimatedTrans-InfoVis.pdf). 페이지는 행에 있는 작은 페이지가 될 수 있습니다. [코드를 스캔해 연결하기](cases/scan.md)처럼 코드에 담긴 숫자가 코드의 네모에서 만들어질 수도 있습니다. 둘이 같은 것이 아니면 웹 파일은 첫 번째 것의 자리에서 `refocus()`를 씁니다.
- **둘 가운데 하나만 보입니다.** 그림이 이동하는 동안 도착할 자리의 컨트롤은 보이지 않지만 이미 누를 수 있습니다. 그림이 도착하면 컨트롤이 나타납니다. 뒤쪽 그림에도 같은 것이 있으면 그쪽이 먼저 사라집니다. 이 지침에서 정한 규칙입니다.
- **모서리도 함께 바꾸세요.** 모양은 [크기와 함께](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md) 같은 움직임으로 바뀝니다.
- **움직임이 끝나기 전에도 작동합니다.** 진짜 컨트롤이 처음부터 아래에 있으므로 그림이 날아가는 동안에도 [누를 수 있습니다](https://developer.apple.com/design/human-interface-guidelines/motion).
- **심벌이 나뉘어 화면의 각 부분이 될 수 있습니다.** 화면에 필요한 만큼의 단순한 조각이 심벌에 이미 있고, 한 번만 재생되는 장면일 때만 쓰세요. 각 조각과 그 도착점은 방향, 길이, 너비, 휘어진 정도를 가진 막대처럼 하나의 도형으로 그리세요. 그러면 도중에 다른 도형으로 바꾸는 것이 없습니다. 조각은 저마다 가리키는 방향으로 출발해 곡선 하나를 그리며 날아갑니다. [예측할 수 있는](https://homes.cs.washington.edu/~jheer/files/2007-AnimatedTrans-InfoVis.pdf) 경로가 눈으로 좇기 쉽기 때문입니다. 도착점은 실제 레이아웃에서 읽으세요. 그러지 않으면 글자를 키웠을 때 어긋납니다. 심벌을 억지로 맞춰야 한다면 [통째로 움직이세요](onboarding.md#start-at-the-icon). 이 지침에서 정한 규칙입니다.
- **고른 것만 움직이는 방법을 고려하세요.** 그림이 여럿 있었다면 나머지는 제자리에서 페이드되어도 됩니다. 실시간 현황의 [목록도 마찬가지입니다](https://developer.apple.com/design/human-interface-guidelines/live-activities).

### 두 기기에 걸친 움직임

한 단계에 [두 기기가 함께 참여하면](onboarding.md#when-two-devices-take-part) 한쪽은 건네고 다른 쪽은 받게 하세요. 이 지침에서 정한 규칙입니다.

- **차례로 움직입니다.** 첫 번째 기기에서 떠날 때 두 번째 기기가 시작하면 어디를 볼지 알 수 있습니다. 도착한 것은 이전 것이 있던 자리에 놓입니다.
- **시계가 아니라 이벤트에 맞춥니다.** 기기마다 상대 기기의 메시지를 기다립니다. 메시지를 받은 뒤 잠깐 늦추면 첫 번째 움직임이 자리를 비울 수 있습니다.
- **화면 하나만 보아도 이해할 수 있어야 합니다.** 다른 기기는 늦거나 보이지 않을 수 있습니다.

### 되돌아가기

- **어떤 방법을 쓰든 같은 곳으로 돌아갑니다.** [버튼, 쓸어 넘기기](https://developer.apple.com/videos/play/wwdc2018/803/), [Esc 키](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) 모두 같습니다.
- **들어온 것은 [온 길로](https://developer.apple.com/videos/play/wwdc2018/803/) 나갑니다.** 시트는 올라온 가장자리로 내려가고, 사진은 제자리로 돌아갑니다.
- **지금 자리에서 방향을 바꿉니다.** iOS에서는 확대 전환으로 열리는 도중에 돌아가면 [그 자리에서 시작합니다](https://developer.apple.com/videos/play/wwdc2024/10145/). 직접 만든 전환도 [똑같이 하세요](https://developer.apple.com/videos/play/wwdc2018/803/). 누르기를 막지 마세요.
- **쓰던 상태를 유지합니다.** 스크롤 위치, 선택, 입력한 내용이 남아 있어야 합니다. [다시 시작한 뒤에도](https://developer.apple.com/design/human-interface-guidelines/launching) 마찬가지입니다. 양식에서 한 단계 돌아가면 [입력했던 답](https://design-system.service.gov.uk/patterns/question-pages/)이 보입니다. 저장하지 않은 내용이 사라진다면 [시트를 닫기 전에 물어보세요](https://developer.apple.com/design/human-interface-guidelines/sheets).
- **초점도 돌아갑니다.** 레이어가 닫히면 키보드 초점은 [레이어를 연 컨트롤](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)로 돌아갑니다.

### 탭 사이의 전환

**한 탭에서 다음 탭으로 녹아들듯 바뀝니다. 이전 화면은 흐려지며 페이드로 사라지고, 새 화면은 또렷해지고, 둘 다 탭 바를 따라 조금 움직입니다.** 이 지침을 따르는 모든 앱이 함께 쓰는 탭 전환이며, 이 지침에서 정한 규칙입니다. 이 전환은 세 가지를 한꺼번에 알립니다.

- **블러와 페이드는 다른 곳이라는 것을 알립니다.** 같은 곳의 다음 페이지가 아니라는 뜻입니다. 관계가 뚜렷하지 않은 영역은 나란히 밀려 지나가지 않고 [페이드됩니다](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md).
- **작은 이동은 어느 쪽에 있는지 알립니다.** 나란히 놓인 것은 [같은 축을 따라 움직입니다](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md). 새 화면은 그 탭이 있는 쪽에서 들어오고, 이전 화면은 반대쪽으로 비켜납니다. 탭 바가 창 옆쪽에 있으면 둘 다 위나 아래로 움직입니다. 오른쪽에서 왼쪽으로 쓰는 언어에서는 탭 바와 함께 방향이 뒤집힙니다.
- **짧은 시간은 기다릴 필요가 없다는 것을 알립니다.** 탭은 자주 바꾸므로 [기다리게 하면 안 됩니다](https://developer.apple.com/design/human-interface-guidelines/motion).

| 부분 | 값 | 확인하는 방법 |
| --- | --- | --- |
| 시간 | 변화 전체에 0.2초, 끝에서 느려집니다 | 탭 세 개를 빠르게 누릅니다. 고개를 들면 마지막 화면이 이미 있습니다 |
| 이동 | 휴대폰 화면 옆의 바깥 여백 정도, 20포인트 | 어느 쪽인지는 알 수 있지만 무언가 밀려 가는 것처럼 보이지는 않습니다. 책장을 넘기는 것처럼 보이면 너무 멉니다 |
| 블러 | 가장 강할 때 10포인트 | 중간 지점에서 어느 화면의 글자도 읽을 수 없어 두 글이 겹쳐 보이지 않습니다 |

- **탭 바는 이 전환에 포함되지 않습니다.** 탭 바의 위나 옆에 있는 내용만 바뀝니다. 두 화면의 바탕이 같으므로 바탕은 깜박이지 않습니다.
- **변화는 바로 끝나고 화면에 보이는 모습만 뒤따릅니다.** 새 화면은 첫 순간부터 터치를 받습니다. 다시 누르면 순서를 기다리지 않고 지금 보이는 모습에서 다음 변화를 시작합니다.
- **탭마다 [쓰던 상태는 그대로 유지됩니다](structure.md#in-a-mobile-app).** 이동하는 것은 화면의 모습일 뿐, 레이아웃이나 스크롤 위치가 아닙니다.
- **동작 줄이기를 켜면** 두 화면이 블러와 이동 없이 페이드로만 바뀝니다.
- **앱의 탭에만 씁니다.** 탭 안에서 항목을 열 때는 여전히 시스템의 푸시를 씁니다.

**SwiftUI에서는** 어떤 애니메이션을 넣어도 `TabView`가 화면을 바로 바꿉니다. iOS 27에서 시험해 보니, 탭 컨트롤러에 전환을 넣으면 전환이 끝날 때까지 모든 터치가 막혔습니다. 그러니 `TabView`는 스스로 바뀌게 두고, 같은 순간에 이전 화면의 이미지를 새 화면 위에 올린 다음 사라지게 하세요. 이 이미지는 터치를 받지 않고 화면 읽기 프로그램에도 드러나지 않아야 합니다. **웹에서는** `refocus.place(page, change, was, now)`가 처리합니다. 바뀌는 영역, 그 안에서 바꿀 것, 선택돼 있던 탭, 지금 선택된 탭을 차례로 넘기세요.

### 플랫폼별 방법

**iOS와 iPadOS.** 시스템의 탭 바, 푸시, 시트, 검색, 확대 전환을 쓰고 [원래 있는 움직임](#let-the-system-move-it)을 그대로 두세요. 탭 바 위의 화면에만 [따로 전환](#from-one-tab-to-another)을 넣습니다. 시스템의 움직임은 도중에 잡거나 쓸어서 돌아갈 수 있습니다. 확대 전환을 쓰려면 출발하는 뷰에 `.matchedTransitionSource(id:in:)`를, 도착하는 뷰에 [`.navigationTransition(.zoom(sourceID:in:))`](https://developer.apple.com/documentation/swiftui/navigationtransition/zoom(sourceid:in:))을 넣으세요. 확대 전환은 [큰 셀](https://developer.apple.com/videos/play/wwdc2024/10145/)에 어울립니다.

**iPadOS.** [화면 전체를 채우는 전환](https://developer.apple.com/design/human-interface-guidelines/designing-for-ipados)과 모달 레이어는 되도록 피하세요.

**macOS.** 시스템의 확대 전환을 [쓸 수 없습니다](https://developer.apple.com/documentation/swiftui/navigationtransition/zoom(sourceid:in:)). 상세 내용을 목록 옆에 보여 주면 화면을 바꿀 필요가 없습니다.

**SwiftUI, 한 화면 안에서.** [`matchedGeometryEffect`](https://developer.apple.com/documentation/swiftui/view/matchedgeometryeffect(id:in:properties:anchor:issource:))는 두 뷰를 이어 주며, 기준이 되는 뷰가 정확히 하나 있어야 합니다. 위치와 크기를 공유할 뿐, 뷰를 그리는 방식은 공유하지 않습니다. 내용이 바뀔 때는 `refocus()`에 해당하는 `.blurReplace`를 쓰세요.

**Android.** 뒤로 가기 제스처는 손을 떼기 전에 [어디로 가는지 보여 줍니다](https://developer.android.com/guide/navigation/custom-back/predictive-back-gesture). 직접 만든 화면에서도 이 미리보기를 유지하세요.

**visionOS.** 바라보는 것에 따라 일부가 바뀔 때는 변화를 따라갈 수 있도록 [주요 뷰를 적어도 하나는 그대로](https://developer.apple.com/design/human-interface-guidelines/eyes) 두세요.

**웹.** 웹 파일에 해당하는 함수가 있으면 쓰세요. `follow()`, `refocus()`, `refocus.place()`, `room()`, `choose()`, `drag(sheet)`가 있습니다. 좁은 창에서 `follow()`는 행의 이름을 항목의 제목으로 옮기고, 돌아올 때 다시 행으로 옮깁니다. 항목의 나머지는 제목과 함께 움직이므로 제목이 그 위를 지나가지 않으며, 도중에 누르면 방향을 바꿉니다. `refocus.stay()`는 중간까지 진행된 변화를 되돌립니다. `room()`은 행을 열고 닫으며, 방향을 바꿔도 속도를 유지합니다. 모두 한 페이지 안의 변화에 씁니다. 페이지 사이에서는 [본문만 바뀝니다](#decide-whether-to-move-it). 이동하는 사진에는 `document.startViewTransition()`을 더할 수 있습니다. 없으면 화면이 움직임 없이 바뀔 뿐입니다. 이 함수에는 [한계](https://www.w3.org/TR/css-view-transitions-1/)가 있으므로 어울리는 곳에만 쓰세요.

- 방향을 바꿀 수 없습니다. 두 번째 전환을 시작하면 첫 번째는 곧바로 끝으로 건너뜁니다. 그래서 끌거나 빠르게 되풀이하는 것에는 맞지 않습니다.
- 새 화면을 준비하는 동안 페이지가 멈춥니다. 시작하기 전에 [데이터를 불러오세요](https://developer.chrome.com/docs/web-platform/view-transitions/same-document).
- 한 이름은 한 번에 한 요소에만 쓸 수 있습니다. 모든 사진이 아니라 누른 사진에만 이름을 붙이세요.
- 동작 줄이기를 켜도 멈추지 않습니다. [직접 끄세요](https://developer.chrome.com/docs/web-platform/view-transitions/same-document).
- 어떤 브라우저는 쓸어서 뒤로 갈 때 이미 애니메이션을 넣습니다. 이때는 [직접 만든 전환을 건너뛰세요](https://developer.chrome.com/docs/web-platform/view-transitions/same-document). 그러지 않으면 전환이 두 번 보입니다.

## 동작 줄이기

움직임 때문에 어지럽거나 속이 불편해지는 사람이 있습니다. WCAG는 가장 엄격한 수준인 AAA에서, 꼭 필요한 경우가 아니라면 [누르면 시작되는 모션을 끌 수 있게](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) 하도록 요구합니다. 시스템에서 동작 줄이기가 켜져 있으면 `fade`로, 또는 곧바로 같은 결과에 이르게 하세요. [바꿀 것](https://developer.apple.com/design/human-interface-guidelines/accessibility)은 다음과 같습니다.

- 확대와 축소, 크기 변화, 튕김, 이동을 빼고 페이드로 바꾸세요. 웹 파일에서 누르기는 이때도 채움을 바꿉니다.
- 블러로 흐려지거나 또렷해지는 애니메이션을 쓰지 마세요. [차례로 또렷해질](#let-a-text-come-into-focus) 글은 한꺼번에 페이드로 나타납니다.
- 손가락으로 끄는 것은 그대로 손가락을 따라갑니다. 웹 파일에서는 손을 떼면 페이드되거나 바로 제자리에 놓입니다.
- 숫자는 새 값을 바로 보여 주고, 스피너는 천천히 나타났다 사라지는 페이드로 바뀝니다. 웹 파일은 둘 다 지킵니다.

## 플랫폼별 고려 사항

**iOS와 iPadOS.** [시트를 끌어 내리고](https://developer.apple.com/design/human-interface-guidelines/sheets) [쓸어서 뒤로 갈](https://developer.apple.com/design/human-interface-guidelines/designing-for-ios) 수 있기를 기대합니다. 시스템의 시트와 내비게이션은 이렇게 작동합니다.

**macOS.** Liquid Glass는 트랙패드로 조작하면 손가락으로 조작할 때보다 [덜 움직입니다](https://developer.apple.com/design/human-interface-guidelines/motion). 단축키를 쓰는 사람도 [애니메이션을 기다리게 하지 마세요](https://developer.apple.com/design/human-interface-guidelines/motion).

**visionOS.** [시야의 가장자리](https://developer.apple.com/design/human-interface-guidelines/motion)에서는 움직임을 피하고, 가만히 있는 기준을 두고, 느리게 오래 흔들리는 움직임을 피하세요. 위치가 바뀌는 것을 알릴 필요가 없으면 페이드로 사라졌다가 새 자리에 나타나게 하세요.

**watchOS.** 레이아웃과 모습의 변화는 저절로 [부드럽게 시작하고 끝납니다](https://developer.apple.com/design/human-interface-guidelines/motion). 이 효과는 끌 수 없습니다.

**SwiftUI.** [`.spring(response:dampingFraction:)`](https://developer.apple.com/documentation/swiftui/animation/spring(response:dampingfraction:blendduration:))을 쓰세요. 같은 값에 스프링이 이어지면 속도가 유지됩니다. 끌기가 끝나면 [`.interpolatingSpring(_:initialVelocity:)`](https://developer.apple.com/documentation/swiftui/animation/interpolatingspring(_:initialvelocity:))으로 속도를 넘기세요. 직접 만든 움직임에서는 `accessibilityReduceMotion`을 확인하세요.

**웹.** `transition: translate var(--design-motion-move)`는 미리 기록해 둔 스프링의 움직임을 재생합니다. 도중에 끊기면 위치는 유지하지만 속도는 잃습니다. 그러니 누르기, 선택 표시, 메뉴에 쓰세요. 끌거나 던지는 것에는 `moves.js`의 `spring()`이 필요합니다. 휴대폰에서는 `drag(sheet)`로 시트를 끌어 내릴 수 있게 합니다. [제스처만으로 할 수 있는 일이 있어서는 안 되므로](https://developer.apple.com/design/human-interface-guidelines/gestures) 닫기 버튼은 남겨 둡니다. iPhone의 Safari는 페이지가 터치 이벤트를 받고 있을 때만 `:active`를 보여 줍니다. `moves.js`가 이 일을 하고 [누르기의 배율](#how-far-it-goes-in)도 구하므로, 직접 만든 움직임이 없는 페이지에서도 불러오세요. 변수는 동작 줄이기에 따라 바뀝니다. 스크립트에서는 `prefers-reduced-motion`을 직접 확인해야 합니다.

## 사양

{{table motion}}

응답은 지속 시간이 아닙니다. 감쇠가 1인 스프링은 응답 시간이 한 번 지나면 거리의 98% 넘게 움직이지만, 완전히 멈추는 것은 그 뒤입니다.

| 값 | 크기 | 웹에서 |
| --- | --- | --- |
| 눌린 컨트롤 | [크기에 따라 정합니다](#how-far-it-goes-in) | `moves.js`가 `--sized`를 설정합니다. 그 전에는 `--design-scale-press`({{scale.press}})나 `--design-scale-press-wide`({{scale.press-wide}})를 씁니다 |
| 두 내용 사이의 블러 | {{blur.change}} | `--design-blur-change` |

웹 파일에서 쓰는 값입니다. 사람이 느끼는 시간으로 따지면 [권장 범위](https://www.nngroup.com/articles/animation-duration/)인 100~500ms 안에 있습니다. 면이 크면 [더 오래 걸려도](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md) 되지만, 웹 파일은 변화의 종류마다 값을 하나씩만 둡니다.

## 확인하기

전후 화면의 이미지가 아니라 [녹화 영상과 그 프레임](#watch-it-move)을 보고 답하세요.

1. 움직임을 하나씩 빼 보세요. [놓치는 것](#decide-whether-to-move-it)이 있나요? 없으면 빼세요. 빼고 나서 뚝 바뀌면 달라지는 것만 블러를 거쳐 바꾸세요.
2. 처음 온 사람처럼 새 탭에서 사이트를 열어 보세요. [첫 화면이 읽는 순서대로 등장하나요](#decide-whether-to-move-it), 아니면 한꺼번에 툭 나타나나요? 아래 항목보다 늦게 나오는 제목이 있나요?
3. 첫 페이지를 새로 불러온 뒤 페이지 열 개를 연달아 열어 보세요. 라이트와 다크에서 모두 [처음 보이는 순간부터](#decide-whether-to-move-it) 제자리에 있나요? 페이지가 부드럽게 바뀌고, 중간에 빈 화면이 없나요?
4. 이 변화에 쓸 움직임이 시스템에 있나요? 있다면 아무것도 더하지 않은 [시스템의 움직임](#let-the-system-move-it)이 보이나요? 빈 화면에 넣은 같은 컴포넌트와 비교하세요.
5. 누를 수 있는 것을 하나씩 누르고 있다가, 이번에는 짧게 탭해 보세요. 스크롤되는 목록 안에서도 해 보세요. 라이트와 다크에서 [두 번 모두 눌려 들어가고](#answer-the-press), [100ms 안에](https://www.nngroup.com/articles/response-times-3-important-limits/) 반응하나요? 누르고 있는 동안 눌린 채로 있고, 손가락을 밖으로 빼면 동작하지 않고 올라오나요?
6. [움직임이 없어도](https://developer.apple.com/design/human-interface-guidelines/motion) 결과를 알 수 있나요?
7. 빠르게 두 번 누르고, 열리는 도중에 닫아 보세요. [있던 자리에서 이어지고](https://developer.apple.com/videos/play/wwdc2018/803/) 올바른 상태로 끝나나요?
8. 끌 수 있다면 [손의 속도 그대로 이어지나요](https://developer.apple.com/videos/play/wwdc2023/10158/)?
9. [동작 줄이기](#reduced-motion)를 켜도 이동 없이 모든 결과가 그대로 있나요?
10. [들어온 길로 나가나요](https://developer.apple.com/videos/play/wwdc2018/803/)?
11. 두 화면 사이의 중간 지점에서, 양쪽에 모두 있는 것이 [이어지나요](https://carbondesignsystem.com/elements/motion/choreography/)?
12. 움직이는 도중에 돌아가 보세요. [그 자리에서 방향을 바꿔](https://developer.apple.com/videos/play/wwdc2024/10145/) 같은 곳으로 돌아가고, 스크롤 위치와 선택, 입력한 글이 그대로 있나요?
13. 느리게 불러온 다음 실패하게 해 보세요. [바로 보이는 것](https://developer.apple.com/design/human-interface-guidelines/loading)과 계속할 방법이 있나요?
14. 저절로 이어지는 장면이라면 천천히 읽는 사람도 모든 언어에서 [줄마다 끝까지 읽을](#pace-a-scene-that-plays-once) 수 있나요?

## 관련 문서

- [컨트롤](controls.md): 상태마다 쓰는 표시, 삭제와 실행 취소
- [형태와 깊이](shape-and-depth.md): 시트 뒤나 바 아래의 블러
- [접근성](accessibility.md): 다른 설정과 소리 내어 읽는 내용
- [온보딩](onboarding.md): 첫 실행에서 쓰는 같은 움직임
- [구조](structure.md): 페이지, 창, 화면이 담는 것
- [화면 설계](planning.md): 상태와 되돌아가는 방법
- Apple: [모션](https://developer.apple.com/design/human-interface-guidelines/motion), [제스처](https://developer.apple.com/design/human-interface-guidelines/gestures), [접근성](https://developer.apple.com/design/human-interface-guidelines/accessibility), [Animate with springs](https://developer.apple.com/videos/play/wwdc2023/10158/), [Designing Fluid Interfaces](https://developer.apple.com/videos/play/wwdc2018/803/)
