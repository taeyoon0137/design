# 저장소 작업 방식

## 브랜치와 검토

작업 브랜치는 현재 develop의 최신 커밋에서 만드세요. 만들기 전에 기준 브랜치를 확인하고 `git check-ref-format --branch <name>`을 실행합니다. 이름은 feat/, fix/, docs/ 가운데 하나로 시작하고, 뒤에 짧은 주제를 소문자 kebab-case로 붙입니다. develop은 통합용, main은 릴리스한 상태를 남기는 용도로 유지합니다. 작업 PR은 develop으로 엽니다. 실제 diff를 검토하고, 결정마다 하나의 커밋으로 스쿼시해 develop에 합칩니다. 릴리스할 때는 검증한 develop 커밋을 fast-forward로 main에 올립니다. 이미 공유한 커밋 기록은 되도록 다시 쓰지 않습니다.

지침은 작게 유지하세요. 규칙의 원본은 docs/guide/의 장뿐입니다. 규칙을 바꾸면 docs/ko/의 국문과 docs/rules/에 있는 에이전트용 카드까지 같은 내용이 되어야 끝난 것입니다. 피드백을 반영한 변경에는 실제로 본 문제, 다시 쓸 수 있는 결정, 확인하는 방법을 적습니다. 토큰이나 권장 사항이 바뀌면 이 지침을 쓰는 쪽에 어떤 영향이 있는지 기록합니다. 에이전트 지시문은 영문으로 씁니다. 사람이 읽는 글은 모두 영문과 국문으로 두고, 같은 PR에서 함께 바꿉니다.

## 검증

Python 3.9 이상, Node.js 22 이상, 그리고 Chrome, Edge, Chromium 가운데 하나가 있어야 합니다. 저장소 루트에서 실행하세요. 따로 설치할 것은 없습니다. 웹사이트만 예외로 `cd site && npm ci --ignore-scripts && npm run check`를 실행합니다.

```sh
python3 scripts/build.py
(cd dist && shasum -a 256 -c *.sha256)
for file in src/*.js src/*.mjs preview/*.js; do node --check "$file"; done
for dir in . tokens; do test "$(readlink $dir/CLAUDE.md)" = AGENTS.md || echo "$dir/CLAUDE.md is no link"; done
git diff --check
git diff --cached --check
```

토큰이 형식에 맞지 않거나 라이트와 다크 또는 터치와 커서의 토큰 이름이 서로 다르면 빌드가 멈춥니다. 두 회색 팔레트 중 하나에서라도 색 역할이 대비 기준에 못 미치거나, 어느 한 바탕에서라도 회색의 색조가 팔레트와 다르면 멈춥니다. 테마, 팔레트, 대비 설정에 따라 한쪽에 있는 변수가 다른 쪽에 없어도 마찬가지입니다. 행간이 범위를 벗어나거나 모서리 값이 함께 쓰는 크기에 맞지 않아도 빌드가 멈춥니다. 파일에서 존재하지 않는 변수, 클래스, 파일, 절을 참조해도 멈춥니다. 장에서 없는 토큰을 쓰거나 지침 밖의 저장소 파일을 상대 경로로 링크하면 빌드가 멈추고 문제가 있는 곳을 한꺼번에 보여 줍니다. DESIGN.md에서 갈 수 없는 장이나 docs/rules/의 어느 카드에도 나오지 않는 장, 작업별 색인에서 빠진 카드가 있어도 마찬가지입니다. 빌드 결과가 용량 제한을 넘어도 같은 방식으로 알립니다. 한도는 DESIGN.md가 24,000바이트, SKILL.md가 15,000바이트, review.md와 카드 한 장은 각각 5,000바이트입니다. 다른 사이트로 가는 링크는 열어 보지 않습니다. `python3 scripts/build.py --check`는 파일을 쓰지 않고 검사만 합니다. DESIGN.md나 guide/, skills/가 tokens/와 docs/에서 만든 결과와 다를 때, 장의 절이 바뀌었는데 docs/rules/의 카드를 대조하지 않았을 때, 국문 절의 링크, 토큰, 그림, 목록, 표, 규칙이 영문과 다를 때, 국문 절이 영문의 이전 버전을 옮긴 것일 때도 실패합니다. Check 워크플로가 이 명령을 실행하므로 DESIGN.md와 guide/, skills/도 변경과 함께 커밋하세요.

