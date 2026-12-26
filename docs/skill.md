---
name: design
description: Use before planning, coding, changing or reviewing any screen or component, or answering questions about how it looks, reads or moves.
license: MIT
---

# Design

Use this folder. Never search for another copy. For screen work use the steps, [common rules](#rules-for-every-screen) and matching files in `rules/` below. Reuse the same sections if already read in this version of DESIGN.md. A status, checklist or document alone calls for no screen work. A plan alone needs no build or capture. Start here for [questions](#questions), [reviews](#reviews) or [unfinished work](#returning-to-work).

Guide ID `@GUIDE_ID@`. Honor the project's pinned copy first. When the `design` MCP tools or the project's `design.pyz` show this same ID, they can read these same files. Use `find_rules` for a missing route, `read_card` for one full card, `read_reference` for a chapter, review or code and `find_tokens` for exact values. Pass this ID as `revision` when reading through MCP. On a mismatch or missing tool use this folder. Search hits are pointers. Read every applicable card and exception at its step. Follow all pages of a needed section. Never load a second copy of text already in view.

If `user-perspective` already settled the need, reuse that decision in step 1. Otherwise use the matching card when needed and resume here. Revisit the decision only if the goal, evidence or constraints change. Keep every required review.

{{steps}}

{{cards}}

{{common}}

## Layout

Use four [text styles](rules/text.md) plus one for long reading. They have six role names because `label` and `body` share a size with different line heights.

Use project controls first, then platform controls, then the guide’s web controls. Build every state with its words. Style custom parts with tokens. Use [tokens.yaml](tokens.yaml) for apps.

## Which source wins

Follow the request, then the project’s design document, shared parts and recorded exceptions. The platform decides behavior and what the system draws. Cards settle the rest. Specific cases win over general rules. “Required” marks a WCAG or platform obligation. “Consider” marks advice. Keep the rules even if you prefer another choice.

Match accepted layouts, names, facts and routes. If a screen breaks a rule without a recorded reason, follow the rule. Honor accessibility settings in step 6. If a rule hinders use, put use first. Explain conflicts in your report.

Use web files from the same release as this skill. Update the whole skill only when asked.

For a visual check, read [review.md](review.md) in full before the first capture or review. Reuse it while current. Apply only the checks the request calls for.

## Look at it

For review alone, inspect relevant existing pictures and report gaps. Skip capture commands, builds, tests and edits. For a requested live check, use the running version if it matches. For implementation, refresh affected web states and group related app edits per build.

Match revision, state, size and theme. Cover all required states. Reuse completed observations when they answer the same question. Load each new picture individually. Keep it in view for repeat passes. Reopen only for a comparison, required reinspection or unresolved detail.

For implementation, capture missing or changed states in light and dark at phone and window widths. Include loading, failure and recovery where possible. Show lists of variable length with zero, one and many items.

### Apps

Check the running app for the final revision. Measure its view tree. Confirm phone behavior on a phone. Never adapt the product to the check.

### Web pages

Use the open browser. Emulate touch as well as phone width. A mouse gives smaller controls. For the final check at 320 CSS px and 200% text, the matching release provides `node check.mjs index.html`. It needs Node 22 and Chrome, Edge or Chromium. To inspect recorded motion use `node film.mjs recording.mov` with ffmpeg.

### Review

Inspect every finding, including **Look**. Compare names with names and dates with dates in the picture. An estimate proves nothing. Never drop a function to pass a check.

When editing, fix confirmed faults and rerun affected checks.

You tend to see what you meant. Look in this order.

1. **Compare whole screens before and after.** Blur them. Does the first answer stand out? Read only the strong words. Which side is heavier? Where is a hole? Which two edges bound the largest empty area? Which states look identical? What would nobody miss?
2. **Open each picture at full size.** Equal measurements can look unequal. Line boxes leave space above and below letters. A circle can look smaller than a square of the same width. A lone group looks centered a little above halfway. Correct by eye. Record why.
3. **Follow the visit in the pictures.** Where do people hesitate or miss a fact? At each width rebuild Request, Data and Failures from pictures and presses alone. Check each sentence, value, function and failure message. What did nobody ask for?

Rethink the plan if the answer is buried, a request is missing or the job changes but the order stays the same. Restart a failed layout with the same idea and facts.

- Try each path by keyboard and touch where supported, with long names. What changed or stayed? Can you return?
- Press twice quickly. Trigger each failure. Try undo.
- If an option becomes unavailable, test both a deliberate choice and an untouched default.
- Inspect each press and transition frame by frame. Recheck each affected part with its card. Retest first visits, reloads, next steps and returns.

Compare with an accepted screen in this product or say why you cannot. Show both side by side in one picture. Match device, scale and theme. Use real content. Repeat for common states. Compare press and transition frames side by side.

For each point, say which works better and what shows it. Explain ties too.

- Check reading order, grouping, alignment and amount of text.
- Check continuity, press response, states, needless marks and fit across sizes and themes.

Follow the project’s choices of corners, grays, weights and Korean endings. Differences alone are no fault. Every screen must still pass every point above. Fix weaker results with **better**. Compare again.

For implementation, verify the final build and existing features. Reuse passing checks with unchanged inputs and environment. Run missing, failed or affected checks.

- Include the comparisons, assumptions, choices, reasons, any plan and a check of the request against pictures and presses at both widths.
- Cite the rule or document behind each main decision. Answer every finding and explain anything left unchanged. Give evidence, not a list of rules.
- Report missing tools, tests, pictures, states or comparisons. Mark unverified or weaker results unfinished.

Never send agents to find faults. Only the person who asked decides whether the screen is good.
