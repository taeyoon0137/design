# 다른 저장소에 적용하기

개인 프로젝트나 오픈소스 라이브러리에서 필요한 부분만 선택한다. 지침만 참조해도 된다. CSS 설치와 별도 도구는 선택 사항이다.

지침이나 CSS를 복사해 배포할 때는 같은 태그의 [MIT 고지](../LICENSE)를 함께 보관한다.

## 처음 연결할 때

1. [릴리스](https://github.com/taeyoon0137/design/releases)에서 적용할 태그를 고르고 그 태그의 `DESIGN.md`를 읽는다. 다른 저장소의 디자인 문서에 출처 주소와 태그, 적용 범위, 따르지 않는 규칙과 그 이유를 적는다. `AGENTS.md`에는 아래 문구를 넣는다.
2. 오프라인 작업이 필요하면 원문을 `docs/upstream/design/DESIGN.md`에 보관한다. 프로젝트의 수정 사항은 자체 `DESIGN.md`에 분리한다.
3. 웹에서는 같은 릴리스의 `monochrome.css`를 가져오고 별도의 스타일 파일에서 재정의한다. 컴포넌트 라이브러리는 호스트가 선택할 수 있도록 전역 토큰 로딩을 명시적인 진입점으로 제공한다.

소비 저장소의 `AGENTS.md`에 넣을 수 있는 예시. `<tag>`는 고른 릴리스 태그로 바꾼다.

```md
Before UI work, read this project's DESIGN.md. Then read the full text of the
shared guide, not a summary of it:
`curl -fsSL https://raw.githubusercontent.com/taeyoon0137/design/<tag>/DESIGN.md`
This project's DESIGN.md wins where they differ.
Keep the pinned tag. Update it only when asked, and then change the tag
and any local copies together.
```

## shadcn/ui

아래 연결을 shadcn/ui가 만든 `:root`와 `.dark` 블록 뒤에 넣는다. 선택자 두 개를 모두 남긴다. 하나를 빼면 테마를 따로 지정한 영역이 바깥 색을 그대로 쓴다.

```css
:root, [data-mono-theme] {
  --background: var(--mono-canvas); --foreground: var(--mono-text);
  --card: var(--mono-canvas); --card-foreground: var(--mono-text);
  --popover: var(--mono-canvas); --popover-foreground: var(--mono-text);
  --primary: var(--mono-action); --primary-foreground: var(--mono-on-action);
  --secondary: var(--mono-surface); --secondary-foreground: var(--mono-text);
  --muted: var(--mono-surface); --muted-foreground: var(--mono-muted);
  --accent: var(--mono-hover); --accent-foreground: var(--mono-text);
  --border: var(--mono-line); --input: var(--mono-control); --ring: var(--mono-focus);
}
```

`--sidebar-*`도 같은 역할로 연결한다. `outline` 버튼에는 `control` 테두리를, 입력칸에는 `surface` 배경을 준다. `.dark` 클래스로 테마를 바꾼다면 같은 요소의 `data-mono-theme`도 `light`나 `dark`로 함께 바꾼다.

## 새 지침 확인과 수정

GitHub의 Watch → Custom → Releases에서 알림을 받을 수 있다. 아래 명령은 GitHub CLI가 설치된 환경에서 새 파일을 임시 폴더에 내려받는다. 프로젝트 파일은 변경하지 않는다.

```sh
repo=taeyoon0137/design
tag=$(gh release view -R "$repo" --json tagName --jq .tagName)
tmp=$(mktemp -d)
gh release download "$tag" -R "$repo" -D "$tmp" -p LICENSE -p DESIGN.md -p monochrome.css -p monochrome.css.sha256
(cd "$tmp" && shasum -a 256 -c monochrome.css.sha256)
printf '%s %s\n' "$tag" "$tmp"
```

- 이전 태그와 새 태그를 GitHub Compare에서 비교한다. 로컬 사본이 있으면 `git diff --no-index docs/upstream/design/DESIGN.md "$tmp/DESIGN.md"`로 확인한다. 차이가 있으면 종료 코드 1이 정상이다.
- 변경된 규칙별로 적용, 보류, 로컬 예외 유지를 선택한다. 이전 사본을 직접 편집했다면 공통 원문과 다른 부분을 먼저 추출한다. 예를 들어 호스트의 포커스 색상은 로컬 CSS에 남긴다.
- 적용 범위가 정해지면 원문 사본, 사용 중인 번들, 참조 태그와 예외 설명을 한 변경으로 검토한다. 링크만 참조하면 링크와 예외 설명만 수정한다.
- 밝은 화면과 어두운 화면, 작은 창, 키보드 포커스를 확인한다. 문제가 생기면 이전 태그와 번들로 함께 되돌린다. 최신판을 가져올 수 없으면 기존 사본을 사용하고 확인하지 못한 내용을 밝힌다.

## 피드백 반영

특정 화면에만 필요한 조정은 프로젝트에 남긴다. 여러 곳에서 유용한 개선은 [공통 저장소 이슈](https://github.com/taeyoon0137/design/issues/new)나 PR로 제안한다. 공개 전 개인 데이터와 내부 프로젝트 식별자를 제거한다.

| 기록할 내용 | 예시 |
| --- | --- |
| 기준과 상황 | 적용한 태그, 좁은 창에서 글자 확대 |
| 관찰 | 긴 이름이 행의 동작 버튼을 밀어냄 |
| 수정 제안 | 이름 줄바꿈을 허용하고 버튼 영역을 확보 |
| 검증 | 긴 한국어 이름과 키보드 탐색으로 재확인 |

공통 저장소에서 채택하면 지침과 해당 예시를 함께 갱신하고 릴리스 노트에 영향과 이전 방법을 적는다. 소비 프로젝트에서는 다음 업데이트 때 적용 여부를 다시 결정한다.
