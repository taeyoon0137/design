# Agents

Give a coding agent this guide, and it plans, builds and reviews your screens by the same rules.

## Add the skill

The [skill](../skills/design/SKILL.md) is one short file. It tells the agent which version to read, which chapters the task needs and what to check at the end. The rules stay in the guide, so there is nothing else to copy.

In a project with Claude Code, run:

```sh
curl -fsSL --create-dirs -o .claude/skills/design/SKILL.md \
  https://design.taeyoon.xyz/skills/design/SKILL.md
```

In a project with Codex, run:

```sh
curl -fsSL --create-dirs -o .agents/skills/design/SKILL.md \
  https://design.taeyoon.xyz/skills/design/SKILL.md
```

To have it in every project, put it in the same folder of your home directory. The documentation of [Claude Code](https://code.claude.com/docs/en/skills) and [Codex](https://learn.chatgpt.com/docs/build-skills) names these folders.

## Ask for a screen

Name the skill, then say who opens the screen, what they came to do and what they need to see. The agent plans from that before it draws. In Claude Code, write `/design`. In Codex, write `$design`.

Plan and build:

```text
/design Build the list of this month's payments for the phone. People open it to see what comes next and how much it is. They rarely change anything.
```

Review what is there:

```text
/design Review the settings screen on a phone and in a wide window. Show me what you found before you change it.
```

Ask for real alternatives:

```text
/design Show three first screens for connecting a device. Each has to be a different idea, not a different color.
```

## Keep it in the project

A skill is used when someone names it or when the agent finds that it fits. To make every session follow the guide, add this to the project's `AGENTS.md` or `CLAUDE.md`. Replace `<tag>` with a [release](https://github.com/taeyoon0137/design/releases), so the rules do not change while you work.

```md
Before UI work, read this project's DESIGN.md. Then read the full text of the
shared guide's entry, not a summary of it:
`curl -fsSL https://raw.githubusercontent.com/taeyoon0137/design/<tag>/DESIGN.md`
Its table "Which chapter to read" names the chapters for the task. Read those
from the same tag, and only the section where a row leads to one, such as
`curl -fsSL https://raw.githubusercontent.com/taeyoon0137/design/<tag>/guide/layout.md`
For a new screen, read the first row before you write markup and the others
when you reach them.
This project's DESIGN.md wins where they differ.
Keep the pinned tag. Update it only when asked, and then change the tag
and any local copies together.
```

Write what the project does differently, and why, in its own `DESIGN.md`. The agent follows that first.

## Use it without a skill

Any agent that can open an address can read the guide. Every page of this site is also Markdown: add `.md` to its address.

```text
Read https://design.taeyoon.xyz/DESIGN.md in full. Then read the chapters its table names for this task, and build the screen.
```

[llms.txt](https://design.taeyoon.xyz/llms.txt) lists every page with one line about each.

## Look at the result

Ask the agent for pictures, not only for a report: on a phone and in a wide window, in light and in dark. If something moves, ask for its frames one after another, because a picture shows only where a movement ends.

For a web page, the agent can also measure distances, alignment and contrast with [check.mjs](../DESIGN.md#web-files). [Check and report](../DESIGN.md#check-and-report) says what belongs in its report.
