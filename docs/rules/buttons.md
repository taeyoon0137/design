<!-- chapters: controls, color, writing, shape-and-depth, icons, layout, motion, web-files, accessibility, platforms -->
# Buttons

People often press dark buttons without reading. Keep the main action visible. Put rare phone actions in a [menu](menu.md).

| What | Rule |
| --- | --- |
| Every row has a button | Use no dark button. |
| Three or more actions are equally likely | Use the quieter button style for all of them. |
| A sheet has a dark button | Keep buttons on the underlying screen quiet. |
| A dangerous action | Never make it dark, even if likely. See [delete](delete.md). |
| Adding to a list | If people came to fill the list, make Add dark unless every row has a button. For a list to work through, keep Add quiet at the top. |
| An approval | Weigh the person's goal, the product's promise and the cost of a wrong yes. Emphasize only a safe answer all three favor. Never favor the product alone. See [sheet](sheet.md). |
| The likely next step | Give one safe step the [`action`](../tokens.yaml) background and `on-action` text. Use `fill` for alternatives. Only a project exception allows two dark buttons. A toolbar gets at most one. |
| A payment or loss | Name the result on the button, as in **Pay $42.00** or **Delete 3 files**. |
| An action label | Start with a verb in English. Use **Save** if the title names the object. Otherwise name the object, as in **Save as template**. Never ask a question or use Yes or No alone. Start spoken names with visible words. |
| Leaving a task | Use **Cancel**. If canceling a commitment, name both results, as in **Cancel booking** and **Keep booking**. |
| Going to another step | Use **Continue** consistently. Name the final action. Use **Done** only to finish without another action. |
| A familiar action in a bar or at a row end | Use a [symbol](icons.md) for Close, Back, Search, Share or Copy. Give it a spoken name and pointer tooltip. Use words if unclear. |
| A link in a sentence | Name its destination. Keep the surrounding text color and underline the link (required). |
| A custom button | Default to rounded squares even at full width. Only filters, floating buttons and Send for messages or posts are round. Match project shapes and nearby system controls. |
| Buttons in a set | Match size and shape. If shapes conflict, use rounded squares. Send stays round. Keep corners in every state. |
| A small button | Make the press target at least 24 by 24 CSS px on the web except for inline links (required), 44 by 44 pt on iOS, 28 by 28 pt on Mac or 48 by 48 dp in Compose. |
| An action on one item | Put it by the item. On phones put Copy at the trailing end. At large text sizes move cramped buttons below the item, still at the trailing edge. |
| Two or more filled buttons together | Give them one height, whatever their colors. Check in the picture that their tops and bottoms are equally far apart. |
| Finishing a task | Put the button after the last group or in a phone’s bottom bar. |
| A person lacks permission | Hide the action. Keep needed facts as text. In the Mac menu bar keep the command dimmed. |
| An answer or step is missing | Keep tabs and menu openers working. Disable only actions that need the answer or step unless the web project keeps them enabled. Name the missing input on the button, as in **Choose a time**. On a disabled main button use `muted` words and a 1 px `line` ring without fill so it differs from a field. Round Send keeps `fill`. |
| One button replaces another | If the new action pays, approves, stops or deletes, move it or block taps, keys and screen reader activation for about 0.7 s. A double press on **Continue** must never trigger **Pay $18**. |
| A button appears on its own | If it pays, approves, stops or deletes, move it or block all presses for about 0.7 s to prevent a double tap. Never delay ordinary navigation. |
| A press | Show the [press](motion.md) within 100 ms and until release. Sliding off or scrolling cancels the press. Sliding back restores the pressed look. Move focus where work continues before disabling the pressed button. |
| A slow action | Keep the button's width. Show progress in it. Block repeat presses. |
| An action fails | Keep the cause and fix by the button until the cause goes away. Check an unknown outcome before retrying. |
| Success | Show that copying succeeded on Copy itself. Give a [notice](states.md) for results elsewhere or to offer Undo. Otherwise update the thing itself. |

**Web.** Load `moves.js` for iPhone presses. Use `button.main` for a dark button, `.main.new` in `.bar` to start a task and `button.float` beside `main` to float. Use `.small` in rows and `.quiet` for Cancel before the main button in a sheet. See [form](form.md) for `busy`.

**SwiftUI.** Use `Button`, never `onTapGesture`. In system bars use the prominent style for the main action. Use a shared `ButtonStyle` for custom presses. Keep row buttons small with a full touch target.

[Controls](../guide/controls.md#buttons).
