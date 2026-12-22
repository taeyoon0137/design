# Native-first monochrome

개인 프로젝트와 오픈소스 라이브러리를 위한 가벼운 디자인 지침. 운영체제의 익숙한 조작을 유지하고 글자와 간격으로 정보의 순서를 보여 준다. 실제 작업에서 받은 피드백으로 지침과 예시를 계속 다듬는다.

[디자인 지침](DESIGN.md) · [적용과 업데이트](docs/adoption.md) · [릴리스](https://github.com/taeyoon0137/design/releases) · [운영 절차](docs/workflow.md)

[미리보기 열기](https://taeyoon0137.github.io/design/) · [에이전트 스킬](skills/native-monochrome/SKILL.md) · [변경 이력](CHANGELOG.md)

## 에이전트에서 사용하기

[스킬 폴더](skills/native-monochrome)를 프로젝트 안의 스킬 경로에 복사한다. Codex는 `.agents/skills/`를 읽고 `$native-monochrome`으로 호출한다. Claude Code는 `.claude/skills/`를 읽고 `/native-monochrome`으로 호출한다. 스킬이 이 저장소의 DESIGN.md를 직접 읽으므로 디자인 지침을 따로 복사할 필요가 없다. 프로젝트에 로컬 사본이나 지정된 태그가 있으면 그 버전을 먼저 쓴다.

## 시작하기

- **에이전트**는 디자인 작업에 [DESIGN.md](DESIGN.md)를 적용한다. 이 저장소를 고칠 때는 [AGENTS.md](AGENTS.md)를 먼저 읽는다. 다른 저장소에는 [참조 문구](docs/adoption.md)를 추가할 수 있다.
- **미리보기**는 저장소를 내려받아 `python3 scripts/build.py`를 실행한 뒤 [preview/index.html](preview/index.html)을 브라우저에서 연다. 검색과 목록 펼치기를 두 테마에서 비교할 수 있다.
- **값의 원본**은 [tokens/](tokens)에 [DTCG 2025.10](https://www.designtokens.org/tr/2025.10/) 형식으로 있다. [design.resolver.json](tokens/design.resolver.json)이 파일을 묶고, 두 테마의 색과 터치·마우스에 따라 달라지는 크기를 나눈다. DESIGN.md의 표와 CSS는 여기에서 만든다.
- **단일 파일**은 [최신 릴리스](https://github.com/taeyoon0137/design/releases/latest)에서 `monochrome.css`를 받거나 `python3 scripts/build.py`로 `dist/monochrome.css`를 생성한다. 기존 루트 CSS나 `src/style/`을 참조했다면 이 파일로 교체한다.

## 디자인 기조

- 플랫폼이 제공하는 조작과 프로젝트의 공용 부품을 먼저 쓴다.
- 요청받은 것만 바꾼다. 나머지는 따로 제안한다.
- 색은 값이 아니라 쓰임으로 고른다. 기본 화면은 무채색이고, 색은 뜻이 있을 때만 쓴다.
- 글자와 간격으로 정보의 순서를 보여 준다. 선과 면은 그다음이다.
- 글자 역할은 다섯 개이고 역할마다 크기가 하나다. 강조는 굵기로만 하고, 행간은 글자 크기의 %로 정하며, 자간은 글꼴이 정한 그대로 둔다.
- 창 크기나 화면이 바뀌어도 선택, 스크롤 위치, 작성 중인 내용을 지킨다.
- 움직임은 무엇이 어디에서 와서 어디로 가는지 보여 준다.

판단 순서, 색상 표, 상태별 모양, 플랫폼별 부품과 마무리 점검 목록은 [DESIGN.md](DESIGN.md)에 있다. 이 요약과 다르면 DESIGN.md를 따른다.

## 다른 저장소에서 사용하기

기획 문서에는 [디자인 지침](https://github.com/taeyoon0137/design/blob/main/DESIGN.md)을 연결한다. 특정 버전을 유지하려면 프로젝트의 `AGENTS.md`에 릴리스 태그가 든 링크를 남긴다. 넣을 문구와 업데이트 방법은 [적용과 업데이트](docs/adoption.md)에 있다.

웹에서는 원하는 릴리스의 `monochrome.css`를 프로젝트에 복사하고 출처와 태그를 기록한다. 패키지 설치 없이 한 번만 가져오면 된다. 아래 예시는 두 CSS 파일이 같은 폴더에 있을 때 동작한다.

```css
@import "./monochrome.css";

/* 페이지 전체의 기본 글자색과 입력 컨트롤까지 바꾼다. 페이지 일부에만 쓰면
   :root를 .workspace로 바꾸고 data-mono-theme도 그 요소에 지정한다. */
:root { color-scheme: light dark; }
[data-mono-theme="light"] { color-scheme: light; }
[data-mono-theme="dark"] { color-scheme: dark; }

.workspace {
  background: var(--mono-canvas);
  color: var(--mono-text);
}
.workspace :focus-visible {
  outline: 2px solid var(--mono-focus);
  outline-offset: 3px;
}
```

기본 테마는 운영체제 설정을 따른다. 앱에서 직접 전환할 때는 루트 또는 하위 영역에 `data-mono-theme="light"` 또는 `data-mono-theme="dark"`를 지정한다. 하위 영역에 지정할 때는 그 요소에 `background`와 `color`도 함께 선언한다. 글자색은 계산된 값이 상속되므로 변수만 바꾸면 이전 테마의 색이 남는다.

토큰 파일은 기존 스타일에 영향을 주지 않도록 변수만 선언한다. 그래서 스크롤 막대와 기본 입력 컨트롤의 테마를 정하는 `color-scheme`은 위 예시처럼 직접 넣는다. 변수의 쓰임은 DESIGN.md의 [색](DESIGN.md#colors), [글자](DESIGN.md#typography), [간격과 크기](DESIGN.md#layout), [움직임](DESIGN.md#motion--micro-interaction)에, shadcn/ui 연결은 [적용과 업데이트](docs/adoption.md#shadcnui)에 있다.

마우스나 트랙패드를 쓰는 기기에서는 글자와 부품 크기 변수가 한 단계 작은 값으로, 움직임 줄이기를 켠 기기에서는 이동이 바로 끝나는 값으로 바뀐다. 별도의 미디어 쿼리는 필요 없다.

## 참고

[Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/) · [shadcn/ui Sidebar](https://ui.shadcn.com/blocks/sidebar) · [shadcn/ui Dashboard](https://ui.shadcn.com/examples/dashboard) · [Geist Colors](https://vercel.com/geist/colors) · [Geist Table](https://vercel.com/geist/table) · [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [Material 3](https://m3.material.io/styles/typography/type-scale-tokens) · [Fluent 2](https://fluent2.microsoft.design/typography) · [Radix Themes](https://www.radix-ui.com/themes/docs/theme/typography) · [DTCG](https://www.designtokens.org/) · [DESIGN.md 규격](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md)

색상과 간격은 이 가이드에서 정한 기본값이다. 예시는 자체 작성했으며 별도 글꼴이나 아이콘 패키지를 포함하지 않는다.

## 라이선스

디자인 지침, 예시와 CSS를 [MIT 라이선스](LICENSE)로 제공한다. 사본이나 주요 부분을 배포할 때 저작권과 라이선스 고지를 함께 보관한다.
