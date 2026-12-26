<!-- chapters: onboarding, writing, planning, controls, devices, shape-and-depth, structure, accessibility, web-files -->
# Access

People know why a feature needs access when they use it. Test refusal, returning from Settings unchanged and returning after fixing the cause.

| What | Rule |
| --- | --- |
| The whole product needs permission or an account | Ask in [setup](first-run.md) and say why on that screen. |
| A feature needs an account | Let people explore first. Ask only when they use that feature, such as buying. |
| Camera, microphone, photos or location | Ask for permission when people first try to use that feature. |
| Notifications | Wait until people know the app a little and have a reason, such as turning on a reminder. |
| Asking for permission | Say what the app does with access in one short active sentence ending in a period. `The app sends your picture to the people in the call.` |
| The feature doesn't explain the request | Explain the reason before the system asks only if the feature leaves it unclear. Its only button, Continue, opens the system question. Omit other exits, Allow and pictures of the question. |
| An app asks for approval itself | Show exactly what the app will do and the values it will use. If the action can happen only once, offer the action and Deny. Otherwise offer Always allow with scope, Allow once and Deny. Follow [approval](assistant.md#questions-and-approvals) for order, emphasis and accidental presses. |
| Someone refuses access | At the feature explain what's missing and link to its setting. On the web put the explanation in a `span` and the action in a `button` inside `p.empty`. |
| Someone lacks permission to view or edit | Say what access is missing and how to request it. Hide actions they lack permission for but keep readable facts. Keep unavailable Mac menu bar commands dimmed. |
| The connection is gone on return | Keep tabs working. Show prior content with a quiet offline label and no alert. Without content show `Not connected`, one sentence about the next step and **Connect**. Use the same words in any permanent status line. Skip the welcome. |
| People must sign in again to proceed | Center sign-in slightly above the middle without a sheet or card. Blur old content until unreadable. Ordinary sheet blur won't do. Block keyboard and screen reader access to the old content too (`inert` on the web). |
| Another short task blocks work | Name it in a [form sheet](sheet.md) over the working screen. |
| A website signs someone out | Sign out every open tab. Recheck sign-in when a page returns. Keep drafts separate per tab. |
| Another service's password or code | Above the [field](form.md) say where it goes, what it allows and who cannot see it. Never prefill a password. |
| A notification arrives | Omit period, app name and icon from its short title. State the fact in full sentences. Skip private details and app instructions. Match urgency to the facts. If ignored, don't send it again. A press opens what it showed. See [other devices](other-devices.md). |

## When setup fails

Keep entries. Say what happened in the step title and what helps below it, without an alert. Choose actions by what still works.

| What happened | Main action | Quiet alternative |
| --- | --- | --- |
| A code or key still works but nobody answered | Try it again. | Start with a new one. |
| A code or key expired or was used up | Get a new one. | Bring in another valid one. |
| A code or key could not be read | Read the same code or key again. | Get a new one. |
| Permission is off | Say what resumes on return, then offer **Open Settings**. If it cannot resume, name the restart button. | Offer a way without access. |
| Nothing on this device helps | Omit the main action. Say who can help. | Start again. |

- **When a system question opens,** say on the page behind it which answer lets people continue. Pause timeouts except protective limits like code expiry. Keep the screen awake during a handheld wait if locking would end the step.
- **Before people leave,** explain what resumes when access or the network returns. For example, “Connecting will resume when you come back.” If it cannot, name the restart button. If it can, retry once automatically when the cause is gone. Never repeat a payment or an accepted code automatically.

## Someone else has to help

1. Open system sharing with one button. Include what is needed, the time limit and every step in the message. Use the exact menu names on the [other device](scan.md). Show time left beside the code.
2. Remember the request. On return keep the page and show where to paste the whole reply. Say only what is known. `Requested. The company will reply.` Never claim delivery without evidence.
3. Include the code and instructions in the helper’s reply. Extract the code from the pasted message.

[Onboarding](../guide/onboarding.md#ask-for-an-account-and-access-late)
