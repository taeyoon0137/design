# Design

For apps and sites in personal projects and open-source libraries. Answer the first question, follow the operating system and keep the screen as quiet as possible.

<!-- about:
This guide says how the screens of personal projects and open-source libraries are planned, arranged, written and moved. A rule that follows a source links to it, and a rule without a link was decided here.

It begins with what people want to know and ends with a screen that is checked in a picture. It explains why a value is what it is, so the next screen can find its own.

It is written for people and for coding agents. People read the chapters, with reasons, sources and pictures. Agents read the same rules on cards, one for each thing on a screen. Both use the same tokens and check with the same steps.
-->

**For screen work, read the matching [cards](#which-card-to-open).** Start with [questions](#questions), [reviews](#reviews) or [resuming](#returning-to-work) as needed. Lists and docs alone need no screen work. Planning alone needs no build or capture.

## Work in this order

1. **Before reading code, describe the usual visit in 2–3 sentences.** Where are people? What just happened? What are their hands doing? Give the first question, leading answer and next press. Mark additions “assumed” and gaps “unknown”. Use **user-perspective** for unclear needs.

2. **Trace the way in and back.** Find the names, layouts and parts in use. Before editing, reuse matching [whole screens](#check-and-report) or capture missing states.

3. **Plan paths with plan and its matches.** Before controls, trace each request, place, press, result, failure and return. Plan a test per outcome. Would another visit change the first answer? Compare open layouts with **better**. Choose before UI edits or handoff. Name a visible failure.

4. **Build one path at a time with the requested content.** Check the full relevant section at each decision. Use a value only where its reason holds. Record why the rule or its closest exception applies. Link each rule to its part, test or picture.

5. **[Check the whole screen](#check-and-report) after each visible change.** Refresh changed web states. Group related app edits in one build. Try the paths and show pictures side by side. Plans and passing checks cannot prove quality.

6. **Adapt for accessibility last, once everything else is perfect.** Layout changes can undo this work. In earlier steps defer only rules specific to assistive technology or accessibility settings such as large text. Log each with its source. Open **accessibility**, reread and apply every deferred rule. Repeat every path and picture comparison with enlarged text. Verify the usual view is unchanged.

Keep the plan and links to the request, files and pictures in the work log. After each path and before stopping, record the goal, decision, reason, exception, evidence and open cases. Give the next test with its starting state, action and expected result.

### Cards for screens and components

- Before planning or reviewing read **plan**, **page**, **words** and **states**. Include the device cards, **app-tokens** for apps, **web** for sites and **korean** for Korean.
- Before each decision read every match for that decision, even if only the situation fits. Search the cards if unsure. After edits scan the [table](#which-card-to-open) again for controls, actions, failures and settings. Read new matches.
- Open **better** for each picture review. Open **accessibility** only in step 6. Run the final checks in every chapter used.

Use native buttons and labels from the start. Check contrast, target size, keyboard use, alternatives to gestures and focus after closing.

### Returning to work

Resume only requested work. Check the request, guide, log and changes. Match cards, reasons and exceptions again. Keep holds. Reopen a picture only for a missing check, comparison or doubt. Continue at the first unverified decision in scope. Without a log, start at step 1.

For example, “Check the time” loses the reason. Write “They chose 5 PM. Change the day to one where 5 PM is full. Keep the new day, clear the time and ask for another. Repeat with an untouched default. Only that may switch automatically.”

### Questions

For a question alone, use the [table](#which-card-to-open) to read just the cards that could change the answer. Include **accessibility** now for focus, gestures, assistive technology or accessibility settings.

Check the whole rule. Say what to change, remove or keep and why. Give exact limits in device units and applicable exceptions. If a fact is missing, distinguish the cases. Separate advice from observed behavior. For gaps consult this version’s chapter, then platform guidance. Cite the page or say what is missing. Never invent a rule.

### Reviews

For review alone, [inspect existing pictures](#check-and-report) along the path. Skip builds, new captures and edits. Explain difficulties and fixes. Separate observations, inferences and untested cases.

## How to read this guide

The [skill](skills/design/SKILL.md) has steps, English cards and [review](skills/design/review.md). Chapters give reasons, sources and pictures. Start with [people](guide/user-perspective.md) and [their job](guide/planning.md#find-the-job).

With this page alone, try `skills/design/rules/list.md` in place of `DESIGN.md` in its URL. Change [versions](https://github.com/taeyoon0137/design/blob/main/docs/adoption.md#find-and-take-an-update) only on request. Report missing access.

## Which card to open

Read matches in full with a tool, one at a time. Reuse current text in view. Check to the last link. Fetch gaps.

| What people see or do | Read |
| --- | --- |
| User needs, assumptions, effort and consequences | [user-perspective](skills/design/rules/user-perspective.md) |
| First answer, shared edges, widths and gaps between groups | [page](skills/design/rules/page.md) |
| Labels, commands, names, dates, amounts and capitals | [words](skills/design/rules/words.md) |
| Feedback after a press, waits, approval, empty results, errors and offline use | [states](skills/design/rules/states.md) |
| Focus, keys, gestures, screen reader names and language, larger text, contrast, less motion or transparency | [accessibility](skills/design/rules/accessibility.md) |
| New or changed task, priorities, commitments, costs and deadlines | [plan](skills/design/rules/plan.md) |
| Rows, differences, repeated facts and what goes at the end | [list](skills/design/rules/list.md) |
| One item or receipt, missing values and nearby buttons | [details](skills/design/rules/details.md) |
| Tables, grids, charts, comparisons and sideways scrolling | [compare](skills/design/rules/compare.md) |
| Panes, dashboards and forms as windows grow or shrink | [wide](skills/design/rules/wide.md) |
| Free time on calendars and timetables | [schedule](skills/design/rules/schedule.md) |
| Booking a time or duration | [schedule](skills/design/rules/schedule.md), [choose](skills/design/rules/choose.md) |
| Dates, times, filters, options and defaults | [choose](skills/design/rules/choose.md) |
| Keeping one choice when another changes | [choose](skills/design/rules/choose.md), [plan](skills/design/rules/plan.md) |
| A changed day or an unavailable choice affects what people can press | [choose](skills/design/rules/choose.md), [states](skills/design/rules/states.md), [buttons](skills/design/rules/buttons.md) |
| Forms, repeated entry, validation, file attachments, paste and drop | [form](skills/design/rules/form.md) |
| Settings, switches, dependent options, when edits apply and who may edit | [settings](skills/design/rules/settings.md) |
| Buttons and links, emphasis, disabled or busy states, double taps | [buttons](skills/design/rules/buttons.md) |
| Dropdowns, disabled commands, long press, context menus and More | [menu](skills/design/rules/menu.md) |
| Bottom sheets, choice panels, headers, dialogs and popovers that block work or lose edits | [sheet](skills/design/rules/sheet.md) |
| Delete, confirm, undo, stop work, cancel or resume a subscription or membership | [delete](skills/design/rules/delete.md) |
| Search order, missing or late results | [search](skills/design/rules/search.md) |
| Group chat, senders, incoming replies, growing drafts and Return | [chat](skills/design/rules/chat.md) |
| AI answers, follow-up questions, sources, progress and approval to act | [chat](skills/design/rules/chat.md), [assistant](skills/design/rules/assistant.md) |
| First use, onboarding and resuming setup after leaving or reloading | [first-run](skills/design/rules/first-run.md) |
| Pairing devices by QR code or matching numbers | [scan](skills/design/rules/scan.md) |
| Sign-in, permissions, refusal, returning from Settings and lost connections | [access](skills/design/rules/access.md) |
| Reminders, invitations, notifications and where they lead | [access](skills/design/rules/access.md), [other-devices](skills/design/rules/other-devices.md) |
| Tabs, sidebars, links, Back, Close and preserving drafts | [navigation](skills/design/rules/navigation.md) |
| Colors for tags, meters, completed items, possible or actual delays and dark mode | [color](skills/design/rules/color.md) |
| Type sizes, weights, line heights, numbers, long words and filenames | [text](skills/design/rules/text.md) |
| Symbols, saved and liked items, logo sources | [icons](skills/design/rules/icons.md) |
| Rounded corners, shadows, blur and content scrolling under bars | [layers](skills/design/rules/layers.md) |
| Press, drag, slide off, moving words, numbers or rows | [motion](skills/design/rules/motion.md) |
| Page or URL changes, home and About, enlarging pictures, what stays and what reverses | [transitions](skills/design/rules/transitions.md), [motion](skills/design/rules/motion.md) |
| Korean sentence endings and particles after names | [korean](skills/design/rules/korean.md) |
| SwiftUI and Compose tokens, units, themes, spacing and type | [app-tokens](skills/design/rules/app-tokens.md) |
| HTML, CSS and scripts together, offline use and name clashes | [web](skills/design/rules/web.md) |
| iPhone, iPad and Android launch, rotation, system edge gestures, keyboard and haptics | [phone](skills/design/rules/phone.md) |
| Opening, resizing and closing Mac windows and panes | [mac](skills/design/rules/mac.md) |
| Mac commands in menus, toolbars and shortcuts | [mac](skills/design/rules/mac.md), [menu](skills/design/rules/menu.md) |
| Watches, TVs, CarPlay, Vision Pro, widgets, app switchers, Mac status items, Dock, saving and quitting | [other-devices](skills/design/rules/other-devices.md) |
| Weak, crowded, empty, inconsistent or loose layouts and comparing designs | [better](skills/design/rules/better.md) |

## Rules for every screen

- Let the visit decide the layout. Never copy a finished screen. All facts in good order are useless if people came for something else.
- Make the first answer stand out by its place and the room around it. Keep the text at reading size. Align the content along a few edges. Leave the largest open space on one side. Never fill a page with a picture, large letters or gray.
- Show what people need to choose or compare. If space runs out, show all answers to the question that rules out the most options. Then show only the options that fit the chosen answer.
- Keep each row or block to what people need now. Leave further details where they open the item. If the screen feels crowded, remove what nobody would miss. Never add a line, box or heading to solve crowding.
- If groups still merge with the spacing on **page**, widen the gap between them. Check again by eye.
- Keep a name closest to its own value. In a phone row with a button, put name and value at the start and the button at the end.
- Make controls look different from what people only read. A [tag](guide/controls.md#a-tag-is-not-a-button) describes a state with an adjective. It never acts as a button.
- Use color sparingly to identify a kind, a state or an action. Keep it to a small area and a soft tone.
- Put prompts inside search and message fields. In step 6 give both a screen reader name.
- After each action or undo, check that every value, count, error and offer to undo still matches the facts.

Use system controls and the project’s shared parts. Check class, token and function names in the files. A wrong name silently drops a distance, a fill or a font.

## Which source wins

Follow the request, then the project’s design document, shared parts and recorded exceptions. The platform (see Apple’s [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines)) decides behavior and what the system draws. Cards decide the rest. Specific cases win. “Required” marks WCAG or platform rules. “Consider” marks advice.

Match accepted layouts, names, facts and routes. If a screen breaks a rule without a recorded reason, follow the rule. Honor accessibility settings in step 6. If a rule hinders use, put use first. Explain conflicts in your report.

## Level and choice

**Choices** give a product its character. Every screen must reach the **level**. A different choice is no fault. No choice excuses missing the level.

Use the project’s choices, else the defaults. Record the choices and exceptions in [the project’s design document](https://github.com/taeyoon0137/design/blob/main/docs/adoption.md). Keep them consistent across screens.

| Choice | Default | What stays true |
| --- | --- | --- |
| Button corners | A square with rounded corners | Buttons that do the same job have the same shape. |
| Grays | Faintly blue or neutral | The product uses one set throughout. |
| Korean sentence endings | One ending or two according to purpose | Even the hardest message sounds sincere. |
| Text weights | A bold title and a few strong words | The title and names still stand out when you blur the picture. |

Every screen must meet all nine tests.

| Check | What you see |
| --- | --- |
| Reading order | You see the answer, then what explains it, then the next step. |
| Space and rhythm | You can tell groups apart at a glance. Equal items have equal gaps. |
| Alignment | Items start along a few common lines. Nothing just misses a line. |
| Amount of text | Every sentence adds something people need. Nothing is missing. |
| Continuity | What stays keeps its place or moves to the new one. Nothing jumps, blinks or cuts off abruptly. |
| Response to a press | Controls go down at once and stay down while held. |
| States | Empty, loading and failed states look as finished as the first picture. So does very long content. |
| Needless marks | Each line, box, symbol and color has a job. |
| Fit | The screen works in dark mode, in narrow and wide windows and, at the end, with enlarged text. |

## Samples

See `preview/`.

## Tokens

Comments at the start of this file explain each token. Choose by its job.

- One token px equals 1 CSS px on the web, 1 pt on Apple platforms and 1 dp on Android.
- Use `cursor` for a mouse or trackpad, `reading` for a reading screen. Other values stay the same.
- On `surface`, on a fill and on `floating` in dark mode, use the color of the same name in `on-surface` if it exists.

### On each platform

The [platform tables](guide/platforms.md) list both gray palettes, higher-contrast colors, springs, blurs and shadows.

## Web files

Use web files from a matching [release](https://github.com/taeyoon0137/design/releases).

- With your own components, load [only `tokens.css`](https://github.com/taeyoon0137/design/blob/main/docs/adoption.md), the tokens as variables.
- For the guide’s controls, add `controls.css` for plain HTML and `moves.js` for behavior and movement.
- `check.mjs` measures the page in a browser. `film.mjs` shows movement frame by frame.

## Check and report

### Measure

For implementation, cover every state. Capture missing or changed states in light and dark on a phone and in a wide window. Include loading, failure and recovery where possible. Show variable lists with zero, one and many items.

Capture apps on devices or simulators. Measure the view tree. Put matching files beside the page. Emulate touch for phone captures. A mouse gives smaller controls. At step 6 run the first command with Node.js 22 and Chrome, Edge or Chromium to include 200% text.

```sh
node check.mjs index.html
node film.mjs recording.mov
```

Record every press and transition. Inspect them frame by frame with the last command and `ffmpeg`.

Inspect each finding, including every **Look**. Compare like with like in the picture, names with names and dates with dates. An estimate proves nothing. When editing, fix confirmed faults. Never drop a requested function to pass a check. Rerun affected checks.

### Look at it

You tend to see what you meant to build. Look in this order.

1. **Compare whole screens before and after.** Put each state beside its earlier picture. What catches your eye first? Does the answer from step 1 stand out even when you blur the picture? Read only the strong words. Which side is heavier? Where is a hole? Which two edges bound the largest empty area? What purpose does it serve? Which states look identical? What would nobody miss?
2. **Open each new picture at full size, one at a time.** Reuse it across passes. Equal numbers do not look equal. Correct by eye. Write the reason beside each changed value.
3. **Follow the visit in the pictures from the first glance to the last press.** Where do people hesitate or miss a fact? At each width rebuild Request, Data and Failures from pictures and presses alone. Check each sentence, value, function and failure message. What did nobody ask for?

Rethink the plan if the answer is buried, a request is missing or the task changes but the order stays the same. Restart a failed layout with the same idea and facts. For a weak picture, follow **better** before dropping the idea.

### Try each path

- Test each full path by keyboard and touch where supported, with long names. After each action, what changed and what stayed? Can you return?
- Press twice quickly. Trigger each failure. Try undo. When a choice becomes unavailable, test both a choice someone made and a default nobody touched.
- Recheck each affected part with its card. Retest first visits, reloads, next steps and returns.

### Beside a finished sample

1. Show yours beside an accepted screen from this product in one picture. Match device, scale and theme. Use real content on both. If none exists, skip this and say why.
2. Justify a winner or tie on each [test](#level-and-choice). *Their rows are easier to scan. Mine start on three lines, theirs on one.*
3. Repeat for common states. Compare press and transition frames side by side.
4. Where yours falls short, use **better** to find the cause. Correct it. Compare fresh pictures.

### Report

For implementation, verify all checks, compilation and existing features. Rerun only missing, failed or affected checks. Send no agents to find faults.

- Show the plan if you made one. Include the request checked against the pictures and the comparison with the other screen.
- Explain assumptions and choices. Give the source and reason for each key decision. Answer all findings. Justify what stayed unchanged.
- Name missing tools, tests, states, pictures or comparisons. Mark anything unverified or still weaker as unfinished.
- Give evidence for each result. A list of rules proves nothing.

Only the person who asked decides whether the screen is good, from the pictures side by side.
