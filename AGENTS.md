# Working on Design

This repository is a small design guide, its design tokens, finished controls for the web and a preview, for personal projects and open-source libraries. Keep it small. Keep CLAUDE.md as a relative symlink to AGENTS.md.

## Before editing

- Read the request. Inspect the current branch, staged and unstaged changes and untracked files. Preserve unrelated work.
- Read [the workflow](docs/workflow.md) before branch, commit, PR or release operations. Publish only within the user's authorization.
- Read [DESIGN.md](DESIGN.md) before design work, with the chapters it names for the task, and [the adoption guide](docs/adoption.md) before downstream integration or feedback.

## Where things go

| Change | Edit | Keep in step |
| --- | --- | --- |
| Design rule | The chapter in docs/guide/ that owns the subject. The chapters are the only source of the rules | Its Korean in docs/ko/, its short form in docs/design.md, the summary in README.md and README.ko.md, and preview/ where the rule is visible |
| Order of work, which chapter to read, short forms | docs/design.md, the entry | The chapters it links to |
| Picture or film in the guide | Its source in figures/, taken with [the tools there](figures/README.md) into guide/figures/, named like the comment that asks for it. The same picture with Korean words has the same name in guide/ko/figures/. Two sides or themes also have docs/figures/name.md | The words for people who cannot see it, in that file or in the comment |
| Korean text | The same file under docs/ko/, or README.ko.md. The English one decides | [The section below](#two-languages), and the terms in docs/ko/terms.md |
| Token name or value | tokens/ | preview/ and the CSS examples in README.md and docs/adoption.md, in both languages, when a name changes. The Korean of a new `$description` in docs/ko/words.json. State the migration in the changeset. |
| How tokens become CSS, DESIGN.md and guide/ | scripts/build.py | The sections below |
| How a control looks or moves on the web | src/controls.css, src/moves.js | The guide decides. The examples and the table in docs/guide/web-files.md, and preview/ |
| How a page is measured | src/check.mjs | Check and report in docs/design.md, the chapter that states the limit, and the sources in docs/measuring.md |
| Demonstration screens | preview/ | People and agents copy them, so they use only what the web files offer |
| The website | site/, made from DESIGN.md, guide/, preview/ and dist/, in both languages. Never copy a rule into it. Its own words are in site/build.mjs and site/site.js, and their Korean in site/ko.json and site/site.js | [The workflow](docs/workflow.md#release), which says how it is published |
| How people use the guide with an agent | docs/agents.md, also a page of the website | The [consumer skill](skills/design/SKILL.md) |
| How other projects adopt the guide | docs/adoption.md | The [consumer skill](skills/design/SKILL.md), which links here instead of copying the rules |

DESIGN.md, DESIGN.ko.md, the chapters in guide/ and dist/ are generated. Never edit them. Only guide/figures/ and guide/ko/figures/ are not made by the build, but from the sources in figures/. After a change to tokens/, docs/ or src/, run `python3 scripts/build.py` and commit DESIGN.md, DESIGN.ko.md and guide/ with it, but never dist/. Keep product exceptions in the consuming project. Use public, synthetic examples.

## Changing a token

- The files follow [DTCG 2025.10](https://www.designtokens.org/tr/2025.10/). tokens/design.resolver.json lists them. Five choices change values: `theme` (light, dark), `gray` (blue, neutral), `pointer` (touch, cursor), `screen` (working, reading) and `contrast` (normal, more). The two files of a theme or a pointer hold the same names. The files for more contrast and for reading hold only what may change.
- A token becomes the CSS variable of the same path: `space.1` is `--design-space-1`. Colors drop the first word: `color.canvas` is `--design-canvas`. The `response` and `damping` of a spring become one variable. `measure` is a number that becomes `em`, a unit the format does not have. `size.symbol` becomes `rem`, so a symbol grows with the text beside it. Text sizes, line heights and letter spacing get no variable, because screens use the roles in `type`.
- `$value` holds what every tool can read. What the format has no place for goes under `$extensions`: a line height is managed as `percent` 150 next to the `$value` 1.5. Change both. The build fails when they differ or leave their `range`.
- The two palettes of gray are tokens/gray.blue.tokens.json and tokens/gray.neutral.tokens.json, with 20 steps for each theme. A solid gray in the other files points to a step, such as `{gray.light.6}`, never to a value. Take one of the everyday steps, and another only where these miss a contrast. Write a see-through gray without a hue: scripts/build.py gives it the hue that the palette has at the lightness people see. If you change a step, keep the green of both palettes the same, and draw the whole row again to see whether the distances still look even. White and black get no hue. A see-through gray gets a form for each ground, such as `--design-fill-on-surface`. Where more contrast makes it solid, the build gives every form that solid color. In src/controls.css, a picture that needs a gray writes `{control}` for the token.
- `$description` is printed as the "Use for" column of the tables in the chapters.

## Writing rules in docs/design.md and docs/guide/

docs/design.md becomes DESIGN.md, the entry. Every page in docs/guide/ becomes the page of the same name in guide/, and its Korean one the page of the same name in guide/ko/. A release packs them into guide.zip with their folders.

- Link the way the finished files lie: `guide/layout.md#align` from the entry, `color.md` or `../DESIGN.md#web-files` from a chapter. Every page has to be reached from the entry. Link to a file outside the guide by its address on GitHub, because people also get the guide without the repository.
- Notes for writers are HTML comments. The build leaves them out, except in code. `<!-- pending: … -->` marks an open question. `<!-- figure: name | what it shows -->` on a line of its own becomes guide/figures/name.png or name.svg as soon as that file exists, and `<!-- video: … -->` becomes a link to name.mp4.

Write `{{radius.sm}}` for the value of a token, `{{font.line-height.body.range}}` for a `range` or `apple` under its `$extensions`, `{{space}}` for all values of a group and `{{table color}}` for a table (color, type, size, gap, inset, radius, motion, blur, or rest for what the start of DESIGN.md cannot hold). A value that differs with a mouse or in dark is printed as "14 px (10 px with a mouse)". Do not type a value that a token holds. DESIGN.md holds every token, for every platform: at its start in the [DESIGN.md format](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md), and in a table under Tokens what that format has no key for. The web files and tokens.json in dist/ are made from the same tokens.

DESIGN.md must make sense when read alone, including by a smaller model, and a chapter must make sense after DESIGN.md. Keep the table that says which chapter to read exact, down to the section, so that nobody has to read more than the task needs. State one action per rule. A rule comes only from a document or from a decision by the owner of this guide. Link it to the document, and say no more than the document says, or mark it as a decision of this guide. If it has neither source, leave it out. Add the reason when it is not obvious, and give a concrete value or example instead of words such as "appropriate". Add a rule only for a problem that has come up more than once. Remove or merge a rule before adding one that overlaps it.

## Two languages

English is the source. Every rule, page, picture text and README also exists in Korean, and a change to one is finished only when the other says the same. Write the English first, then the Korean in the same commit.

- docs/ko/ has the same files as docs/, with the same sections in the same order, and in each section the same links, tokens, pictures, lists, tables and number of rules. The build compares them. `python3 scripts/build.py` only reports what is behind, and `--check` fails.
- The Korean of docs/design.md and docs/guide/ keeps the links of the English source, such as `color.md#the-steps`. The build turns them into the Korean page and its Korean section. README.ko.md and docs/ko/adoption.md, agents.md, measuring.md and workflow.md are read as they are, so they hold the real links.
- docs/ko/seen.json holds a hash of the English section each Korean one was written from. When you have brought the Korean in line, run `python3 scripts/build.py --translated docs/guide/color.md`, and never before you have read both.
- Write Korean as if it had been written first in Korean. Follow [the terms and sentences](docs/ko/terms.md) and the Korean part of docs/guide/writing.md. AGENTS.md, the skill, the changelog and code are only in English.

## Before finishing

Review the diff and run the relevant [checks](docs/workflow.md#verify). For user-visible changes add a [changeset](.changeset/README.md) and preview it with `python3 scripts/changeset.py`. Report what was verified and any remaining limits.
