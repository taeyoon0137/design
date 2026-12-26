# Agents

Install both skills from your project folder. Check for existing copies before unpacking. Keep the two folders at the same revision.

## Add the skill

Codex

```sh
mkdir -p .agents/skills &&
curl -fsSL https://github.com/taeyoon0137/design/releases/latest/download/skill.tar.gz |
  tar xz -C .agents/skills
```

Claude Code

```sh
mkdir -p .claude/skills &&
curl -fsSL https://github.com/taeyoon0137/design/releases/latest/download/skill.tar.gz |
  tar xz -C .claude/skills
```

Use `$user-perspective` in Codex or `/user-perspective` in Claude Code for a decision about what someone needs, even without a screen. For screen work, `design` includes the same [card](../skills/design/rules/user-perspective.md). Carry the answer into the current step. Read it once. A question alone starts no build or capture.

## Look up one rule with MCP or the CLI

Keep the project’s pinned skill. For the same material through a tool, use Python 3.9 or later and `design.pyz` from the same [release](https://github.com/taeyoon0137/design/releases) as the skill. In a checkout, `python3 scripts/build.py` makes both in `dist/`. Keep the file in a permanent folder. From that folder, run the command for your agent once.

```sh
codex mcp add design -- python3 -I "$PWD/design.pyz" mcp
claude mcp add --scope user --transport stdio design -- python3 -I "$PWD/design.pyz" mcp
```

The same four tools work offline at the command line. Use a word in English or Korean to find a task. Open each applicable card in full. The cards are in English. Chapters include the reasons, exceptions and links to the original sources in both editions. Use `read_reference index` for paths, `read_reference skill` for the order of work and `read_reference review` before a visual check.

```sh
python3 -I design.pyz find_rules search
python3 -I design.pyz read_card search
python3 -I design.pyz read_reference 'guide/search.md#the-moments-of-a-search'
python3 -I design.pyz find_tokens radius.sm
```

For long sections, follow the page number with `--page 2` or the MCP field `page`. Keep reading until the last page. Compare the guide ID in SKILL.md with the one in `find_rules`. Pass it as `--revision` or the MCP field `revision` to reject a mismatch. If they differ, use the project’s files. Update the skill and archive together, then reconnect the server.

Lookups read the bundled text only. They cannot change a project, open pictures, build an app or run checks. Keep the full guide for pictures and the skill folder to read cards without the tool.

## Ask for a screen

Say who opens the screen, why now and what they need to see first.

```text
$design Build a phone screen for this month’s bills. Before payday I check what’s due next, when and how much. I rarely edit a bill.
```

To review without changing anything, give the agent a task to try.

```text
/design Review the settings on a phone and in a wide window. Can someone turn off email without losing reminders? Show me where you got stuck. Leave the code alone.
```

For alternatives, say what should vary.

```text
$design Show three ways to start pairing a device. Each should solve a different problem someone might have at the first step. Changing colors alone doesn’t count.
```

## Keep it in the project

Check the path to the skill, then add the lines below to the project instructions so you can omit the command. Commit the skill folder to share the same version.

Codex · `AGENTS.md`

```md
For UI questions, plans, builds, edits and reviews, use the local design skill.
A feature that changes what people see or do counts as UI work. Resolve open needs with user-perspective before splitting the work. Reuse the decision in design.
Use .agents/skills/design/SKILL.md. Never search for another copy.
For a question alone start at Questions and check the relevant rules. Before planning a screen or reading its code, check the steps, common rules and index.
Read shared sections once per version. Check exceptions and final checks. Rescan the index after edits.
Follow the steps for the request. Read matching cards in rules/ in full, one at a time. Reuse current text in view.
On return, check the request, log, changes and cards. Resume only assigned work. Reopen a picture only for a comparison, required check or unresolved detail.
```

Claude Code · `CLAUDE.md`

```md
For UI questions, plans, builds, edits and reviews, use the local design skill.
A feature that changes what people see or do counts as UI work. Resolve open needs with user-perspective before splitting the work. Reuse the decision in design.
Use .claude/skills/design/SKILL.md. Never search for another copy.
For a question alone start at Questions and check the relevant rules. Before planning a screen or reading its code, check the steps, common rules and index.
Read shared sections once per version. Check exceptions and final checks. Rescan the index after edits.
Follow the steps for the request. Read matching cards in rules/ in full, one at a time. Reuse current text in view.
On return, check the request, log, changes and cards. Resume only assigned work. Reopen a picture only for a comparison, required check or unresolved detail.
```

Put exceptions and their reasons in the project’s design document. Only if the file exists, add its actual path, for example `Where ./DESIGN.md differs from the skill, follow ./DESIGN.md.` A missing file can send an agent searching the whole computer.

[Codex](https://learn.chatgpt.com/docs/build-skills) looks in `.agents/skills` and [Claude Code](https://code.claude.com/docs/en/skills) in `.claude/skills`. To use the skill in every project, install it under your home directory instead.

The [skill](../skills/design/SKILL.md) works offline at the installed version. Its chapter links open the main branch online. For a particular [release](https://github.com/taeyoon0137/design/releases), unpack its `skill.tar.gz` and read its own chapters. The [adoption guide](https://github.com/taeyoon0137/design/blob/main/docs/adoption.md#find-and-take-an-update) explains how to update the whole folder.

## What the agent reads

A coding agent may pick the skill on its own. To ask for it explicitly, start your request with `$design` in Codex or `/design` in Claude Code.

The [chapters](../guide) give the reasons, sources and pictures. The skill gives agents the rules in English.

- **Start with the visit.** The agent describes why people came, checks the product and plans before choosing controls. It builds one path at a time.
- **Use the cards as decisions come up.** The table in the entry points to each card. For a question alone the agent reads only the cards that could change the answer. After a break it checks where the last path ended and which case remains untested.
- **Compare pictures and try each path.** [Review instructions](../skills/design/review.md) cover capture, comparison and reporting. Settings such as enlarged text come last, once everything else is perfect.

Check which earlier pictures are available. Inspect suspected clipping, faint text or misalignment yourself.

A tool can tell you that something is broken. Only you can decide whether the result is good.

## Use it without a skill

Any agent that can open a web address can read the guide. Add `.md` to a chapter’s address to read it as Markdown.

```text
Read https://design.taeyoon.xyz/DESIGN.md in full. Follow its steps in order. Open the cards for each decision you face.
```

[llms.txt](https://design.taeyoon.xyz/llms.txt) describes each file in one line.

## Look at the result

Ask for pictures of the whole screen before and after, side by side. Include a phone and a wide window in light and dark. Ask to see each movement frame by frame. A still picture shows only where the movement ends.

For a web page, the agent can measure distances, alignment and contrast in a browser with [check.mjs](../DESIGN.md#web-files). [Check and report](../DESIGN.md#check-and-report) explains what belongs in the report.
