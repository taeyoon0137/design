# 에이전트

프로젝트 폴더에서 두 스킬을 설치하세요. 압축을 풀기 전에 기존 설치를 확인하세요. 두 폴더는 같은 버전으로 유지하세요.

## 스킬 추가하기

Codex

```sh
mkdir -p .agents/skills &&
curl -fsSL https://github.com/taeyoon0137/design/releases/latest/download/skill.tar.gz |
  tar xz -C .agents/skills
```

Claude Code

```sh
mkdir -p .claude/skills &&
curl -fsSL https://github.com/taeyoon0137/design/releases/latest/download/skill.tar.gz |
  tar xz -C .claude/skills
```

화면이 없는 작업에서도 사용자에게 무엇이 필요한지 판단하려면 Codex에서 `$user-perspective`, Claude Code에서 `/user-perspective`를 쓰세요. 화면을 다루는 `design`에도 같은 [카드](../../skills/design/rules/user-perspective.md)가 있습니다. 한 번만 읽고 진행 중인 단계에 답을 반영하세요. 질문만 받았다면 빌드하거나 화면을 캡처하지 마세요.

## MCP나 명령줄에서 규칙 하나 찾기

프로젝트에서 정한 스킬을 그대로 쓰세요. 도구로 같은 내용을 읽으려면 파이썬 3.9 이상과 스킬과 같은 [릴리스](https://github.com/taeyoon0137/design/releases)의 `design.pyz`가 필요합니다. 저장소에서 `python3 scripts/build.py`를 실행하면 `dist/`에 둘 다 생깁니다. 파일을 계속 둘 폴더에 저장하고 그 폴더에서 쓸 에이전트에 맞는 명령을 한 번 실행하세요.

```sh
codex mcp add design -- python3 -I "$PWD/design.pyz" mcp
claude mcp add --scope user --transport stdio design -- python3 -I "$PWD/design.pyz" mcp
```

명령줄에서도 인터넷 연결 없이 같은 도구 네 개를 쓸 수 있습니다. 한국어나 영어로 할 일을 찾고 해당하는 카드를 하나씩 끝까지 읽으세요. 카드는 영어로 썼습니다. 국문판과 영문판의 각 장에는 이유와 예외, 출처 링크가 있습니다. 경로는 `read_reference index`, 작업 순서는 `read_reference skill`로 확인하세요. 화면을 살펴보기 전에는 `read_reference review`를 읽으세요.

```sh
python3 -I design.pyz find_rules 검색
python3 -I design.pyz read_card search
python3 -I design.pyz read_reference 'guide/search.md#the-moments-of-a-search'
python3 -I design.pyz find_tokens radius.sm
```

긴 절은 다음 쪽 번호가 나옵니다. 명령줄에서는 `--page 2`, MCP에서는 `page`에 번호를 넣어 마지막 쪽까지 읽으세요. SKILL.md와 `find_rules`에 나오는 지침 ID를 대조하세요. `--revision`이나 MCP의 `revision`에 ID를 넣으면 판본이 다를 때 조회를 거절합니다. 서로 다르면 프로젝트에 있는 파일을 쓰세요. 스킬과 실행 파일을 함께 갱신하고 서버를 다시 연결하세요.

조회 도구는 실행 파일에 담긴 글만 읽습니다. 프로젝트를 바꾸거나 그림을 열거나 앱을 빌드하거나 검사를 실행하지 않습니다. 그림을 보려면 지침 전체를, 도구 없이 카드를 읽으려면 스킬 폴더를 보관하세요.

## 화면 요청하기

누가 왜 이 화면을 여는지, 무엇을 먼저 확인하려는지 알려 주세요.

```text
$design 이번 달 결제 내역을 휴대폰 화면으로 만들어 주세요. 월급날 전에 다음 결제 항목과 날짜, 금액을 확인해요. 내역을 고치는 일은 드물어요.
```

검토만 원한다면 직접 해 볼 일을 정해 주세요.

```text
/design 휴대폰과 넓은 창에서 설정 화면을 검토해 주세요. 미리 알림은 그대로 두고 이메일만 끌 수 있나요? 어디서 막히는지 보여 주세요. 코드는 고치지 마세요.
```

여러 시안을 원한다면 어떤 점이 달라야 하는지 알려 주세요.

```text
$design 기기 연결을 시작하는 방법을 세 가지 보여 주세요. 첫 단계에서 겪을 수 있는 서로 다른 문제를 하나씩 풀어 주세요. 색만 바꾼 시안은 한 가지로 봅니다.
```

## 프로젝트에 고정하기

스킬 경로를 확인하고 프로젝트 지침에 다음 내용을 덧붙이세요. 매번 스킬을 부르지 않아도 됩니다. 같은 버전을 공유하려면 스킬 폴더도 함께 커밋하세요.

Codex · `AGENTS.md`

```md
화면에 관한 질문, 설계, 구현, 수정, 검토에는 프로젝트의 design 스킬을 쓰세요.
사용자가 보거나 하는 일이 달라지는 기능도 화면 작업에 해당합니다. 역할을 나누기 전에 user-perspective로 사용자에게 필요한 것이 무엇인지 확인하세요. 이미 정했다면 design에서 그대로 쓰세요.
.agents/skills/design/SKILL.md를 쓰세요. 다른 사본은 찾지 마세요.
질문만 있으면 Questions와 관련 기준부터 확인하세요. 화면을 계획하거나 코드를 읽기 전에는 스킬의 작업 순서, 공통 규칙과 색인을 확인하세요.
같은 버전에서 이미 읽은 절은 다시 읽지 마세요. 예외와 최종 점검까지 확인하고 수정 뒤에는 색인에서 빠진 기준을 찾으세요.
요청에 맞는 절차를 따르세요. rules/에서 해당하는 카드를 한 장씩 끝까지 읽으세요. 이미 보이는 최신 본문은 그대로 쓰세요.
재개할 때는 요청과 기록, 변경 내역, 카드를 확인하세요. 맡은 일만 이어 가세요. 비교나 필수 검토가 필요하거나 확인하지 못한 부분이 있을 때만 사진을 다시 여세요.
```

Claude Code · `CLAUDE.md`

```md
화면에 관한 질문, 설계, 구현, 수정, 검토에는 프로젝트의 design 스킬을 쓰세요.
사용자가 보거나 하는 일이 달라지는 기능도 화면 작업에 해당합니다. 역할을 나누기 전에 user-perspective로 사용자에게 필요한 것이 무엇인지 확인하세요. 이미 정했다면 design에서 그대로 쓰세요.
.claude/skills/design/SKILL.md를 쓰세요. 다른 사본은 찾지 마세요.
질문만 있으면 Questions와 관련 기준부터 확인하세요. 화면을 계획하거나 코드를 읽기 전에는 스킬의 작업 순서, 공통 규칙과 색인을 확인하세요.
같은 버전에서 이미 읽은 절은 다시 읽지 마세요. 예외와 최종 점검까지 확인하고 수정 뒤에는 색인에서 빠진 기준을 찾으세요.
요청에 맞는 절차를 따르세요. rules/에서 해당하는 카드를 한 장씩 끝까지 읽으세요. 이미 보이는 최신 본문은 그대로 쓰세요.
재개할 때는 요청과 기록, 변경 내역, 카드를 확인하세요. 맡은 일만 이어 가세요. 비교나 필수 검토가 필요하거나 확인하지 못한 부분이 있을 때만 사진을 다시 여세요.
```

프로젝트의 디자인 문서에는 예외와 그 이유를 적으세요. 파일이 있을 때만 지침에 실제 경로를 덧붙이세요. 예를 들어 `./DESIGN.md와 스킬의 내용이 다르면 ./DESIGN.md를 따르세요.`라고 적습니다. 없는 파일을 적으면 에이전트가 컴퓨터 전체를 뒤져 찾을 수 있습니다.

[Codex](https://learn.chatgpt.com/docs/build-skills)는 `.agents/skills`에서, [Claude Code](https://code.claude.com/docs/en/skills)는 `.claude/skills`에서 스킬을 찾습니다. 모든 프로젝트에서 쓰려면 홈 디렉터리 아래 같은 경로에 설치하세요.

[스킬](../../skills/design/SKILL.md)은 설치한 버전 그대로 인터넷 없이도 쓸 수 있습니다. 스킬에서 장으로 가는 링크는 온라인의 main 브랜치를 엽니다. 특정 [릴리스](https://github.com/taeyoon0137/design/releases)를 쓰려면 해당 릴리스의 `skill.tar.gz`를 풀고 장도 같은 릴리스에서 읽으세요. 폴더 전체를 업데이트하는 방법은 [다른 저장소에 적용하기](https://github.com/taeyoon0137/design/blob/main/docs/ko/adoption.md#새-버전-확인하고-적용하기)에 나와 있습니다.

## 에이전트가 읽는 것

에이전트가 스스로 스킬을 고르기도 합니다. 직접 지정하려면 요청 앞에 Codex에서는 `$design`, Claude Code에서는 `/design`을 붙이세요.

지침의 각 [장](../../guide/ko)에는 규칙을 정한 이유와 출처, 그림이 있습니다. 스킬에는 에이전트가 쓸 규칙을 영어로 담았습니다.

- **화면을 여는 상황부터 짚습니다.** 사람들이 왜 왔는지 설명하고 제품을 살펴봅니다. 컨트롤을 고르기 전에 계획을 세우고 한 번에 한 경로씩 구현합니다.
- **결정할 때마다 카드를 읽습니다.** 시작 문서의 표에서 카드를 찾습니다. 질문에 답하기만 할 때는 답에 영향을 줄 카드만 읽습니다. 작업을 재개할 때는 어디까지 진행했고 어떤 경우를 아직 확인하지 못했는지 짚습니다.
- **화면을 비교하고 경로마다 직접 써 봅니다.** [검토 지침](../../skills/design/review.md)에는 화면을 캡처하고 비교하고 보고하는 방법이 있습니다. 큰 글자 같은 설정에는 나머지가 모두 완벽해진 다음 맨 마지막에 대응합니다.

어떤 상태에 이전 화면이 있는지 확인하세요. 내용이 잘리거나 글자가 흐리거나 정렬이 어긋난 듯한 곳은 직접 살펴보세요.

화면이 깨졌는지는 도구로 알 수 있습니다. 화면이 좋은지는 요청한 사람만 판단할 수 있습니다.

## 스킬 없이 쓰기

웹 주소를 열 수 있는 에이전트라면 지침을 읽을 수 있습니다. 각 장의 주소 끝에 `.md`를 붙이면 Markdown으로 볼 수 있습니다.

```text
https://design.taeyoon.xyz/DESIGN.md 전체를 읽어 주세요. 문서에 적힌 순서대로 작업해 주세요. 결정할 때마다 해당 카드를 열어 주세요.
```

[llms.txt](https://design.taeyoon.xyz/llms.txt)에 파일마다 한 줄씩 설명이 있습니다.

## 결과 확인하기

고치기 전후의 화면 전체를 나란히 보여 달라고 하세요. 휴대폰과 넓은 창에서 라이트 모드와 다크 모드로 각각 받아 보세요. 움직이는 부분은 프레임별로 보여 달라고 하세요. 사진 한 장으로는 움직임이 끝난 모습만 볼 수 있습니다.

웹 페이지라면 에이전트가 브라우저에서 [check.mjs](../../DESIGN.ko.md#웹-파일)로 간격, 정렬, 대비를 잴 수도 있습니다. 보고에 무엇을 담아야 하는지는 [확인하고 보고하기](../../DESIGN.ko.md#확인하고-보고하기)에서 설명합니다.
