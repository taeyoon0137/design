# 다른 저장소에 적용하기

개인 프로젝트나 오픈소스 라이브러리에서 필요한 부분만 선택한다. 지침만 참조해도 된다. CSS 설치와 별도 도구는 선택 사항이다.

지침은 시작 문서인 [DESIGN.md](../DESIGN.md)와 주제별 장을 모은 [guide/](../guide)로 나뉜다. 시작 문서에는 일하는 순서, 할 일에 따라 읽을 장을 고르는 표, 짧은 규칙과 최종 점검 목록이 있다. 이유와 출처, 예외는 각 장에 있다. 시작 문서가 각 장을 상대 경로로 가리키므로 둘을 같은 태그에서 함께 가져오고 폴더 구조를 바꾸지 않는다.

지침이나 CSS를 복사해 배포할 때는 같은 태그의 [MIT 고지](../LICENSE)를 함께 보관한다.

## 처음 연결할 때

1. [릴리스](https://github.com/taeyoon0137/design/releases)에서 적용할 태그를 고르고 그 태그의 `DESIGN.md`와 필요한 장을 읽는다. 다른 저장소의 디자인 문서에 출처 주소와 태그, 적용 범위, 따르지 않는 규칙과 그 이유를 적는다. `AGENTS.md`에는 [이 문구](agents.md#keep-it-in-the-project)를 넣는다.
2. 오프라인 작업이 필요하면 릴리스의 `guide.zip`을 `docs/upstream/design/`에 푼다. `DESIGN.md`, `guide/`, `LICENSE`가 들어 있고 문서 사이의 링크도 그대로 열린다. 프로젝트의 수정 사항은 자체 `DESIGN.md`에 분리한다.
3. 웹에서는 같은 릴리스의 `tokens.css`를 가져오고 별도의 스타일 파일에서 재정의한다. 컴포넌트가 아직 없는 프로젝트라면 `controls.css`와 `moves.js`도 함께 가져온다. `check.mjs`는 이 컴포넌트를 쓰지 않는 화면에도 쓸 수 있다. 화면 계획은 웹 파일을 쓰지 않는 앱에도 그대로 적용된다. 컴포넌트 라이브러리는 호스트가 선택할 수 있도록 전역 토큰 로딩을 명시적인 진입점으로 제공한다.

## shadcn/ui

아래 연결을 shadcn/ui가 만든 `:root`와 `.dark` 블록 뒤에 넣는다. 선택자 세 개를 모두 남긴다. `[data-design-theme]`를 빼면 테마를 따로 지정한 영역이 바깥 색을 그대로 쓰고, `[data-design-on]`을 빼면 회색 면 위의 반투명 회색에 흰 배경용 색이 그대로 쓰인다.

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

`--sidebar-*`도 같은 역할로 연결한다. `outline` 버튼에는 `control` 테두리를 준다. 위의 `--input`은 이 테두리의 색이다. 입력칸은 테두리 없이 `fill`로 채우고 이름을 위에 둔다. 오류가 있으면 `alert` 테두리를, 대비 증가를 켜면 `control` 테두리를 더한다. 대화 상자와 시트에는 `floating` 배경을, 그 뒤를 덮는 오버레이에는 `shade`를 준다. 대화 상자, 시트와 메뉴에는 `data-design-on="floating"`을, 사이드바처럼 `surface`를 깐 영역에는 `data-design-on="surface"`를 지정한다. 그래야 그 위의 `fill`과 `hover`가 [다른 회색과 같은 세트](../guide/color.md#two-palettes-of-gray)로 보인다. `.dark` 클래스로 테마를 바꾼다면 같은 요소의 `data-design-theme`도 `light`나 `dark`로 함께 바꾼다.

## 새 지침 확인과 수정

GitHub의 Watch → Custom → Releases에서 알림을 받을 수 있다. 아래 명령은 GitHub CLI가 설치된 환경에서 새 파일을 임시 폴더에 내려받는다. 프로젝트 파일은 변경하지 않는다.

```sh
repo=taeyoon0137/design
tag=$(gh release view -R "$repo" --json tagName --jq .tagName)
tmp=$(mktemp -d)
gh release download "$tag" -R "$repo" -D "$tmp"
(cd "$tmp" && shasum -a 256 -c *.sha256)
printf '%s %s\n' "$tag" "$tmp"
```

- 이전 태그와 새 태그를 GitHub Compare에서 비교한다. 로컬 사본이 있으면 `unzip -q "$tmp/guide.zip" -d "$tmp/guide"`로 풀고 `git diff --no-index docs/upstream/design "$tmp/guide"`로 모든 장을 한 번에 비교한다. 차이가 있으면 종료 코드 1이 정상이다.
- 지침이 한 파일이던 태그에서 옮길 때는 `DESIGN.md`의 이전 섹션 제목으로 연결한 링크를 [장의 이름](../DESIGN.md#which-chapter-to-read)으로 바꾼다. 로컬 사본은 한 파일만 바꾸지 말고 폴더째 바꾼다.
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

공통 저장소에서 채택하면 지침과 해당 예시를 함께 갱신하고 릴리스 노트에 영향과 이전 방법을 적는다. 지침을 적용한 프로젝트에서는 다음 업데이트 때 적용 여부를 다시 결정한다.
