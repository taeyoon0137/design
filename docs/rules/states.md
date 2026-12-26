<!-- chapters: planning, controls, writing, web-files, color, accessibility, motion -->
# States

Say what happened, what stays and what people can do.

| What | Rule |
| --- | --- |
| Content still loading | Show what is known at once. Put gray bars where missing words will go so nothing jumps. Say what is loading and let people use what is ready. |
| Nothing added yet | Say what belongs here and how to start. Pair `Books you save appear here.` with **Add book**. Keep essential facts elsewhere too. |
| A search or filter finds nothing | Keep results while waiting or on failure. Show progress while waiting and offer retry on failure. Only after all sources succeed say nothing matched, repeat the query and offer to change it. See [search](search.md). |
| Everything is done | Say so. Give the next step if there is one. |
| The list could not load | Say what failed and offer **Try again**. Never say the list is empty. |
| People must sign in again | Center sign-in in the content area. Hide old content from sight and screen readers. See [access](access.md). |
| No connection | Keep tabs usable in both cases. With earlier content, keep it visible and name the connection problem in one quiet line. Skip the alert. With nothing to show, give `Not connected` with the next step and **Connect**. Match any connection message in the bar. |
| People lack access | Say what access is missing and how to ask for it. |
| An action cannot work yet | Say why and what to do next. See [buttons](buttons.md). |
| Interrupted work | Say what paused and how to resume. Keep entries and restore the same place on return. |
| A press that takes a while | Show progress like `Checking out…` in the button. Keep its width. |
| Long work | Keep progress and **Stop** in one place. Use a bar for known progress, a spinner otherwise. Step marks with a count like `1 of 4` can replace the bar. Keep **Stop**. |
| Steps in progress | Use circles of equal size. Fill completed circles and add checkmarks. Give future ones dashed edges and the current one a turning arc. Only the current step uses the [`text` color](color.md) and `aria-current="step"`. |
| A wrong entry | Give the field name and fix below it, as in `Enter your name.` Keep every entry. |
| An action failed | Keep entries. Keep the cause and remedy beside the button until the cause goes away. If a whole step fails, say it in that step's place. Show a copyable code only if support needs it. |
| The cause is unknown | Say what you saw and what people can check. Never guess. |
| The outcome is unknown or partial | Check which actions succeeded before retrying. Never repeat a completed payment or other action. Say how far it got, as in `Two of three files moved.` |
| Someone else has to answer | Say `Requested. The company will reply.` Wait for confirmation before saying `Booked`. |
| A delay is expected | Use a gray tag, as in `Likely 10 min late`. |
| Something is already late or has failed | Use a [tag](color.md) with red words on pale red, as in `10 min late`. On light `surface` pages use gray for contrast. |
| People copied a value | Show success on Copy itself. |
| People undo or cancel | Say so on the thing itself and show the result. |
| Success elsewhere or something reversible | Name the result in a notice. Offer Undo if possible. On the web or with VoiceOver keep notices until closed or used. Do the same for any notice with an action. Replace the [Undo](delete.md) offer only when another undoable action succeeds. Name that action and keep earlier changes recoverable. Other actions leave the offer in place. Keep important actions on the item too. |
| Visible success without undo | Change the thing itself. Add no message. |
| People must act immediately | Use an alert only for critical action. Information alone stays by the item. |

After each action or Undo update counts, summaries and dependent values or say what is unknown. Clear errors when the cause goes. Clear and disable a [choice](choose.md) that no longer works. Say why. Name the new choice needed on the button. Switch automatically only if the lost choice was an untouched default.

**Web.** Announce results away from focus and long work with `role="status"`, urgent failures with `role="alert"`. Create the live region empty before adding its message. Announce only the latest rapid change every few seconds. Clear the status and remove `aria-busy` when rows arrive.

```html
<p role="status"></p>
<div class="list" aria-busy="true"><div class="row"><span></span></div></div>
<!-- Show instead if empty on first use -->
<p class="empty" hidden><span>Books you save appear here.</span><button>Add book</button></p>
```

**Apps.** Explain missing rows in the empty state, offer Undo in a notice and place [form](form.md) errors beside the field.

[Planning](../guide/planning.md#plan-the-states).
