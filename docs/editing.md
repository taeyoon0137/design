# Writing the guide

docs/design.md becomes DESIGN.md, the entry. Every page in docs/guide/ becomes the page of the same name in guide/, and docs/ko/ becomes DESIGN.ko.md and guide/ko/. The skill for agents, skills/design/, is made from docs/design.md, docs/skill.md, the cards in docs/rules/ and tokens/. A release packs all of it into guide.zip, and both skills into skill.tar.gz.

## Who reads what

| | For | Holds | Limit |
| --- | --- | --- | --- |
| docs/design.md | Everyone, first | The order of work, the rules for every screen, which card to open | DESIGN.md at most 24,000 bytes |
| docs/skill.md | Agents, when the skill is called | Steps and task index from docs/design.md, plus the rules for every screen | SKILL.md at most 15,000 bytes |
| Look at it in docs/skill.md | Agents, before the first capture or review. Reuse while current | How to capture, inspect, compare and report | review.md at most 5,000 bytes |
| docs/rules/name.md | Agents, while they build the thing the card is named after | Named cases, actions, checks and short code fragments | At most 5,000 bytes built |
| docs/rules/user-perspective.md | A choice about what people need, including work without a screen | The build also publishes the same card as skills/user-perspective/SKILL.md with its first paragraph as the description |
| docs/guide/name.md | People, and an agent whose case no card settles | Reasons, sources, exceptions, pictures | None, but keep one subject |

## Rules in a chapter

- State one action per rule. Add the reason when it is not obvious, and give a concrete value or example instead of words such as "appropriate".
- A rule comes only from a document or from a decision by the owner of this guide. Link it to the document, and say no more than the document says, or leave it without a link if the owner decided it. Do not write in the text that a rule is a decision of this guide: people read rules, not where each one came from, and [the front page](design.md) says once what a missing link means. Name such a rule in your report. If it has neither source, leave it out.
- Add a rule only for a problem that has come up more than once. Correct the existing rule if it already covers the case. Keep every obligation, condition and exception. Record the old place, new place and reason for each move. Block a change that leaves one without a home.
- Two chapters never answer the same case. One owns it, the other links to it.

## Cards in docs/rules/

- Start with the owning chapters, for example `<!-- chapters: controls, writing -->`. One card covers one task or part. Begin with what people need and why the decision depends on it. Put required conditions on the card even if another card repeats them.
- Write a row as **case | action, reason, nearest exception and test**. Name the trigger in the words of the task. Use “if” when a short name hides a condition. Give one direct action. Say why the value fits, where it stops applying and what to see or try. A shared reason or test can stand beside the table. Put specific cases before general ones in a first-match table. Use questions to inspect the result.
- Here is a row from the [search](rules/search.md) decision.

  | What | Rule |
  | --- | --- |
  | One source still searching | Keep results visible and show the wait. A match may still arrive. Give an empty answer only if every source succeeds without a match. On partial failure keep results and offer retry. Test by delaying one source when the first has no matches |
- Use only rules from the chapters and names that exist in the supplied parts. A short fragment can show one decision. Keep finished screens out. The chapter holds the full sources and pictures. Keep the card’s chapter link and related tasks. Never drop a standard because agents usually get it right.
- Put recurring web fixes into src/controls.css. Measure pages with src/check.mjs. Automate only what can be tested. A **Fix** needs evidence. A **Look** needs inspection and an answer. Keep the requirement in the guide. Test a permitted neighbor as well as the fault, preserve function and rerun.
- Edit the six steps, task index and rules for every screen in docs/design.md. The build inserts them at `{{steps}}`, `{{cards}}` and `{{common}}` in docs/skill.md. Keep only skill-specific details beside them. Leave capture commands under **Look at it** so a question alone needs no review file. Measure the installed UTF-8 file including the header, expanded tokens and links. Above 5,000 bytes split by task or remove repetition after accounting for every rule. Never squeeze sentences to fit.
- After a chapter changes, compare every affected card against the changed sections and check removed headings. After comparing both languages, use `--translated` with the reviewed English paths. Record reviewed **card** paths with `python3 scripts/build.py --ruled docs/rules/color.md`, for example. An empty path list marks everything. The two seen.json files track source versions. A matching hash cannot prove the meaning survived. Rebuild and run `python3 scripts/build.py --check`.

## Why the files for agents are built this way

These are reasons to try the method. None gives a rule limit for this guide or proves that either size of model will build a better screen.

