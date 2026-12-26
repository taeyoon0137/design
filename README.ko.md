# Design

[English](README.md)

개인 프로젝트와 오픈소스를 위한 가벼운 디자인 지침입니다. 화면에 무엇을 왜 어떤 순서로 둘지 먼저 정하고, 그다음에 모양을 정합니다. 운영체제의 익숙한 조작을 유지하고 글자와 간격으로 정보의 순서를 보여 줍니다. 실제 작업에서 받은 피드백으로 지침과 예제를 계속 다듬습니다.

[웹에서 읽기](https://design.taeyoon.xyz) · [디자인 지침](DESIGN.ko.md) · [장별 지침](guide/ko) · [적용과 업데이트](docs/ko/adoption.md) · [릴리스](https://github.com/taeyoon0137/design/releases) · [운영 절차](docs/ko/workflow.md)

[미리보기 열기](https://taeyoon0137.github.io/design/) · [에이전트 스킬](skills/design/SKILL.md) · [변경 이력](CHANGELOG.md)

## 에이전트에서 사용하기

스킬을 설치하는 명령, 스킬을 부르는 말, 프로젝트에 고정하는 문구는 [에이전트](docs/ko/agents.md)에 있습니다. [스킬](skills/design)은 폴더 하나에 담겨 있습니다. 작업 순서와 할 일별 규칙 카드, [검토 지침](skills/design/review.md)이 들어 있습니다. 프로젝트에 로컬 사본이나 지정된 태그가 있으면 그 버전을 먼저 씁니다.

## 시작하기

- **에이전트**는 스킬이 있으면 [SKILL.md](skills/design/SKILL.md)에서, 없으면 [DESIGN.md](DESIGN.ko.md)에서 시작합니다. 어떤 화면에서든 지킬 규칙과 [작업 순서](DESIGN.ko.md#작업-순서), [할 일에 따라 열 카드](DESIGN.ko.md#열-카드-고르기)가 나와 있습니다. 이 저장소를 고칠 때는 [AGENTS.md](AGENTS.md)를 먼저 읽으세요. 다른 저장소에는 [참조 문구](docs/ko/agents.md#프로젝트에-고정하기)를 추가할 수 있습니다.
- **사람**은 이유와 출처와 그림이 있는 [장](guide/ko)을 읽습니다. 장마다 주제가 하나씩이며, 모두 읽지 않아도 됩니다.
- **미리보기**를 보려면 저장소를 내려받아 `python3 scripts/build.py`를 실행한 뒤 [preview/index.html](preview/index.html)을 브라우저에서 여세요. 대화, 지출, 예약, 설정 화면을 라이트와 다크 테마에서 직접 눌러 볼 수 있습니다.
- **값의 원본**은 [tokens/](tokens)에 [DTCG 2025.10](https://www.designtokens.org/tr/2025.10/) 형식으로 있습니다. [design.resolver.json](tokens/design.resolver.json)은 파일을 묶고, 두 테마의 색, 터치와 마우스에 따라 달라지는 크기, 읽기 화면의 간격, 대비를 높였을 때의 색을 구분합니다. 지침의 표와 값, CSS는 모두 이 파일들로 만듭니다. 웹이 아닌 플랫폼에서는 [플랫폼별 토큰](guide/ko/platforms.md)을 읽거나 릴리스의 `tokens.json`을 쓰세요. `tokens.json`에는 계산을 마친 값이 모두 들어 있습니다.
- **지침 묶음**은 [최신 릴리스](https://github.com/taeyoon0137/design/releases/latest)의 `guide.zip`입니다. DESIGN.md, 스킬, 모든 장이 같은 폴더 구조로 들어 있어 인터넷 없이도 상대 경로로 연결된 장을 열 수 있습니다. 스킬에서 GitHub로 가는 링크는 인터넷 연결이 필요합니다.
- **웹 파일**은 [최신 릴리스](https://github.com/taeyoon0137/design/releases/latest)에서 받거나 `python3 scripts/build.py`를 실행해 `dist/`에 만드세요. `tokens.css`에는 값이, `controls.css`에는 완성된 컴포넌트가, `moves.js`에는 스크립트가 필요한 모션이 있습니다. `check.mjs`는 만든 화면을 브라우저로 열어 간격, 정렬, 위계, 대비를 측정합니다. `film.mjs`는 녹화한 영상에서 화면이 바뀐 순간을 찾아 [장면을 나란히 보여 줍니다](guide/ko/motion.md#움직임-확인하기). 기존 루트 CSS나 `src/style/`을 참조했다면 `tokens.css`로 바꾸세요.

## 디자인 기조

- [사용자가 볼 수 있는 단서](guide/ko/user-perspective.md)를 따라갑니다. 행동하기 전에 무엇을 알 수 있어야 하는지 정합니다.
- 화면의 모양을 정하기 전에 할 일, 필요한 정보, 순서, 묶음, 동작과 상태를 말로 정합니다. 같은 정보를 두고 화면을 여는 이유만 바꿔 봅니다. 제품에서 두 상황을 구분할 수 있을 때만 먼저 보여 줄 답을 바꿉니다.
- 사용자 경험은 첫 화면이 아니라 앱을 여는 순간 시작되고, 앱을 떠났다가 돌아올 때까지 이어집니다. 운영체제의 요소와 기기의 형태도 함께 설계합니다.
- 웹 페이지, 데스크톱의 창, 휴대폰에서 차례로 쌓이는 화면은 구조가 다릅니다. 뒤로 가기와 닫기가 무엇을 하는지부터 정합니다.
- 플랫폼이 제공하는 조작과 프로젝트의 공용 컴포넌트를 먼저 씁니다.
- 규칙마다 따르는 문서를 링크하거나 이 지침에서 정한 규칙이라고 적습니다.
- 함께 쓰는 것끼리 묶어 한 덩어리로 보이게 합니다. 상자를 썼는지가 아니라 눈에 묶여 보이는지가 기준입니다.
- 간격은 값이 아니라 관계로 정합니다. 이웃한 두 요소의 관계를 알면 간격이 정해지고, 바깥 간격은 안쪽보다 넓습니다.
- 위계를 먼저 정합니다. 제목은 굵게 쓰고, 분류 이름보다 핵심 내용을 담습니다. 제목만 붙인다고 묶음이 되지는 않습니다.
- 색은 용도에 맞게 고르고 절제합니다. 색을 아예 없애라는 뜻은 아닙니다. 종류나 상태, 누를 수 있는 곳을 알려 주는 색은 작은 면적과 옅은 톤으로 남깁니다. 다음에 누를 가능성이 큰 안전한 버튼 하나까지만 진하게 하세요. 행마다 버튼이 있으면 진한 버튼을 쓰지 마세요.
- 텍스트 스타일은 역할에 맞게 고릅니다. 강조는 절제하고, 행간은 글자 크기의 %로 정하며, 자간은 서체가 정한 그대로 둡니다.
- 서체는 Apple 기기의 시스템 서체인 SF Pro와 Apple SD Gothic Neo입니다. 조형적 완성도가 높고 중성적이지만 다른 운영체제에서는 쓰기 어렵습니다. Pretendard는 그런 곳에서만 이 서체를 대신합니다. 서체 파일은 넣지 않고 [공식 저장소](https://github.com/orioncactus/pretendard)를 링크합니다.
- 둥근 사각형을 기본으로 쓰고, 완전히 둥근 모양은 몇 곳에만 씁니다. 겹친 모서리는 중심이 같아 보이게 합니다.
- 아이콘은 채운 것을 먼저 쓰고, 글자가 먼저 읽히도록 색을 옅게 합니다. 아이콘의 크기로 위계를 나타내지 않습니다.
- 그림자는 다른 내용 위에 떠 있는 요소에만 넓고 은은하게 씁니다.
- 누르면 바로 반응하고, 모션은 무엇이 어디에서 와서 어디로 가는지 보여 줍니다. 같은 자리에서 다른 것으로 바뀔 때는 흐려졌다가 또렷해집니다.
- 화면을 만들 때 큰 글자와 같은 접근성 대응은 나머지가 모두 완벽해진 다음, 맨 마지막에 합니다.
- 온보딩은 작업 화면과 분리하고, 의미 없는 그림은 넣지 않습니다. 시안을 여러 개 낼 때는 아이디어가 서로 달라야 합니다.

이 요약이 지침과 다르면 [DESIGN.md](DESIGN.ko.md)와 각 장을 따르세요.

## 다른 저장소에서 사용하기

기획 문서에 [디자인 지침](https://github.com/taeyoon0137/design/blob/main/DESIGN.ko.md)을 링크하세요. 특정 버전을 유지하려면 프로젝트 지침(`AGENTS.md` 또는 `CLAUDE.md`)에 릴리스 태그가 들어간 링크를 남기세요. 넣을 문구와 업데이트 방법은 [다른 저장소에 적용하기](docs/ko/adoption.md)에 있습니다.

웹에서는 원하는 릴리스의 파일을 프로젝트에 복사하고 출처와 태그를 기록하세요. 패키지를 설치할 필요 없이 한 번만 가져오면 됩니다.

이 지침의 컴포넌트를 쓸 때는 두 CSS 파일과 `moves.js`를 모두 넣으세요. [화면 계획](guide/ko/planning.md#사양)을 먼저 적고, 계획한 부분의 클래스를 [웹 파일 전체 표](guide/ko/web-files.md#클래스-찾기)에서 찾으세요. 상태마다 계획과 비교하고, 이전 화면과 나란히 놓고 전체를 본 뒤 확인된 문제를 고치세요. 마지막에 `node check.mjs page.html`을 실행해 글자를 200%로 키운 화면도 검사하세요. Node.js 22 이상과 Chrome, Edge, Chromium 가운데 하나가 설치되어 있어야 합니다. `controls.css`는 페이지 전체의 버튼, 입력란, 목록, 대화상자 모양을 바꿉니다. 규칙이 모두 `@layer` 안에 있어서 프로젝트의 CSS가 항상 우선 적용됩니다.

이미 컴포넌트가 있는 프로젝트에는 `tokens.css`만 넣고 변수를 연결하세요. 아래 예시는 자신의 CSS 파일과 `tokens.css`가 같은 폴더에 있을 때 동작합니다.

```css
@import "./tokens.css";

/* 페이지 전체의 기본 글자색과 입력 컨트롤까지 바꿉니다. 페이지 일부에만 쓰려면
   :root를 .workspace로 바꾸고 data-design-theme도 그 요소에 지정하세요. */
:root { color-scheme: light dark; }
[data-design-theme="light"] { color-scheme: light; }
[data-design-theme="dark"] { color-scheme: dark; }

.workspace {
  background: var(--design-canvas);
  color: var(--design-text);
}
.workspace :focus-visible {
  outline: 2px solid var(--design-focus);
  outline-offset: 3px;
}
```

기본 테마는 운영체제 설정을 따릅니다. 앱에서 직접 전환할 때는 루트나 하위 영역에 `data-design-theme="light"` 또는 `data-design-theme="dark"`를 지정하세요. 하위 영역에 지정할 때는 그 요소에 `background`와 `color`도 함께 선언하세요. 글자색은 계산된 값이 상속되므로 변수만 바꾸면 이전 테마의 색이 남습니다.

회색은 두 세트이고, 제품마다 하나를 골라 섞지 않고 씁니다. 권장하는 기본은 옅은 푸른 톤이고, `html`에 `data-design-gray="neutral"`을 지정하면 화면 전체가 중성 회색이 됩니다. 하위 영역에는 따로 지정할 수 없습니다. 세트마다 `--design-gray-1`부터 `--design-gray-20`까지 있고, 평소에는 흰색과 검은색, 그리고 이 가운데 고른 여섯 단계만으로 충분합니다. 흰색과 검은색은 두 세트 모두 무채색입니다. 단계의 간격과 푸른 기를 정한 이유는 [색](guide/ko/color.md#두-가지-회색-팔레트)에 있습니다.

`tokens.css`는 기존 스타일에 영향을 주지 않도록 변수만 선언합니다. 그래서 스크롤 막대와 기본 입력 컨트롤의 테마를 정하는 `color-scheme`은 위 예시처럼 직접 넣으세요. 변수의 용도는 각 장의 [색](guide/ko/color.md#사양), [글자](guide/ko/typography.md#사양), [간격과 크기](guide/ko/layout.md#사양), [모서리, 블러와 그림자](guide/ko/shape-and-depth.md#사양), [모션](guide/ko/motion.md#사양) 표에, shadcn/ui와 연결하는 방법은 [적용과 업데이트](docs/ko/adoption.md#shadcnui)에 있습니다.

변수는 기기와 설정에 맞춰 자동으로 바뀝니다. 마우스나 트랙패드를 쓰는 기기에서는 글자, 컴포넌트 크기와 모서리가 한 단계 작아집니다. 대비 증가를 켜면 보조 글자와 컨트롤 테두리가 본문 글자색이 되고, 목록의 선이 진해집니다. 동작 줄이기를 켜면 이동이 바로 끝납니다. 앱 안의 스위치로 켤 때는 `html`에 `data-design-motion="reduce"`를 지정하세요. 투명도 줄이기를 켜면 배경 블러가 0이 됩니다. 이때 배경 블러를 쓰던 반투명 바는 `@media (prefers-reduced-transparency: reduce)`에서 불투명하게 바꾸세요. Safari와 Firefox는 이 설정을 아직 지원하지 않습니다.

## 참고

[Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/) · [shadcn/ui Sidebar](https://ui.shadcn.com/blocks/sidebar) · [shadcn/ui Dashboard](https://ui.shadcn.com/examples/dashboard) · [Geist Colors](https://vercel.com/geist/colors) · [Geist Table](https://vercel.com/geist/table) · [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [Material 3](https://m3.material.io/styles/typography/type-scale-tokens) · [Fluent 2](https://fluent2.microsoft.design/typography) · [Radix Themes](https://www.radix-ui.com/themes/docs/theme/typography) · [DTCG](https://www.designtokens.org/) · [DESIGN.md 규격](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md)

색상과 간격은 이 지침에서 정한 기본값입니다. 예제는 직접 만들었으며 별도의 서체나 아이콘 패키지를 포함하지 않습니다.

## 라이선스

디자인 지침, 예제와 CSS는 [MIT 라이선스](LICENSE)로 제공합니다. 사본이나 주요 부분을 배포할 때는 저작권과 라이선스 고지를 함께 넣으세요.
