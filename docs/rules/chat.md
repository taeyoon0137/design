<!-- chapters: conversation, web-files, controls, layout, motion, shape-and-depth, accessibility -->
# Chat

Save drafts per chat on failure and exit. Blur the picture. Can you count turns and tell sides apart?

| What | Rule |
| --- | --- |
| My messages | Fit a trailing [`component-message-bubble`](../tokens.yaml) to the words, up to three of four columns. Align words to its leading edge. Use `sm` corners, `inset-field` side padding and {{space.4}} vertically. Omit tails and extra colors. |
| One other speaker | Start bare replies at the leading edge. Omit names and pictures. Honor project corners and two-sided bubbles for short chats. For AI see [assistant](assistant.md). |
| Several others write | When speakers change, put the name in strong `caption` above and any photo beside it. Respect [platform text minimums](text.md) for initials. If faces crowd, show the last speaker or a group symbol. |
| Both sides | Name the speaker on every message for speech. Use `text` color with `body` on both sides. For long answers use `read`. Center one column up to {{measure}} (`measure`). Align bubbles and field to its edges. Let wide tables and code scroll within their own bounds. |
| Spacing messages | Use `gap-part` before the next question, `gap-group` between question and answer, paragraphs or people, `gap-item` within one speaker's run. |
| Work above an answer or actions below | Leave `gap-detail` between each and the answer. For answers over two lines use `gap-title` on reading screens or `gap-group` elsewhere. |
| Message times | Show each time if people wait for someone or refer back. Otherwise center a [`pale`](color.md) `caption` (`.when`) on new days or meaningful pauses (try 1 h). Give exact times on hover and by menu. If needed, put “Read” under only my last message the recipient read. |
| A request from a person | Keep it inline and allow typing. Blur buttons away before showing the result. Keep the request card’s height if it ends the chat. Otherwise collapse it in one move. |
| Where people type | Use `label` on a `floating` bottom field. Name the recipient in the title, for speech and in a `muted` hint like `Message Jun`. Focus the field on Mac. Fade messages under the title and field. Leave scrolling room for the field, card and keyboard. |
| Adding files | Put extras behind a leading plus. Show names, states and Remove in `.added` above text. Let typing continue on failure. Put voice input beside Send only if often used. |
| A growing draft | Grow upward from one `size-control` line with [`motion-move`](motion.md). Keep gaps and corners fixed. Keep buttons by the last line. Stop while a few lines of the last message still show. Then scroll inside. On web try 40% of height above the keyboard. Retest at largest text in step 6. Lift messages only at the end. |
| Sending | When the field is empty disable round Send with a `disabled` icon on `fill`. Otherwise make Send dark. Within 0.1 s, before any reply, show the message, scroll to end and clear to one line. Keep field focus. |
| Send becomes Stop | While a reply comes show dark Stop (filled square). Update its spoken name. Block Stop for about 0.7 s against double taps. Keep Stop alone until new text can be sent. Then show dark Send beside a Stop button on `fill`. Keep targets {{space.3}} apart or more. |
| Return | Ignore Return during composition (`isComposing` or `keyCode` 229 on web, marked text on Apple). Shift-Return and touch Return start lines. Otherwise send only if enabled. Test Korean composition. |
| Delivery delays | After about 1 s add `Sending…` below in `muted`. On failure keep the bubble and show `Not sent` in `alert` with a symbol and retry or edit. Say Offline once above the field. Allow typing. Mark queued messages and send on reconnect. |
| At the end | Follow a reply until its first line reaches the top. Pause on manual scroll until people return to the end or send. Hold position even at the top as history loads. |
| Away from the end | Hold the reading line exactly. Center a round arrow above the field. Signal new text by word or count. On arrow press jump to the first new line or else the end. Reopen at the first unseen message or else the saved position. |
| Other chats | Group by time, newest first, in a sidebar or one step back when narrow. Show one status mark per chat. Unsent takes priority over pending questions, then unread. |

In SwiftUI set initial and resize scroll positions separately with `defaultScrollAnchor(_:for:)`. Allow keyboard pull-down. See [phone](phone.md) for bars and haptics.

Use `main.read` for long answers, `section` per turn and `.said > p` per sent message. In `.bar > form.write.chat` put `textarea rows="1"`, `button.send.stop` (`type="button"`) then `button.send`. Hide unused buttons. Call `resize(textarea)` before typing and after each input or reset.

[Navigation](navigation.md) · [Conversation](../guide/conversation.md#show-who-is-speaking)