| Measurement and limit | Decision to test |
| --- | --- |
| Local logs, December 2026. We saw cuts near 10,000 tokens or 30,000 characters. Smaller requests of 2,500–5,500 tokens lost the middle too | Read one card at a time. Check continuity and reopen missing ranges. File size never guarantees a full read |
| In a December 2026 comparison, both graders marked omissions in 14 of 62 answers. In 13 of the 14 runs the full primary card was in the tool output. This does not tell us what the model used | Check the action, reason and exception in the answer and in the work. Count how much a question loads separately from how much a screen needs |
| [Skill Following](https://arxiv.org/abs/2609.00549) compared the same coding and math tasks across 17 models. The overall advantage of retrieval could reverse on matched tasks | Test the same task with and without the skill. Record what was opened before looking at the result |
| [IFScale](https://arxiv.org/abs/2507.11538) found 68% at best with 500 keywords. [Eliav](https://arxiv.org/html/2607.19257) found Haiku 4.5 met all 40 essay rules in 11.9% of cases and all 80 in none. Both are preprints | Show the route first and reopen small groups at use. Keep every rule |
| [Vercel](https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals) reports 53% with no guide or an installed skill, 79% with a trigger, 100% with a project index on framework tests. Sample size unknown. [CTXbench](https://arxiv.org/abs/2602.11988) found an inconclusive 2.4% gain with developer files on 138 issues (p=.21). Extra context costs time | Put the explicit call in [project instructions](agents.md) and keep one generated task table to avoid drift. Check whether agents actually open it |
| [SkillsBench](https://arxiv.org/html/2602.12670) reports 33.9% rising to 50.5% with curated skills on 87 tasks. In [Signal or Noise](https://arxiv.org/html/2608.23067) all four models lost 1.6–4.1 points on first attempts across 50 web projects with injected skills | Test the guide against no guide. Neither result measures appearance |
| [Workday](https://arxiv.org/html/2609.35692) reports description-first selection lifted one small model from .29 to .64 at 50 skills but cut .68 to .38 at 20. [SkillRet](https://arxiv.org/html/2605.05726) found all three skills in the top ten for just 42.1% of three-skill queries after training | Keep direct links, common checks and companion triggers. Rescan after edits. Follow [Anthropic’s advice](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices) on a short entry, one level of links and rerunning checks |
| [Zoro](https://arxiv.org/html/2604.15625) had two engineers judge nine tasks, one run each. Adherence was 51% with standing rules, 55% with ticks alone, 68% with rules at steps and 80% with evidence at about four times the tokens. [Step delivery](https://arxiv.org/html/2610.07817) gained 6.5 points on answers plus procedure for Ministral 8B, but only 2.3 on answers alone. Three larger models lost 2.5–4.7 points on answers. Enforcement also changed | Show all steps up front. Check each path against the request and a real result. Keep the plan revisable |
| In [VIS-GEN](https://arxiv.org/html/2609.26208) two annotators preferred staged work on 75.6% of 1,000 chart pairs. They also judged function. Planning, alternatives and checks changed together | Try the steps together. Test their individual effects before attributing a gain |
| [Policy wording](https://arxiv.org/html/2611.04367) favored direct wording on Sonnet but explanation on gpt-oss for one Python rule. [AgentIF](https://arxiv.org/html/2505.16944) found over 30% of conditional errors on four models cleared when the condition was removed | Name the case. Keep the condition, direct verb and short reason. Test near misses. Neither study compares our two row forms |
| [Figma](https://www.figma.com/blog/the-benefits-of-code-connect-in-mcp/) reports median model ratings of 3 versus 2 out of 4 for component reuse across 27 tasks. [Aurora](https://www.intodesignsystems.com/blog/measure-design-system-ai-readiness) reports only 10 of 55 compiled against published types after two changes | Supply parts, verify names and compile in the consuming project |
| [ContextCov](https://arxiv.org/html/2603.00822v2) found no actionable violations on 88.3% of patches with checks during work, 67% plain and 50.3% with reflection on 300 tasks. The checks also graded them. [CodeAssure](https://arxiv.org/html/2611.29162) counted 29 removals without deletion checks and two with them in 125 runs each | Check during work and before handoff. Retest retained functions separately |
| [Microsoft](https://microsoft.github.io/a11y-llm-eval-report/) tested eight models on 32 prompts. Selected accessibility checks passed in 12% untreated, 60% with basic instructions, 82% with a skill and 86% after review. Effort varied | Test by keyboard as you build. The owner puts assistive technology and accessibility settings last, once everything else is perfect. Test keyboard and assistive use manually as well as with tools |
| [SWE-chat](https://arxiv.org/html/2610.31778) estimated 19% or 24.5% constraint loss by judge across 44 sessions. [Governance Decay](https://arxiv.org/html/2606.22528) found replay helped after aggressive shortening on synthetic tasks | Log the next test. Check the request, reasons and changes. Retrieve pictures only for unresolved checks or comparisons. Verify recovery separately |
| [WebCraftBench](https://arxiv.org/abs/2609.15387) explored running apps for 369 requests. Different models led on appearance, usability and requirements | Try the actual path, including failure and return. Keep the evidence for each request separate from the owner’s choice between pictures |
| [VisualBench](https://arxiv.org/html/2610.34577) reports −3.2 points net preference with initial verification instructions and +2.7 with early rechecking. Independent review gained more. [DesignRepair](https://arxiv.org/abs/2411.01606) had 26 people rate 20 projects. Attractiveness rose from 3.04 to 3.92 out of 5, without an equal-effort control | Compare the whole again after local repairs. Only the owner chooses from matched pictures |
| In our December runs critics found 5–18 faults even in accepted work. The owner rejected the finished examples. A tool that wrote beside the skill failed in a read-only installation | No fault agents or finished examples. Keep the cache in the temporary folder |

[Scout](https://arxiv.org/pdf/2001.05424) helped 18 designers explore more varied layouts of similar quality. [Dow and colleagues](https://hci.stanford.edu/publications/2010/parallel-prototyping/ParallelPrototyping2010-final.pdf) found benefits from comparing early alternatives for web ads. Neither shows that a count of ideas ensures quality. Compare arrangements against one visit before dividing the work. Keep the same decision available in the skill and its card. [Codex](https://developers.openai.com/codex/skills/) and [Claude Code](https://code.claude.com/docs/en/skills) select skills on demand.

Compare the earlier and current wording with the same tasks, tools and budgets. Check actions, reasons and when to abstain. Read logs first for missing cards, clipped output and lost exceptions after shortening. Test transfer separately with small and large models, including a comparison with no guide. A quiz cannot establish visual quality. Follow AGENTS.md for isolation and owner review.

## Links, notes and tokens

- Link the way the finished files lie: `skills/design/rules/list.md` or `guide/layout.md#align` from the entry, `color.md` or `../DESIGN.md#web-files` from a chapter. In docs/rules/, write `color.md` for a card, `../guide/color.md` and `../DESIGN.md#web-files`. The build turns them into links that work in the skill. Every page has to be reached from the entry. Link to a file outside the guide by its address on GitHub, because people also get the guide without the repository.
- Notes for writers are HTML comments. The build leaves them out, except in code. `<!-- pending: … -->` marks an open question. `<!-- figure: name | what it shows -->` on a line of its own becomes guide/figures/name.png or name.svg as soon as that file exists, and `<!-- video: … -->` becomes a link to name.mp4. The same picture with Korean words has the same name in guide/ko/figures/. Two sides or themes also have docs/figures/name.md. Use invented titles, names and text in examples. Check the artwork, its alternative text and its caption together in both languages and themes. Check all visible controls, even when the example teaches only one of them.
- Do not type a value that a token holds. Write `{{radius.sm}}` for the value of a token, `{{font.line-height.body.range}}` for a `range` or `apple` under its `$extensions`, `{{space}}` for all values of a group and `{{table color}}` for a table (color, neutral, contrast, gray, type, size, gap, inset, radius, motion, blur or rest). A value that differs with a mouse or in dark is printed as "14 px (10 px with a mouse)". A sample of code keeps typed values, because the build fills in none there. Name the token in a comment beside each.
- The start of DESIGN.md holds the tokens most screens need, in the [DESIGN.md format](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md). docs/guide/platforms.md has the others.

## Korean

- docs/ko/ has the same files as docs/, except docs/rules/, docs/skill.md and this page. Each has the same sections in the same order, and in each section the same links, tokens, pictures, lists, tables and number of rules. The build compares them. `python3 scripts/build.py` only reports what is behind, and `--check` fails.
- Write the English first, then the Korean in the same commit. Write it as if it had been written first in Korean. An example shows what a Korean product would show, such as won, square meters, and Korean names, streets and dishes. It stands for the same case and does not translate the English one. Bold stays on the same words. Follow [the terms and sentences](ko/terms.md) and the Korean part of docs/guide/writing.md.
- The Korean of docs/design.md and docs/guide/ keeps the links of the English source, such as `color.md#the-steps`. The build turns them into the Korean page and its Korean section. README.ko.md and docs/ko/adoption.md, agents.md, measuring.md and workflow.md are read as they are, so they hold the real links.
- docs/ko/seen.json holds a hash of the English section each Korean one was written from. When you have brought the Korean in line, run `python3 scripts/build.py --translated docs/guide/color.md`, and never before you have read both.

## Where things go

| Change | Edit | Keep in step |
| --- | --- | --- |
| Design rule | The chapter in docs/guide/ that owns the subject. The chapters are the only source of the rules | Its Korean in docs/ko/guide/, the cards in docs/rules/ that name the chapter, and the summary in README.md and README.ko.md |
| Order of work, rules for every screen, what to read | docs/design.md, the entry | docs/ko/design.md |
| Picture or film in the guide | Its source in figures/, taken with [the tools there](../figures/README.md) | The words for people who cannot see it, and the Korean picture |
| Token name or value | tokens/ | The CSS examples in README.md and docs/adoption.md when a name changes. State the migration in the changeset |
| How tokens become CSS, DESIGN.md, guide/ and skills/ | scripts/build.py | |
| How a control looks or moves on the web | src/controls.css, src/moves.js | The guide decides. The examples and the table in docs/guide/web-files.md |
| How a page is measured | src/check.mjs | Check and report in docs/design.md, the chapter that states the limit, and docs/measuring.md |
| The website | site/, made from DESIGN.md, guide/ and dist/. Never copy a rule into it. Its own words are in site/build.mjs and site/site.js | Their Korean in site/ko.json and site/site.js |
| How an agent uses the guide | docs/skill.md, which is the [skill](../skills/design/SKILL.md), and the cards in docs/rules/. First read [why they are built this way](#why-the-files-for-agents-are-built-this-way) | docs/agents.md, which tells people about it |
| How other projects adopt the guide | docs/adoption.md | docs/skill.md, which links there |

## Judge a screen

For every screen made here: the website, a figure, a screen that agents will copy. Work from the picture, not from the code. The steps are those of all projects: [Look at it](skill.md#look-at-it). Here comes on top:

- **Broken and good are two judgements.** The tool and a photograph can prove that a screen is broken. Mend it before anybody sees it. No tool, no count of faults and no agent proves that a screen is good, and fewer faults do not make it better. The owner says so, from pictures side by side.
- **Look at others first.** Before you draw, see how well-made apps arrange the same kind of screen, on Mobbin in the browser that is signed in there (it has films of whole flows), and look at photographs of any real thing you draw. Take well-made ones, not merely famous ones. Their pictures and names stay out of this repository.
- **Look at the criteria three times, and one failure is a reset.** Before the owner sees a screen, assess each state against the cards three times yourself. Use the same full picture for all three passes while it is visible. If the arrangement fails, begin it again and do not repair. Send no agents to search for faults. They find some in every screen, and mending them adds words and lines. For each state, ask whether you could defend it if the owner asked *you call this well done?* If not, it has failed.
- **A failed try proves nothing about the idea.** The reset throws away the arrangement, not the idea. Never turn your own failure, or its cure, into a rule before it has passed.
- **Restrained means composed.** If a screen looks merely white, the arrangement is missing: content at the size for reading, two hard edges, white on one side. [Aesthetics](guide/aesthetics.md#empty-space) says how. Never cure it with a picture, large letters or a gray ground.

Check each fault on other screens that share its cause within the requested work. Report wider risks separately.

## Work with other agents

| You want | The agent gets | The result is good when |
| --- | --- | --- |
| A screen that others will copy | The task, the guide, and how well-made apps arrange the same kind of screen. Where the guide leads to a worse picture, the agent leaves the guide and says where | The owner has chosen it |
| To know whether the guide works | The guide and the task. Nothing else | The owner prefers its picture to one made without the guide, without knowing which is which |

- **A design rule never stands only in your message to an agent.** Write it into the guide first, then start the agent.
- **If the picture is weak, doubt the guide first.** The agent did what it says. Find the sentence that led there and correct it before you add one. If two rules overlap, give each standard its place first and merge them then. Start again after that.
- **Read the log of a test before its answer:** which files and pictures it opened, and which steps it left out.
- **Nothing the owner has not chosen is given to agents as an example.** What he rejects is taken out at once, before any other work goes on.
- **Begin no further round of agents** before the owner has seen the result of the last one.
- **A test agent can reach only its own folder.** Check that before you start it.
