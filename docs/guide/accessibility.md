# Accessibility

An accessible screen lets people do the same job by sight, by ear, by keyboard, by touch or by voice, with the settings they rely on.

One person enlarges the text, one hears the screen, one works without a mouse. A [plan](planning.md) holds only if it works for them too. Each rule names the document it follows.

## Best practices

**Follow the settings of the person.** Support [larger text, more contrast and less movement](https://developer.apple.com/design/human-interface-guidelines/accessibility). A gray that shows rank then turns into the text color.

**Use the real element.** A `button`, an `input`, a `dialog` or a SwiftUI `Toggle` [already has its meaning and its behavior](https://www.w3.org/TR/using-aria/#rule1). A drawn copy has neither.

**Say it in more than one way.** Never rely on [color alone](https://developer.apple.com/design/human-interface-guidelines/accessibility#Vision) or on [sound alone](https://developer.apple.com/design/human-interface-guidelines/accessibility#Hearing). Put it into words as well. Where a small colored mark has to do because space is short, give each state a shape of its own as soon as people ask [to tell things apart without color](https://developer.apple.com/documentation/swiftui/environmentvalues/accessibilitydifferentiatewithoutcolor). On the web, offer that setting in the product.

**Let the keyboard do every job.** People should reach and use everything [with the keyboard alone](https://developer.apple.com/design/human-interface-guidelines/accessibility#Speech).

**Leave focus where people put it.** [Moving it without their action](https://developer.apple.com/design/human-interface-guidelines/focus-and-selection#Best-practices) makes them search for it.

## Put every fact into words or structure

For each needed fact of the plan, find what carries it now, and add what the last column says.

| The eye gets it from | Add |
| --- | --- |
| Color, such as red for an error | [A word, a symbol or a shape](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) |
| A place under a title | [A real heading](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html), or a group with a name |
| A place on an axis | [In words](https://developer.apple.com/design/human-interface-guidelines/voiceover#Navigation): start, end and owner in the name, "Mina, 10:00 to 11:30" |
| A chart or a bar | [A short description of what it shows](https://developer.apple.com/design/human-interface-guidelines/voiceover#Descriptions), with the number |
| A row and a column | [A real table with header cells](https://www.w3.org/WAI/tutorials/tables/) |
| A strike, a fade, a paler gray | [The word](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html): "Paid", "Over" |
| Something that appears elsewhere | An [announcement](#say-what-changed) |
| A sound | [Something to see](https://developer.apple.com/design/human-interface-guidelines/accessibility#Hearing), and a haptic where the device has one |

> **A budget with a bar.** A bar that turns red is only a long bar in gray. "$40 over" says it to everyone.

Films have [captions](https://www.w3.org/WAI/WCAG22/Understanding/captions-prerecorded.html), and recordings have [a transcript](https://developer.apple.com/design/human-interface-guidelines/accessibility#Hearing). If one starts by itself, people can [stop it right there](https://developer.apple.com/design/human-interface-guidelines/accessibility#Cognitive).

<!-- figure: accessibility-carrier | Three sync states as a green, an orange and a red dot; the same places with a symbol of its own shape for each, for people who have the setting on; the states in words. Shows what saves space, whom it leaves out and how to answer that -->

## Work without a pointer

1. **Put away the mouse and do each job of the plan.** On a Mac, turn on [Full Keyboard Access](https://developer.apple.com/design/human-interface-guidelines/keyboards#Best-practices).
2. **Follow the order.** Focus goes [in an order that keeps the meaning](https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html). If it jumps, change the order in the code, [not with a positive `tabindex`](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/). An open sheet [keeps focus inside](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/), and nobody can use what lies under it. Where a [blur hides the content](shape-and-depth.md#blur) without a sheet, hide it from keyboard and screen reader as well. On the web, [`inert`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inert) does this for content that should be hidden.
3. **Look for the sign.** Focus is [always visible](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/), and [no bar hides it completely](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html). In an Apple app, use [the effect the system draws](https://developer.apple.com/design/human-interface-guidelines/focus-and-selection#Best-practices): a ring for a field, a highlight for a row. The [states](controls.md#states) say how it looks on the web.
4. **Count the presses.** Tab moves between controls, arrow keys move [inside one](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/), such as a menu, a set of tabs or radio buttons. On the web, offer [a way past what repeats](https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks.html).
5. **Try what needs a hover, a hold, a drag or a swipe.** Each needs [a second way](https://developer.apple.com/design/human-interface-guidelines/accessibility#Mobility): a button, a menu or a key. What a hover shows [also shows on focus](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html). For a drag, WCAG also [asks for a way with single presses](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html), such as **Move up**.
6. **Leave the keys of the system alone.** Do not [give a standard shortcut another meaning](https://developer.apple.com/design/human-interface-guidelines/keyboards#Best-practices). A shortcut of a single letter works only while its part has focus, or people can turn it off or change it. Otherwise speech input [can trigger it](https://www.w3.org/WAI/WCAG22/Understanding/character-key-shortcuts.html).

### Where focus goes

| What happens | Focus goes to |
| --- | --- |
| A sheet with something to type opens | [The first field](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/), never the button that closes. A ring around it says that closing comes next. |
| A sheet with a list, a table or a long text opens | [Its title or its first sentence](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/), without a ring. Its name is heard first, and the next Tab leads to the first control |
| A question before a deletion opens | [The button that keeps things as they are](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) |
| Any of them closes | [What opened it](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/). If that is gone, the next useful thing |
| A row is deleted | [The next row](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/) |
| New content arrives by itself | [Nowhere](https://www.w3.org/WAI/ARIA/apg/patterns/alert/). Say it in an [announcement](#say-what-changed) |
| A card takes the place of the field that had the focus | [The title of the card](conversation.md#platform-considerations), never an answer. |

## Name what people hear

A screen reader says a name, a role and a state: ["Mute, button, pressed"](https://www.w3.org/WAI/ARIA/apg/patterns/button/). You write only the name.

- **[Name what it does](https://www.w3.org/WAI/tutorials/images/functional/), not what it looks like.** "Delete the message to Jun", not "bin".
- **[Give each its own name](https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/).** In a list, "More" six times is a riddle. "More for Budget 2027" is an answer. Put the words that tell it apart first. If the button shows words of its own, begin with those instead.
- **[Leave the role out](https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/).** "Mute button" is read as "Mute button, button".
- **Begin with the words people see.** Someone who says "press Send" [needs that word](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html) in the name.
- **Change the name or the state, never both.** A button **Mute** that is on stays "Mute". A button that turns from **Mute** to **Unmute** has no on and off. W3C [asks for this](https://www.w3.org/WAI/ARIA/apg/patterns/button/).
- **[Group what belongs together](https://developer.apple.com/design/human-interface-guidelines/voiceover#Navigation).** A picture is read with its caption, not after all the other pictures.
- **[Hide what only decorates](https://developer.apple.com/design/human-interface-guidelines/voiceover#Descriptions).** A symbol [beside its word](https://www.w3.org/WAI/tutorials/images/decorative/) says nothing new. A symbol alone needs a name.
- **[Describe a picture](https://developer.apple.com/design/human-interface-guidelines/voiceover#Descriptions) only by what it adds** to the words around it.
- **[Set the language of the page](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page.html),** so that it is pronounced correctly, and translate every name.

**[Titles lead people through the screen](https://developer.apple.com/design/human-interface-guidelines/voiceover#Navigation).** They can jump from one to the next, so the screen has a title of its own and each part an accurate one. On the web, [do not skip a level](https://www.w3.org/WAI/tutorials/page-structure/headings/). If the plan takes a [visible title away](hierarchy.md#let-each-title-do-a-job), keep it as the name of the group.

## Say what changed

What people see is a [notice](controls.md#feedback) or the thing itself. What they hear is an announcement. [Report every visible change](https://developer.apple.com/design/human-interface-guidelines/voiceover#Navigation) that people did not make at the place of focus.

| What changed | On the web | On Apple platforms |
| --- | --- | --- |
| Something people just pressed, and focus is still on it | [Its state or its name](https://www.w3.org/WAI/ARIA/apg/patterns/button/) | The same |
| A result elsewhere: saved, 12 matches, moved to the archive | [`role="status"`](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) | [An announcement](https://developer.apple.com/documentation/accessibility/accessibilitynotification/announcement) |
| Something failed and people must act | [`role="alert"`](https://www.w3.org/WAI/ARIA/apg/patterns/alert/) | An announcement |
| Work that takes long | [`role="status"`](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) | An announcement |
| [A chat](conversation.md#platform-considerations) or a log | [`role="log"`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/log_role). If the conversation is the `main` element, `aria-live="polite"` instead, so that it stays the main part of the page | An announcement |

- **[Interrupt only for what is urgent](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions).** Everything else waits until the screen reader is silent.
- **The place for an announcement [exists before its text](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions).** Many screen readers pass over one that arrives together with its text.
- **Give people time.** [Prefer a notice that people close themselves](https://developer.apple.com/design/human-interface-guidelines/accessibility#Cognitive) to one that disappears. One that needs an answer always stays. In an Apple app, ask whether [VoiceOver is on](https://developer.apple.com/documentation/swiftui/environmentvalues/accessibilityvoiceoverenabled). If it is, every notice stays, bars do not hide while people scroll, and a step that needs the camera also works with buttons. A website cannot ask, so design it as if the answer were yes.
- **Sum up what changes quickly.** If a count goes up several times in a few seconds, announce only the newest value, some seconds apart. Otherwise it talks over everything else.

## Let people change the look

| People ask for | What happens |
| --- | --- |
| **Larger text** | Text grows to [200%, and nothing is lost](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html), in an app [at least that much](https://developer.apple.com/design/human-interface-guidelines/accessibility#Vision). [Cut off as little as possible, stack what stood side by side, and let symbols with a meaning grow too](https://developer.apple.com/design/human-interface-guidelines/typography#Supporting-Dynamic-Type) |
| **Zoom, or a narrow window** | At 320 CSS px, people [scroll in one direction only](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html). A table, a map or a time axis may scroll sideways inside its own area |
| **More contrast** | Text and signs [stand out more](https://developer.apple.com/design/human-interface-guidelines/accessibility#Vision). In the web files, `muted` and `control` turn into `text`, and so does step 15 in the text of the finished parts. For step 15 in text of your own, [write that line yourself](web-files.md#the-grays). Buttons, groups and fields get an edge of 1 px in `control`, which looks like `text` here |
| **Colors of their own**, forced colors on Windows | [Shadows and the page's own colors disappear](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/forced-colors). What is chosen, on or a field still shows by an edge, a checkmark or a word |
| **Less transparency** | [See-through layers](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-transparency) turn solid. In the web files, these are the bars and the edge of a [column that stays](layout.md#scroll) |
| **Less movement** | See [Motion](motion.md#reduced-motion) |

**Test [the largest accessibility size](https://developer.apple.com/design/human-interface-guidelines/typography#Supporting-Dynamic-Type).** There, people should still read as much of the useful text as at the largest normal size.

**[Color](color.md#contrast) has the numbers for contrast.** Check them [in light and in dark mode](https://developer.apple.com/design/human-interface-guidelines/accessibility#Vision).

<!-- figure: accessibility-large-text | Two rows of a settings list at normal size and at 200%. Left: names and values are cut off side by side. Right: each value stands below its name and the rows are taller. Shows stacking instead of shortening -->

## Keep it easy to follow

- **[Use gestures people already know](https://developer.apple.com/design/human-interface-guidelines/accessibility#Cognitive),** and the simplest one for what they do often.
- **Nothing important runs out.** A session or a reservation that must end [warns people and lets them ask for more time](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html), unless the time is the point, as in an auction.
- **What moves by itself beside other content for more than five seconds [can be paused](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html).**
- **Nothing [flashes more than three times a second](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html).**

## Platform considerations

**iOS and iPadOS.** Use text styles, so that [Dynamic Type](https://developer.apple.com/design/human-interface-guidelines/typography#Supporting-Dynamic-Type) works. At the accessibility sizes, turn rows into stacks with [`ViewThatFits`](https://developer.apple.com/documentation/swiftui/viewthatfits) or [`dynamicTypeSize.isAccessibilitySize`](https://developer.apple.com/documentation/swiftui/dynamictypesize/isaccessibilitysize). Give swipe actions a second way with [`.accessibilityAction`](https://developer.apple.com/documentation/swiftui/view/accessibilityaction(named:_:)). Where a bar cannot grow, let people [hold its parts to see them large](typography.md#best-practices). [Test](https://developer.apple.com/design/human-interface-guidelines/accessibility#Mobility) with VoiceOver, Voice Control and Switch Control.

**macOS.** Test with [Full Keyboard Access](https://developer.apple.com/design/human-interface-guidelines/keyboards#Best-practices) and with VoiceOver. The menu bar gives access to [all commands](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos). [Structure](structure.md#in-a-desktop-app) says more.

**Web.** Text can [grow to 200%](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html), so use sizes in `rem` from the text roles and never forbid zoom. An element that can be pressed is a [`button` or an `a`](https://www.w3.org/TR/using-aria/#rule1).

| To | Web | SwiftUI |
| --- | --- | --- |
| Give a name | [Visible text](https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/), else `aria-label` | `Label`, `.accessibilityLabel` |
| Tie a field to its name and reason | `label`, `aria-describedby` for a hint, `aria-errormessage` for an error | The title of the `TextField`, `.accessibilityHint` |
| Mark a title | `h1` to `h3` | `.accessibilityAddTraits(.isHeader)` |
| Say on or off | `aria-pressed`, `role="switch"` | `Toggle`, `.isToggle` |
| Say chosen or open | `aria-pressed`, `aria-selected`, `aria-current` | `.isSelected` |
| Make one stop | One `button` or `a` for the row, other buttons beside it | `.accessibilityElement(children: .combine)` |
| Hide what repeats | `aria-hidden="true"` | `.accessibilityHidden(true)` |
| Announce | `role="status"`, `role="alert"` | `AccessibilityNotification.Announcement` |
| Read the settings | `prefers-contrast`, `prefers-reduced-motion`, `prefers-reduced-transparency`, `forced-colors` | `colorSchemeContrast`, `accessibilityReduceMotion`, `accessibilityReduceTransparency` |

## Specifications

[WCAG 2.2](https://www.w3.org/TR/WCAG22/), level AA, is what this guide checks against. Its numbers are requirements. Those for Apple platforms are [advice](https://developer.apple.com/design/human-interface-guidelines/accessibility). Each number stands in the chapter that owns it:

| What | Comes from | Number in |
| --- | --- | --- |
| Contrast of text, needed symbols, required edges and focus rings | WCAG | [Color](color.md#contrast) |
| Area that can be pressed | WCAG for the web, else Apple's defaults | [Layout](layout.md#platform-considerations) |
| Growth of text to 200% | WCAG and Apple | [Here](#let-people-change-the-look) |
| Narrowest width without scrolling sideways | WCAG | [Layout](layout.md#platform-considerations) |

## Check

Do these. A picture cannot answer them.

- Can you finish every job with the keyboard alone, and see the focus at every step?
- With your eyes closed and a screen reader on, do you know where you are, what each stop does and whether it worked? Is what a blur hides on purpose silent, too?
- In a gray picture, is every state and every error still there?
- With the largest text on the smallest screen, is every needed fact still complete?
- With more contrast and with less movement, is nothing lost?
- After closing and deleting, is focus where people go on?
- Does everything that needs a drag, a swipe or a hover have a second way?

On the web, `check.mjs` from the web files finds missing names, weak contrast, small targets and sideways scrolling, but not a name that makes no sense.

## Related

[Planning](planning.md), [Hierarchy](hierarchy.md), [Controls](controls.md), [Icons](icons.md), [Motion](motion.md), and [Writing](writing.md) for error messages. Apple: [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility), [VoiceOver](https://developer.apple.com/design/human-interface-guidelines/voiceover). W3C: [ARIA patterns](https://www.w3.org/WAI/ARIA/apg/patterns/).
