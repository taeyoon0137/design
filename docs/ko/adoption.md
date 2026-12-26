# 다른 저장소에 적용하기

개인 프로젝트나 오픈소스 라이브러리에서 필요한 부분만 골라 쓰세요. 지침만 참조해도 됩니다. CSS와 도구는 선택 사항입니다.

지침은 시작 문서인 [DESIGN.md](../../DESIGN.ko.md)와 두 가지 형태의 글로 이루어집니다. 시작 문서에는 작업 순서, 어떤 화면에서든 지킬 규칙, 최종 점검 목록이 있고, 어떤 카드를 열지 나와 있습니다. [스킬](../../skills/design/SKILL.md)은 에이전트가 읽습니다. 작업 순서와 할 일별 카드, [검토 지침](../../skills/design/review.md)이 들어 있습니다. [guide/](../../guide/ko)에는 이유와 출처와 그림을 갖춘 장이 있으며 사람이 읽습니다. 시작 문서의 링크는 상대 경로이므로, 모두 같은 태그에서 함께 가져오고 폴더 구조를 바꾸지 마세요.

지침이나 CSS를 복사해 배포할 때는 같은 태그의 [MIT 고지](../../LICENSE)를 함께 보관하세요.

## 처음 연결할 때

1. [릴리스](https://github.com/taeyoon0137/design/releases)에서 적용할 태그를 고르고, 그 태그의 `DESIGN.md`와 필요한 장을 읽으세요. 적용할 저장소의 디자인 문서에는 지침의 주소와 태그, 적용 범위, 따르지 않는 규칙과 그 이유를 적습니다. 링크만 쓸 때는 에이전트에게 해당 태그의 `DESIGN.md` 주소를 알려 주세요.
2. 오프라인으로 작업해야 한다면 릴리스의 `guide.zip`을 `docs/upstream/design/`에 푸세요. `DESIGN.md`, `skills/`, `guide/`, 국문판, `LICENSE`가 들어 있고 문서 사이의 링크도 그대로 열립니다. 프로젝트에서 바꾼 내용은 프로젝트의 `DESIGN.md`에 따로 적습니다.
3. 프로젝트에 스킬을 설치하려면 같은 릴리스의 `skill.tar.gz`를 Codex는 `.agents/skills`에, Claude Code는 `.claude/skills`에 푸세요. 그 안에 `design/SKILL.md`와 `user-perspective/SKILL.md`가 있는지 확인한 뒤 `AGENTS.md`나 `CLAUDE.md`에 [해당 도구의 문구](agents.md#프로젝트에-고정하기)를 넣으세요. `docs/upstream/`에 푼 사본은 경로가 다릅니다.
4. 웹에서는 같은 릴리스의 `tokens.css`를 가져오고, 바꿀 값은 별도의 스타일 파일에서 재정의하세요. 컴포넌트가 아직 없는 프로젝트라면 `controls.css`와 `moves.js`도 함께 가져옵니다. `check.mjs`는 이 컴포넌트를 쓰지 않는 화면에도 쓸 수 있습니다. 화면을 계획하는 방법은 웹 파일을 쓰지 않는 앱에도 그대로 적용됩니다. 컴포넌트 라이브러리라면 전역 토큰을 불러오는 진입점을 따로 두어, 라이브러리를 쓰는 앱이 불러올지 고를 수 있게 합니다.

## shadcn/ui

아래의 연결 코드를 shadcn/ui가 만든 `:root`와 `.dark` 블록 뒤에 넣으세요. 선택자 세 개를 모두 남겨야 합니다. `[data-design-theme]`를 빼면 테마를 따로 지정한 영역에 바깥 색이 그대로 쓰이고, `[data-design-on]`을 빼면 회색 면 위의 반투명 회색에 흰 배경용 색이 그대로 쓰입니다.

```css
:root, [data-design-theme], [data-design-on] {
  --background: var(--design-canvas); --foreground: var(--design-text);
  --card: var(--design-canvas); --card-foreground: var(--design-text);
  --popover: var(--design-floating); --popover-foreground: var(--design-text);
  --primary: var(--design-action); --primary-foreground: var(--design-on-action);
  --secondary: var(--design-fill); --secondary-foreground: var(--design-text);
  --muted: var(--design-surface); --muted-foreground: var(--design-muted);
  --accent: var(--design-hover); --accent-foreground: var(--design-text);
  --destructive: var(--design-alert);
  --border: var(--design-line); --input: var(--design-control); --ring: var(--design-focus);
}
```

`--sidebar-*`도 같은 역할로 연결하세요. `outline` 버튼에는 `control` 테두리를 줍니다. 위의 `--input`이 이 테두리의 색입니다. 입력란은 테두리 없이 `fill`로 채우고 이름을 위에 둡니다. 오류가 있으면 `alert` 테두리를, 대비 증가를 켜면 `control` 테두리를 더합니다. 대화상자와 시트에는 `floating` 배경을, 그 뒤를 덮는 디머에는 `shade`를 줍니다. 대화상자, 시트, 메뉴에는 `data-design-on="floating"`을, 사이드바처럼 `surface`를 깐 영역에는 `data-design-on="surface"`를 지정합니다. 그래야 그 위의 `fill`과 `hover`가 [다른 회색과 같은 세트](../../guide/ko/color.md#두-가지-회색-팔레트)로 보입니다. `.dark` 클래스로 테마를 바꾼다면 같은 요소의 `data-design-theme`도 `light`나 `dark`로 함께 바꿉니다.

## 새 버전 확인하고 적용하기

새 릴리스 알림은 GitHub의 Watch → Custom → Releases에서 받을 수 있습니다. 아래 명령은 GitHub CLI가 설치된 환경에서 새 파일을 임시 폴더에 내려받습니다. 프로젝트 파일은 바꾸지 않습니다.

```sh
repo=taeyoon0137/design
tag=$(gh release view -R "$repo" --json tagName --jq .tagName)
tmp=$(mktemp -d)
gh release download "$tag" -R "$repo" -D "$tmp"
(cd "$tmp" && shasum -a 256 -c *.sha256)
printf '%s %s\n' "$tag" "$tmp"
```

- 이전 태그와 새 태그를 GitHub Compare에서 비교하세요. 로컬 사본이 있으면 `unzip -q "$tmp/guide.zip" -d "$tmp/guide"`로 풀고 `git diff --no-index docs/upstream/design "$tmp/guide"`로 모든 장을 한 번에 비교합니다. 차이가 있으면 종료 코드 1이 정상입니다.
- 지침이 한 파일이던 태그에서 옮길 때는 `DESIGN.md`의 예전 절 제목으로 연결한 링크를 [장의 이름](../../guide/ko)으로 바꾸세요. 로컬 사본은 한 파일만 바꾸지 말고 폴더째 바꿉니다.
- `rules/`와 `review.md`를 포함해 두 스킬의 폴더를 함께 바꾸세요. 한 파일만 쓰던 경우에는 선택한 릴리스의 스킬을 폴더째 [설치하고](agents.md#스킬-추가하기) [프로젝트 지침에 넣은 스킬 문구](agents.md#프로젝트에-고정하기)를 바꾸세요. `guide/`의 장은 자리가 그대로입니다.
- 바뀐 규칙마다 적용할지, 보류할지, 프로젝트의 예외를 유지할지 고르세요. 이전 사본을 직접 고쳤다면 공통 원문과 다른 부분을 먼저 추려 냅니다. 예를 들어 프로젝트에서 정한 초점 색은 프로젝트의 CSS에 남깁니다.
- 무엇을 적용할지 정했으면 원문 사본, 사용 중인 파일, 참조하는 태그, 예외 설명을 한 변경으로 묶어 검토하세요. 링크만 참조한다면 링크와 예외 설명만 고칩니다.
- 라이트와 다크, 작은 창, 키보드 초점을 확인하세요. 문제가 생기면 태그와 파일을 함께 이전 것으로 되돌립니다. 최신판을 가져올 수 없으면 기존 사본을 쓰고, 확인하지 못한 내용을 밝힙니다.

## 피드백 보내기

특정 화면에만 필요한 조정은 프로젝트에 남기세요. 여러 곳에서 쓸모 있는 개선은 [공통 저장소 이슈](https://github.com/taeyoon0137/design/issues/new)나 PR로 제안합니다. 공개하기 전에 개인 데이터와 내부 프로젝트를 알아볼 수 있는 이름을 지웁니다.

| 기록할 내용 | 예시 |
| --- | --- |
| 기준과 상황 | 적용한 태그, 글자를 키운 좁은 창 |
| 본 것 | 긴 이름이 같은 행의 버튼을 밀어냅니다 |
| 제안 | 이름의 줄바꿈을 허용하고 버튼 자리를 남깁니다 |
| 확인한 방법 | 긴 국문 이름을 넣고, 키보드로도 다시 확인했습니다 |

공통 저장소에서 채택하면 지침과 해당 예시를 함께 고치고, 릴리스 노트에 영향과 옮기는 방법을 적습니다. 지침을 적용한 프로젝트에서는 다음에 업데이트할 때 이 변경을 적용할지 다시 정합니다.
