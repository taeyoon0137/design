<!-- chapters: accessibility, color, layout, motion, typography -->
# Accessibility

For screen work wait until step 6. Check WCAG 2.2 AA.

| What | Rule |
| --- | --- |
| Web controls | Use native buttons and links. [Fields](form.md) need `label`, `aria-describedby` for hints and `aria-errormessage` for errors. |
| Sections and tables | Title each part with `h1` through `h3` without skipping levels. Keep hidden titles as group names. Give tables header cells. |
| Button names | Start the accessible name with the visible words. Name the action and the specific item (Delete April rent). Omit appearance and role. Translate names. Set `lang` on pages and language changes. |
| A toggle | Change either the accessible name or the pressed state. Keep Mute with `aria-pressed` or use Unmute without it. |
| Rows | Combine the parts of one row action into one focus stop (`.accessibilityElement(children: .combine)`). Keep other buttons separate. |
| Pictures and charts | Group pictures with captions. Describe only what the picture adds to nearby words. Hide decoration and repeats (`aria-hidden="true"`). Describe charts and bars with numbers. Name each time slot’s owner, start and end. |
| Color or fading | Explain strikes and fading in words. Add words, symbols or shapes to color. Check that errors and states are clear in grayscale. |
| Sound or video | Pair sound with visual cues and available haptics. Caption films. Transcribe audio. Let people stop autoplay at the player. |
| Keyboard use | Keep bars from hiding keyboard focus. Use Apple's focus effects. Set logical focus order in code. Never use positive `tabindex`. Tab between controls and use arrow keys within a group. Allow skipping repeated content. Keep system shortcuts. Limit single-letter shortcuts to focused controls or allow remapping or disabling. |
| Hover, hold, swipe or drag | Use simple familiar gestures. Offer a button, menu or key. For drags offer single presses like Move up. Show hover content on focus too. Keep it while pointed at and allow dismissal. |
| Press targets | On the web enlarge only the target to at least 24 by 24 CSS px except links in sentences. Apple advises 44 by 44 pt on iOS and 28 by 28 pt on Mac. |
| A sheet opens | If modal, block the page and keep focus inside. Otherwise keep both page and sheet reachable. For typing, focus the first field, never Close. For lists, tables or long text focus the title or first sentence without a ring (`tabindex="-1" autofocus`). |
| Blur hides content | Block keyboard and screen reader access to hidden content (`inert`). |
| A deletion question opens | Focus the action that keeps everything. |
| A card replaces the focused field | Focus its title, never an answer. |
| Closing or deleting | Focus the next row after deletion. On close focus the opener or, if gone, where work continues. |
| Content changes | Keep focus. Update the focused control's name or state. Use `role="alert"` for failures needing action and `role="status"` for changes away from focus and long work. Create empty regions first. Interrupt only if urgent. For rapid changes announce only the latest count every few seconds. |
| A chat | Use `role="log"`. For a chat on `main` use `aria-live="polite"` instead to preserve the main role. |
| Web or VoiceOver | Keep notices until dismissed and bars visible on scroll. Offer buttons for camera steps. Notices needing replies stay for everyone. |
| Contrast | Test actual fills in both themes. Require 4.5:1 for text below 24 px and 3:1 for text from 24 px, needed symbols, essential edges and focus rings. |
| Enlarged text | Allow zoom. Use `rem` or Dynamic Type. Grow text and meaningful symbols to 200% without loss. Stack adjacent items. Enlarge small bar items on hold. At 320 CSS px scroll sideways only inside tables, maps or axes. |
| Higher contrast | Replace [`muted`, `control` and step 15](color.md) with the `text` color. Give buttons, groups and fields 1 px edges in `control`. |
| Forced colors | Show fields, selections and on states with outlines, checks or words. |
| Less transparency | Make translucent layers opaque. |
| Less [motion](motion.md) | Fade or switch without blur, zoom, bounce or travel. Follow drags directly. Show final counts. Pulse spinners slowly. |
| Automatic motion | Let people pause motion lasting over five seconds beside content except essential progress while nobody can interact. Limit flashes to three per second. |
| Sessions or bookings expire | Warn and allow extensions unless timing defines the task, as in auctions. |

In SwiftUI use `.accessibilityLabel` for names, `.accessibilityAddTraits(.isHeader)` for titles and `AccessibilityNotification.Announcement` for changes.

Test by ear and by keys alone. Try VoiceOver, iOS Voice Control and Switch Control, and Mac Full Keyboard Access. Fit maximum text at minimum width.

[States](states.md) · [Accessibility](../guide/accessibility.md#check)
