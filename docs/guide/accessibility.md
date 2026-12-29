# Accessibility

An accessible screen supports the same tasks through sight, sound, keyboard, touch and voice, with each person’s preferred settings.

The [plan](planning.md) must account for people who enlarge text, use screen readers or work without a mouse. Each rule cites its source.

## Best practices

**Respect user settings.** Support [larger text, increased contrast and reduced motion](https://developer.apple.com/design/human-interface-guidelines/accessibility). With increased contrast, use the higher-contrast text roles for each level of the hierarchy.

**Use native controls.** A `button`, `input`, `dialog` or SwiftUI `Toggle` [provides semantics and behavior](https://www.w3.org/TR/using-aria/#rule1) that a visual imitation lacks.

**Provide more than one cue.** Reinforce [color](https://developer.apple.com/design/human-interface-guidelines/accessibility#Vision) and [sound](https://developer.apple.com/design/human-interface-guidelines/accessibility#Hearing) with words. If space allows only a small colored mark, give each state a distinct shape when [Differentiate Without Color](https://developer.apple.com/documentation/swiftui/environmentvalues/accessibilitydifferentiatewithoutcolor) is enabled. On the web, provide this setting in the product.

**Support every task by keyboard.** Make every control accessible and operable [using only the keyboard](https://developer.apple.com/design/human-interface-guidelines/accessibility#Speech).

**Preserve focus.** [Unexpected focus changes](https://developer.apple.com/design/human-interface-guidelines/focus-and-selection#Best-practices) force people to locate the active control again.

## Put every fact into words or structure

For each required fact in the plan, identify the current cue and add the alternative in the last column.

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

> **Budget bar.** The red warning disappears in grayscale, leaving only the bar’s length. Include “$40 over” so everyone can identify the overrun.

Films have [captions](https://www.w3.org/WAI/WCAG22/Understanding/captions-prerecorded.html), and recordings have [a transcript](https://developer.apple.com/design/human-interface-guidelines/accessibility#Hearing). If one starts by itself, people can [stop it right there](https://developer.apple.com/design/human-interface-guidelines/accessibility#Cognitive).

<!-- figure: accessibility-carrier | Three sync states as a green, an orange and a red dot; the same places with a symbol of its own shape for each, for people who have the setting on; the states in words. Shows what saves space, whom it leaves out and how to answer that -->

## Work without a pointer

1. **Put away the mouse and do each job of the plan.** On a Mac, turn on [Full Keyboard Access](https://developer.apple.com/design/human-interface-guidelines/keyboards#Best-practices).
2. **Check focus order.** Preserve [the logical reading order](https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html). Fix jumps in source order [without positive `tabindex` values](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/). [Keep focus inside an open sheet](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) and block interaction with content beneath it. If [blur hides content](shape-and-depth.md#blur) without a sheet, exclude that content from keyboard and screen reader access too. On the web, use [`inert`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inert).
3. **Check the focus indicator.** Focus must [remain visible](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/) and [never disappear entirely behind a bar](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html). In Apple apps, use [system effects](https://developer.apple.com/design/human-interface-guidelines/focus-and-selection#Best-practices) such as a ring around a field or a highlighted row. See [states](controls.md#states) for the web.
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

A screen reader announces the name, role and state, as in [“Mute, button, pressed”](https://www.w3.org/WAI/ARIA/apg/patterns/button/). Supply only the name.

- **[Name what it does](https://www.w3.org/WAI/tutorials/images/functional/), not what it looks like.** "Delete the message to Jun", not "bin".
- **[Give each control a distinct name](https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/).** Six buttons named “More” are hard to distinguish. Specify the item, as in “More for Budget 2027”. Start with the distinguishing words unless the button has a visible label. In that case, start with the label.
- **[Omit the role](https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/).** A screen reader announces “Mute button” as “Mute button, button”.
- **Begin with the words people see.** Someone who says "press Send" [needs that word](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html) in the name.
- **Change the name or the state, never both.** A button **Mute** that is on stays "Mute". A button that turns from **Mute** to **Unmute** has no on and off. W3C [asks for this](https://www.w3.org/WAI/ARIA/apg/patterns/button/).
- **[Group related content](https://developer.apple.com/design/human-interface-guidelines/voiceover#Navigation).** Read each picture with its caption before moving to the next picture.
- **[Hide what only decorates](https://developer.apple.com/design/human-interface-guidelines/voiceover#Descriptions).** A symbol [beside its word](https://www.w3.org/WAI/tutorials/images/decorative/) says nothing new. A symbol alone needs a name.
- **[Describe a picture](https://developer.apple.com/design/human-interface-guidelines/voiceover#Descriptions) only by what it adds** to the words around it.
- **[Set the language of the page](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page.html),** so that it is pronounced correctly, and translate every name.

**[Use headings for navigation](https://developer.apple.com/design/human-interface-guidelines/voiceover#Navigation).** Give the screen its own title and each section a descriptive heading so people can jump between sections. On the web, [keep heading levels consecutive](https://www.w3.org/WAI/tutorials/page-structure/headings/). If the plan [omits a visible heading](hierarchy.md#let-each-title-do-a-job), keep it as the group’s accessible name.

## Say what changed

Show changes in a [notice](controls.md#feedback) or directly in the content. [Announce all visible changes](https://developer.apple.com/design/human-interface-guidelines/voiceover#Navigation) except those made by the user at the current focus.

| What changed | On the web | On Apple platforms |
| --- | --- | --- |
| Something people just pressed, and focus is still on it | [Its state or its name](https://www.w3.org/WAI/ARIA/apg/patterns/button/) | The same |
| A result elsewhere: saved, 12 matches, moved to the archive | [`role="status"`](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) | [An announcement](https://developer.apple.com/documentation/accessibility/accessibilitynotification/announcement) |
| Something failed and people must act | [`role="alert"`](https://www.w3.org/WAI/ARIA/apg/patterns/alert/) | An announcement |
| Work that takes long | [`role="status"`](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) | An announcement |
| [A chat](conversation.md#platform-considerations) or a log | [`role="log"`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/log_role). If the conversation is the `main` element, `aria-live="polite"` instead, so that it stays the main part of the page | An announcement |

- **[Interrupt only for what is urgent](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions).** Everything else waits until the screen reader is silent.
- **Create the announcement region [before adding text](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions).** Many screen readers skip text inserted with its container.
- **Give people time.** [Prefer a notice that people close themselves](https://developer.apple.com/design/human-interface-guidelines/accessibility#Cognitive) to one that disappears. One that needs an answer always stays. In an Apple app, ask whether [VoiceOver is on](https://developer.apple.com/documentation/swiftui/environmentvalues/accessibilityvoiceoverenabled). If it is, every notice stays, bars do not hide while people scroll, and a step that needs the camera also works with buttons. A website cannot ask, so design it as if the answer were yes.
- **Summarize rapid changes.** If a count rises several times in a few seconds, announce only the latest value every few seconds to keep other announcements audible.

## Let people change the look

| People ask for | What happens |
| --- | --- |
| **Larger text** | Text grows to [200%, and nothing is lost](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html), in an app [at least that much](https://developer.apple.com/design/human-interface-guidelines/accessibility#Vision). [Cut off as little as possible, stack what stood side by side, and let symbols with a meaning grow too](https://developer.apple.com/design/human-interface-guidelines/typography#Supporting-Dynamic-Type) |
| **Zoom, or a narrow window** | At 320 CSS px, people [scroll in one direction only](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html). A table, a map or a time axis may scroll sideways inside its own area |
| **More contrast** | Text and signs [stand out more](https://developer.apple.com/design/human-interface-guidelines/accessibility#Vision). Use [roles](web-files.md#the-grays) for text, symbols and edges. Buttons, fields and groups get a 1 px edge in `control` |
| **Colors of their own**, forced colors on Windows | [Shadows and the page's own colors disappear](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/forced-colors). What is chosen, on or a field still shows by an edge, a checkmark or a word |
| **Less transparency** | [See-through layers](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-transparency) turn solid. In the web files, these are the bars and the edge of a [column that stays](layout.md#scroll) |
| **Less movement** | See [Motion](motion.md#reduced-motion) |

**Test [the largest accessibility size](https://developer.apple.com/design/human-interface-guidelines/typography#Supporting-Dynamic-Type).** It should expose as much useful text as the largest standard size.

**See [Color](color.md#contrast) for contrast thresholds.** Check [both light and dark modes](https://developer.apple.com/design/human-interface-guidelines/accessibility#Vision).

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

Use [WCAG 2.2](https://www.w3.org/TR/WCAG22/) level AA as the baseline. Its thresholds are mandatory. Apple’s platform values are [recommendations](https://developer.apple.com/design/human-interface-guidelines/accessibility). The following chapters list the values.

| What | Comes from | Number in |
| --- | --- | --- |
| Contrast of text, needed symbols, required edges and focus rings | WCAG | [Color](color.md#contrast) |
| Area that can be pressed | WCAG for the web, else Apple's defaults | [Layout](layout.md#platform-considerations) |
| Growth of text to 200% | WCAG and Apple | [Here](#let-people-change-the-look) |
| Narrowest width without scrolling sideways | WCAG | [Layout](layout.md#platform-considerations) |

## Check

Test these interactions directly. A screenshot cannot verify them.

- Can you finish every job with the keyboard alone, and see the focus at every step?
- With your eyes closed and a screen reader on, do you know where you are, what each stop does and whether it worked? Is what a blur hides on purpose silent, too?
- Can you identify every state and error in grayscale?
- With the largest text on the smallest screen, is every needed fact still complete?
- With more contrast and with less movement, is nothing lost?
- After closing or deleting an item, does focus move to the next task?
- Does everything that needs a drag, a swipe or a hover have a second way?

On the web, `check.mjs` detects missing names, weak contrast, small targets and horizontal scrolling. Review the meaning of each name manually.

## Related

[Planning](planning.md), [Hierarchy](hierarchy.md), [Controls](controls.md), [Icons](icons.md), [Motion](motion.md), and [Writing](writing.md) for error messages. Apple: [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility), [VoiceOver](https://developer.apple.com/design/human-interface-guidelines/voiceover). W3C: [ARIA patterns](https://www.w3.org/WAI/ARIA/apg/patterns/).
