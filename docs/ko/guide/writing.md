# 글쓰기

화면의 글은 무엇이 있는지, 누르면 어떤 일이 일어나는지 알려 주고, 문제가 생겼을 때 도움을 줍니다.

사람들은 [화면을 훑어보며](https://www.nngroup.com/articles/how-users-read-on-the-web/) 단어 몇 개만 골라 읽습니다. 그래서 글쓰기는 대부분 알맞은 말을 적게 고르는 일입니다. [공통 규칙](https://developer.apple.com/design/human-interface-guidelines/writing)은 모든 언어에 적용되고, [국문](#korean)에는 따로 지킬 규칙이 더 있습니다. 둘이 다르면 공통 규칙이 우선하며, 그 이유를 본문에 적었습니다.

## 모범 사례

**사람과 상황에서 시작하세요.** 이 글을 읽을 때 [무엇을 하고 있는지](https://developer.apple.com/design/human-interface-guidelines/writing#Getting-started), 다음에 무엇을 알고 싶어 하는지 생각해 보세요. 그 답을 쓰되 가장 중요한 내용을 맨 앞에 둡니다.

**설명을 더하기 전에 이름부터 고치세요.** 설정에는 [되도록 실용적인 이름](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices)을 붙이고, 이름만으로 부족할 때만 설명을 답니다.

**같은 말은 한 번만 하세요.** 제목을 되풀이하는 줄은 [내용이 없는 문장](https://toss.tech/article/8-writing-principles-of-toss)입니다. 찾아내는 방법은 [한 번만 말하기](#say-it-once)에 있습니다.

**같은 것은 늘 같은 이름으로 부르세요.** [쓰는 용어를 목록으로 정리](https://developer.apple.com/design/human-interface-guidelines/writing#Getting-started)하고 그대로 지킵니다. 목록 이름이 **여행**이면 버튼은 **여정 추가**가 아니라 **새 여행**입니다. 다른 기기에서 눌러야 하는 것이 있으면 그 기기에 적힌 이름을 똑같이 옮겨 씁니다. 코드에서 쓰는 이름이 아니라 [사람들이 아는 말](https://www.nngroup.com/articles/ten-usability-heuristics/)을 씁니다.

**이름은 구로, 설명은 문장으로 쓰세요.** 제목을 비롯한 이름은 구로 쓰고, 설명은 완전한 문장으로 씁니다. 이 지침에서 정한 규칙입니다. [경고](https://developer.apple.com/design/human-interface-guidelines/alerts#Content)에서처럼 이름 끝에는 문장 부호를 찍지 않고, 문장 끝에는 마침표를 찍습니다. 한글 맞춤법에서도 [제목에는 마침표를 찍지 않습니다](https://korean.go.kr/kornorms/m/m_regltn.do).

**서로 다른 부분을 앞에 두세요.** 목록에서는 줄마다 [앞의 두 단어쯤](https://www.nngroup.com/articles/first-2-words-a-signal-for-scanning/)만 눈에 들어옵니다. `3월 청구서`와 `4월 청구서`는 바로 구별되지만 `청구서 (3월)`과 `청구서 (4월)`은 그렇지 않습니다.

**담백하게 쓰세요.** 사람들은 [홍보하는 말을 싫어합니다](https://www.nngroup.com/articles/how-users-read-on-the-web/). [농담은 어떤 사람에게는 헷갈리고 어떤 사람에게는 피곤합니다](https://developer.apple.com/design/human-interface-guidelines/inclusion#Welcoming-language). [속어](https://developer.apple.com/design/human-interface-guidelines/inclusion#Welcoming-language)는 피하고, 꼭 써야 하는 전문 용어는 뜻을 풀어 줍니다.

**읽는 사람에게 직접 말하세요.** 영문에서는 `the user`가 아니라 [`you`](https://developer.apple.com/design/human-interface-guidelines/inclusion#Welcoming-language)라고 씁니다. [`we`](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices)는 누구를 가리키는지 분명하지 않으므로 피합니다. 국문에서는 [읽는 사람을 가리키는 말을 대개 생략합니다](#write-it-as-people-say-it).

**덜어 낸 뒤 다시 읽으세요.** [단어마다 꼭 필요한지 확인하고](https://developer.apple.com/design/human-interface-guidelines/writing#Getting-started), 소리 내어 읽어 봅니다.

## 말투는 하나로, 어조는 상황에 맞게

말투는 누가 말하는지를 드러내며 [늘 같습니다](https://developer.apple.com/design/human-interface-guidelines/writing#Getting-started). 어조는 어떻게 말하는지를 뜻하며 [상황에 따라 달라집니다](https://developer.apple.com/design/human-interface-guidelines/writing#Getting-started). 제품의 말투는 [그 제품을 쓰는 사람](https://developer.apple.com/design/human-interface-guidelines/writing#Getting-started)을 보고 고르세요. 프로젝트에서 정한 말투가 없으면 차분하고 정확하고 짧게 씁니다. 이 기본값은 이 지침에서 정한 규칙입니다.

| 상황 | 사람들에게 필요한 것 | 쓰는 방법 | 예 |
| --- | --- | --- | --- |
| 작업하는 중 | 다음에 할 일을 찾는 것 | 이름 위주로 쓰고 문장은 거의 쓰지 않습니다 | `경유지 추가` |
| 목표를 이루었을 때 | 잘되었다는 확인 | [가볍게](https://developer.apple.com/design/human-interface-guidelines/writing#Getting-started), 무엇을 해냈는지 씁니다 | `오늘 10km를 걸었습니다.` |
| 하려던 일이 실패했을 때 | 계속할 방법 | [탓하지 않고 담백하게](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices) 씁니다 | `카드가 승인되지 않았습니다. 다른 카드로 결제해 보세요.` |
| 잃는 것이 생길 수 있을 때 | 얼마나 심각한지 아는 것 | [직접적이고 중립적으로](https://developer.apple.com/design/human-interface-guidelines/alerts#Content) 씁니다. 잃는 것을 부드럽게 돌려 말하지 않습니다 | `되돌릴 수 없습니다.` |
| 해 보기를 권할 때 | 부담 없이 거절할 수 있다는 느낌 | [재촉하거나 겁주지 않고 권합니다](https://toss.tech/article/8-writing-principles-of-toss) | `알림을 켜면 일정 변경을 바로 확인할 수 있어요.` |

## 한 번만 말하기

제목 아래가 비어 보인다는 이유로 같은 내용을 말만 바꿔 한 줄 더 적는 일이 많습니다. 그런 문장은 쓸 것이 아니라 [지워야 합니다](https://toss.tech/article/8-writing-principles-of-toss). 경고에도 [더할 내용이 있을 때만](https://developer.apple.com/design/human-interface-guidelines/alerts#Content) 본문을 넣습니다.

1. 제목 아래 줄을 가려 보세요. 여기서 꼭 알아야 할 내용이 사라지나요? 아니라면 그 줄을 지웁니다.
2. 그 아래 내용을 보세요. 행 세 개가 보이는데 3건이라고 적은 것처럼, 이미 드러난 내용을 되풀이하나요? 그렇다면 그 줄을 지웁니다.
3. 그 줄이 없을 때 제목이 모호하다면 제목을 고칩니다.
4. 이제 남은 것은 화면 어디에도 드러나지 않는 조건, 결과, 시간입니다. 이것을 한 문장으로 씁니다.

| 제목 | *아쉬운 예* 아래 줄 | *나은 예* |
| --- | --- | --- |
| `예약` | `예약 3건을 한눈에 확인하세요` | 줄을 두지 않습니다. 행 세 개가 이미 보입니다 |
| `예약 취소` | `여기에서 예약을 취소할 수 있어요.` | `금요일까지 무료로 취소할 수 있습니다.` |

빈자리는 글이 아니라 [레이아웃](layout.md)으로 풀 문제입니다. 화면에 어떤 제목이 필요한지는 [위계](hierarchy.md#let-each-title-do-a-job)에서 설명합니다.

<!-- figure: say-it-once -->

## 제품 소개하기

첫 화면의 제목, 스토어의 한 줄 소개, 저장소 설명은 하는 일이 같습니다. 처음 보는 사람에게 이것이 무엇인지 알려 줍니다. 제목은 끊지 않고 한 줄로 이어 씁니다. 모든 부분이 사실이라면 길어도 괜찮습니다. 구호를 쓰면 무엇인지 알려 주는 일이 다음 줄로 밀리고, 두 문장으로 쪼개면 설명서의 첫머리처럼 읽힙니다. 만든 사람이 아니라 제품을 이야기하세요. `제가`나 `저의`는 쓰지 않습니다. 제목 아래나 스토어의 설명에는 완전한 문장을 써도 됩니다. 이 지침에서 정한 규칙입니다.

1. **무엇이고 무엇을 하는지 쓰세요.** 문제나 만든 이유가 아니라 [이것부터 말합니다](https://www.ycombinator.com/blog/how-to-pitch-your-company/).
2. **칭찬이 들어갈 자리에 사실을 넣으세요.** [분명하고 구체적인 말](https://www.gutenberg.org/files/37134/37134-h/37134-h.htm)이 눈길을 붙잡습니다. 무엇이 들어 있는지, 그것으로 무엇을 하는지, 무엇을 뺐는지 씁니다.
3. **반대로 말해 보세요.** 자기 제품을 [그렇게 소개할 사람이 없다면](https://www.nngroup.com/articles/tagline-blues-whats-the-site-about/) 원래 문장도 아무 말을 하지 않은 것입니다. 어수선하고 부자연스러운 앱이라고 내세우는 사람은 없습니다.
4. **같은 인상은 한 번만 말하세요.** `깔끔한`과 `군더더기 없는`처럼 [뜻이 겹치는 말](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-titles/)은 사실이 들어갈 자리를 빼앗습니다.
5. **이름을 가려 보세요.** [다른 제품에도 맞는 문장이라면](https://www.nngroup.com/articles/tagline-blues-whats-the-site-about/) 2번으로 돌아갑니다.
6. **다른 사람에게 그 문장만 보내 보세요.** [무엇인지 설명해 달라고](https://www.ycombinator.com/blog/how-to-pitch-your-company/) 하고, 되묻는 부분을 고칩니다.

| *아쉬운 예* | 이유 | *나은 예* |
| --- | --- | --- |
| `매일의 요리를 더 쉽고 아름답게` | 어느 요리 앱에나 맞는 칭찬입니다 | `이번 주에 먹을 요리를 고르면 장보기 목록을 만들어 줍니다.` |
| `생각을 깨우는 스마트한 메모 앱` | 하는 일이 아니라 만든 뜻을 말합니다 | `메모를 Mac에 텍스트 파일로 저장하는 앱입니다.` |

실제로 쓰이는 영문 가운데 [`ripgrep recursively searches directories for a regex pattern while respecting your gitignore`](https://github.com/BurntSushi/ripgrep)과 [`Design your service using GOV.UK styles, components and patterns`](https://design-system.service.gov.uk/)가 좋은 예입니다. 칭찬하는 말이 하나도 없습니다.

언어마다 뜻이 같은 문장을 새로 쓰고, 번역하지 않습니다. 국문은 [문장의 짜임이 다릅니다](#introduce-it-in-korean).

## 이름과 설명

| 자리 | 형식 | 예 |
| --- | --- | --- |
| 제목 | 구 | `환불 사유` |
| 행, 입력란, 설정 | 구 | `배송지` |
| 버튼, 메뉴 항목 | 동사가 들어간 구 | `파일 3개 삭제` |
| 상태 | 구 | `결제 완료` |
| 안내 문구 | [구 또는 예시](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices) | `예: 홍길동` |
| 설명, 대화상자 본문 | 문장 | `다른 사람이 내 이름을 볼 수 있습니다.` |
| 오류, 빈 화면의 글 | 문장 | `이미 사용 중인 이름입니다.` |

- 이름은 명사나 명사형으로 끝냅니다. `전체 내역을 삭제할까요?`가 아니라 `전체 내역 삭제`로 씁니다. 이 지침에서 정한 규칙입니다.
- **상태, 묶음, 합계, 버튼에는 화면에서 흔히 쓰는 말을 쓰세요.** 대화하듯 풀어 쓰지 않습니다. `지금 가고 있어요`, `곧 와요`, `다 더하면`, `주소 적기`가 아니라 `이동 중`, `도착 예상`, `합계`, `주소 등록`입니다. 훑어보다가 바로 찾을 수 있는 말이기 때문입니다. 이 지침에서 정한 규칙입니다. [실제로 쓰는 말인지 찾아보세요](#replace-words-nobody-uses).
- 영문 이름은 [첫 단어와 고유 명사만 대문자로 시작합니다](https://www.carbondesignsystem.com/building-blocks/foundations/content). [같은 종류의 요소에는 같은 방식](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices)을 씁니다.

**설정에는 켰을 때 작동하는 기능의 이름을 붙이세요.** 이름 뒤에 [`켬`이나 `끔`](https://www.nngroup.com/articles/toggle-switch-guidelines/)을 붙여 읽어 보고, 말이 되지 않으면 이름을 바꿉니다. `읽음 확인 숨기기`가 아니라 `읽음 확인`으로 씁니다. 설명에는 [켜져 있는 동안 일어나는 일](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices)을 씁니다.

**글에서 설정을 언급하면 그 설정으로 연결하세요.** 찾아가는 길을 설명하는 것보다 [바로 이동하는 버튼](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices)이 낫습니다.

**입력란의 이름은 늘 보이게 두세요.** 안내 문구는 [입력을 시작하면 사라집니다](https://developer.apple.com/design/human-interface-guidelines/text-fields#Best-practices). 그래서 입력란 안에는 예시나 형식을 보여 주고 이름은 바깥에 둡니다. 안에 `홈페이지를 입력하세요`만 적지 말고, 바깥에 `홈페이지`, 안에 `example.com`을 적습니다.

## 버튼

버튼이 하는 일을 [동사로](https://developer.apple.com/design/human-interface-guidelines/buttons#Content) 쓰세요. 국문에서는 `가져오기`, `파일 보내기`처럼 동사를 명사형으로 바꿔 맨 뒤에 둡니다. `취소`, `추가`, `완료`처럼 그 자체로 동작을 뜻하는 한자어 명사에는 [`하기`를 붙이지 않습니다](https://www.krds.go.kr/html/site/component/component_05_02.html).

| 상황 | 쓰는 말 | 예 |
| --- | --- | --- |
| 위의 제목이 이미 대상을 알려 줄 때 | 동사 | **새 연락처** 시트의 **저장** |
| [무엇에 적용되는지 분명하지 않을](https://primer.style/product/ui-patterns/saving/) 때 | 동사와 대상 | **템플릿으로 저장** |
| 결제나 손실로 이어질 때 | 동사와 [일어날 일](https://www.nngroup.com/articles/confirmation-dialog/) | **42,000원 결제**, **파일 3개 삭제** |
| 먼저 채워야 할 것이 있을 때 | [해야 할 일](controls.md#when-the-button-cannot-work-yet) | **시간 선택** |

- **[확인, 예, 아니요](https://developer.apple.com/design/human-interface-guidelines/alerts#Buttons)만으로 동작의 이름을 대신하지 마세요.** `확인`은 결정할 것이 없을 때만 맞습니다.
- **버튼은 묻지 않습니다.** 사용성 테스트에서 일부 고령자는 `어떤 서류가 필요한가요?`라는 글을 [자신에게 묻는 말](https://toss.tech/article/senior-usability-research)로 받아들였습니다. `필요한 서류 보기`로 쓰세요.
- **다음 단계로 넘어가는 버튼에는 모두 같은 말을 쓰세요.** 이를테면 [**계속**](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices)으로 통일하고, 모든 단계를 마칠 때는 `완료`처럼 다른 말을 씁니다.
- **그만두고 나가는 버튼은 [취소](https://developer.apple.com/design/human-interface-guidelines/alerts#Buttons)로 쓰세요.** 안전하게 나가는 길을 어디서나 같은 말로 알아볼 수 있습니다. `취소`가 [하던 일을 중단한다는 뜻으로 들릴 수 있어도](https://developers-apps-in-toss.toss.im/design/consumer-ux-guide.md) 마찬가지입니다. 이 지침은 예외를 하나 둡니다. 동작 자체가 취소일 때는 `예약 취소`와 `예약 유지`처럼 [각각의 결과를 이름으로](https://www.nngroup.com/articles/confirmation-dialog/) 씁니다.
- **링크에는 [이동할 곳의 이름](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices)을 쓰세요.** `여기`가 아니라 `환불 규정`입니다.

## 삭제 전에 묻는 말

언제 물어야 하는지는 [컨트롤](controls.md#deleting-and-undoing)에서 설명합니다.

- **제목:** [무엇에 관한 일인지](https://developer.apple.com/design/human-interface-guidelines/alerts#Content) 구로 씁니다. `전체 내역 삭제`
- **본문:** [무엇이 얼마나 사라지는지](https://www.nngroup.com/articles/confirmation-dialog/) 쓰고, 되돌릴 수 없으면 그렇다고 알립니다. `지출 내역 128건이 삭제됩니다. 되돌릴 수 없습니다.` 예약처럼 간단히 다시 할 수 있는 일에는 이런 주의가 필요 없습니다. [버튼이 하는 일](https://developer.apple.com/design/human-interface-guidelines/alerts#Content)은 설명하지 않습니다.
- **버튼:** 그만두는 버튼과 [제목에 쓴 동사](https://developer.apple.com/design/human-interface-guidelines/alerts#Buttons)를 둡니다. `취소`, `삭제`

*아쉬운 예:* [`Are you sure?`](https://www.nngroup.com/articles/confirmation-dialog/)라고 묻고 버튼으로 **Yes**와 **No**를 둡니다.

<!-- figure: delete-question -->

## 제품이 쓰지 않은 글

제품이 묻는 말에 웹사이트나 AI, 모르는 사람이 쓴 글을 옮겨 넣을 때는 `어시스턴트가 “지금 예약” 버튼을 누르려고 합니다.`처럼 따옴표로 묶으세요. 그 안에 있던 따옴표는 지우고, 평소에 보이지 않는 문자는 보이게 표시합니다. 그러지 않으면 누군가가 제품이 하는 말처럼 읽히는 글을 써넣을 수 있고, 사람들은 엉뚱한 일에 동의하게 됩니다. 제품의 질문을 먼저 쓰고, 다른 쪽이 댄 이유는 그 뒤에 둡니다. 한 줄을 따로 차지하는 값은 누구의 것인지 위에서 밝혔다면 따옴표가 필요 없습니다. 이 지침에서 정한 규칙입니다.

## 빈 화면

빈 화면에는 [왜 비어 있고 무엇을 할 수 있는지](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states) 쓰세요.

| 비어 있는 이유 | 알릴 내용 | 제공할 것 |
| --- | --- | --- |
| 아직 추가한 것이 없음 | [여기에 무엇이 나타나고 어떻게 시작하는지](https://www.nngroup.com/articles/empty-state-interface-design/) | [첫 항목을 추가하는 버튼](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices) |
| 검색이나 필터에 맞는 결과가 없음 | [맞는 결과가 없다는 것](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states)과 검색한 말. 문장은 [검색](search.md#when-nothing-matches)에 있습니다 | 검색어나 필터 바꾸기 |
| 할 일을 모두 끝냄 | [다 끝났다는 것](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states) | 다음에 할 일이 있으면 그 일 |
| 아직 불러오는 중이거나 불러오지 못함 | [그 사실 그대로](https://www.nngroup.com/articles/empty-state-interface-design/). 내용이 없다고 쓰지 않습니다 | 다시 시도 |
| 보여 줄 대상이 연결되지 않음 | [상태](#numbers-times-and-states)의 이름과 해야 할 일 | [연결하는 버튼](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices) |
| 볼 권한이 없음 | [접근 권한이 없다는 것](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states) | 권한을 요청하는 방법 |

문장 위에 짧은 이름을 둘 수 있고, 버튼은 이 글과 함께 둡니다. SwiftUI의 [콘텐츠가 없을 때 쓰는 뷰](https://developer.apple.com/documentation/swiftui/contentunavailableview)도 `메일 없음` 같은 이름 다음에 문장이 오는 구조입니다. 문장에는 이름에 없는 내용을 씁니다. `저장한 장소 없음` 다음에 `지도에서 별을 누르면 저장돼요.`가 오는 식입니다. 이 글은 곧 사라지므로 [중요한 내용은 넣지 마세요](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices).

<!-- figure: empty-causes -->

## 오류

오류 메시지에는 [무슨 일이 일어났고 어떻게 해결하는지](https://design-system.service.gov.uk/components/error-message/) 쓰세요. 메시지를 쓰기 전에 [오류가 나지 않도록 단계를 바꿀 수 있는지](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices)부터 봅니다. 많은 사람이 같은 오류를 만난다면 글이 아니라 단계를 고칩니다.

| 원인 | 쓸 내용 | 예 |
| --- | --- | --- |
| 입력란이 비어 있음 | [입력할 내용](https://design-system.service.gov.uk/components/error-message/) | `이름을 입력하세요.` |
| 규칙에 맞지 않음 | [기준까지 밝힌 규칙](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices) | `비밀번호는 12자 이상이어야 합니다.` |
| 다른 것과 겹침 | 겹친다는 사실과 [해결 방법](https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html) | `이미 사용 중인 이름입니다. 다른 이름을 입력하세요.` |
| 하려던 일을 하지 못함 | [하지 못한 일과 다음 할 일](https://design-system.service.gov.uk/components/file-upload/) | `사진을 올리지 못했습니다. 다시 시도하세요.` |
| 원인을 모름 | [아는 사실만](https://learn.microsoft.com/en-us/windows/win32/uxguide/mess-error#design-concepts) | `페이지를 열지 못했습니다. 다시 시도하세요.` |

- **[어느 입력란인지 밝히세요](https://design-system.service.gov.uk/components/error-message/).** 메시지만 따로 들어도 뜻이 통해야 합니다.
- **[탓하지 마세요](https://design-system.service.gov.uk/components/error-message/).** `잘못된`, `유효하지 않은`, `금지된`, `빠뜨리셨습니다` 같은 말은 피합니다. [`앗`](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices) 같은 감탄사도 뺍니다.
- **사과는 드물게 하세요.** 입력란에서 `죄송합니다`는 [문제를 푸는 데 도움이 되지 않습니다](https://design-system.service.gov.uk/components/error-message/). 데이터가 사라지는 것처럼 [피해가 크거나](https://learn.microsoft.com/en-us/windows/win32/uxguide/mess-error) [서비스 전체가 멈췄을 때](https://design-system.service.gov.uk/patterns/problem-with-the-service-pages/) 어울립니다. 그때도 한 번만 사과하고, 이어서 할 수 있는 일을 알려 주세요.
- **안 되는 것을 먼저 말하고, 되는 것을 이어서 말하세요.** 친절한 말로 한계를 숨기거나 [심각한 정도를 가리지](https://developer.apple.com/design/human-interface-guidelines/alerts#Content) 않습니다. `이 파일은 열 수 없습니다. PDF로 변환하면 열 수 있습니다.`
- **원인을 추측하지 마세요.** 원인을 모르면 틀릴 수도 있는 이유를 대기보다 [모른다고 말하는 편이 낫습니다](https://learn.microsoft.com/en-us/windows/win32/uxguide/mess-error#design-concepts). 확인된 사실과 직접 확인해 볼 수 있는 것을 쓰세요. `컴퓨터가 응답하지 않습니다. 전원이 켜져 있는지 확인하세요.`
- **[메시지에 오류 코드를 넣지 마세요](https://www.nngroup.com/articles/error-message-guidelines/).** 고객 지원에 필요할 때만 [복사할 수 있는](https://developer.apple.com/design/human-interface-guidelines/labels#Best-practices) 글자로 보여 줍니다.

## 알림

사람들은 다른 일을 하다가 알림을 흘끗 봅니다. [다른 사람이 볼 수도 있습니다](https://developer.apple.com/design/human-interface-guidelines/notifications#Best-practices).

- **제목:** [무엇에 관한 알림인지](https://developer.apple.com/design/human-interface-guidelines/notifications#Content) 마침표 없이 짧게 씁니다. 앱 이름과 아이콘은 시스템이 이미 보여 주므로 [넣지 않습니다](https://developer.apple.com/design/human-interface-guidelines/notifications#Content).
- **본문:** 앱을 열지 않아도 알 수 있도록 사실 자체를 [완전한 문장](https://developer.apple.com/design/human-interface-guidelines/notifications#Content)으로 씁니다.
- **빼야 할 것:** [사적인 내용](https://developer.apple.com/design/human-interface-guidelines/notifications#Best-practices)과 [앱에서 할 일을 설명하는 말](https://developer.apple.com/design/human-interface-guidelines/notifications#Best-practices)입니다. 이런 설명은 알림이 사라지면 잊어버립니다.
- **[실제보다 급한 일처럼](https://developer.apple.com/design/human-interface-guidelines/managing-notifications#Best-practices) 쓰지 마세요.** 사람들이 알림을 모두 꺼 버릴 수 있습니다.

*아쉬운 예:* `중요 알림!` / `지금 앱을 열어 배송 메뉴에서 확인하세요!` *나은 예:* `배송 완료` / `상품을 문 앞에 배송했습니다.`

## 온보딩과 권한

어떤 단계가 필요하고 언제 물어야 하는지는 [온보딩](onboarding.md)에서 설명합니다. 글은 위의 규칙을 따르고, 다음을 더 지키세요.

- **제목에는 인사말이 아니라 그 단계의 주제를 쓰세요.** `환영합니다! 시작해 볼까요?`가 아니라 `공유 공간 이름`입니다. 단계에 무엇을 넣는지는 [단계 하나 만들기](onboarding.md#build-one-step)에 있습니다.
- **도움말에는 [할 일](https://developer.apple.com/design/human-interface-guidelines/offering-help#Creating-tips)을 한두 문장으로 쓰세요.** `메모를 옆으로 밀면 고정할 수 있어요.` 광고는 넣지 않습니다.
- **권한을 요청할 때는 [앱이 그 권한으로 무엇을 하는지](https://developer.apple.com/design/human-interface-guidelines/privacy#Requesting-permission) 쓰세요.** 능동형의 짧은 문장 하나로 쓰고 마침표를 찍습니다.

| *아쉬운 예* | 이유 | *나은 예* |
| --- | --- | --- |
| `더 나은 경험을 위해 카메라 권한이 필요합니다.` | 무슨 일이 일어나는지도, 왜 필요한지도 알 수 없습니다 | `통화 상대에게 카메라 영상을 보냅니다.` |
| `카메라를 허용해 주세요.` | 이유 없이 시키기만 합니다 | 위와 같음 |

시스템이 권한을 묻기 전에 보여 주는 화면에는 **계속** 버튼 하나만 두고, [**허용**이라고는 쓰지 않습니다](https://developer.apple.com/design/human-interface-guidelines/privacy#Pre-alert-screens-windows-or-views).

## 숫자, 시간, 상태

- **[몇 월인지 글자로 밝히세요](https://learn.microsoft.com/en-us/style-guide/numbers).** `6/12`는 나라에 따라 6월이기도 하고 12월이기도 합니다.
- **아직 정해지지 않은 값은 [그 자리에 그렇다고 쓰세요](https://analysisfunction.civilservice.gov.uk/policy-store/releasing-statistics-in-spreadsheets/).** `날짜 미정`
- **하나의 상태에는 어디서나 같은 말을 쓰세요.** 앱에 상태를 늘 보여 주는 줄이 있고 메시지에서도 그 상태를 설명한다면 둘 다 [같은 말](https://www.nngroup.com/articles/ten-usability-heuristics/)을 쓰고, 메시지에는 할 일을 덧붙입니다.
- **상태로도 동작으로도 읽히는 말이라면 [동작을 끝까지 쓰세요](https://developer.apple.com/design/human-interface-guidelines/menus#Toggled-items).** `공개`는 둘 다로 읽히지만 **공개로 전환**은 동작으로만 읽힙니다.
- **[사용자 자신의 것](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices)에는 `내`를 붙일 일이 드뭅니다.** `즐겨찾기`라고만 써도 충분합니다.
- **실행 취소 메뉴에는 [무엇을 되돌리는지](https://developer.apple.com/design/human-interface-guidelines/undo-and-redo#Best-practices) 쓰세요.** `이름 변경 실행 취소`

국문 표기는 [국문의 숫자, 날짜, 금액](#numbers-dates-and-money-in-korean)에 있습니다.

## 국문

이름은 국문에서도 [위의 표](#names-and-explanations)처럼 구로 씁니다. 이 절에서는 문장을 다루며, [지어낸 말을 찾는 방법](#replace-words-nobody-uses)은 이름에도 적용됩니다.

### 말끝은 한 번만 정하기

국문 문장의 말끝은 브랜드가 보여 주려는 성격에 맞춰 다음 둘 중 하나로 정하세요.

| 방식 | 느낌 | 주의할 점 | 근거 |
| --- | --- | --- | --- |
| **말끝 두 가지, 기본값:** 안내, 결과, 오류, 제한, 경고처럼 믿고 따라야 하는 내용은 `-습니다`, 제안이나 도움말처럼 해도 되고 안 해도 되는 내용은 `-어요` | 믿음직하면서도 친근합니다 | 한 화면에 두 말끝이 섞일 수 있습니다. 한 문단에서는 하나로 맞추되, 요청하는 문장은 뒤에 이어 써도 됩니다 | 비슷한 방식으로 쓰는 [KB](https://kbthink.com/main/customerservice/kbcommunication.html) |
| **말끝 하나:** 오류까지 모두 `-어요` | 가깝고 편안합니다 | 심각한 경고가 가볍게 들릴 수 있으므로 제목과 버튼에서 무엇을 잃는지 밝혀야 합니다 | [토스](https://developers-apps-in-toss.toss.im/design/consumer-ux-guide.md) |

- **결제 실패처럼 가장 말하기 어려운 문장을 두 방식으로 소리 내어 읽어 보세요.** 어느 쪽이 이 브랜드답게 들리나요? 그 순간에 사람들이 믿을 만한 말은 어느 쪽인가요?
- **브랜드에서 답을 찾을 수 없으면 기본값을 쓰세요.** 이 지침의 예문도 기본값을 따릅니다.
- **정한 방식은 프로젝트의 디자인 문서에 적어 두고** [그대로 지키세요](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices).
- **`-음`이나 `-함`으로 줄인 문장은 두 방식 어디에도 맞지 않습니다.** `예약을 취소함`은 업무 메모처럼 들립니다. 방식에 맞춰 `예약을 취소했습니다.`나 `예약을 취소했어요.`로 쓰세요. 문장 없이 상태만 쓸 때는 `취소됨`처럼 명사형으로 씁니다. 이 지침에서 정한 규칙입니다.
- **요청하는 문장은 두 방식 모두 `-세요`로 끝내세요.** 법률 문서가 아니라면 [`-하십시오`보다 자연스럽습니다](https://aka.ms/korean-styleguide).

| | 말끝 두 가지 | 말끝 하나 |
| --- | --- | --- |
| 오류 | `카드가 승인되지 않았습니다. 다른 카드로 결제해 보세요.` | `카드가 승인되지 않았어요. 다른 카드로 결제해 보세요.` |
| 경고 | `되돌릴 수 없습니다.` | `되돌릴 수 없어요.` |
| 도움말 | `별을 누르면 저장돼요.` | 같음 |

두 방식과 기본값은 이 지침에서 정한 규칙입니다.

### 평소에 말하는 대로 쓰기

| 확인할 것 | *아쉬운 예* | *나은 예* | 근거 |
| --- | --- | --- | --- |
| 높임말은 필요한 곳에만 씁니다 | `파일을 5개까지 올리실 수 있으십니다.` | `파일을 5개까지 올릴 수 있습니다.` | [당근](https://seed-design.io/foundations/writing) |
| 없어도 뜻이 분명하면 읽는 사람을 가리키는 말을 뺍니다 | `당신의 사진을 선택하세요.` | `사진을 선택하세요.` | [Microsoft](https://aka.ms/korean-styleguide) |
| 행동하는 쪽이 있으면 능동형으로 씁니다 | `파일이 삭제되었습니다.` | `파일을 삭제했습니다.` | [Apple](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices), [토스](https://developers-apps-in-toss.toss.im/design/consumer-ux-guide.md) |
| 피동을 겹쳐 쓰지 않습니다 | `나에게만 보여지는 메모입니다.` | `나에게만 보이는 메모입니다.` | [당근](https://seed-design.io/foundations/writing) |
| `-에 대해서`, `-에 의해서`, `-에 있어서` 같은 번역 투를 쓰지 않습니다 | `관리자에 의해 변경된 설정입니다.` | `관리자가 변경한 설정입니다.` | [국립국어원](https://korean.go.kr/common/download.do?c_file_name=901b4032-ae19-4457-87b7-e0f61c04378e.pdf&file_path=etcData&o_file_name=guide.pdf) |
| 명사를 셋 이상 늘어놓지 않습니다 | `예약 취소 수수료 발생 안내` | `지금 취소하면 수수료가 부과됩니다.` | [국립국어원](https://korean.go.kr/common/download.do?c_file_name=901b4032-ae19-4457-87b7-e0f61c04378e.pdf&file_path=etcData&o_file_name=guide.pdf) |
| 시스템이 처리한 일이 아니라 사람이 한 일을 씁니다 | `신청 처리가 완료되었습니다.` | `신청했습니다.` | [당근](https://seed-design.io/foundations/writing) |

- **행동하는 쪽이 없으면 피동형이 맞습니다.** [기간이 끝날 때](https://developers-apps-in-toss.toss.im/design/consumer-ux-guide.md)나 피동형이 더 분명할 때가 그렇습니다. `이용권이 내일 만료됩니다.` 규칙보다 [좋은 문장이 먼저입니다](https://seed-design.io/foundations/writing).
- **`-시-`를 뺐을 때 무례하게 들리면 문장을 다시 짜세요.** [알고 싶은 것을 주어로](https://developers-apps-in-toss.toss.im/design/consumer-ux-guide.md) 삼습니다. `어디로 가시겠어요?`가 아니라 `도착지가 어디예요?`입니다. 입력란의 제목이라면 `도착지`로 충분합니다.

### 아무도 쓰지 않는 말 바꾸기

위의 규칙을 모두 지켜도 어색한 글이 있습니다. 영문으로 생각하고 썼거나, 흔히 쓰는 말을 굳이 쉬운 말로 풀어 썼기 때문입니다. 이름과 문장을 모두 다음 순서로 확인하세요. 이 순서는 이 지침에서 정한 규칙입니다.

1. **글을 하나씩 따로 읽으세요.** 화면이나 영문 원문 없이 글만 목록으로 늘어놓고 봅니다. [두 가지로 읽히면](https://korean.go.kr/common/download.do?c_file_name=901b4032-ae19-4457-87b7-e0f61c04378e.pdf&file_path=etcData&o_file_name=guide.pdf) 정확한 말로 바꿉니다. `첫 화면`은 앱을 열면 나오는 곳일 수도 있고, 기본으로 보여 주는 `기본 보기`일 수도 있습니다.
2. **이름을 하나하나 찾아보세요.** 같은 동작이나 상태를 플랫폼의 국문 화면에서 먼저 찾고, 다음으로 같은 종류의 국내 제품에서 찾아 [거기서 쓰는 말](https://www.nngroup.com/articles/ten-usability-heuristics/)을 씁니다. 고유어든 한자어든 외래어든 상관없습니다. `날짜 고르기`가 아니라 `날짜 선택`, `일정 컨펌`이 아니라 `일정 확정`입니다. 어디에서도 찾을 수 없다면 지어낸 말이기 쉽습니다. 찾아볼 방법이 없었다면 그렇다고 밝힙니다. 외래어는 `메세지`가 아니라 `메시지`처럼 표기법에 맞게 씁니다.
3. **문장마다 누가 하는 일인지 물어보세요.** 사람만 할 수 있는 일을 사물이 하고 있으면 [영문을 그대로 옮긴 문장](https://korean.go.kr/common/download.do?c_file_name=901b4032-ae19-4457-87b7-e0f61c04378e.pdf&file_path=etcData&o_file_name=guide.pdf)입니다. `이 목록은 지난 검색을 기억합니다.`는 `지난 검색어가 이 목록에 표시됩니다.`로 씁니다.
4. **문제가 있는 말만 바꾸세요.** 바꿀 때는 그 말이 나오는 곳을 모두 바꿉니다. 사람들이 이미 쓰는 말은 그대로 둡니다.

### 국문으로 소개하기

영문은 `a guide for …`처럼 무엇인지를 먼저 말하고 설명을 뒤에 붙입니다. 국문은 꾸미는 말이 모두 앞에 오고 무엇인지는 맨 뒤에 나옵니다. 영문 구를 그대로 옮기면 마지막 단어를 읽을 때까지 앞의 말을 모두 기억해야 합니다. `이게 뭐예요?`라는 물음에 말로 답한다고 생각하고, 그 대답을 적으세요.

| 확인할 것 | *아쉬운 예* | *나은 예* | 근거 |
| --- | --- | --- | --- |
| 명사 앞의 꾸밈은 한 겹만 둡니다. 꾸미는 말 안에 또 꾸미는 말을 넣지 않습니다 | `바쁜 직장인이 건강한 식단을 챙기기 위해 만든 간편한 식단 관리 앱` | `먹은 음식을 사진으로 남기면 하루 영양을 계산해 줍니다.` | [겹친 꾸밈은 읽기 어렵습니다](https://www.korean.go.kr/nkview/nklife/2012_1/22_0106.pdf) |
| 명사로 뭉친 말은 동사로 풉니다 | `효과적인 읽기의 방법` | `효과적으로 읽는 방법` | [국립국어원](https://www.korean.go.kr/nkview/nklife/2012_1/22_0108.pdf) |
| 설명은 길어지면 동사로 끝냅니다 | `가족이 함께 일정을 공유하고 관리할 수 있는 캘린더 서비스` | `가족의 일정을 한 달력에 모아 보여 줍니다.` | [명사로 자꾸 끝내면 글의 힘이 빠집니다](https://sgsg.hankyung.com/tag/20230829104512053) |
| 뜻이 분명하지 않은 꾸밈말은 뺍니다 | `스마트한 가계부` | `카드 문자를 읽어 지출을 적는 가계부` | [법제처](https://opinion.lawmaking.go.kr/file/static/pdf/CF1704) |

- **제목은 무엇인지 알려 주는 명사로 끝내세요.** `-입니다`를 붙이지 않습니다. 그 앞의 꾸밈은 하나로 두고, 동사는 `-고`로 이어 둘까지만 씁니다. `먹은 음식을 기록하고 영양을 계산하는 앱`이 그 예입니다. 실제로 쓰이는 문구로는 [`어느 플랫폼에서든 사용할 수 있는 system-ui 대체 글꼴`](https://github.com/orioncactus/pretendard)이 있습니다.
- **`-을 위한`과 `-기 위해`는 풀어 보세요.** 누가 무엇을 하나요? 동사로 썼을 때 더 분명하면 동사로 씁니다. `기록을 위한 앱`이 아니라 `기록하는 앱`입니다.
- **제목을 읽다가 숨이 차면 덜어 내세요.** 두 문장으로 나누는 것은 설명에서만 합니다. 첫 문장에는 무엇인지, 다음 문장에는 무엇이 다른지 씁니다.

실제로 쓰이는 국문 가운데 [`한글라이즈는 외래어를 한글로 변환하는 도구입니다.`](https://github.com/hangulize/hangulize)와 [`프로그래밍 문제를 풀고 온라인으로 채점받을 수 있는 곳입니다.`](https://www.acmicpc.net)를 소리 내어 읽어 보세요. 앞에서부터 차례로 풀리고, 읽다가 되돌아갈 곳이 없습니다.

이 세 규칙과 앞에서 설명한 말의 순서는 이 지침에서 정한 규칙입니다.

### 띄어쓰기와 조사

- **조사는 앞말에 [붙여 쓰고](https://korean.go.kr/kornorms/m/m_regltn.do), 의존 명사는 [띄어 쓰세요](https://korean.go.kr/kornorms/m/m_regltn.do).** `할 수 있어요`, `배송 중`, `3일 만에`처럼 씁니다. 상태도 `예약중`이 아니라 `예약 중`으로 띄어 써서 문장에 나오는 말과 같게 합니다. 이 지침에서 정한 규칙입니다.
- **두 가지 표기가 모두 허용되면 하나로 정하세요.** 숫자 뒤의 단위는 [붙여 쓸 수 있고](https://korean.go.kr/kornorms/m/m_regltn.do) 그편이 빨리 읽힙니다. `3개`, `20분`이 그 예입니다. 보조 용언은 `골라 보세요`처럼 [띄어 쓰는 것이 원칙입니다](https://korean.go.kr/kornorms/m/m_regltn.do).
- **바뀌는 이름에는 조사도 맞춰 바꾸세요.** `지우를`이지만 `민준을`입니다. 먼저 `받는 사람: 민준`처럼 조사가 필요 없는 자리에 이름을 둘 수 있는지 봅니다. 그럴 수 없으면 코드가 마지막 소리에 따라 조사를 고르게 합니다. `로`와 `으로`를 고를 때는 받침 `ㄹ`을 받침이 없는 것처럼 다룹니다. `서울로`지만 `부산으로`입니다. 로마자로 쓴 이름은 철자가 아니라 소리를 따릅니다. `iPhone으로`가 맞습니다. `을(를)`은 어떤 말이 올지 알 수 없을 때 쓰는 [마지막 방법](https://aka.ms/korean-styleguide)이고, 서류 양식처럼 읽힙니다. 이 순서는 이 지침에서 정한 규칙입니다.

### 국문의 숫자, 날짜, 금액

[시스템이 형식을 맞추게](https://developer.apple.com/design/human-interface-guidelines/inclusion#Languages) 하세요. 직접 써야 한다면 다음과 같이 씁니다.

| 종류 | 표기 | 근거 |
| --- | --- | --- |
| 개수 | 숫자로 씁니다. `사진 세 장`이 아니라 `사진 3장` | [당근](https://seed-design.io/foundations/writing) |
| 글자로 쓰는 날짜 | `12월 24일 목요일`, 시간이 함께 있으면 `12월 24일 (목) 오후 3:05` | [당근](https://seed-design.io/foundations/international-design) |
| 숫자로 쓰는 날짜 | `2026. 12. 24.` 마지막 마침표는 `일`을 대신하므로 빼지 않습니다 | [한글 맞춤법](https://korean.go.kr/kornorms/m/m_regltn.do) |
| 시간 | `오후 3:05` | [당근](https://seed-design.io/foundations/international-design) |
| 범위 | `3~5일` | [한글 맞춤법](https://korean.go.kr/kornorms/m/m_regltn.do) |
| 금액 | `12,000원`처럼 단위를 붙여 씁니다 | [한글 맞춤법](https://korean.go.kr/kornorms/m/m_regltn.do) |
| 큰 수 | `만`과 `억`으로 씁니다. `조회수 3만` | [당근](https://seed-design.io/foundations/international-design) |

## 제품이 스스로 하는 일

채팅으로 일을 맡기는 제품에서 아래의 글을 각각 어디에 두는지는 [대화](conversation.md#while-it-works)에서 설명합니다.

- [어디에 AI를 쓰는지 알리고](https://developer.apple.com/design/human-interface-guidelines/generative-ai#Transparency), AI를 사람으로 착각하게 하지 마세요.
- 일하는 동안에는 [무엇을 하고 있는지](https://developer.apple.com/design/human-interface-guidelines/generative-ai#Outputs) 쓰세요. `처리 중`이 아니라 `파일 12개 읽는 중`입니다.
- 결과 옆에는 [되돌리거나 고치거나 다시 하는 방법](https://developer.apple.com/design/human-interface-guidelines/generative-ai#Outputs)을 두세요.
- 결과가 얼마나 확실한지는 [읽고 바로 판단할 수 있는 말](https://developer.apple.com/design/human-interface-guidelines/machine-learning#Confidence)로 쓰세요. 백분율은 사람들이 통계를 기대하는 곳에서만 도움이 됩니다.
- 판단하는 데 도움이 된다면 [무엇을 바탕으로 제안했는지](https://developer.apple.com/design/human-interface-guidelines/machine-learning#Attribution) 밝히세요.
- 할 수 없는 일이라면 [다르게 요청하는 방법](https://developer.apple.com/design/human-interface-guidelines/generative-ai#Outputs)을 알려 주세요.

## 소리로 듣는 글

화면 읽기 프로그램이 읽을 이름을 붙이는 방법은 [접근성](accessibility.md#name-what-people-hear)에 있습니다. 글 자체는 다음을 지키세요.

- **어떤 글이든 혼자서 뜻이 통해야 합니다.** 링크나 버튼, 오류만 따로 듣는 사람도 있습니다. 그럴 때 `여기`나 `더 보기`로는 아무것도 알 수 없습니다.
- **`~`, `&`, `+` 같은 기호는 [잘못 읽힐 수 있습니다](https://aka.ms/korean-styleguide).** 범위가 중요하면 소리로 읽을 이름을 `3일에서 5일`처럼 말로 적으세요.
- **필요한 글이 [저절로 사라지지](https://developer.apple.com/design/human-interface-guidelines/accessibility#Cognitive) 않게 하세요.** 읽는 데 시간이 더 걸리는 사람도 있습니다.

## 번역

- **문장은 통째로 두세요.** 언어마다 어순이 다르므로 [조각을 이어 붙여 만들지](https://www.w3.org/International/articles/composite-messages/) 않습니다.
- **뜻을 옮긴 다음에는 원문을 잊으세요.** [직접 쓴 글처럼](https://aka.ms/korean-styleguide) 다시 쓰고 소리 내어 읽어 봅니다. 관용구와 농담은 [옮기기 어렵습니다](https://developer.apple.com/design/human-interface-guidelines/inclusion#Welcoming-language).
- **[복수형마다 알맞은 형태](https://cldr.unicode.org/index/cldr-spec/plural-rules)를 따로 쓰세요.** 복수형은 언어에 따라 하나에서 여섯 가지입니다. `1 file(s)`는 어느 언어에도 맞지 않습니다.
- **날짜, 시간, 금액은 [선택한 지역의 형식](https://developer.apple.com/design/human-interface-guidelines/inclusion#Languages)에 맞추세요.** 지역과 언어는 다를 수 있습니다.
- **글이 길어질 자리를 남기세요.** 짧은 영문 단어는 다른 유럽 언어로 옮기면 [두세 배까지 길어질 수 있습니다](https://www.w3.org/International/articles/article-text-size). 국문도 짧은 편이어서, 열 글자 이하의 글은 원래 길이의 [150~250%](https://seed-design.io/foundations/international-design)까지 자리를 잡아 둡니다.
- **[소리로 읽는 글](accessibility.md#name-what-people-hear)도 번역하세요.**

## 플랫폼별 고려 사항

- **Apple 플랫폼:** 영문 [메뉴](https://developer.apple.com/design/human-interface-guidelines/menus#Labels)와 [시스템 버튼](https://developer.apple.com/design/human-interface-guidelines/buttons#Content)은 주요 단어의 첫 글자를 모두 대문자로 씁니다. 입력을 더 받아야 끝나는 메뉴 항목은 [`…`로 끝납니다](https://developer.apple.com/design/human-interface-guidelines/menus#Labels). Mac에서 [다른 창을 여는](https://developer.apple.com/design/human-interface-guidelines/buttons#Push-buttons) 버튼도 같습니다. 모든 플랫폼에서 `보내는 중…`처럼 아직 진행 중인 상태도 `…`로 끝낼 수 있습니다. 이름에 문장 부호를 찍지 않는 규칙의 예외는 이것뿐입니다. 이 가운데 상태에 관한 예외는 이 지침에서 정한 규칙입니다.
- **터치와 마우스:** 동작을 말할 때는 [그 기기에서 쓰는 동작](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices)으로 쓰세요. 휴대폰에서 `클릭`이라고 쓰지 않습니다. [`선택`](https://developer.apple.com/design/human-interface-guidelines/alerts#Content)은 어디서나 맞습니다.
- **macOS:** [툴팁](https://developer.apple.com/design/human-interface-guidelines/offering-help#macOS-visionOS)은 `새 탭 열기`처럼 동작을 나타내는 말로 끝내고, 이름을 되풀이하지 않으며, 길어도 60~75자로 씁니다. 다른 문장과 달리 대개 [마침표를 찍지 않습니다](https://developer.apple.com/design/human-interface-guidelines/offering-help#macOS-visionOS).
- **웹:** 페이지 제목은 [페이지 이름으로 시작하고](https://www.w3.org/WAI/tips/writing/) 그 뒤에 사이트 이름을 붙이세요.

## 확인하기

다음 순서대로 하세요.

1. 제목 아래의 줄을 하나씩 가려 보세요. 사라지는 내용이 있나요?
2. 제목과 버튼만 읽어 보세요. 이 화면에서 무엇을 하는지 알 수 있나요?
3. 대화상자마다 버튼만 보고 답할 수 있나요?
4. 오류마다 무슨 일이 일어났고 다음에 무엇을 해야 하는지 나와 있나요? 아무 잘못도 하지 않은 사람의 마음으로 읽어 보세요.
5. 빈 목록, 결과가 없는 검색, 불러오기 실패에 서로 다른 말을 쓰나요?
6. 용어 목록의 말을 하나씩 검색해 보세요. 같은 대상은 어디서나 같은 이름으로, 같은 상태는 같은 말로 쓰나요?
7. 이름 끝에는 문장 부호가 없고, 문장 끝에는 마침표가 있나요?
8. 언어마다 모든 글을 소리 내어 읽어 보세요. 국문에서는 [이름을 하나하나 찾아보았나요](#replace-words-nobody-uses)? `-세요`로 끝나는 요청을 빼면 한 메시지의 말끝이 하나인가요? 받침이 있는 이름과 없는 이름을 모두 넣어 보세요.
9. 가장 긴 언어와 가장 큰 글자로 설정해 보세요. 잘리는 글이 있나요?
10. 화면 읽기 프로그램을 켜 보세요. 다른 언어로 남아 있거나 혼자서는 뜻이 통하지 않는 말이 있나요?
11. [제품을 소개하는](#introduce-the-product) 문장만 읽어 보세요. 이름을 가려도 처음 보는 사람이 무엇인지 알 수 있나요?

## 관련 문서

- [화면 설계](planning.md): 어떤 정보와 상태가 있는지
- [위계](hierarchy.md): 제목에 무엇을 쓰는지, 제목이 필요한지
- [타이포그래피](typography.md): 줄바꿈, 단위, 국문과 영문 함께 쓰기
- [컨트롤](controls.md): 메시지를 어디에 두고 언제 묻는지
- [온보딩](onboarding.md): 단계와 권한을 요청할 시점
- [접근성](accessibility.md): 소리로 읽는 이름
- Apple: [글쓰기](https://developer.apple.com/design/human-interface-guidelines/writing), [포용성](https://developer.apple.com/design/human-interface-guidelines/inclusion), [경고](https://developer.apple.com/design/human-interface-guidelines/alerts), [알림](https://developer.apple.com/design/human-interface-guidelines/notifications)
- 국문 자료: [토스의 여덟 가지 원칙](https://toss.tech/article/8-writing-principles-of-toss), [당근의 글쓰기](https://seed-design.io/foundations/writing), [LINE Voice](https://designsystem.line.me/about/line-voice-ko), [국립국어원 한글 맞춤법](https://korean.go.kr/kornorms/m/m_regltn.do)
- Microsoft: [한국어 스타일 가이드](https://aka.ms/korean-styleguide)
