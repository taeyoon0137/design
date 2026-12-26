<!-- chapters: onboarding, writing, controls, web-files -->
# First run

Let newcomers try without setup. Fix confusing screens where they stop.

| What | Rule |
| --- | --- |
| A link, widget or notification | Open its subject even on first use. Test the link, widget or notification while the app is running too. |
| Returning | Restore windows and scroll positions without a welcome. |
| A new user | Import existing data. Ask only what defaults cannot supply for the first result. Delay [sign-in and permissions](access.md) until needed. Postpone ratings and sales until people know the app. Learn tastes from use. Never ask about colors or show licenses. Omit feature lists. Only a new kind of product may list up to three benefits. |
| A truly new gesture or feature | If needed, give a nearby tip. Explain how and why to use it in up to two sentences. Cover up to three actions. Teach a gesture once. Let people try safely on the real control and use it next. Skip familiar controls. |
| A walkthrough | Keep Skip visible except for indispensable answers. Repeat only on request from Help or Settings. Offer skipped work where needed. |
| Setup | Leave the working screen’s tools out of setup. Show setup alone in a Mac window. On iPhone use full screen for several steps or a camera. For one short iPhone task use a form sheet with a visible exit. Show **Not connected** and **Connect** on the screen behind it. Elsewhere follow the platform and report assumptions. |
| People leave during setup or need several visits | Use one page with a row per step and no progress count. Expand only the current row and give only it a dark button. Show only numbers and names for future steps. Fold finished rows. In each finished row replace the number with a checkmark and put the answer at the end. Let people reopen it to edit. Finish on this page with one sentence and a button to start work. |
| Several screens | Test without a step count. Show Step 2 of 4 only if useful and reliable, especially in long setups. Announce changes without moving focus. |
| Going back or leaving | Restore answers on Back and resume at the saved step on return. Give web steps addresses for Back. Keep answers across reloads in `sessionStorage`. |
| A step fails | Say what happened in its title and what helps below. Make the main button take the suggested next step. Skip alerts. See [access](access.md) for codes, help and retries. |
| Waiting for completion | Keep the main sentence. Below it say what's missing. When what was missing arrives, replace the spinner with a checkmark and update only the line below. |
| First result | Show the first action. Explain an [empty screen](states.md) only after loading. Leave nothing essential only there. |

## One sitting

Ask one question per screen. Group related fields.

1. Offer Back for earlier steps. Keep system navigation and the back swipe.
2. Give the step a distinct noun phrase as title. Use it to name a lone field.
3. Say in one short sentence how to answer or how the app uses the answer.
4. Prefer [choices](choose.md). Match size and style for equal choices. Reuse answers. Set likely defaults. Never prefill passwords. Show fixes at once by [fields](form.md). Choosing alone never advances.
5. Use Continue to advance and Done only to finish. Name actual actions like Create space. Disable the button for missing data and name what’s missing on it, subject to [web exceptions](buttons.md).

Keep Back, progress and the main button still. Put the button at the bottom above phone keyboards. Change title, reason and answer together. Use `refocus()` or `.blurReplace` on words including button text. Keep fills sharp. Use [`move`](motion.md) for shared objects and changes in sheet height. With reduced motion place objects immediately and fade content.

## Opening

On iPhone, iPad or TV match one textless launch screen to the first view in both themes and orientations. Show the icon symbol only if it has a place or use on the first page. Match its background, optical center and size across launch screen and app through the system fade. Then move it intact or reshape its parts. Reveal words as the symbol passes them. A touch ends the opening and activates the button underneath if tapped. On later visits let the symbol disappear with launch. Film from the press on the app icon. Limit any extra splash to a glance.

On Android 12 and later use the icon on one color in both themes. Limit its animation to 1 s. On Watch show when content is loading.

Give each step one visual focus. Connect steps with real content or tools in one style. Show what a choice changes or access gives. For email, code or payment show just the field. Avoid filler, oversized words and duplicate logos. Let people pause motion. Show the screen frame while content loads and let people start.

[Scan](scan.md) · [Onboarding](../guide/onboarding.md#decide-whether-you-need-it)
