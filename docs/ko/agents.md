# 에이전트

코딩 에이전트에 이 지침을 주면, 에이전트가 화면을 계획하고 만들고 검토할 때 모두 같은 규칙을 따릅니다.

## 스킬 추가하기

[스킬](../../skills/design/SKILL.md)은 짧은 파일 하나입니다. 어떤 버전을 읽을지, 작업에 어떤 장이 필요한지, 마지막에 무엇을 확인할지 에이전트에게 알려 줍니다. 규칙은 지침에 그대로 있으므로 따로 복사할 것이 없습니다.

Claude Code를 쓰는 프로젝트에서는 다음을 실행하세요.

```sh
curl -fsSL --create-dirs -o .claude/skills/design/SKILL.md \
  https://design.taeyoon.xyz/skills/design/SKILL.md
```

Codex를 쓰는 프로젝트에서는 다음을 실행하세요.

```sh
curl -fsSL --create-dirs -o .agents/skills/design/SKILL.md \
  https://design.taeyoon.xyz/skills/design/SKILL.md
```

모든 프로젝트에서 쓰려면 홈 디렉터리의 같은 폴더에 넣으세요. 폴더 이름은 [Claude Code](https://code.claude.com/docs/en/skills)와 [Codex](https://learn.chatgpt.com/docs/build-skills)의 문서에 나와 있습니다.

## 화면 요청하기

스킬 이름을 쓰고, 누가 화면을 여는지, 무엇을 하러 왔는지, 무엇을 봐야 하는지 말하세요. 에이전트는 이를 바탕으로 계획한 다음에 화면을 그립니다. Claude Code에서는 `/design`, Codex에서는 `$design`이라고 씁니다.

계획하고 만들 때:

```text
/design 이번 달 결제 목록을 휴대폰 화면으로 만들어 주세요. 다음 결제가 무엇이고 얼마인지 보려고 여는 화면입니다. 무언가를 바꾸는 일은 거의 없습니다.
```

이미 있는 화면을 검토할 때:

```text
/design 설정 화면을 휴대폰과 넓은 창에서 검토해 주세요. 고치기 전에 무엇을 찾았는지 먼저 보여 주세요.
```

서로 확실히 다른 대안을 받아 볼 때:

```text
/design 기기를 연결하는 첫 화면을 세 가지 보여 주세요. 색만 다른 것이 아니라 아이디어가 저마다 달라야 합니다.
```

## 프로젝트에 고정하기

스킬은 이름을 부르거나 에이전트가 작업에 맞다고 판단할 때 쓰입니다. 모든 세션에서 지침을 따르게 하려면 프로젝트의 `AGENTS.md`나 `CLAUDE.md`에 다음을 추가하세요. 작업하는 동안 규칙이 바뀌지 않도록 `<tag>`를 [릴리스](https://github.com/taeyoon0137/design/releases) 태그로 바꿉니다.

```md
UI 작업을 하기 전에 이 프로젝트의 DESIGN.md를 읽으세요. 그다음 공용 지침의
시작 문서를 요약이 아니라 전문으로 읽으세요.
`curl -fsSL https://raw.githubusercontent.com/taeyoon0137/design/<tag>/DESIGN.md`
그 문서의 "Which chapter to read" 표에 작업마다 읽을 장이 나와 있습니다.
같은 태그에서 그 장을 읽고, 표의 행이 한 절을 가리키면 그 절만 읽으세요. 예:
`curl -fsSL https://raw.githubusercontent.com/taeyoon0137/design/<tag>/guide/layout.md`
새 화면을 만들 때는 마크업을 쓰기 전에 첫 번째 행의 장을 읽고, 나머지는
그 작업을 할 차례가 되면 읽으세요.
내용이 서로 다르면 이 프로젝트의 DESIGN.md를 따르세요.
고정한 태그를 유지하세요. 요청받았을 때만 업데이트하고, 그때는 태그와
로컬 사본을 함께 바꾸세요.
```

프로젝트에서 다르게 하는 것과 그 이유는 프로젝트의 `DESIGN.md`에 적으세요. 에이전트는 그 내용을 먼저 따릅니다.

## 스킬 없이 쓰기

주소를 열 수 있는 에이전트라면 무엇이든 지침을 읽을 수 있습니다. 이 사이트의 모든 페이지는 Markdown으로도 제공됩니다. 주소 끝에 `.md`를 붙이세요.

```text
https://design.taeyoon.xyz/DESIGN.md 를 전부 읽어 주세요. 그다음 이 작업에 필요한 장을 그 문서의 표에서 찾아 읽고 화면을 만들어 주세요.
```

[llms.txt](https://design.taeyoon.xyz/llms.txt)에는 모든 페이지가 한 줄 설명과 함께 정리돼 있습니다.

## 결과 확인하기

에이전트에게 보고뿐 아니라 화면 이미지도 요청하세요. 휴대폰과 넓은 창에서, 라이트와 다크로 각각 받습니다. 움직이는 것이 있다면 움직임을 프레임별로 차례대로 보여 달라고 합니다. 이미지 한 장으로는 움직임이 끝난 모습만 볼 수 있습니다.

웹 페이지라면 에이전트가 [check.mjs](../../DESIGN.ko.md#웹-파일)로 간격, 정렬, 대비를 잴 수도 있습니다. 보고에 무엇을 담아야 하는지는 [확인하고 보고하기](../../DESIGN.ko.md#확인하고-보고하기)에서 설명합니다.
