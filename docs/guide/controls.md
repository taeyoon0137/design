# Controls

Controls show available actions, confirm input and let people reverse a decision.

Without feedback, people [cannot tell whether a control registered their input](https://developer.apple.com/design/human-interface-guidelines/buttons#Best-practices). Terms in `code` are tokens or roles from [Color](color.md#specifications) and [Typography](typography.md#specifications).

## Best practices

**Reuse existing controls first.** People recognize [familiar components](https://developer.apple.com/design/human-interface-guidelines/branding#Best-practices) immediately. [Native controls](https://www.w3.org/TR/using-aria/#rule1) include semantics, state and keyboard behavior. Custom controls also [need a pressed state](https://developer.apple.com/design/human-interface-guidelines/buttons#Best-practices). See [Answer the press](motion.md#answer-the-press) for feedback and a SwiftUI style. Add missing variants to the shared component to avoid local copies.

**Make interactive elements recognizable.** People should know what a control does [without guessing or experimenting](https://developer.apple.com/design/human-interface-guidelines/toolbars#Actions). [Searching for controls takes effort](https://www.nngroup.com/articles/clickable-elements/). Signal actions with a verb, familiar icon, fill or border. [Keep read-only content distinct from buttons](https://www.nngroup.com/articles/clickable-elements/) and distinguish [tags](#a-tag-is-not-a-button) from buttons by more than color.

**Keep primary actions visible.** Make them [easy to find](https://developer.apple.com/design/human-interface-guidelines/pull-down-buttons#Best-practices) outside menus. If pressing a value copies it, [indicate that it’s interactive](https://www.nngroup.com/articles/clickable-elements/). Include [context menu](https://developer.apple.com/design/human-interface-guidelines/context-menus#Best-practices) actions in the main interface too.

**Respond immediately at the point of contact.** Feedback within [a tenth of a second](https://www.nngroup.com/articles/response-times-3-important-limits/) feels immediate. Show the result [near the affected item](https://developer.apple.com/design/human-interface-guidelines/feedback#Best-practices).

**Emphasize one next step.** Reserve the [dark button](color.md#the-dark-button) for [the most likely action](https://developer.apple.com/design/human-interface-guidelines/buttons#Style). Use [only one per bar](https://developer.apple.com/design/human-interface-guidelines/toolbars#Actions).

**Prioritize recovery over warnings.** People [often confirm routine prompts without reading](https://www.nngroup.com/articles/confirmation-dialog/). [Undo](https://developer.apple.com/design/human-interface-guidelines/undo-and-redo#Best-practices) lets them continue and reverse a mistake later.

**Minimize manual input.** Reuse [information the system has](https://developer.apple.com/design/human-interface-guidelines/entering-data#Best-practices). For remaining required fields, offer [visible, editable defaults](https://developer.apple.com/design/human-interface-guidelines/entering-data#Best-practices) or a choice of values.

## Buttons

Make these decisions in order.

1. **Choose a label or icon.** [Use icons for familiar actions and short labels when clearer](https://developer.apple.com/design/human-interface-guidelines/buttons#Content). See [Icons](icons.md#decide-whether-you-need-one) for familiar symbols.
2. **Set the emphasis.** Use the [prominent style](https://developer.apple.com/design/human-interface-guidelines/buttons#Style) for the next step. Give other actions a quieter style, such as the gray fill in the web files. On phones, [limit visible controls](https://developer.apple.com/design/human-interface-guidelines/designing-for-ios#Best-practices) by moving rare actions into a menu. [Keep the primary action visible](https://developer.apple.com/design/human-interface-guidelines/pull-down-buttons#Best-practices).
3. **Match button sizes within a group.** [Use style to indicate the preferred action](https://developer.apple.com/design/human-interface-guidelines/buttons#Style). Keep the [shape](shape-and-depth.md#rounded-square-or-fully-round) consistent too.
4. **Position the buttons.** Place each [near its target](https://developer.apple.com/design/human-interface-guidelines/layout#Visual-hierarchy) with [adequate spacing](https://developer.apple.com/design/human-interface-guidelines/buttons#Best-practices). See [Layout](layout.md#pairs-on-one-line) for rows, phones and wide windows. In a two-button alert, put the likely action [at the trailing end of a row or at the top of a stack](https://developer.apple.com/design/human-interface-guidelines/alerts#Buttons). Match the height of adjacent filled buttons in either arrangement, regardless of color.

**Stack approval options vertically.** For approvals such as permissions, offer exactly three responses in order. Use **Always allow**, **Allow once** and **Deny**. Fill at most one button. As [in an alert](https://developer.apple.com/design/human-interface-guidelines/alerts#Buttons), place it first, never between two gray buttons. If filled, **Allow once** precedes **Always allow**. On wide cards, put three equal-width buttons in one row with the filled button at the trailing end. This keeps more content visible. If the decision can wait, a Close icon at the top means [*later*](conversation.md#ask-for-an-approval) without adding a fourth response. Accept typed replies as ordinary text. One-time actions such as connecting [a waiting device](cases/scan.md) have no persistent permission, so offer only yes and no. For other questions, follow the ordering and emphasis rules above. If data could be lost, see [Deleting and undoing](#deleting-and-undoing).

**Choose the filled answer by weighing what the product wants against what people want.** The system fills [the answer people are most likely to choose](https://developer.apple.com/design/human-interface-guidelines/buttons#Role). Which one that is differs from product to product and from request to request, so ask each time. Ask these questions:

1. **What did people come for,** and which answer brings them there with the fewest interruptions?
2. **What does the product stand for?** One that works on its own wants to ask less. One that people trust to be careful wants them to see each step.
3. **What does a wrong yes cost,** and can it be taken back?

If the three point to the same answer, fill it. If only the product gains from an answer, do not fill it, because steering people away from what they want is a [deceptive pattern](https://www.nngroup.com/articles/deceptive-patterns/). So a booking that can still be cancelled fills **Always allow**. A request that has to be judged each time, such as one of a child to a parent, fills **Allow once**. Deleting for good fills nothing, because [a deleting button is never the main one](#deleting-and-undoing).

**Show exactly what people agree to.** They have to [recognize the data that matters](https://cheatsheetseries.owasp.org/cheatsheets/Transaction_Authorization_Cheat_Sheet.html), such as the account and the amount. Never shorten the target or a value. If the card gets too tall, only this text scrolls. With large text or on a phone on its side, what stands above it may scroll too. The answers stay in sight either way. [Conversation](conversation.md#ask-for-an-approval) says what stands above the answers when such a card takes the place of a text field.

### When the button cannot work yet

Apply the first matching row.

| Situation | The control |
| --- | --- |
| It is a tab | [Stays on](https://developer.apple.com/design/human-interface-guidelines/tab-bars#Best-practices), and its section says why it is empty |
| It is a menu item | [Is dimmed and stays](https://developer.apple.com/design/human-interface-guidelines/menus#Labels). In a context menu [it is left out](https://developer.apple.com/design/human-interface-guidelines/context-menus#Best-practices). On a Mac, Cut, Copy and Paste may stay there, dimmed |
| It opens a menu, and nothing in it can be used now | [Stays on and opens](https://developer.apple.com/design/human-interface-guidelines/menus#Labels). The first line says why and until when, and the items below are dimmed |
| Required data is missing | [Is off until it is there](https://developer.apple.com/design/human-interface-guidelines/entering-data#Best-practices), and says [what is missing](https://developer.apple.com/design/human-interface-guidelines/feedback#Best-practices): **Choose a time** |
| Something else has to happen first | Is off. If it is the main action, a sentence can say [how to turn it on](https://www.carbondesignsystem.com/building-blocks/core/patterns/disabled-states) |
| This person has no permission, such as to change what someone else entered | [Is not shown](https://www.carbondesignsystem.com/building-blocks/core/patterns/disabled-states). What still matters to them [is only to read](https://www.carbondesignsystem.com/building-blocks/core/patterns/disabled-states) |
| It cannot be changed, but people need to read it | [Is text](https://developer.apple.com/design/human-interface-guidelines/labels), not a control that is off. Between fields, it is [quieter than they are and as easy to read](https://carbondesignsystem.com/patterns/read-only-states-pattern/) |

<!-- pending: decision | several toolbar buttons that are off for one reason the screen already names: whether each still needs its sentence -->

On the web, a button that is off cannot be reached with Tab and is hard to read. So a project for the web may decide to do [without buttons that are off](https://design-system.service.gov.uk/components/button/), or to [keep the save button of a form on](https://primer.style/product/ui-patterns/saving/). Otherwise the rule above holds there too.

<!-- figure: button-missing | left: a gray button "Send" that is off, with nothing beside it; right: the same button off, saying "Choose a recipient"; shows that a button that is off has to name what is missing -->

## Choosing

Apply the first matching row.

| People | Control |
| --- | --- |
| Turn a setting on or off, [effective at once](https://www.nngroup.com/articles/toggle-switch-guidelines/) | A switch, on a phone [only in the row of a list](https://developer.apple.com/design/human-interface-guidelines/toggles#iOS-iPadOS) |
| Choose [any number of options](https://developer.apple.com/design/human-interface-guidelines/toggles#Radio-buttons), or [turn a single one on or off](https://design-system.service.gov.uk/components/checkboxes/) | A checkbox for each, [at the start of its row](https://design-system.service.gov.uk/components/checkboxes/) |
| Narrow down a list, with [several filters at a time](https://www.carbondesignsystem.com/building-blocks/core/patterns/filtering) | A line of filter buttons above it |
| Set a time themselves | [A time picker](https://developer.apple.com/design/human-interface-guidelines/pickers#iOS-iPadOS), on the web a field, with [a likely time](https://www.nngroup.com/articles/slips/) that people can change. A few [common times](https://www.nngroup.com/articles/slips/) to choose from prevent slips |
| Enter [a date they remember](https://design-system.service.gov.uk/patterns/dates/), such as a birthday | A field |
| Pick [a day in the near future or recent past](https://design-system.service.gov.uk/patterns/dates/) | A calendar or a week in a row |
| Choose between [a few closely related views or values](https://developer.apple.com/design/human-interface-guidelines/segmented-controls#Best-practices), at most five on a phone | A segmented control |
| Choose [one of two to five](https://developer.apple.com/design/human-interface-guidelines/toggles#Radio-buttons) options | Rows with [a checkmark on the chosen one](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables#Best-practices), or choices side by side |
| Choose from [a long list in a predictable order](https://developer.apple.com/design/human-interface-guidelines/pickers#Best-practices) | A picker, near the field it belongs to. For a very long one, [a list or a table](https://developer.apple.com/design/human-interface-guidelines/pickers#Best-practices) |
| Rarely change a value that has [a default most people want](https://developer.apple.com/design/human-interface-guidelines/pop-up-buttons#Best-practices), or choose from more than five | A menu that shows the current value |
| Change a number [by a few steps](https://developer.apple.com/design/human-interface-guidelines/steppers#Best-practices), such as a quantity | Minus and plus around the value. If it can change a lot, the value is also a field |
| Try out an amount and [see the effect](https://developer.apple.com/design/human-interface-guidelines/sliders#macOS) | A slider, with [a field for exact values](https://developer.apple.com/design/human-interface-guidelines/sliders#Best-practices) |
| Enter [a small, specific piece of text](https://developer.apple.com/design/human-interface-guidelines/text-fields), such as an exact amount | A field |
| Set a start and an end by dragging | Handles, and [a way without dragging](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html) for each value |
| Add a photo or a file | A button that [says what it does](https://developer.apple.com/design/human-interface-guidelines/buttons#Content). People can also [drop or paste it](https://developer.apple.com/design/human-interface-guidelines/entering-data#Best-practices) |

- **A default is a recommendation.** Most people [keep it](https://www.nngroup.com/articles/the-power-of-defaults/), so set [the one most of them want](https://developer.apple.com/design/human-interface-guidelines/pop-up-buttons#Best-practices). In a question that people have to think about, [choose nothing for them](https://design-system.service.gov.uk/components/radios/).
- **Leave a way out of the choices.** If your options may not cover every answer, end them with [`None of the above`](https://design-system.service.gov.uk/components/radios/) or with **Something else**, a row that turns into a field in its place.
- **In search results, let the match lead.** The found words stay `text`, and the rest of their line is `muted`. If the match is not in the name, show the line that has it below. [Search](search.md#show-why-a-result-is-there) has the rest.
- **Choosing does not change the shape.** A rounded square [stays one](shape-and-depth.md#best-practices) when it is chosen.
- **What is chosen can be seen without opening anything.** A closed menu [shows its value](https://developer.apple.com/design/human-interface-guidelines/pop-up-buttons), and a row of options [marks the chosen one](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables#Best-practices).
- **Keep the circle of a chosen day small enough that the weekday belongs to its number.** A large circle pushes the weekday away from the number, and it reads as a second line of the title. Measure on a day that is not chosen, from the weekday to the number itself and not to the edge of the circle. This has to be less than from the title to the weekday. In the web files, a circle {{size.small}} wide does this. Measure again if your calendar has other cells or no title above the weekdays. People can press [the whole cell](https://developer.apple.com/design/human-interface-guidelines/buttons#Best-practices), with its weekday.

## Fields

1. **Place the label above the field** [so it remains visible while typing](https://design-system.service.gov.uk/components/text-input/).
2. **Put the rule there too:** `Password, 12 characters or more`. A placeholder [disappears with the first letter](https://developer.apple.com/design/human-interface-guidelines/text-fields#Best-practices). So a hint that people still need while they type stays beside the field, and [the placeholder is left out](https://design-system.service.gov.uk/components/text-input/). A placeholder that is only an example still needs a name for the field.
3. **Mark the exception.** If most fields are required, write `optional` [after the others](https://www.carbondesignsystem.com/building-blocks/core/patterns/forms).
4. **Bring the right [keyboard](https://developer.apple.com/design/human-interface-guidelines/virtual-keyboards#Best-practices), [autofill and unit](https://design-system.service.gov.uk/components/text-input/).** The width [hints at the length of the answer](https://developer.apple.com/design/human-interface-guidelines/text-fields#Best-practices).
5. **Accept what people write.** Take [spaces, hyphens and different formats](https://design-system.service.gov.uk/patterns/validation/), and let the system [format numbers](https://developer.apple.com/design/human-interface-guidelines/text-fields#Best-practices).
6. **Check when they leave the field,** for example [an address](https://developer.apple.com/design/human-interface-guidelines/text-fields#Best-practices), and never [before they had a chance to answer](https://www.nngroup.com/articles/error-message-guidelines/). A new user name or password is checked [before they leave it](https://developer.apple.com/design/human-interface-guidelines/text-fields#Best-practices). A project may decide to [check only when people send](https://design-system.service.gov.uk/patterns/validation/), and then does so in every form.
7. **Keep every entry** [when something is wrong](https://design-system.service.gov.uk/components/error-message/). Never [fill in a password](https://developer.apple.com/design/human-interface-guidelines/entering-data#Best-practices).
8. **Tab goes from field to field** [in the order people expect](https://developer.apple.com/design/human-interface-guidelines/text-fields#Best-practices).

<!-- figure: field-or-row | left: a name and a value on a gray fill, once to read and once to type into, looking the same; right: the readable one as a plain row, the other with a name above and a fill of its own; shows that people can tell reading from typing -->

**When you ask for a password or a code of another service,** say above the field where it goes, what becomes possible with it and who cannot see it.

### A field is a surface

**An empty field is a place, so show the place.** A soft `compact-fill` does that with one calm shape. With a line around each, people see a row of frames before they see the questions.

Without the line, other signs have to say that people can type here. Go through them in this order:

1. **The name stands above it,** or an example stands in it, such as **Search**. A field with neither is only a gray shape. WCAG asks for an edge with a contrast of 3:1 [only where nothing else shows the control](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html). A pale fill does not reach 3:1, so it must never be the only sign.
2. **It does not look like a button.** Its text starts at the leading side, and it is as wide as the column or as its answer. The word of a button stands in the middle.
3. **It does not look like a value to read.** A value stands on the ground of the page or in a group with other rows. A field has a fill to itself, so it does not go into [a group with a fill](color.md#choose-a-gray).
4. **The caret says where people type.** WCAG names it as [a visible sign of focus](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html). A menu to choose from has no caret and keeps the focus ring.

**Bring the line back when it says something.** An error draws an edge in `alert`, together with its reason. When people ask for more contrast, every field gets an edge. If a product has to prove that it meets WCAG, have someone check the fields without an edge, because the rule leaves room for interpretation.

## States

Give each state [a distinct indicator](#specifications).

- **Make on and off [obviously different](https://developer.apple.com/design/human-interface-guidelines/toggles#Best-practices),** with more than a color.
- **If two states look alike in gray, add a word or a shape.** Color is [never the only sign](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html), but where it has a job, [it stays](color.md#best-practices).
- **What people need to read is [never `disabled`](color.md#choose-a-gray).** Screen readers [pass over it, so what still matters is only to read instead](https://www.carbondesignsystem.com/building-blocks/core/patterns/disabled-states).
- **An answer that appears where another button was waits a moment.** A quick second tap meant for the old button must not approve, pay, stop or delete. Put the new one in another place, or let it ignore presses, keys and screen readers for [about 0.7 s](motion.md#best-practices). Everywhere else, a control answers at once. In a chat, [Send turns into Stop](conversation.md#the-place-to-write) this way.
- **Before a pressed button turns off,** [move focus to where people go on](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/).

### A tag is not a button

A tag has a fill, so that people find a state while they look down a list. A thin outline is easy to miss there and looks like an empty button. Three signs tell the two apart:

1. **Its height.** It is only as high as a line of small text. A button is as high as a control.
2. **Its word.** It is [an adjective, not a verb](https://design-system.service.gov.uk/components/tag/): **45 min late**, not **Call**.
3. **Its behavior.** It never reacts to a pointer or a press.

[Color](color.md#color-with-a-meaning) has the fill and the words of each kind, and how to measure them. [Layout](layout.md#pairs-on-one-line) has the place of a tag in a row: in the middle of its height, one at most, and only where the row differs.

## Sheets and menus

Use [Planning](planning.md#connect-the-steps) to choose a sheet, menu or separate screen for each step.

**The head of a sheet:**

1. The way out stands at the top on the [leading side](https://developer.apple.com/design/human-interface-guidelines/sheets#iOS-iPadOS). It is the [standard Close symbol](https://developer.apple.com/design/human-interface-guidelines/toolbars#Navigation), without a word beside it. People have to find it, not look at it first, so draw it clearly smaller than the other buttons. What can be pressed stays [at least 44 by 44 points](https://developer.apple.com/design/human-interface-guidelines/buttons#Best-practices).
2. The title, a `heading`, [names the task](https://developer.apple.com/design/human-interface-guidelines/modality#Best-practices).

If a sheet only lists places or choices, one line is enough: the title, still a `heading`, so it does not look like the first row, and at its other end the Close button. Put the center of the button on the center of the corner beside it. Then it is as far from the top as from the side and the curve, as [corners inside each other](shape-and-depth.md) always are. A line for the button and one for the title would be taller than what people came for.

Where the system draws the sheet, **Done** stands [on the trailing side](https://developer.apple.com/design/human-interface-guidelines/sheets#iOS-iPadOS) at the top. In a sheet of the web files, the main button stands [at the bottom](https://www.carbondesignsystem.com/building-blocks/core/patterns/dialogs). If the sheet is longer than the screen, this button and the way out both stay in sight, and the content [goes out of focus under them](layout.md#scroll). [Layout](layout.md#group-with-space) has the distances.

**Say how a sheet ends.** A button that confirms never [stands alone](https://developer.apple.com/design/human-interface-guidelines/sheets#Best-practices): it comes with a way to cancel or to go back. People also [pull a sheet down](https://developer.apple.com/design/human-interface-guidelines/sheets#iOS-iPadOS) to close it. If they changed something, [ask before it is lost](https://developer.apple.com/design/human-interface-guidelines/modality#Best-practices). If a question can be refused, put off or stop the work behind it, give each its own words and place, and let closing mean *later*, never *no*. Show [one sheet at a time](https://developer.apple.com/design/human-interface-guidelines/sheets#Best-practices).

**A menu holds [actions](https://developer.apple.com/design/human-interface-guidelines/pull-down-buttons), or [the values of one setting](https://developer.apple.com/design/human-interface-guidelines/pop-up-buttons).** Put the [most used items first](https://developer.apple.com/design/human-interface-guidelines/menus#Organization) and related ones into groups. For one or two items, consider [buttons or switches](https://developer.apple.com/design/human-interface-guidelines/pull-down-buttons#Best-practices) instead.

**Closing returns focus** [to what opened it](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/).

**A sheet you draw yourself has related distances on all four sides.** They are decided together, not one by one. In the web files the content starts `inset-edge` from all four edges of the sheet, and the sheet itself floats above the [safe area](https://developer.apple.com/design/human-interface-guidelines/layout#Guides-and-safe-areas). System sheets have corners that [follow the shape around them](https://developer.apple.com/documentation/swiftui/concentricrectangle).

## Deleting and undoing

Apply the first matching row.

| The action | What to do |
| --- | --- |
| Can be undone, such as deleting a message | [Do it at once](https://developer.apple.com/design/human-interface-guidelines/alerts#Best-practices) and offer undo |
| Is uncommon and deletes something for good | [Ask](https://developer.apple.com/design/human-interface-guidelines/alerts#Best-practices). The dialog says [what goes and how much of it](https://www.nngroup.com/articles/confirmation-dialog/) |
| Deletes much, or something [very hard to make again](https://www.carbondesignsystem.com/building-blocks/core/patterns/common-actions) | Ask, and let people type the item name |
| Pays, signs or changes data for good | Let people [check and correct it first](https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html). The button [says what will happen](https://developer.apple.com/design/human-interface-guidelines/alerts#Buttons): **Pay $42.00** |

- **A deleting button is never the main one.** People [press the main button without reading](https://developer.apple.com/design/human-interface-guidelines/buttons#Role). In a menu it stands [last](https://developer.apple.com/design/human-interface-guidelines/context-menus#Best-practices). Use `destructive` for its label. In system menus keep the native [red](https://developer.apple.com/design/human-interface-guidelines/pull-down-buttons#Best-practices). In a question that people asked for themselves, such as after **Empty Trash**, [it is not marked](https://developer.apple.com/design/human-interface-guidelines/alerts#Buttons).
- **Every question has a way out called [Cancel](https://developer.apple.com/design/human-interface-guidelines/alerts#Buttons),** except where [the action is itself a cancellation](writing.md#buttons), and [Escape does the same](https://developer.apple.com/design/human-interface-guidelines/alerts#Buttons).
- **Keep deleted things for a while** where people can [get them back](https://www.w3.org/WAI/WCAG22/Techniques/general/G99), such as in a trash.
- **Undo [shows its result](https://developer.apple.com/design/human-interface-guidelines/undo-and-redo#Best-practices).** If the place is out of sight, scroll to it. Let people [undo more than one step](https://developer.apple.com/design/human-interface-guidelines/undo-and-redo#Best-practices).
- **Keep deleting [apart from harmless actions](https://www.nngroup.com/articles/proximity-consequential-options/).**

## Feedback

[Match the prominence of feedback to its importance](https://developer.apple.com/design/human-interface-guidelines/feedback#Best-practices).

| Event | Feedback |
| --- | --- |
| The result is visible | Show the change directly. [Omit the message](https://primer.style/product/ui-patterns/notification-messaging/) |
| The result cannot be seen, such as a copied value | [Near the affected item](https://developer.apple.com/design/human-interface-guidelines/feedback#Best-practices), such as in the button that copied it |
| The result appears elsewhere or can be undone | Name the result in a notice. If it includes an action, [keep it visible until dismissed](https://www.carbondesignsystem.com/building-blocks/core/patterns/notifications). For primary tasks such as canceling an order, [also provide the action](https://m1.material.io/components/snackbars-toasts.html) on the order itself |
| It was undone or canceled | In text on the item itself. People need to know [whether it worked](https://www.nngroup.com/articles/visibility-system-status/) |
| A task takes time | Show a status such as **Checking out…** [in the initiating button](https://developer.apple.com/design/human-interface-guidelines/buttons#iOS-iPadOS) |
| It takes long | [A bar that shows how far it is](https://developer.apple.com/design/human-interface-guidelines/progress-indicators#Best-practices), always in the same place, with a way to stop. If its steps are on the screen, their own marks are enough, with a count such as `1 of 4`. |
| An entry is wrong | [Next to its field](https://www.nngroup.com/articles/error-message-guidelines/) |
| The action failed | [Near the button or the affected item](https://primer.style/product/ui-patterns/notification-messaging/), and it stays while it is true. Never in a notice that [disappears by itself](https://www.w3.org/WAI/ARIA/apg/patterns/alert/). A choice that turned out to be taken is off and no longer chosen, and the button says what to choose |
| A response is pending, as with a booking request | State the action and pending status, as in `Requested. The company will reply.` Reserve **Booked** for confirmed bookings |
| It is critical, and people must act now | [An alert](https://developer.apple.com/design/human-interface-guidelines/alerts#Best-practices). Never for information alone |

**A notice you draw yourself** looks the same in an app and on the web: one line with what happened, **Undo** and Close, on [`floating`](shape-and-depth.md#layers) with the corner of [other cards](shape-and-depth.md#specifications). It stands above the bar at the bottom, with `inset-edge` at the sides. While it is there, the list gets as much more room at its end, so that the last row can be scrolled clear of it.

**After each action, make the whole screen true again.** People act on [what the screen tells them](https://www.nngroup.com/articles/visibility-system-status/), so an old value beside a new one misleads them. Follow it through the screen:

- **Values that came from the old state** are calculated again, or say that they are not known yet. Another driver has another time of arrival.
- **Update counts and summaries with the underlying items.** Use “Ready to go” only when no tasks remain.
- **An error goes when its cause goes.** If people choose another time after "This time is taken", the message leaves and the button works again. They do not have to close the sheet first.
- **Name the latest action in Undo.** Replace it after each new action.

<!-- figure: answer-in-place | left: a file is renamed, the row still shows the old name and a notice at the bottom says "Renamed"; right: the row shows the new name and there is no notice; shows that the result itself is the best answer -->

## Platform considerations

- **iOS and iPadOS:** Outside a row, use [a button that stays on](https://developer.apple.com/design/human-interface-guidelines/toggles#iOS-iPadOS) instead of a switch. What a swipe can do also has [another way](https://developer.apple.com/design/human-interface-guidelines/gestures#Best-practices). Native sheets keep the head the system draws. A sheet that can change its height [shows a grabber](https://developer.apple.com/design/human-interface-guidelines/sheets#iOS-iPadOS).
- **macOS:** In a sheet, the button that closes it stands [with the content](https://developer.apple.com/design/human-interface-guidelines/modality#Best-practices). Return presses [the most likely button](https://developer.apple.com/design/human-interface-guidelines/buttons#Role), and Escape [cancels](https://developer.apple.com/design/human-interface-guidelines/alerts#Buttons). A button with only a symbol has [a tooltip](https://developer.apple.com/design/human-interface-guidelines/offering-help#macOS-visionOS). A button that opens another window [ends in an ellipsis](https://developer.apple.com/design/human-interface-guidelines/buttons#Push-buttons). Every command is also in [the menu bar](structure.md#in-a-desktop-app).
- **Apple platforms:** Use [the components people already know](https://developer.apple.com/design/human-interface-guidelines/branding#Best-practices) for [navigation](https://developer.apple.com/design/human-interface-guidelines/split-views), [lists](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables), [search](https://developer.apple.com/design/human-interface-guidelines/search-fields), [toolbars](https://developer.apple.com/design/human-interface-guidelines/toolbars), [menus](https://developer.apple.com/design/human-interface-guidelines/menus), [sheets](https://developer.apple.com/design/human-interface-guidelines/sheets) and [action sheets](https://developer.apple.com/design/human-interface-guidelines/action-sheets), with the [standard shortcuts](https://developer.apple.com/design/human-interface-guidelines/keyboards#Standard-keyboard-shortcuts).
- **Web:** Use [native elements](https://www.w3.org/TR/using-aria/) and keep what the browser does by itself, such as the context menu and selecting text. The web files give buttons and fields the look of this guide. What appears on hover [also appears on focus](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html), stays while people point at it and can be closed.

## Specifications

These values are what the web files draw. Take them also for a control you draw yourself in an app. One of the system keeps its own signs.

| What people can do | Sign |
| --- | --- |
| Open a row | [An arrow at its end](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables#iOS-iPadOS-visionOS) in a list of settings, or where only some rows open. If all of them do, [none](layout.md#pairs-on-one-line) |
| Pick one row | An empty circle at its end, a checkmark once it is chosen |
| Pick several rows | A checkbox at the start of each, empty until it is chosen |

| State | Sign |
| --- | --- |
| Hover | Use `hover` over the row or the button fill. None on a chosen item or an `action` fill |
| Pressed | `pressed` while it lasts, in an app [a dimmer](motion.md#where-to-get-it) instead, and it [shrinks](motion.md#answer-the-press). A deletion keeps `fill` so a warning stays readable |
| Focus | 2 px outline in `focus`, 3 px outside, or inside if a neighbor is close. In a field, the caret |
| Field | A `compact-fill` without an edge, empty or not. Its name is `text`, an example in it `muted`. Typing: the caret, in `text`. Wrong: a 2 px edge in `alert`, with the reason below. See [A field is a surface](#a-field-is-a-surface) |
| Chosen | A filter: filled with `action`, and strong text. Other things side by side: a 1.5 px ring in `text` and strong text. In `.segmented`: a raised grip and strong text. A day: the same ring as a circle. In a row where only one can be chosen: a checkmark at its end. Where several can: a checkbox at its start. Also [`aria-pressed`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-pressed) or `aria-selected` |
| Open, its content is on the screen | `chosen` fill [that stays](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables#Best-practices), and [`aria-current`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-current) |
| Current step | `aria-current="step"` |
| Steps of a running job | Marks of one size: a filled circle with a checkmark, a ring with an arc that turns, a dashed circle. Only the step in progress is `text`. |
| On | A switch in `active-track`, a checkbox in `action`. A button with only a symbol: `chosen` fill, and the symbol goes from `muted` to `text` |
| The person's own entry | A word, such as **Mine**, in strong text. On a time axis `action`, with words in `on-action` |
| Taken by someone else | In a grid of choices, `muted` text without a fill. On a time axis, a `fill` |
| Free, on a time axis | `muted` words and a plus on the lines of the hours, without a box |
| Overdue, likely late, failed | A [tag](#a-tag-is-not-a-button) with a fill, beside the row. What has already gone wrong has it in `alert` |
| Off | `disabled` text, no `action` fill, the `disabled` attribute |
| Done, or over on a time axis | All words of the row or entry in `pale`, regular |

[Layout](layout.md#specifications) has the height of each control and the area that can be pressed.

## Check

- Can you identify interactive, read-only and input elements from the screenshot alone? Does the code match?
- Cover the rest of the screen. Can you see how to complete the most common task?
- Is at most one button dark, and is it the most likely next step?
- Does a button that waits for data say what is missing?
- In gray, can you name the state of every option?
- Does every tag reach 4.5:1 on its own fill, also inside a panel?
- After each press, also on undo, can you point to the place that shows the result? Is every other value, count, error and offer on the screen still true?
- Can every deletion be undone, or did a question name what is lost?
- After a failure, is everything people typed still there?
- With the [on-screen keyboard](devices.md#iphone) open, are the field, its name and the next button in sight?

## Related

[Planning](planning.md) for what each action needs. [Writing](writing.md) for names and errors. [Icons](icons.md), [Motion](motion.md) and [Accessibility](accessibility.md). Apple: [Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons), [Entering data](https://developer.apple.com/design/human-interface-guidelines/entering-data), [Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets), [Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts), [Feedback](https://developer.apple.com/design/human-interface-guidelines/feedback).