tokens/나 src/를 바꿨으면 웹사이트를 빌드하고, 거기에 나오는 컨트롤을 라이트와 다크에서, 넓은 화면과 너비가 320 CSS px인 화면에서 각각 시험하세요. 터치와 마우스, 키보드를 모두 써 보세요. 6단계에서 바뀐 것을 쓰는 페이지에 `node src/check.mjs page.html`을 실행해 글자를 200%로 키운 화면까지 검사합니다. 문서를 바꿨으면 링크를 검토합니다. Check 워크플로는 토큰, DESIGN.md, guide/, skills/와 그 링크, JavaScript 문법, 그리고 CLAUDE.md가 AGENTS.md로 연결되는지를 확인합니다. 웹사이트도 빌드하며 깨진 링크가 있으면 실패합니다. 페이지를 열어 보지는 않습니다.

## 릴리스

1. 사용자에게 보이는 변경마다, 그 변경을 담은 PR에 [changeset](../../.changeset/README.md)을 추가합니다. `python3 scripts/changeset.py`를 실행하면 아무것도 바꾸지 않고 미리 볼 수 있습니다. 버전은 가장 큰 변경에 맞춰 올라갑니다.
2. 승인을 받으면 main을 검증이 끝난 develop의 최신 커밋까지 fast-forward합니다. 명령은 `git push origin origin/develop:refs/heads/main`입니다. 실행하면 바로 게시되므로 릴리스할 때만 실행합니다.
3. 나머지는 Release 워크플로가 합니다. changeset에서 버전을 정하고, 내용을 CHANGELOG.md로 옮기고, 빌드를 검증한 뒤 main과 develop에 함께 커밋합니다. 그런 다음 LICENSE와 dist/에 있는 파일로 GitHub 릴리스를 게시합니다. dist/에는 DESIGN.md, skills/, guide/, 국문판, LICENSE를 담은 guide.zip, 두 스킬을 담은 skill.tar.gz, CLI와 MCP용 design.pyz, 모든 토큰의 최종 값을 담은 tokens.json, 웹 파일이 있고, 파일마다 SHA-256 체크섬 파일이 따로 붙습니다. DESIGN.md의 링크는 장들이 곁에 있어야 열리므로 DESIGN.md만 따로 게시하지 않습니다. changeset이 없으면 아무것도 릴리스하지 않습니다. 그사이 develop이 앞서 나가 워크플로가 멈추면 main을 다시 fast-forward합니다. 커밋한 뒤에 멈추면 main에서 다시 실행합니다.
4. 이제 develop에 릴리스 커밋이 있으므로 develop을 pull합니다. 내려받은 파일을 그 리비전과 대조해 검증합니다. 게시한 태그가 다른 커밋을 가리키게 바꿔서는 절대 안 됩니다.

Vercel이 이 저장소와 연결되어 있어, main이 바뀔 때마다 site/를 [design.taeyoon.xyz](https://design.taeyoon.xyz)에 게시합니다. 국문 페이지는 /ko 아래에 있습니다. 빌드에 실패하면 사이트는 이전 상태로 남습니다. 다른 브랜치는 게시하지 않습니다. Preview 워크플로는 preview/와 웹 파일만 [GitHub Pages](https://taeyoon0137.github.io/design/)에 게시합니다.

dist/는 Git이 추적하지 않게 두세요. 같은 리비전을 같은 Python으로 빌드하면 guide.zip은 언제나 바이트까지 같습니다. 웹 파일은 minify하지 않은 UTF-8 파일이며, import, 외부 자산, 의존성이 없습니다.
