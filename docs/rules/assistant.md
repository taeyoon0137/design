<!-- chapters: conversation, controls, web-files, writing, accessibility, shape-and-depth -->
# Assistant

Show whose turn it is in [chat](chat.md).

| What | Rule |
| --- | --- |
| Before the first message | Name the AI, including any replacement. Give one use and one limit in one line. Above the field show varied examples and `Answers can be wrong. Check important facts.` Hide `.start` on send. |
| Suggested questions | Send complete prompts on press. Put fragments in the field to edit. Below the last answer offer up to three distinct, useful `.next > button.small` in people's words. |
| Work starts | Within 0.1 s show Reading 12 files or similar where the answer goes, in [`muted`](color.md) [`label`](text.md) text. Change words beside one fixed spinner. Mark the current step `aria-current="step"`. |
| Long work | Show progress after about 10 s. If totals are unknown count completed items. Explain delays. If work stalls, remove the spinner and offer a fix. Keep working when people leave. Notify on completion or questions for long or important jobs. |
| The answer begins | Remove the spinner. Keep the status line’s height and leave expanded step lists open. Show an expandable step count. List actions like Read budget.pdf, never reasoning. Put files, bookings and changes in the answer. |
| Text arrives in pieces | Append without moving or fading old words. Wait for whole code lines and table rows. Avoid sharpening word by word. |
| Sources and uncertainty | Cite only opened sources by title or publisher beside claims. Explain suggestions if helpful. Say what to check. Use percentages only where statistics are expected. |
| Spoken updates | Announce start, questions and end. Set `aria-busy="true"` on `details.work` (`summary > span` and `ol`) during work and `section` until done. At step 6 check the reply is read once. |
| Finished answers | Reserve space below the answer for `.after` from the start. When done, show bare `muted` icons with the first drawing aligned to the text. Show Copy, one or two actions and More. Let people select text, save or share the answer, edit, repeat and undo. Turn Copy briefly into a check. With pointers hide older actions until hover, focus or context menu unless copying is frequent. |
| An answer fails | At the break say what failed and what worked. Keep partial answers and offer to continue. Retry there without [repeating successes](states.md). On refusal suggest another request. |
| People stop work | Allow safe stops. Explain any loss before people stop. Show `Stopping…` at once, then `Stopped` in `muted` below retained text. Allow retry or writing. |

## Questions and approvals

**Information.** Use the header below. Give each option a selectable row. Add detail only if needed. End with a row to type another answer. For dates, times or amounts see [choose](choose.md).

**Permission.** Ask only if a mistake would cost something. Replace the field with one `floating` card. Pad with [`inset-edge`](../tokens.yaml). Number queued questions (1 of 3).

1. Name requester and task in `muted` `caption` beside a one-color symbol.
2. Make the action and full target largest (`heading`).
3. In one or two `muted` sentences say why and if undo is possible.
4. Group full values by question. Scroll values first. Scroll the header only for large text or landscape phones. Keep answers visible.

| What | Rule |
| --- | --- |
| Someone else's words | Ask first, then quote their reason. Strip inner quotes and reveal hidden characters. Skip quotes on a separate attributed value. |
| Unrepeatable act | Offer the act and Deny only. |
| Repeatable | Stack Always allow (give scope), Allow once and Deny. |
| Emphasis | Make one answer dark only if user goals, product aims and risk favor that same answer. Favor Always for cancelable bookings, Once for individual cases, neither for permanent deletion or product gain alone. Put the dark button first in a stack or last in a wide row of equal buttons. |
| On arrival | Focus the title. For approvals block all answers for about 0.7 s against stray keys and taps. Ignore Return until people focus an answer. Restore drafts on dismissal. |
| Close at the top or Escape | Defer the decision. Restore the draft and Stop button. Add a link above the field to reopen the card. Deny refuses. If people are at the end of chat, move the text down as the card closes. |
| Someone answers | Record decision and outcome in chat. Close the card on all devices and say which device answered. |
| Timed approval | Avoid time limits. Show any limit from the start. Unless fixed externally, let people change or remove it before it starts, or warn at least 20 seconds before expiry. With a warning, allow at least ten easy extensions. Report expiry and do nothing. |

Hide the chat form. Call `show()` on `.bar > dialog.sheet`. Put `.main` first in the dialog’s `.bar`. CSS reverses wide rows. [Conversation](../guide/conversation.md#while-it-works)
