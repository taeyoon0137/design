# Design

A design guide for the screens of personal projects and open-source libraries. Start here, for an app or a web page: this file says what to read, which sample to copy, in which order to work and when a screen is done.

Its screens answer people's question first, behave like their operating system and look as quiet as possible.

<!-- about:
This guide says how the screens of personal projects and open-source libraries are planned, arranged, written and moved. Every rule names its source, or says that it is a decision of this guide.

It begins with what people want to know and ends with a screen that is checked in a picture. It explains why a value is what it is, so the next screen can find its own.

It is written for people and for coding agents. Both read the same text, use the same tokens and check with the same steps.
-->

## Level and choice

A **choice** gives a product its character, and more than one answer is right. The **level** is what every screen reaches, whatever was chosen. There is [no one right way to apply principles](https://developer.apple.com/design/human-interface-guidelines/design-principles), but every detail [shows how much you care](https://developer.apple.com/design/human-interface-guidelines/design-principles#Craft). Where the line runs is a decision of this guide.

**Choices.** Take the project's, or the default, decide once and write it down. From then on, every screen keeps to it.

| Choice | Default | Whatever you choose |
| --- | --- | --- |
| Corners of buttons | [Rounded square](guide/shape-and-depth.md#rounded-square-or-fully-round) | One job has one shape, and corners inside each other [fit](guide/shape-and-depth.md#corners) |
| Set of grays | [Faintly blue](guide/color.md#two-palettes-of-gray), or neutral | One set for the whole product, with [enough contrast](guide/color.md#contrast) |
| Endings of Korean sentences | [Two, by what the sentence does](guide/writing.md#choose-the-ending-once), or one | The hardest message still sounds true |
| Character of the weights | [Bold title, few strong words](guide/typography.md#weight) | Blurred, the title and the names still come first |

**Level.** Each line has to be true of every screen:

| | You can see that | More |
| --- | --- | --- |
| Reading order | The eye meets the answer first, then what explains it, then the next step | [Hierarchy](guide/hierarchy.md#decide-the-ranks) |
| Space and rhythm | Groups stand apart without counting, and equal things have equal gaps | [Layout](guide/layout.md#group-with-space), [Aesthetics](guide/aesthetics.md#rhythm) |
| Alignment | Everything starts on few lines, and nothing almost meets one | [Layout](guide/layout.md#align) |
| Amount of text | No sentence can go without a loss, and none is missing | [Writing](guide/writing.md#say-it-once) |
| Continuity | What stays keeps its place or travels. Nothing jumps, blinks or is cut off abruptly | [Motion](guide/motion.md#from-one-screen-to-the-next), [Layout](guide/layout.md#scroll) |
| Answer to a press | Everything that can be pressed goes down at once and stays down while it is held | [Motion](guide/motion.md#answer-the-press) |
| States | Empty, loading, failed and very long content look as finished as the first picture | [Planning](guide/planning.md#plan-the-states) |
| Nothing left over | Each line, box, symbol and color has a job | [Aesthetics](guide/aesthetics.md#restraint) |
| Finish | It holds in dark, with enlarged text, in a narrow and in a wide window | [Aesthetics](guide/aesthetics.md#finish), [Accessibility](guide/accessibility.md#check) |

So never report another choice as a flaw, and never excuse a missing level as a choice.

## Which source wins

1. The request for this task.
2. The project's own design document, shared components and recorded exceptions.
3. For behavior and what the system draws itself: the platform, as in Apple's [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines).
4. For everything else, above all looks: this guide.

The [accessibility settings](guide/accessibility.md) of a person always apply. If a rule makes a screen harder to use, [use comes first](https://developer.apple.com/design/human-interface-guidelines/design-principles#Delight), and your report says so.

**Where a rule comes from.** It links to a document, or it is marked as *a decision of this guide*, made by its owner. Other sentences explain or give an example. *Required* marks WCAG or a platform, *Consider* what a document only suggests. Keep a rule even where you would choose otherwise.

**If no rule fits,** look in the platform's guidelines and name the page you followed. Do not make up a rule. What you still have to decide without a source is an assumption of your plan, so [mark it as one](guide/planning.md#best-practices).

## Work in this order

1. **Plan** in words, before any code. Give every sentence of the request and every needed value a place, and every failure a message. [Planning](guide/planning.md), with [Devices](guide/devices.md#answer-these-before-the-layout) and [Structure](guide/structure.md)
2. **Copy.** Open the [sample](#samples) nearest to the job before you draw anything.
3. **Arrange:** take the arrangement and the groups from your plan, then name what every two neighbors are to each other. [Layout](guide/layout.md)
4. **Rank:** what leads, what is content, what steps back. [Hierarchy](guide/hierarchy.md)
5. **Style** with [tokens](#tokens) only: [type](guide/typography.md), [color](guide/color.md), [corners and layers](guide/shape-and-depth.md), [icons](guide/icons.md).
6. **Build the controls** with all their states and words. Take the project's, then the platform's, then those of this guide. [Controls](guide/controls.md), [Writing](guide/writing.md)
7. **Move:** answer each press, and add a movement only where people [would miss something](guide/motion.md#decide-whether-to-move-it) without it. Where the system has a movement, such as for bars, screens and sheets, [use that one](guide/motion.md#let-the-system-move-it) and build none. Between two tabs, every app has [the same change](guide/motion.md#from-one-tab-to-another). [Motion](guide/motion.md)
8. **[Check](#check-and-report)** and compare with the sample.

## Samples

Finished web pages that run, with real text and all their states, in [`preview/`](https://github.com/taeyoon0137/design/tree/main/preview):

| You build | Start from |
| --- | --- |
| A conversation, a field that grows, a request for access | `conversation.html` |
| A list, details, editing | `expenses.html` |
| Settings | `settings.html` |
| Choosing a day, a time or an amount | `booking.html` |

- **On the web,** copy the page together with its own script, such as `booking.html` with `booking.js`. Take the [web files](#web-files) and change the links from `../dist/` to where you put them. Leave out the line with `theme.js`, which only serves the preview.
- **In an app,** take from it the order, the space, the amount of text and the states. Bars, sheets and transitions come from the system.
- **Keep** how a part is built, spaced, pressed and moved. **Replace** the words, the facts and the groups by those of your plan. If nothing fits, take the nearest sample only to compare the level.

## Which chapter to read

Take every row that fits. For a new screen, read the first row before you write any markup. The chapters lie in the folder `guide/` beside this file. If you have only this file, replace its name in its address with the path of the chapter, such as `guide/layout.md`, in the same version. If you cannot, follow [the rules below](#if-you-read-nothing-else).

| You are about to | Read |
| --- | --- |
| Design a new screen or flow | [Planning](guide/planning.md) with [the questions for each device](guide/devices.md#answer-these-before-the-layout) and [how the structures differ](guide/structure.md#how-the-structures-differ), [Layout](guide/layout.md), [Hierarchy](guide/hierarchy.md), then the rows below as you reach them |
| Plan how people open the app, leave it and come back, or bring it to another device | [Devices](guide/devices.md), [Tokens on each platform](#on-each-platform) |
| Choose between the same page, a tab, a window or a sheet, or decide what Back and Close do | [Structure](guide/structure.md#how-the-structures-differ), [Planning](guide/planning.md#connect-the-steps) |
| Design a first launch, or ask for an account or access | [Onboarding](guide/onboarding.md), then [the scan case](guide/cases/scan.md) |
| Design a home page, or open a short text such as About | [Motion](guide/motion.md#let-a-text-come-into-focus), then [the case of an About text](guide/cases/about.md) |
| Design a chat or an assistant, or work that people ask for and that runs for long | [Conversation](guide/conversation.md) |
| Design a search | [Search](guide/search.md) |
| Design a window on a Mac | [Desktop](guide/desktop.md) |
| Show that nothing is there or connected, or ask people to sign in again | [Planning](guide/planning.md#plan-the-states), [Onboarding](guide/onboarding.md#keep-it-apart-from-the-working-screen), [Writing](guide/writing.md#empty-screens) |
| Offer several designs to choose from | [Planning](guide/planning.md#offer-alternatives) |
| Rework a screen that looks weak or is hard to use | [Aesthetics](guide/aesthetics.md#critique-your-own-work) to find the cause, [Planning](guide/planning.md#test-the-plan) to test the way through |
| Show times, amounts, a comparison or a long list | [Layout](guide/layout.md#choose-an-arrangement), [Arrangements](guide/arrangements.md) |
| Decide groups, a distance or another width | [Layout](guide/layout.md#decide-the-groups) |
| Show an article or long answers | [Layout](guide/layout.md#working-or-reading), [Typography](guide/typography.md#choose-the-role), for answers also [Conversation](guide/conversation.md#give-it-a-rhythm) |
| Set titles, dates or numbers | [Hierarchy](guide/hierarchy.md), [Typography](guide/typography.md#numbers) |
| Add a button, choice, field, sheet or menu | [Controls](guide/controls.md), [Shape and depth](guide/shape-and-depth.md#rounded-square-or-fully-round) |
| Add an icon or a company's logo | [Icons](guide/icons.md) |
| Add or remove a color, add a chart or dark mode | [Color](guide/color.md) |
| Animate, drag or open something | [Motion](guide/motion.md) |
| Write a label, an error or a translation | [Writing](guide/writing.md) |
| Finish any screen | [Accessibility](guide/accessibility.md#check) and the Check at the end of each chapter you used |

## If you read nothing else

Short forms, beside the [level](#level-and-choice). Sources and exceptions are in the chapters.

**Arrange and rank**

- Before you begin, complete *When …, someone wants to …, so that ….* without naming a control. What people choose from or compare is in sight. If that is too much for one look, show every answer to the question that rules out the most, and the next level only for the one they chose. [Weigh each press](guide/planning.md#weigh-presses-against-information) against what it saves people from reading.
- Before any distance, write down which things people use together, and in which order the groups come. Neither a box nor its absence proves a group: blur the picture and count.
- A name is nearest to its own value. In the single column of a phone, name and value stand at the leading side and the button of that row at its trailing end.
- Never type a distance. Ask what two neighbors are to each other and take the first that fits: they are in different groups, titled or not, `gap-part`. A title of a part and what follows, `gap-title`, or above rows without a fill about the distance between two rows. One explains the other, or both are one tool, `gap-detail`. Items of one list, `gap-item`. In one group, and each says enough alone, `gap-group`.
- The distance outside a thing is wider than any inside it. If not, take `gap-group` instead of a smaller one. A few places have a [fixed answer](guide/layout.md#fixed-answers). Below the title of the screen, a remark follows after `gap-title`. The content follows after `gap-group`, which is about as wide as the margin at the side, and a list without a fill after {{space.6}}.
- Only the parent sets a distance, once. A part has no space around itself.
- Text starts `inset-edge` from the side, except what stands alone in the middle of a screen.
- Titles are strong or bold, except [the quiet title of a group](guide/hierarchy.md#choose-the-title-of-a-group), and say something people came for: `Wednesday, December 23`, not `Date`. A title alone makes no group, and the only group has none.
- Text on one line has one size. What matters less is paler or lighter.
- The end of a row is empty unless this row differs. Then it has one mark, such as `45 min late`.
- The role `title` is made for one thing on a screen. After the title comes at most one remark, then the content: no second title, no count, no summary.

**Style**

- Color that tells a kind, a state or what can be pressed stays, in a small area or a soft tone.
- A state that helps people, such as overdue or failed, can be a tag with a fill. It is an adjective, never a button.
- One dark button, for the most likely next step. Red is for errors, deletions and what has already gone wrong.
- Unless the project chose otherwise, fully round are only floating buttons, filters, Send, photos of people, counts and the chosen day in a calendar.
- A shadow is for what lies over other content, and it is wide and faint. Put no box into a sheet.
- An icon is several color steps lighter than its word, filled where it can be, never smaller to be quieter. No sparkles.
- Never redraw a company's icon. Without its file, write the name.

**Behave**

- What can be pressed looks different from what can only be read. A field has a fill of its own and a name above it.
- After each action, undo included, [the whole screen is true again](guide/controls.md#feedback): values that came from the old state, counts, errors and offers to undo. What is not known yet says so.
- Never say **No results** before every source has answered.
- Deleting can be undone, or asks first and says what goes.
- Names are phrases, explanations are sentences.

## Tokens

Every token is in this file, for every platform: most at its start, the rest in the table below. Choose by what a thing does, never by the value. For colors, the comments at the start say it. For the others, the chapters do: [text](guide/typography.md#specifications), [distances and sizes](guide/layout.md#specifications), [corners](guide/shape-and-depth.md#specifications).

- **Units.** 1 px is 1 CSS px, 1 pt on Apple platforms and 1 dp on Android. A line height is a multiple of the text size. The text sizes are for the web and for what has no system styles, see [below](#on-each-platform).
- **Groups.** `light` and `dark` are faintly blue, `light-neutral` and `dark-neutral` neutral. [Take one pair for the whole product](guide/color.md#two-palettes-of-gray). `cursor` is for a mouse or trackpad, `reading` for [a screen people read](guide/layout.md#working-or-reading), `-more` for people who ask for more contrast. What a group leaves out stays as it is.
- **See-through colors.** `rgb(8 30 53 / 4.5%)` is red 8, green 30, blue 53 of 255 in sRGB and an opacity of 0.045. On `surface`, on a fill and on `floating` in dark, take the one in `on-surface` if there is one. So a part you build has to be told what it lies on.
- **`gray`** has the steps of the palette. Take one only where no role fits, such as [step 15](guide/color.md#choose-a-gray) for a third gray people read. With more contrast, that becomes `text`.

{{table rest}}

The stiffness is for a mass of 1. If you can read the size of a control, its scale follows [from that](guide/motion.md#how-far-it-goes-in), and a [dimmer](guide/motion.md#choose-the-sign) lies over it: start with 10% black, or 20% white on what is dark now, and [judge it by eye](guide/motion.md#where-to-get-it). In CSS, the blur of a `blur-` token is [the standard deviation](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/filter-function/blur) itself, but that of a shadow is [twice as large](https://www.w3.org/TR/css-backgrounds-3/#shadow-blur). So 56 px is a deviation of 28.

### On each platform

Text styles, controls and transitions come from the system first, and what it draws keeps its look: a system list its lines, heights and titles, a system button its shape and its answer to a press. Tokens are for what you draw yourself, and for the colors a system lets you set.

- **Web.** The [web files](#web-files) have each token as a variable, such as `--design-text` and `--design-gap-item`, which follows the theme, the pointer and the person's settings.
- **SwiftUI.** Text takes [the system's styles](guide/typography.md#specifications). Make each gray a [color set](https://developer.apple.com/documentation/uikit/supporting-dark-mode-in-your-interface) for light, dark and high contrast. [Some colors](guide/color.md#specifications) come from the system. A spring is [`.spring(response:dampingFraction:)`](https://developer.apple.com/documentation/swiftui/animation/spring(response:dampingfraction:blendduration:)), a press [one `ButtonStyle`](guide/motion.md#where-to-get-it).
- **Compose.** Text takes the styles of [`MaterialTheme`](https://developer.android.com/develop/ui/compose/designsystems/material3), the nearest in size: `headlineMedium` for `title`, `titleLarge` for `heading`, `bodyLarge` for `label`, `body` and `read`, `bodyMedium` for `caption`. The weights come from this guide. Its components count as the system's. Give them your colors by what [each name is for](https://developer.android.com/reference/kotlin/androidx/compose/material3/ColorScheme): `background` and `surface` are `canvas`, the `surfaceContainer` ones `floating`, `onSurface` is `text`, `onSurfaceVariant` `muted`, `primary` `action`, `onPrimary` `on-action`, `outline` `control`, `outlineVariant` `line`, `error` `alert`. What you leave out keeps a color of Material. Put what it has no name for into [a `CompositionLocal`](https://developer.android.com/develop/ui/compose/designsystems/custom). Its dynamic colors come from the wallpaper, not from a palette of this guide. A spring is [`spring(dampingRatio, stiffness)`](https://developer.android.com/develop/ui/compose/animation/customize), a shadow [`Modifier.dropShadow`](https://developer.android.com/develop/ui/compose/graphics/draw/shadows). What people touch is [at least 48 dp](https://developer.android.com/develop/ui/compose/accessibility/api-defaults) there. Draw it at its `size-` and enlarge only the area around it.
- **Anything else.** Read the values here, or from `tokens.json` in a [release](https://github.com/taeyoon0137/design/releases), with the same groups in [the DTCG format](https://www.designtokens.org/tr/2025.10/) for tools that write code.

## Web files

One way to use the tokens, for the web only. A [release](https://github.com/taeyoon0137/design/releases) has `tokens.css` (the [tokens](#tokens) as variables), `controls.css` (plain HTML becomes finished controls), `moves.js` (what needs a script), `film.mjs` ([shows a movement frame by frame](guide/motion.md#watch-it-move)) and `check.mjs` (measures the result).

[Web files in full](guide/web-files.md) has examples of a screen, a sheet, a conversation and the kinds of rows, and the class for every part.

- **Begin with [the page](guide/web-files.md#a-screen),** then [find the class](guide/web-files.md#find-the-class) for each part of your plan, and read the comment above it in `controls.css` before you use it.
- **Link the files.** Paste them in whole only if one HTML file has to work alone.
- **Write no CSS for what these classes cover,** and no `margin`, `padding` or `gap` in px at all. What you build yourself takes the variables, such as `--design-gap-item` and `--design-canvas`. An invented name silently drops a distance, a fill or a font.
- A project with its own components takes only `tokens.css`. The [adoption guide](https://github.com/taeyoon0137/design/blob/main/docs/adoption.md) shows how.

## Check and report

1. **Hold it against the request.** Write `Request`, `Data` and `Failures` of [the plan](guide/planning.md#specifications) again, now only from the pictures and from what you pressed, on a phone and in a wide window.
2. **Measure.** A web page is not done before `node check.mjs page.html` ran (Node.js 22 and Chrome, Edge or Chromium). Fix each finding or say why it is right. If you take pictures of a phone yourself, emulate its touch too, not only its width: with a mouse, the web files are in the smaller sizes. In a native app, take the pictures in the simulator or on a device, and calculate from the view tree. Record each press and transition and [look at its frames](guide/motion.md#watch-it-move): `node film.mjs recording.mov` (Node.js 22 and `ffmpeg`).
3. **Look** at each picture with one question at a time, as in [Aesthetics](guide/aesthetics.md#critique-your-own-work). Always ask these:
   - Blurred, are there as many groups as in the plan, in its order?
   - Do you read each word before its symbol?
   - Is there a second title, a count or a summary between the title and the content?
   - Can you see how to do the most frequent action without touching anything?
4. **Use it.** Do each job by keyboard and by touch, with long names and enlarged text. Open every state. Press twice quickly, undo, and cause each failure.
5. **[Hold it beside a finished sample](#beside-a-finished-sample).**
6. **If you corrected something, look at what it did before.** Remove the fault, not [the job](guide/motion.md#decide-whether-to-move-it). Read the whole section of the rule you follow, because the next line may name your case. Then check the moments nobody complained about, too: the first visit, going on, coming back.
7. **Report.** Hand over the plan, the lines from step 1, the comparison, your choices, what you assumed, which rule or document each main decision came from, and what you could not check. Show each change before and after.

**Done** means: no sentence or value in step 1 without a place and no failure without a message, no finding in step 2 without an answer, no line in step 5 in which the sample is better.

### Beside a finished sample

Models [agree with experts more often](https://arxiv.org/abs/2510.18560) when they choose between two pages than when they score one. So compare, however good the measurements are. The steps are a decision of this guide.

1. **Make them alike.** Take the nearest sample, or a finished screen of the same product. Same device, theme and scale, both with real content, side by side in one picture.
2. **Go through the nine lines of the [level](#level-and-choice).** For each, write which of the two is better and what shows it: *The sample: its rows start on one line, mine on three.* If they are even, say what shows that.
3. **Skip the choices.** Another corner, gray, ending or weight is no finding.
4. **Do the same with the states** people meet most, and with enlarged text. For a press and a transition, lay [the frames](guide/motion.md#watch-it-move) of both side by side.
5. **Where the sample is better, find [the cause](guide/aesthetics.md#critique-your-own-work),** correct it, and compare new pictures. If you cannot, report that line as not done.

Exceptions and choices of one product belong in [its own design document](https://github.com/taeyoon0137/design/blob/main/docs/adoption.md).
