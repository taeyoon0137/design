# Planning

Decide what people came to do, what they need to know and how they get from one step to the next, before anything has a shape.

Without a plan, a screen can look calm and still leave out what people came for.

This chapter ends with a plan in words. It names the arrangement, but no size, color or component. [Layout](layout.md#choose-an-arrangement) gives it a shape.

## Best practices

**Plan in words first.** A decision of this guide: planning a screen and styling it are two skills, so where people look and what they need to do is thought through on its own. Fill in [the plan](#specifications), its `Layout` line last, before you draw anything.

**Describe the problem, not a solution.** [Write needs without naming a solution](https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs). "Pick a slot" already contains a grid. "Find a time between two other plans" leaves the layout open and says that the end matters too.

**Plan beyond your own screens.** A decision of this guide: the experience begins where people reach for the app, not at its first screen, and the system and the device are part of it. Before the layout, answer the [questions for each device](devices.md#answer-these-before-the-layout).

**Keep what people need, and leave out the rest.** Show [only what is necessary](https://developer.apple.com/design/human-interface-guidelines/design-principles). Simple is not the same as minimal. [Every extra unit of information competes](https://www.nngroup.com/articles/ten-usability-heuristics/) with the ones that matter, so extra facts go. Needed ones stay: in a study of 900 real screens, [whether the target was there](https://jyx.jyu.fi/jyx/Record/jyx_123456789_101939) affected search time more than visual complexity did.

**Mark what you assumed.** Opinions about what people need are [assumptions until research supports them](https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs). If an answer comes from neither the request nor the project, write "assumed" beside it.

## Find the job

Complete this sentence: *When …, someone wants to …, so that ….* It is the form [I need, so that](https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs) with the situation in front, because a [job to be done](https://www.nngroup.com/articles/personas-jobs-be-done/) also notes why or where people do it. The last part tells you which facts matter.

- **Several jobs?** [Put the most important ones first](https://developer.apple.com/design/human-interface-guidelines/design-principles), and plan [the common case before the rare one](https://www.gov.uk/service-manual/design/form-structure). What is not in sight still has to be [easy to find](https://developer.apple.com/design/human-interface-guidelines/designing-for-ios#Best-practices).
- **Something critical can happen,** such as a failed payment? [Match how strongly it interrupts to how much it matters](https://developer.apple.com/design/human-interface-guidelines/feedback#Best-practices). Ordinary status stays beside the thing it describes.
- **Newcomers need something else?** Plan [the empty screen](#plan-the-states) for them. It can [teach what the screen is for and lead to the first step](https://www.nngroup.com/articles/empty-state-interface-design/).
- **Where are they, and how do they hold the device?** [Viewing distance and input decide](https://developer.apple.com/design/human-interface-guidelines/designing-for-ipados#Best-practices) how large and how dense the content is.

## Follow the thought

A job says what people want. It does not say what is on their minds when the screen opens, or how they make up their minds on it. Plan that before the facts: lasting designs rest on [how people think, feel and interact with the world](https://developer.apple.com/design/human-interface-guidelines/design-principles).

A screen can show every fact, look calm and still work against people, because its parts follow the data and not the decision. A day and a time are two fields in the data. For someone on the way home they are one question: "Can I get there after work?"

### The moment they arrive

Answer these four before you list any facts.

| Ask | Why it changes the screen |
| --- | --- |
| **What brought them here, and why now?** A message, a link, a habit, a problem | A need includes [the trigger and the circumstances](https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs#writing-user-needs) that limit people. Someone in a hurry and someone looking around need another first answer |
| **What did they see just before?** The words they pressed | The screen has to [keep the promise of the link](https://www.nngroup.com/articles/information-scent/). If it does not show soon enough that this is the right place, people leave |
| **What do they know already, and what do they believe?** | It need not be asked or explained again. What they expect comes [mostly from other products](https://www.nngroup.com/articles/mental-models/), and it is a belief, not a fact |
| **What do they bring that the screen cannot know?** Their plans, their budget, someone who waits for an answer | This is what they compare your options with. Show the options in the terms of that comparison |

### From the first thought to the decision

Write what people think, in their own words, one line for each thought. A journey map records the same for every stage: [thoughts, questions, motivations and information needs](https://www.nngroup.com/articles/journey-mapping-101/). Then give each thought its answer on the screen.

1. **"Am I in the right place?"** The title and the first line answer with the thing they came for. People have to [understand the current state before they can act](https://www.nngroup.com/articles/two-ux-gulfs-evaluation-execution/).
2. **"Can I just take this?"** For a choice with little at stake, people take [the first option that is good enough](https://www.nngroup.com/articles/satisficing/) and move on. So if one answer suits most of them, choose it for them. Offer [reasonable default values](https://developer.apple.com/design/human-interface-guidelines/entering-data#Best-practices), because they leave less to decide. Show the default as a complete answer, so that one look is enough to say yes.
3. **"What does not suit me?"** Let people change only that part, and keep the rest of their choice. Begin with what rules out the most: if a day is impossible, its times do not matter.
4. **"What else is there?"** Offer only [what can be chosen](https://www.nngroup.com/articles/date-input/), or mark what cannot. Every further option adds [effort to compare](https://www.nngroup.com/articles/simplicity-vs-choice/).
5. **"What if I get it wrong?"** Answer the doubt before the button: what happens next, what it costs, until when it can be changed. People who know that they [can go back](https://developer.apple.com/design/human-interface-guidelines/design-principles#Agency) decide more freely.
6. **"What exactly am I agreeing to?"** The button [names the result](writing.md#best-practices), with the values they chose.

Not every screen has all six. A screen that people only read may end at the first. The order is a decision of this guide.

**Choose a default in people's interest.** Defaults work: across [58 data sets](https://www.cambridge.org/core/product/identifier/S2398063X1800043X/type/journal_article), a preselected option was chosen clearly more often. That is a reason for care, because it also works against people. If the most expensive option is the default, [the product loses credibility](https://www.nngroup.com/articles/the-power-of-defaults/).

**Keep choices together that depend on each other.** Steps are a problem when people have to [go back and forth between them](https://www.nngroup.com/articles/progressive-disclosure/). If the day decides which times are free, both stay in sight, and a change of one keeps the other wherever it can.

**Never exchange what people chose.** A decision of this guide: if something else makes their choice impossible, show that it is gone and let them choose again. A default may change by itself, because nobody chose it.

**Match the time to the stakes.** What can be undone is decided in one look. What costs a lot or lasts long gets the facts to compare and [a chance to check](https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html). Do not slow down the first or hurry the second.

**Change the screen when the thought does not fit.** A decision of this guide: if people have to turn your options into their own question, the parts follow the data. Regroup them before you style anything. A better surface, line or color does not repair the wrong question.

### Weigh presses against information

The thoughts say what is on people's minds, not how much to show at once. That is a trade. What a screen shows costs reading and comparing. What it hides costs a press, and also the doubt about where it is and the effort to remember it. Both count as one cost: [the sum of mental and physical effort](https://www.nngroup.com/articles/interaction-cost-definition/) on the way to a goal.

So neither number is a goal. To save presses, a screen could show everything, and people would be [overwhelmed by long, cluttered menus](https://www.nngroup.com/articles/flat-vs-deep-hierarchy/). To look calm, it could hide everything, and people would have to open things only to find out. There is no right number of presses either: [no published study supports a limit of three](https://www.nngroup.com/articles/3-click-rule/). Look for the least effort in all.

Not every press and not every item weighs the same. How the table and the steps below weigh them is a decision of this guide.

| | Light | Heavy |
| --- | --- | --- |
| **A press** | People know what they will get, it comes at once, and what they saw before stays | They press only to find out, wait for it, or have to remember what it covered |
| **An item in sight** | It stands in an order people know, such as days, times or names, so they go straight to theirs | It has to be read and understood before the next one can be compared with it |

1. **Start with what people came to choose or compare.** It stays in sight, because comparing hidden things means [holding them in memory](https://www.nngroup.com/articles/working-memory-external-memory/). A pop-up button fits when people [do not need all options all the time](https://developer.apple.com/design/human-interface-guidelines/pop-up-buttons#Best-practices).
2. **If that is too much for one look, divide it where people divide it.** Take the question that rules out the most. Show all its answers, and the next level only for the one they chose. That is one light press instead of a long search.
3. **Lighten what stays before you hide it.** Leave out what cannot be chosen. Put the rest in a known order, group it, and choose a default.
4. **Hide what few people need on this visit.** [Rarely used options wait on a second level](https://www.nngroup.com/articles/progressive-disclosure/), behind a name that says what is there.
5. **Walk the likely visits and write down both sides:** what people press, and what they have to read. Take the usual visit, one with another wish, and one in which the first wish turns out to be impossible. If a change saves a press but adds more to read than the press was worth, take it back. The same holds the other way round.

The balance moves, because the weight of each effort [depends on the people](https://www.nngroup.com/articles/interaction-cost-definition/). A small screen, a hurry or a first visit asks for less at a time. A large window and people who do the same work every day can take more at once, and feel every extra press.

### Example: when to pick up a book

- **Arrives** from the notification "My Ántonia is ready". Is on a break, or on the way out. *Assumed.*
- **Knows** which book it is. **Brings** a day with gaps in it, which the screen cannot see.
- **Thinks:** "Is it there?" → on the shelf, in Central. "How long do they keep it?" → until December 31. "Can I go today?" → today is open, with every free time under it, and 2:30 PM is chosen. "Rather after work." → presses 5:30 PM. "Or on Saturday?" → presses Saturday and sees at once that it ends at 3:30. "Then today." → **Pick up today at 5:30 PM**.
- **Weighs** three ways to show seven days with 33 free times:

  | | In sight | To see the times of another day | Weight |
  | --- | --- | --- | --- |
  | Every time of every day | 33 times | No press, but a long way to scroll | Too much to read for one answer |
  | A menu for the day and one for the time | 2 values | 3 presses, and the first day is gone | Calm, but every comparison is guesswork |
  | **The days, with the times of one day** | 7 days and at most 8 times | 1 press, and the days stay | Both in a known order, so people go straight to theirs |

- **So** the days stay in sight above the free times of the chosen one. The first free time needs no press, another time today needs one, and a time on another day needs two.

The thoughts are a plan and not a finding. [Watch people do it](https://www.gov.uk/service-manual/user-research/contextual-research-and-observation) in their own surroundings when you can, and mark the rest as assumed.

## Turn questions into facts

List the questions people ask before they act, each with the fact that answers it. Then sort. Put [the most important things first and disclose the rest step by step](https://developer.apple.com/design/human-interface-guidelines/layout#Visual-hierarchy).

| The fact is | Place |
| --- | --- |
| Needed: people choose or act by it | In sight |
| Helpful: some people want to know more | One step away, and [easy to find](https://developer.apple.com/design/human-interface-guidelines/designing-for-ios#Best-practices) |
| Extra: nothing changes without it | Left out |

**Show it instead of asking people to remember it.** Information needed on one screen [should not have to be carried over from another](https://www.nngroup.com/articles/ten-usability-heuristics/).

**Show the needed facts for every item.** Things can only be compared if [none of these values is missing](https://www.nngroup.com/articles/comparison-tables/), so they stand in every row.

<!-- figure: planning-facts | left: a list of subscriptions with names and only Monthly or Yearly; right: the same list with the next date and the amount on each row and the total for the month above; shows that the right one answers "what will I pay this month?" without a press -->

## Put the answers in order

**The first answer** belongs to the question most visits are about. Place it [near the top and the leading side](https://developer.apple.com/design/human-interface-guidelines/layout#Visual-hierarchy), because people read in that order. Look at it in [the smallest and the largest layout](https://developer.apple.com/design/human-interface-guidelines/layout#Adaptability). Then name the second and the third.

- **If the content is the answer,** as with a photo or a document, it takes the room, and [bars can step back](https://developer.apple.com/design/human-interface-guidelines/going-full-screen#Best-practices) while people look at it.
- **If people come back, take them to where they stopped,** [including the scroll position](https://developer.apple.com/design/human-interface-guidelines/launching#Best-practices).
- **What has a default most people want** can take one line [that shows its value](https://developer.apple.com/design/human-interface-guidelines/pop-up-buttons#Best-practices).
- **What belongs together stays together.** [Group it with space, a background or a line](https://developer.apple.com/design/human-interface-guidelines/layout#Visual-hierarchy), as [Layout](layout.md#decide-the-groups) describes.
- **The main action** follows what it depends on: Next or Continue works [once the required data is there](https://developer.apple.com/design/human-interface-guidelines/entering-data#Best-practices). On a phone, the [middle and the bottom are easiest to reach](https://developer.apple.com/design/human-interface-guidelines/designing-for-ios#Best-practices).

**Then write the path of one visit.** A decision of this guide: follow the eyes and the hand, beginning with the press that opens the app, such as an icon on the Home Screen or in the Dock, a file or a notification. [Onboarding](onboarding.md#start-at-the-icon) shows that opening. Write it in this form: *reads … → presses … → sees the answer at … → presses …*. If the eyes have to go back, change the order so that it follows [the order of reading](https://developer.apple.com/design/human-interface-guidelines/layout#Visual-hierarchy).

- **Bad:** reads the plans → presses the monthly or yearly switch below them → goes back up to see the new prices.
- **Good:** sees monthly or yearly with its value → reads the prices → presses the plan.

The path is an intention. Do not report it as where people look: even vision models [agreed only moderately](https://arxiv.org/abs/2604.26352) with real eye tracking.

<!-- figure: planning-path | left: a plan page whose monthly/yearly switch stands below the prices, with a numbered path that runs down and back up; right: the switch above the prices and a path that only runs down; shows that place fixes the path -->

## Plan each action

Write one line for everything people can press: *what tells them before → what happens → where they see that it worked → the way back, and where they see that this worked.*

**Before.** Name [the sign](controls.md#best-practices) that says that it can be pressed or filled in. In [a study of mobile screens](https://arxiv.org/abs/1902.11247), people took 39% of what could not be pressed for something that could.

**Where it worked.** Show the outcome [near the thing it is about](https://developer.apple.com/design/human-interface-guidelines/feedback#Best-practices). People assume that an action succeeds, so confirm success only when it is significant, and always say when something failed. **Change what depended on the old value, too,** such as a state, a total or a forecast, because people decide by [the current state](https://www.nngroup.com/articles/visibility-system-status/). If nobody knows the new one yet, [say that](writing.md#numbers-times-and-states).

**When it takes effect.**

| The change | It takes effect |
| --- | --- |
| One choice at a time, such as a switch, a segmented control or a menu | [At once](https://primer.style/product/ui-patterns/saving/), without a save button |
| An amount set with a slider | [While people drag](https://developer.apple.com/design/human-interface-guidelines/sliders#macOS), so that they see the effect |
| What people write or draw in a document | [Saved by the app](https://developer.apple.com/design/human-interface-guidelines/file-management#Saving-work), without asking |
| Several fields of a form | [With a button](https://primer.style/product/ui-patterns/saving/) that names the result |
| A payment, a contract or a deletion of people's data | After people could [check, correct or reverse it](https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html) |

Do not mix saving at once and saving with a button [in the same form](https://primer.style/product/ui-patterns/saving/).

**The way back.** People press things by mistake and need [a marked way out](https://www.nngroup.com/articles/user-control-and-freedom/). Prefer undo: people who know that they [can reverse an action](https://developer.apple.com/design/human-interface-guidelines/design-principles#Agency) feel free to explore. Ask first only when [people could lose something they did not expect to lose](https://developer.apple.com/design/human-interface-guidelines/feedback#Best-practices) and cannot get back. [Controls](controls.md#deleting-and-undoing) covers both, and [how a sheet ends](controls.md#sheets-and-menus).

## Plan the states

For each state that can happen, the plan says what happened, what is still there and what people can do now. An error message does the same: [what has happened, how to fix it, and every entry kept](https://design-system.service.gov.uk/components/error-message/).

| State | Decide |
| --- | --- |
| Empty, first visit | [What will stand here and the next step](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices), with a button for it |
| No match | [That nothing matched and how to go on](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states). An empty list must not look like one that [is still loading](https://www.nngroup.com/articles/empty-state-interface-design/). For a search, see [When nothing matches](search.md#when-nothing-matches) |
| Not possible now | [Why it cannot be done](https://developer.apple.com/design/human-interface-guidelines/feedback#Best-practices), and [what to do next](https://design-system.service.gov.uk/patterns/validation/) |
| Loading | [What can be shown at once](https://developer.apple.com/design/human-interface-guidelines/loading#Best-practices), such as placeholders that the content then replaces, and what people can do meanwhile |
| No permission to see it | [That access is missing](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states), and how to ask for it |
| Running, such as an export or a download | [How far it is, and how to stop it](https://developer.apple.com/design/human-interface-guidelines/progress-indicators#Best-practices) |
| Interrupted, such as by a call | [What pauses, and how it goes on](https://developer.apple.com/design/human-interface-guidelines/multitasking#Best-practices) |
| Failed | [What happened and how to fix it](https://design-system.service.gov.uk/components/error-message/). What people entered stays |
| No connection when the app opens, and earlier content is there | [That content, with a quiet label](https://developer.apple.com/design/human-interface-guidelines/alerts#Best-practices) that names the problem. No alert |
| Not connected, and there is nothing to show | The state, [in place of the content](https://developer.apple.com/documentation/swiftui/contentunavailableview) that cannot be shown. [Onboarding](onboarding.md#keep-it-apart-from-the-working-screen) says when a form sheet comes on top. If a line in the frame always shows the connection, it uses [the same words](writing.md#numbers-times-and-states). [Tabs stay on](controls.md#when-the-button-cannot-work-yet) |
| People have to sign in again before they can go on | What they need, [directly in the middle](onboarding.md#a-sheet-or-the-middle) and not in a sheet |
| The keyboard is open, on iPhone or iPad | What [stays in sight](devices.md#iphone) above it: the field, what it asks for and the button. If a sheet [starts in its field](accessibility.md#where-focus-goes), this is the first picture people see |

<!-- pending: decision | not connected, in an app with several panes: which pane says it if all are empty, and what happens to the sidebar and the toolbar buttons -->

**Give each failure its own message.** [Different errors need different messages](https://design-system.service.gov.uk/components/error-message/), so each names the cause from the request. In a flow of steps, it stands [in the place of the step](onboarding.md#when-a-step-fails).

**Keep what people typed and where they were.** An error [keeps the entries](https://design-system.service.gov.uk/components/error-message/). Going back shows a page [as it was last seen](https://design-system.service.gov.uk/patterns/question-pages/). An app that was left can [save and restore its context at any moment](https://developer.apple.com/design/human-interface-guidelines/multitasking#Best-practices), and a resized window [stays familiar](https://developer.apple.com/design/human-interface-guidelines/layout#Adaptability).

## Connect several screens

### Know what holds a screen

The same job has another structure in a browser, on a desktop and on a phone. A decision of this guide: the plan says what holds one screen, how several stand beside each other and what Back means. [Structure](structure.md#how-the-structures-differ) compares pages, windows and stacks.

On the web, plan two more things:

- **Keep Back working.** About [one navigation in ten on desktop and one in five on phones](https://web.dev/articles/bfcache) goes back or forward.
- **Decide what two tabs tell each other.** Tabs of one site do not share what they show. If people change something in one, the others can [be told](https://developer.mozilla.org/en-US/docs/Web/API/Broadcast_Channel_API).

<!-- figure: planning-structures | one job, comparing two apartments, three times: two browser tabs with the same page for two apartments; a desktop window with a list and a second window beside it; a phone with a stack of list, apartment and floor plan, and Back at the top; shows that the structure differs, not only the width -->

### Two devices in one job

If a job needs two devices, such as a phone that is connected to a computer, plan both screens in one table, with a row for each moment: what each shows, and who does what. Otherwise each screen is right alone, and between them nobody knows where to look. This is a decision of this guide. [Onboarding](onboarding.md#when-two-devices-take-part) has the questions for each row, and [the scan case](cases/scan.md) is a full example. If a step depends on another person, plan [the message to that person](onboarding.md#when-someone-else-has-to-help), too.

### Choose the top level

Name the areas of the app. An area is [a place, never an action](https://developer.apple.com/design/human-interface-guidelines/tab-bars#Best-practices).

| Areas | Take |
| --- | --- |
| A few | [Tabs on a phone](https://developer.apple.com/design/human-interface-guidelines/tab-bars#Best-practices). The fewer, the easier to choose |
| Many, or areas with items of their own | [A sidebar](https://developer.apple.com/design/human-interface-guidelines/sidebars#Best-practices) where there is room, with at most two levels |
| More than two levels | [A split view](https://developer.apple.com/design/human-interface-guidelines/sidebars#Best-practices) with a list between the sidebar and the content |

A split view suits [a wide window, not a narrow one](https://developer.apple.com/design/human-interface-guidelines/split-views#iOS), and the selected item [stays marked in each pane](https://developer.apple.com/design/human-interface-guidelines/split-views#Best-practices).

### Connect the steps

**Choose where a step happens.** Take the first row that fits:

| The step | Place |
| --- | --- |
| Is one of several short actions for one thing | [A menu](https://developer.apple.com/design/human-interface-guidelines/pull-down-buttons#Best-practices) |
| Is short, and belongs to what people see now | [A sheet](https://developer.apple.com/design/human-interface-guidelines/sheets) |
| Needs repeated input while people watch the result | Beside it: [a panel](https://developer.apple.com/design/human-interface-guidelines/sheets#macOS) on macOS, a [sheet that leaves the screen usable](https://developer.apple.com/design/human-interface-guidelines/sheets#Best-practices) on iPhone and iPad |
| Is long or complex | [Its own screen or window](https://developer.apple.com/design/human-interface-guidelines/sheets#Best-practices), not a sheet |

If a sheet would need a second sheet, make the step a screen: [only one shows at a time](https://developer.apple.com/design/human-interface-guidelines/sheets#Best-practices). Interrupt people with a sheet only [if it has a clear benefit](https://developer.apple.com/design/human-interface-guidelines/modality#Best-practices).

**Ask one thing at a time in a long form.** [Start with one thing per page](https://www.gov.uk/service-manual/design/form-structure). What people compare [stays in one place](https://www.nngroup.com/articles/comparison-tables/), so that nobody has to remember a value.

**Ask late, and only once.** Never ask for [what the system can provide](https://developer.apple.com/design/human-interface-guidelines/entering-data#Best-practices) or, within one process, what people [already told you](https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html). Ask for access [when a feature needs it](https://developer.apple.com/design/human-interface-guidelines/privacy#Requesting-permission), and put off an account [as long as possible](https://developer.apple.com/design/human-interface-guidelines/managing-accounts#Best-practices).

**Say where people stand at the end.** After deleting a thing, return [to its list](https://www.carbondesignsystem.com/building-blocks/core/patterns/common-actions). After an order or a request, show [what happens next, a reference and a contact](https://design-system.service.gov.uk/patterns/confirmation-pages/).

**Let people arrive and leave anywhere.** A notification or a link [opens the thing itself](devices.md#best-practices), and [Structure](structure.md#how-the-structures-differ) says where Back leads from there.

**Keep one name.** What people press and the title of what opens [use the same words](writing.md#best-practices).

## Example

A screen for subscriptions paid by card.

- **Job.** When a month starts, someone wants to see which subscriptions will charge them, so that they can stop those they no longer use.
- **Facts.** What will I pay this month? The total, *first answer*. For what, and when? Name, amount and next date on each row. Is one about to begin charging? "Trial ends Jan 4", with $12.00 at the end of the row. When did I last use it? Unknown, the data does not say.
- **Order.** The total, then rows by next date.
- **Groups.** The month (total and what it is for), the subscriptions. Two.
- **Path.** Reads the total → reads down the rows → presses one → reads how long it would still work → presses **Cancel subscription** → sees "Ends Jan 4" on the same screen.
- **Way back.** **Resume** stands where **Cancel subscription** was, until that day.
- **States.** Cancel failed: the row says when it still renews and offers **Try again**.
- **Structure.** On the web, each subscription has an address and opens in its own tab. On a phone, it lies on top of the list, and Back returns to the same row.

<!-- figure: planning-example | left: the plan in words with its questions; right: the finished phone screen with lines from each question to the place that answers it; shows how a plan becomes places -->

## Offer alternatives

Alternatives are for a choice that is still open. They help because they [explore different directions](https://www.nngroup.com/articles/parallel-and-iterative-design/).

1. **Give each an idea of its own.** A decision of this guide: two with the same arrangement that differ only in the picture are one alternative.
2. **Do not count a variation as new.** A decision of this guide: a variation of an earlier alternative is not another one.
3. **Make [three to five](https://www.nngroup.com/articles/parallel-and-iterative-design/), and keep them rough.** Wireframes are enough.
4. **Look at existing solutions first,** and [say what sets yours apart](https://developer.apple.com/design/human-interface-guidelines/design-principles).
5. **Join the best parts.** A design merged from four was [more usable than the best single one](https://www.nngroup.com/articles/parallel-and-iterative-design/).

<!-- figure: planning-alternatives | top (Avoid): three phone screens with the same title, buttons and sheet, only the picture above differs; bottom (Prefer): three rough screens for the same job in which something else leads each time: a real question that people can answer, the invitation itself, the other device; each with its one sentence; shows that alternatives differ in the idea -->

## Test the plan

1. Walk each job step by step. At every step, answer the four questions of a [cognitive walkthrough](https://www.nngroup.com/articles/cognitive-walkthroughs/): Will people try to do this? Will they notice that they can? Will they connect it with what they want? Will they see that it moved them on?
2. Point to the place of each needed fact.
3. Repeat this for [the smallest and the largest layout](https://developer.apple.com/design/human-interface-guidelines/layout#Adaptability), the longest language and the largest text. A narrow layout [loses no information and no function](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html).

A walkthrough [involves no users](https://www.nngroup.com/articles/cognitive-walkthroughs/), so it says nothing about what they really did.

## Platform considerations

[Devices](devices.md) goes through each device, and [Structure](structure.md) compares web pages, desktop apps and phone apps. Both belong [to the plan](#best-practices).

## Specifications

A plan has this form. It begins with the request, because the outcomes someone asked for are [the checklist at the end](https://www.gov.uk/service-manual/agile-delivery/writing-user-stories):

```text
Request:    each sentence, word for word → its place → what people press → what they see then
Data:       each value the request gives → needed: its place in every item; helpful: where people find it; extra: left out
Failures:   the words of the request → what changed meanwhile → which press of this person fails → the message: that cause, what is still there, what to do
Job:        When …, someone wants to …, so that ….
Reach:      how people get here, on which device, with what in their hands → how they leave and return
Structure:  tab, window or stack → several at once? → what Back means
Arrival:    what brought them here → what they saw just before → what they know → what they bring   (assumed?)
Thoughts:   "…" → the answer on the screen → "…" → … → the words of the button
Weight:     each likely visit → what people press, what they open only to find out → what they have to read
Facts:      question → fact → needed or helpful   (assumed? unknown?)
Order:      first answer, second, third
Groups:     name (what belongs together), name (…), …   in order
Path:       presses the icon, the file or the link → reads … → presses … → sees … at … → …
Layout:     the row of "Choose an arrangement" in Layout that fits the job
Actions:    sign before → what happens → what else is no longer true → where it shows → way back → where that shows
States:     what happened, what is still there, what to do now
Screens:    step → place → where it ends          (only if there are several)
Devices:    moment → what each shows → who does what   (only if two take part)
```

## Check

Answer from the picture. If you cannot point to the place, the answer is no.

- Does every sentence of the request have its place, every needed value too, and does each failure have a message with the cause the request names?
- Can you name what brought people here and what they thought just before, and does the first line answer it?
- Read their thoughts aloud in order. Does the screen answer each one where the eyes are at that moment, without a detour?
- Is everything people came to choose or compare in sight? Do they have to open anything only to find out what is there?
- Does everything on the screen belong to one job? If the plan has several, does [the most important one](#find-the-job) come first?
- Is anything in sight that this visit does not need, or that could be read faster in a known order?
- Is a sensible answer chosen already, and can people change one part of it and keep the rest?
- Is the first answer near the top, on the smallest screen too?
- Does the plan begin with what people press to get here, and does the first screen answer that press?
- Is every needed fact in the picture, on a phone and in a wide window?
- Can people compare what they need to without remembering a value?
- After each action, and after its undo or cancel, does a place in the picture show that it worked? Is everything there still true?
- Does each planned state say what happened and what to do next?
- Is it clear what happens if the same page is open twice, if the window gets narrow, and if people go back?

## Related

- [Devices](devices.md): how people open, use, leave and return on each device
- [Structure](structure.md): pages, windows, screens, Back and Close
- [Layout](layout.md): the arrangement that fits a job
- [Hierarchy](hierarchy.md): what leads and what steps back
- [Controls](controls.md): signs, fields, sheets
- [Writing](writing.md): names, empty states, errors
- Apple: [Design principles](https://developer.apple.com/design/human-interface-guidelines/design-principles), [Feedback](https://developer.apple.com/design/human-interface-guidelines/feedback), [Launching](https://developer.apple.com/design/human-interface-guidelines/launching), [Loading](https://developer.apple.com/design/human-interface-guidelines/loading)
