# Conversation

A conversation has two jobs at once: people read what came, and they write what comes next. Every rule here keeps one from disturbing the other.

This chapter is for chats between people, for assistants that answer, and for work that people request and follow in one place. [Layout](layout.md) has the distances, [Controls](controls.md) the buttons and [Writing](writing.md#work-the-product-does-by-itself) the words. Words in `code` are tokens, or roles from [Color](color.md#specifications) and [Typography](typography.md#specifications).

## Best practices

**Let the text be the screen.** Take away the bars, the field and the symbols, and a good conversation still reads like a page. Names, times and buttons under every message turn it into a form. This is a decision of this guide.

**Never take away the line people are reading.** Text arrives by itself here, more than on any other screen. In a study of chatbots, people who were moved to the end of an answer [had to find their place again](https://www.nngroup.com/articles/ai-chatbots-design-guidelines/).

**Keep one place for the next action.** The field, the question that waits for an answer and the button that stops the work share the bottom of the screen. People learn one place and never search. This is a decision of this guide.

**Leave nobody in doubt about what is going on.** At any moment the screen says one of five things: it is your turn, it is working, it needs an answer, it is done, or it ended early, because it failed or was stopped. Progress stands [near the thing it describes](https://developer.apple.com/design/human-interface-guidelines/feedback#Best-practices).

**Keep every word people wrote.** A failure, a question that comes in between or a closed window never empties the field. This is a decision of this guide.

## Decide in this order

1. **Who writes, and how much?** This decides [the signs of each side](#show-who-is-speaking) and whether it is a [reading or a working screen](layout.md#working-or-reading): long answers are for reading, short messages between people are not.
2. **What is one turn?** Usually a question with everything that answers it: the work, the text, the files, the actions. Name these groups before any distance.
3. **What can each turn become?** Waiting, working, asking, done, stopped, failed. Give each [a place in the turn](#when-something-goes-wrong).
4. **What stands at the bottom in each of these states?** [The field](#the-place-to-write) or [a question](#ask-for-an-approval), and which button.
5. **Where is the reader while it changes?** Decide [the scroll](#new-messages-and-the-scroll) last, with the longest answer you have.

## Show who is speaking

**What every conversation reaches:** the two sides are told apart at a glance, also when a message is long, and long text has the full width. In a study of customer service, people found it easy to follow when [each side had its own color](https://www.nngroup.com/articles/chat-ux/). Here the side and the fill do that job.

**What a product chooses:** bubbles on one side or on both, and their corner. The table is the default. Bubbles on both sides also work where messages are short, as between two people. If the project chose otherwise, follow it. The line between the two, and the table, are a decision of this guide.

| The message | Its look | Why |
| --- | --- | --- |
| By the person who holds the device | A bubble with `fill`, at the trailing side | It is short, and people look for their own question to find the answer |
| An answer of an assistant, of any length | Bare text from the leading margin, without a bubble | A box around a page of text only adds edges. Lists, tables and pictures need the full width |
| By the only other person | Bare text, or a bubble if the product chose bubbles on both sides. No name, because the title of the screen has it | There is nobody to mix them up with |
| By one of several others | Bare text, with a strong `caption` for the name above the first message in a row, and the photo beside it if there is one | The name is said once, until somebody else speaks |
| By nobody, such as a new day | A `caption` in [step 15](color.md#choose-a-gray), in the middle | It belongs to neither side |

- **Two signs, not five.** The side and the fill are enough. By default, do not add a name to each message, a picture of the assistant, a tail on the bubble or a second color.
- **An assistant is named once,** where people begin or where it changes, and it is [never taken for a person](https://developer.apple.com/design/human-interface-guidelines/generative-ai#Transparency).
- **A bubble is as wide as its words, up to three of the [four columns](layout.md#put-it-on-a-grid).** The empty column says whose message it is, even for a long one. Inside, the text keeps its start at the leading side and is never aligned to the end. By default, all bubbles have the corner `sm`, whatever their number of lines. A larger one makes a single line a pill, and a pill [looks like a filter](shape-and-depth.md#rounded-square-or-fully-round). This is a decision of this guide.
- **Question and answer have one text size,** `read` on a reading screen. A smaller question looks like a remark on its own answer. This is a decision of this guide.
- **Side and fill cannot be heard.** Say the speaker in the name of each message, such as "You" or "Jun".
- **Initials are text.** They never go below [the smallest size](https://developer.apple.com/design/human-interface-guidelines/typography) of the platform. If two faces have to share a small place, show only the last speaker's, or a symbol for a group. The way out is a decision of this guide.

<!-- figure: conversation-sides | left: both sides in bubbles, each with a name, a picture and a time; right: the question in a bubble, the answer as bare text; the same words | fewer signs, and the sides are told apart sooner -->

## Give it a rhythm

People do not see single distances. They see turns, so the space between two turns is clearly the widest. The [five relationships](layout.md#group-with-space) give the values:

| Between | Relationship |
| --- | --- |
| An answer and the next question | Different groups: `gap-part` |
| A question and its answer, two paragraphs of an answer | One group, each says enough alone: `gap-group` |
| Messages of two people who answer each other | One group, each says enough alone: `gap-group` |
| Several messages one person sends in a row | One list: `gap-item` |
| The line about the work and the answer, the answer and its actions | One says too little without the other: `gap-detail`. Beside an answer of more than two lines, the space between its lines is about as wide, so [take](layout.md#group-with-space) `gap-title` on a reading screen and `gap-group` on a working one |
| A line with the time and the message below it | The title of a group: `gap-title`, with `gap-part` above |

- **The width of the text is at most `measure`.** In a wide window, the column stands in the middle of its pane. The bubble ends at its trailing edge, and the field has the same two edges. So three things share two lines, and the empty sides look intended. On a phone with round corners, the field [has its own distance](shape-and-depth.md#at-the-bottom-of-the-screen).
- **A table or code wider than the column scrolls sideways inside it.** The page never does.
- **Blur the picture.** You should be able to count the turns.

**Say the time where it tells something.** A time under each message adds a line to every one, so it has to earn its place. Decide by the job:

1. People wait for the answer of another person, such as a support team, or may need to refer to it later: every message [has its time](https://www.nngroup.com/articles/chat-ux/). It puts the wait into perspective. An answer that comes at once has no such wait.
2. Otherwise one line in the middle, only where a pause changes the meaning, such as a new day or an hour without a message. The hour is where to start. Look at real conversations and change it.
3. The exact time of any message is always one step away, in its menu, and with a pointer also on hover.

Steps 2 and 3 are a decision of this guide.

**Say that it was read only once.** Where people rely on it, one `caption` stands below the last message of their own that was read, never below each. This is a decision of this guide.

**In the list of conversations, a row has [one mark](layout.md#pairs-on-one-line).** If several are true, take the one that costs most to miss: a message that was not sent, then a question that waits for an answer, then what is unread. This is a decision of this guide.

## While it works

1. **Answer the press at once.** Within [a tenth of a second](https://www.nngroup.com/articles/response-times-3-important-limits/), the message stands in the conversation, the field is empty, and a line appears where the answer will be. None of this waits for the network.
2. **Say what is happening,** [in words about this task](https://developer.apple.com/design/human-interface-guidelines/generative-ai#Outputs): `Reading 12 files`. One line in `muted`, with [one moving sign](https://developer.apple.com/design/human-interface-guidelines/progress-indicators#Best-practices) that stays in one place. A new step replaces the words and does not add a line.
3. **After about ten seconds, show how far it is.** Up to there people [keep their attention](https://www.nngroup.com/articles/response-times-3-important-limits/) on it. If the end is unknown, count what is done: `7 files read`. Say something new when it takes [unusually long](https://www.nngroup.com/articles/chat-ux/). If it is stuck, [say what is wrong and what people can do](https://developer.apple.com/design/human-interface-guidelines/progress-indicators#Best-practices). Then the sign goes, because one that stands still [looks like a frozen app](https://developer.apple.com/design/human-interface-guidelines/progress-indicators#Best-practices). That it goes is a decision of this guide.
4. **Let people stop it,** [wherever stopping does no harm](https://developer.apple.com/design/human-interface-guidelines/progress-indicators#Best-practices). If it does, say what is lost.
5. **Let people leave.** The work [goes on without them](https://developer.apple.com/design/human-interface-guidelines/multitasking#Best-practices), and if it is long or important, a notification tells them when it is done or needs an answer.
6. **When the text begins, the text is the progress.** The moving sign goes, and the line says what was done. Two signs of life say the same thing twice. This is a decision of this guide.

**Fold the work into one line.** What was done interests a few people, and only sometimes. So [details wait](https://developer.apple.com/design/human-interface-guidelines/disclosure-controls#Best-practices) behind a line such as `6 steps`, with a small arrow, above the answer.

- **When the first words of the answer appear, the line changes** from what is happening to what was done, such as `6 steps`. It keeps its height, so nothing moves. A list that someone has opened stays open. This is a decision of this guide.
- **Opened, it is a plain list,** with the [marks for the steps of a running job](controls.md#specifications). A step says what was done to what: `Read budget.pdf`, not `Tool call finished`.
- **Report acts, not thoughts.** Steps of reasoning that an AI writes about itself are in many cases [written afterwards](https://www.nngroup.com/articles/explainable-ai/) and do not show how the answer came about, and they can make people trust it too much. Files it opened, searches it made and things it changed can be checked. Put a source [beside the sentence it supports](https://www.nngroup.com/articles/explainable-ai/), and label it with its title or publisher, not with `Source`. An AI can invent one, so show only a source that was really opened. That last part is a decision of this guide.
- **What is a result does not fold.** A file, a booking or a change stands in the answer.

**Text that arrives in pieces** appears at the end and changes nothing above. Draw a table row or a line of code when it is complete, so that a finished line never jumps into another form. The new words may fade in quickly. Nothing already read moves or fades again, and [words that get sharp one by one](motion.md#let-a-text-come-into-focus) are for texts that people open once, not for answers. This is a decision of this guide.

## Below the answer

The useful actions stand [near what was generated](https://developer.apple.com/design/human-interface-guidelines/generative-ai#Outputs), so that people can edit, repeat or take back. Copying is added by this guide.

- **Two or three familiar symbols, then More.** Copy leads, then what people do most with this kind of answer. Let them [keep or share](https://www.nngroup.com/articles/ai-chatbots-design-guidelines/) what they got. They are bare symbols in `muted`, quieter than any word of the answer. The number is a decision of this guide.
- **The first symbol starts on the line of the text.** Its pressable area reaches out to the side. If the area is aligned instead of the drawing, the symbols look indented by accident. This is a decision of this guide.
- **They appear when the answer is complete.** Before that there is nothing to copy. Keep their room free from the start, or the end of the answer jumps. This is a decision of this guide.
- **With a pointer, only the last answer shows them all the time.** The others show them on hover, on focus and in the context menu. On a touchscreen they stay, because there is no hover. This is the default of this guide. A product whose answers are copied often shows them on each.
- **Copy answers in its own place:** the symbol becomes a checkmark for a moment. [No other message](controls.md#feedback) is needed.
- **Let people select a part of the text.** Copying a whole answer to get one address is a detour.

**What people may ask next** can stand below the last answer as [buttons, not as text](https://www.nngroup.com/articles/ai-chatbots-design-guidelines/). Offer at most three, write them as people would say them, and leave them out if they [do not fit or repeat themselves](https://www.nngroup.com/articles/ai-chatbots-design-guidelines/). A press works as it does [before the first message](#before-the-first-message). The number is a decision of this guide.

### Before the first message

The screen helps people begin. Suggestions stand right above the field, because the thumb and the eye go there next. [A few different examples](https://developer.apple.com/design/human-interface-guidelines/generative-ai#Inputs) show what is possible. A suggestion that is complete [is sent with one press](https://www.nngroup.com/articles/ai-chatbots-design-guidelines/). One that people have to finish or adapt goes into the field first. The place and this difference are a decision of this guide.

**For an assistant, one short line says [what it can help with](https://www.nngroup.com/articles/ai-chatbots-design-guidelines/),** and names [a limit people would run into](https://developer.apple.com/design/human-interface-guidelines/generative-ai#Transparency). The suggestions show the rest, so a long list of abilities is not needed. That one line is enough is a decision of this guide.

**Say [that an answer can be wrong](https://developer.apple.com/design/human-interface-guidelines/generative-ai#Inputs) and what to do about it,** in one plain line [near the field](https://www.nngroup.com/articles/explainable-ai/): `Answers can be wrong. Check important facts.`

## The place to write

The field is the one control people always need, so it keeps its place and its look. Only its height and its button change.

- **It says what to write or to whom:** `Message Jun`. The hint [goes with the first letter](https://developer.apple.com/design/human-interface-guidelines/text-fields#Best-practices), so the title of the screen has to say it too, and a screen reader gets a name. This is the one field without [a name above it](controls.md#fields), because the whole screen says what it is for. That exception is a decision of this guide.
- **It has the ground of [what floats](color.md#choose-a-gray),** because text passes behind it. A see-through fill would mix both. The conversation [fades below it](layout.md#scroll) and never stops at a hard edge.
- **It holds few controls.** At the end the round button, at the start a plus, if there is something to add. [Speaking instead of typing](https://www.nngroup.com/articles/ai-chatbots-design-guidelines/) may stand beside Send if people of this product often need it. The rest goes behind the plus. This is a decision of this guide.
- **What is added stands above the text, inside the field,** with its name, its state and a way to take it out. While a file is still loading or has failed, the file says so, and the text can be written on. This is a decision of this guide.

**Let it grow upward, line by line.**

1. It starts with one line, as high as a `control`, and grows with [`motion-move`](motion.md). Its corner and its distance to the edge [stay](shape-and-depth.md#at-the-bottom-of-the-screen).
2. The buttons stay beside the last line, where the hand already is.
3. It stops where people would lose what they are answering. With the keyboard open and the largest text, some lines of the last message have to stay in sight. Then the text scrolls inside. A fixed count of lines does not work, because large text makes every line taller. On the web, start with 40% of the height that is visible above the keyboard, and check it with the largest text.
4. If people were at the end of the conversation, the last line rises with the field. If they were reading further up, nothing moves.
5. After sending, it returns to one line in one movement, while the message takes its place in the conversation.

That the limit follows from what stays in sight is a decision of this guide.

**One button, whose meaning follows the state.** It never moves and never changes its size. Only its symbol and its fill change, [through a blur or the system's replacement](motion.md#several-movements-at-once), and so does its spoken name.

| The state | The button |
| --- | --- |
| Nothing is written | Send, off, without the dark fill |
| Something is written | Send, dark |
| An answer is on its way, and the field is empty | Stop, with a filled square as its symbol |
| An answer is on its way, and people have written something | Send in the usual place, Stop beside it. If the product cannot take a message now, Stop stays alone, and the field keeps the text |

The table is a decision of this guide. Faults follow from the shared place, so take care of each:

- **A quick second tap on Send must not stop the answer.** The new button [waits a moment](controls.md#states) before it reacts.
- **Beside each other, the two need a gap.** Keep at least {{space.3}} between their pressable areas, as for [a button that closes or deletes](layout.md#fixed-answers).
- **Stopping shows at once,** also if the work needs time to end: `Stopping…`. What was written stays.

<!-- pending: decision | the shape of Stop when it stands beside Send -->

**The Return key.**

- With a keyboard of its own, Return sends and Shift-Return begins a new line. On a touch keyboard, Return begins a new line, because Send is in sight. This is a decision of this guide.
- **Return may still belong to the last word.** In Korean, Japanese and Chinese, letters are put together before they are final, and Return can belong to that. A field that sends on every Return can send an unfinished word. On the web, ignore the key while [`isComposing` is true or `keyCode` is 229](https://developer.mozilla.org/en-US/docs/Web/API/Element/keydown_event). In UIKit, ask for [marked text](https://developer.apple.com/documentation/uikit/uitextinput/markedtextrange), in AppKit for [`hasMarkedText()`](https://developer.apple.com/documentation/appkit/nstextinputclient/hasmarkedtext%28%29).

**Keep the draft** for each conversation, also after the app was closed. This is a decision of this guide.

<!-- figure: conversation-field | the field empty, with one line, with five lines and while an answer comes, all with the button at the same point | only the height and the symbol change -->

## Ask for an approval

When work cannot go on without a yes, the question takes the place of the field. People answer where they write, and nobody can miss it. The [three answers and their order](controls.md#buttons) are decided. This is the order of what stands above them, a decision of this guide:

1. **Who asks,** and for what kind of thing: a `caption` in `muted`, with a symbol of one color. `Assistant · Send a form`
2. **What will happen, and to what.** A `heading`, the largest text on the card. Take the thing people recognize, such as the address, the file or the amount. `Send to booking.example.com`. Not `Permission required`.
3. **Why, and whether it can be taken back.** A sentence or two in `muted`. `It asks for four seats. You can cancel until Thursday.` Ask at all [only when a mistake would cost something](https://developer.apple.com/design/human-interface-guidelines/generative-ai#Inputs). People who are asked all the time [stop reading](https://www.nngroup.com/articles/confirmation-dialog/).
4. **Exactly what is sent or done,** [never shortened](controls.md#buttons). If the entries answer two questions, such as what it costs and where it goes, they are [two groups](layout.md#group-with-space). This part scrolls first.
5. **The answers.** If one of them lasts, it says for what: `Always allow for this site`.

**What makes the card reliable:**

- **It cannot be answered by accident.** It arrives while people type or tap. So its buttons [wait a moment](controls.md#states), no answer has the focus, and Return approves nothing until people have moved to an answer themselves. The draft comes back when the card goes. This is a decision of this guide.
- **Later, no and stop are [three things](controls.md#sheets-and-menus).** **Deny** is the no. The Close symbol at the top of the card means *later*: the field comes back with its draft and its Stop button, and a line above it leads back to the card. The place of Close is a decision of this guide.
- **Best is no time limit at all.** If there has to be one, it is in sight. WCAG [accepts several ways](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html): people turn it off or adjust it before it starts, or they get a warning with at least 20 seconds to extend it with a simple action, at least ten times. When it runs out, nothing is done, and the conversation says so. Some limits, such as those of another service, cannot be moved. Then say it at the start.
- **One question at a time.** If more wait, the card says `1 of 3`.
- **The answer leaves a line** in the conversation: `Allowed once: sent to booking.example.com`. If it was given on another device, the card goes here too, and the line says where. This is a decision of this guide.

**A request from another person is a message.** Nothing stops until it is answered, and people may want to write back first. So it stays in its turn, and the field stays too. The result then takes the place of the buttons:

1. The buttons go out of focus, and only when they are gone does the line with the result come in. Otherwise [two texts lie on each other](motion.md#several-movements-at-once).
2. The line people read [stays where it is](#new-messages-and-the-scroll). If something follows the card, the card closes in one movement, and what is below moves up. If the card is the last thing, it keeps its height, or the whole conversation would come down.

This is a decision of this guide.

<!-- pending: decision | whether Always allow is also the filled answer when each request has to be judged anew, such as one of a child to a parent -->

**For a question that is no approval,** such as which of three rooms, the card has the same head. The answers are rows. A row gets a second line only if its name does not say enough to choose. The last row lets people [write something else](controls.md#choosing). For a day, a time or an amount, take the control from [Choosing](controls.md#choosing).

**Good:** the address as the title, one sentence, four entries to check, three answers. **Bad:** `The assistant needs your permission to continue`, with **OK** and **Cancel**. Nobody can tell what the yes is for.

<!-- figure: conversation-approval | left: a dialog "Permission required" with OK; right: the card with who, what, why, the exact entries and the answers, in the place of the field | people can only agree to what they can see -->

## When something goes wrong

The failure stands in the turn, where the result would have been, and the rest of the conversation stays as it is. [Errors](writing.md#errors) has the words. The places are a decision of this guide.

| What happened | Where it stands | What people can do |
| --- | --- | --- |
| The message was not sent | Below its bubble, which stays: `Not sent`, in `alert` with a symbol | Try again, or edit |
| It is still on its way after about a second | Below its bubble: `Sending…`, in `muted` | Nothing |
| No answer began | In the place of the answer: a short name, then a sentence with what is known | Ask again |
| It broke off midway | Below the part that came, which stays: `The answer ended here. The connection was lost.` | Go on, or ask again |
| People stopped it | The same place, `Stopped`, in `muted`. This is no error, so it has no red | Ask again, or just write |
| The device is offline | One line above the field, and once only. Writing still works | Nothing. What waits says so, and goes when the connection is back |
| It cannot or may not do this | In the answer, plainly | [Ask differently](https://developer.apple.com/design/human-interface-guidelines/generative-ai#Outputs), with an example |

- **Trying again continues the turn.** It does not put the same question into the conversation a second time, and it never does twice what already worked, such as a payment.
- **If work was half done, say which half.** `Two of three files were moved.`
- **A conversation that was cut off [goes on where it was](https://www.nngroup.com/articles/chat-ux/).** People do not explain everything again.

## New messages and the scroll

Take the first row that fits. The table is a decision of this guide, and it carries out [the two rules in Layout](layout.md#scroll).

| Situation | What the conversation does |
| --- | --- |
| People send a message | It goes to the end, wherever they were, because they want to see their answer |
| They are at the end, and an answer grows | It follows until the first line of the answer reaches the top. Then it stands still, and the text goes on below the edge |
| They are at the end, and a message of somebody else arrives | It comes into sight above the field. If it is taller than the screen, its first line stops at the top |
| They have scrolled away, even a little | Nothing moves, whatever arrives |
| Something above changes its height, such as a picture that loads or older messages | The line they read stays where it is |
| A card in place of the field closes | The line they read moves down with the card, in one movement. What takes its place, such as the line that leads back, comes when the card is gone |
| They come back later | It opens at the first message they have not seen, otherwise where they were |

- **Their finger wins at once.** The first scroll of a person ends the following. It begins again when they return to the end themselves, or send something.
- **Offer the way back.** When the end is out of sight, a round button with an arrow floats above the field, in the middle of the column. If something new has come, it says so with a word or a count, not only with a color. A press goes to the first new line, not past it. If nothing is new, it goes to the end. This is a decision of this guide.
- **At the top, the text fades too.** It goes out of focus below the title, [without a line](layout.md#scroll), so that nobody takes the edge for the beginning.
- **The last line never hides behind the field.** The end of the conversation has as much room as the field, the card or the keyboard takes, and follows them.

## Platform considerations

[The sample `conversation.html`](../DESIGN.md#samples) shows the column, the answer, the field and the card with all their states, and the list of conversations beside them.

<!-- pending: open | the SwiftUI ways below come from Apple's documentation. They have not been built and filmed for this chapter yet -->

- **SwiftUI, scroll.** [`defaultScrollAnchor(_:for:)`](https://developer.apple.com/documentation/swiftui/view/defaultscrollanchor(_:for:)) sets the place at the start apart from what happens when the size changes. A single `.bottom` for everything also holds the end while an answer grows, which is what the table above stops. [`ScrollPosition`](https://developer.apple.com/documentation/swiftui/scrollposition) goes to a message or an edge and knows [whether a person moved it](https://developer.apple.com/documentation/swiftui/scrollposition/ispositionedbyuser). [`onScrollGeometryChange`](https://developer.apple.com/documentation/swiftui/view/onscrollgeometrychange(for:of:action:)) says when the end is out of sight. Let it return a yes or no, not a number, because it runs all the time.
- **SwiftUI, field.** A [`TextField` with `axis: .vertical`](https://developer.apple.com/documentation/swiftui/textfield/init(_:text:axis:)) and a range in [`lineLimit`](https://developer.apple.com/documentation/swiftui/view/linelimit(_:)) grows and then scrolls. Do not type the upper end of the range. Calculate it from the height that is left above the keyboard and the line height at the current text size, and again when one of them changes. If the bottom toolbar of the system can hold your field, [use it](shape-and-depth.md#at-the-bottom-of-the-screen). Otherwise put the field into [`safeAreaBar`](https://developer.apple.com/documentation/swiftui/view/safeareabar(edge:alignment:spacing:content:)-9hwgb), which gives the conversation its room and the fade. The symbol changes with [the Replace effect](https://developer.apple.com/documentation/swiftui/contenttransition/symboleffect(_:options:)).
- **iPhone and iPad.** Let people [pull the keyboard down](https://developer.apple.com/documentation/swiftui/scrolldismisseskeyboardmode/interactively) with the conversation. [Haptics](motion.md#let-people-feel-it) mark a message that leaves, a question that arrives and the end of long work. The text that comes in has none.
- **A wide window.** The other conversations stand [in a sidebar](desktop.md#the-sidebar), newest first, in groups by time. People can go to another one while an answer grows. The work goes on, the draft and the scroll of each one stay, and if one needs an answer, its row says so. In a narrow window the list is [the screen one step back](structure.md). This is a decision of this guide.
- **Mac.** The field has the focus when a conversation opens, so that people can type at once. This is a decision of this guide. The whole path works by keyboard: write, send, stop, answer a card, go back to the field.
- **Web.** `form.write.chat` in `.bar` is the field, and `main.read` the conversation, with a `section` for each question and its answer. Browsers with [scroll anchoring](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overflow-anchor) hold the line people read by themselves, older ones do not. None does it [while the scroll is at 0](https://drafts.csswg.org/css-scroll-anchoring/), which is where older messages load, so hold the line yourself there.
- **Assistive technology.** The conversation is [a log](accessibility.md#say-what-changed): new messages are read at its end, and focus stays in the field. While an answer grows, mark it with [`aria-busy`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-busy), so that a screen reader can wait and read it once. Test it, because not each one has to wait. On Apple platforms, [announce](accessibility.md#say-what-changed) the answer once, when it is complete. Announce that work began, that a question waits and that it ended, not each step. If a card takes the place of the field that had the focus, focus goes to the title of the card, not to an answer. Then people hear what is asked before they can approve it. When to announce, and where the focus goes, are decisions of this guide.

## Specifications

| Part | Text | Color |
| --- | --- | --- |
| Question and answer | `read` on a reading screen, otherwise `body` | `text` |
| Bubble | The same | `fill`, corner `sm`. Inside, `inset-field` at the sides and {{space.3}} above and below |
| The field | See below | `floating` |
| The line about the work | `label` | `muted` |
| Name of a speaker | `caption`, strong | `text` |
| Time, who asks on a card | `caption` | Step 15, `muted` |
| Symbols below an answer | Drawn as `symbol`, pressed as `control` | `muted` |
| Text in the field | `label` | `text`, the hint `muted` |
| Send | Fully round, `small` inside the field, pressed as `control` | `action`. Off: `fill` and `disabled` |
| Stop in the place of Send | The same button with another symbol | As Send |
| Card in the place of the field | [Corner and margin](shape-and-depth.md#at-the-bottom-of-the-screen), inside `inset-edge` | `floating` |

## Check

Use a real conversation: one question of a word and one of ten lines, an answer of one line and one of three screens, a table, a file.

- Blurred, can you count the turns, and tell the two sides apart?
- Before the first message, do you know what this can help with, where it can be wrong, and how to begin?
- Cover the bubbles. Does the answer read like a page of a document?
- Do the bubble, the text and the field share the same two lines in a wide window?
- Scroll up while an answer is being written. Does your line stay, to the pixel? Film it and [look at the frames](motion.md#watch-it-move).
- Start a long answer and touch nothing. Can you read its first line in peace?
- Tap Send twice quickly. Does the answer still come?
- Write ten lines with the largest text and the keyboard open. Do you still see what you are answering?
- End a Korean word with Return. Is it sent once, and whole?
- Let a card arrive while you type. Is nothing approved, and is your text back afterwards?
- Read only the largest line of the card. Do you know what a yes does?
- Answer a card and look at the frames. Do two texts ever lie on each other, and does the line above it stay?
- Cut the connection before, during and after an answer. Is every word still there, and does each case say something else?
- Leave during long work and come back. Does the screen say at once what happened?
- With a screen reader, do you know who says each message, and is a growing answer read only once?

## Related

[Layout](layout.md#scroll) for the scroll and the distances. [Controls](controls.md#buttons) for approvals. [Shape and depth](shape-and-depth.md#at-the-bottom-of-the-screen) for the field and the card at the edge of the screen. [Writing](writing.md#errors) for errors, [Motion](motion.md) for what moves, [Accessibility](accessibility.md#say-what-changed) for announcements. Apple: [Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai), [Progress indicators](https://developer.apple.com/design/human-interface-guidelines/progress-indicators), [Feedback](https://developer.apple.com/design/human-interface-guidelines/feedback). NN/g: [Site AI chatbots](https://www.nngroup.com/articles/ai-chatbots-design-guidelines/), [Customer-service chat](https://www.nngroup.com/articles/chat-ux/).
