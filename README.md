# Native-first monochrome

개인 프로젝트와 오픈소스 라이브러리를 위한 가벼운 디자인 지침. 운영체제의 익숙한 조작을 유지하고 글자와 간격으로 정보의 순서를 보여 준다. 실제 작업에서 받은 피드백으로 지침과 예시를 계속 다듬는다.

[디자인 지침](DESIGN.md) · [적용과 업데이트](docs/adoption.md) · [릴리스](https://github.com/taeyoon0137/design/releases) · [운영 절차](docs/workflow.md)

[미리보기 열기](https://taeyoon0137.github.io/design/) · [에이전트 스킬](skills/native-monochrome/SKILL.md) · [변경 이력](CHANGELOG.md)

## 에이전트에서 사용하기

[스킬 폴더](skills/native-monochrome)를 사용하는 에이전트의 스킬 경로에 복사한 뒤 `$native-monochrome`을 호출한다. 스킬이 이 저장소의 DESIGN.md를 직접 읽으므로 디자인 지침을 따로 복사할 필요가 없다. 프로젝트에 지정된 태그가 있으면 그 버전을 우선한다.

## 시작하기

- **에이전트**는 [AGENTS.md](AGENTS.md)를 읽고 디자인 작업에 [DESIGN.md](DESIGN.md)를 적용한다. 다른 저장소에는 [참조 문구](docs/adoption.md)를 추가할 수 있다.
- **미리보기**는 저장소를 내려받아 [preview/index.html](preview/index.html)을 브라우저에서 연다. 검색과 목록 펼치기를 두 테마에서 비교할 수 있다.
- **웹 소스**는 [src/style/index.css](src/style/index.css)가 [색상](src/style/color.css)과 [간격 및 반경](src/style/space.css)을 가져온다. 소스를 사용할 때는 세 파일의 상대 경로를 유지한다.
- **단일 파일**은 [최신 릴리스](https://github.com/taeyoon0137/design/releases/latest)에서 `monochrome.css`를 받거나 `python3 scripts/build.py`로 `dist/monochrome.css`를 생성한다. 기존 루트 CSS를 참조했다면 이 파일로 교체한다.

## 설계 원칙

1. **플랫폼의 기본 동작을 보존한다.** 뒤로 가기, 다중 선택, 검색, 메뉴, 포커스 이동은 사용자가 이미 아는 방식을 따른다. 시스템의 글자 크기와 대비 설정을 존중한다.
2. **제목과 값이 먼저 읽히게 한다.** 한 행에는 이름, 보조 정보, 필요한 동작만 둔다. 숫자와 코드에는 고정폭 글꼴을 선택적으로 사용한다. 긴 한국어 이름은 확대해도 주요 정보가 남게 한다.
3. **간격으로 묶고 선으로 나눈다.** 관련 필드는 가깝게, 다른 섹션은 더 멀리 배치한다. 행마다 테두리와 그림자를 겹치지 않는다. 그림자는 주로 메뉴와 팝오버에 쓴다.
4. **색에 역할을 부여한다.** 기본 화면은 무채색으로 구성한다. 시스템 강조색과 경고색은 선택, 주의, 위험처럼 의미가 있는 곳에만 쓴다. 공유 여부와 오류는 텍스트나 아이콘으로도 표시한다.
5. **자주 쓰는 동작은 바로 보이게 한다.** 한 영역의 주요 동작 하나에 가장 강한 대비를 준다. 나머지는 메뉴로 묶되 키보드와 터치로도 접근할 수 있게 한다.
6. **움직임은 상태 변화를 설명한다.** 시스템 전환 효과를 우선하고 동작 줄이기 설정을 따른다. 반투명 효과는 시스템 탐색 영역에 맡기고 읽기 영역의 배경은 안정적으로 유지한다.

## 플랫폼별 적용

| 역할 | macOS · iOS · iPadOS | React · 브라우저 확장 |
| --- | --- | --- |
| 탐색 | NavigationSplitView, 좁은 폭에서 NavigationStack | 사이드바, 좁은 폭에서 목록과 상세를 순차 표시 |
| 목록과 편집 | List, Form, 시스템 검색과 툴바 | 의미에 맞는 목록 또는 표, 레이블이 있는 입력 필드 |
| 명령 | Menu, Sheet, 기본 단축키 | shadcn/ui의 Dropdown Menu, Dialog, Command 활용 가능 |
| 본문과 기호 | 시스템 서체, SF Symbols, Dynamic Type | Geist 또는 시스템 서체, Lucide 등 선형 아이콘 |
| 배경과 구분 | 시스템 배경, secondary, separator, tint | 아래의 역할별 CSS 변수 |

예를 들어 문서 목록은 넓은 창에서 **폴더 → 문서 → 상세** 순으로 배치한다. 휴대폰에서는 선택한 문서로 이동하고 뒤로 가면 목록의 검색어와 스크롤 위치를 복원한다. 확장 팝업에서는 검색과 최근 항목부터 보여 준다.

## 다른 저장소에서 사용하기

기획 문서에는 [공통 원칙](https://github.com/taeyoon0137/design)을 연결한다. 특정 시점의 기준을 유지하려면 GitHub에서 파일을 열고 `y`를 눌러 커밋 고정 링크를 복사한다.

웹에서는 원하는 릴리스의 `monochrome.css`를 프로젝트에 복사하고 출처와 태그를 기록한다. 패키지 설치 없이 한 번만 가져오면 된다. 아래 예시는 두 CSS 파일이 같은 폴더에 있을 때 동작한다.

```css
@import "./monochrome.css";

.workspace {
  background: var(--mono-canvas);
  color: var(--mono-text);
}
.workspace :focus-visible {
  outline: 2px solid var(--mono-focus);
  outline-offset: 3px;
}
```

기본 테마는 운영체제 설정을 따른다. 앱에서 직접 전환할 때는 루트 또는 하위 영역에 `data-mono-theme="light"` 또는 `data-mono-theme="dark"`를 지정한다. 기존 스타일에 영향을 주지 않도록 토큰 파일은 변수만 선언한다.

| 용도 | CSS 변수 접미사 |
| --- | --- |
| 바탕, 보조 영역, 호버 | canvas, surface, hover |
| 본문, 보조 설명 | text, muted |
| 장식용 구분선, 필수 입력 경계, 키보드 포커스 | line, control, focus |
| 주요 버튼 배경과 글자 | action, on-action |
| 간격과 반경 | space-1 ~ space-6, radius-sm, radius-md |

shadcn/ui를 쓴다면 테마가 적용된 요소에서 `--background`에 `var(--mono-canvas)`, `--foreground`에 `var(--mono-text)`, `--muted-foreground`에 `var(--mono-muted)`를 연결한다. 시스템 색상이 필요한 네이티브 앱에서는 같은 역할을 가진 플랫폼 색상을 사용한다.

## Review

- [ ] 라이트·다크 모드에서 본문과 보조 문구가 읽히는가? 일반 텍스트 대비는 4.5:1 이상, 필수 컨트롤 경계는 3:1 이상을 목표로 한다.
- [ ] 색을 제거해도 선택, 오류, 공유 상태를 구별할 수 있는가?
- [ ] 키보드만으로 주요 작업을 끝내고 메뉴를 닫은 뒤 원래 위치로 돌아오는가?
- [ ] 터치 화면에서 호버 없이 모든 동작을 찾을 수 있는가?
- [ ] 긴 한국어 이름, 글자 확대, 좁은 창, 빈 목록, 로딩 및 실패 상태를 확인했는가?
- [ ] 시스템의 대비 증가, 투명도 줄이기, 동작 줄이기를 존중하는가?

## 참고

[Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/) · [shadcn/ui Sidebar](https://ui.shadcn.com/blocks/sidebar) · [shadcn/ui Dashboard](https://ui.shadcn.com/examples/dashboard) · [Geist Colors](https://vercel.com/geist/colors) · [Geist Table](https://vercel.com/geist/table) · [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

색상과 간격은 이 가이드에서 정한 기본값이다. 예시는 자체 작성했으며 별도 글꼴이나 아이콘 패키지를 포함하지 않는다.

## 라이선스

디자인 지침, 예시와 CSS를 [MIT 라이선스](LICENSE)로 제공한다. 사본이나 주요 부분을 배포할 때 저작권과 라이선스 고지를 함께 보관한다.
