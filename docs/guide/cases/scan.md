# Case: Connect by scanning a code

A model for a first run in which each thing turns into the next one, from the icon to the first real screen, on two devices at once.

A notes app on a phone has to be connected once to the computer that keeps the notes. People point the phone at the computer, and the person at the computer allows the connection. Nobody types or compares anything.

That this case is a model is a decision of this guide. Why it works is our reading of it, not a finding. Where a document says the same, it is linked.

## What both screens show

At each moment, people have one thing to do, on one of the two devices.

<!-- figure: case-scan-scene | ten moments, each with the phone and the computer together: the symbol alone; its parts flying out to four corners and a button; the first page; the camera; the frame around the code; the columns of the code on their way to the digits; the frame around the number; the digits turning into "You are connected"; the question on the computer; the first note; shows that each thing becomes the next, on both devices -->

<!-- pending: decision | the words "You are connected" on the phone. It says so while the person at the computer can still say no. Keep this, as in the model, or first say what is done, such as "The numbers match" -->

The pictures leave out a few words that the model also shows:

- **Until the code is found,** the computer also says whose new device it is for and how much time is left. A low card on the phone says `Hold the code inside the frame.` The card then stays, and only its words change.
- **While the phone looks for the computer,** a spinner stands before the words. The computer says `Checking the device`. Its buttons are gone, but their room stays.
- **While the phone reads the number,** the digits are the largest text on its sheet, `muted` says whose notes will open, and **Stop** stands below. The question on the computer needs none, because **Do not connect** already stops everything.
- **While the answer is missing,** the news on the phone moves up a little and gets a line below it: `Waiting for the computer. Press “Yes, connect” there to finish.` At the bottom stands **Stop**.
- **When the computer has allowed it,** only that line changes. A checkmark takes the place of the spinner, and the line says `Allowed on the computer. Opening your notes.`

## Why it works

- **Each thing is made of the last one.** The symbol becomes the frame, the code becomes the number, and the number becomes the news. A movement between two things [says that they are related](https://homes.cs.washington.edu/~jheer/files/2007-AnimatedTrans-InfoVis.pdf), and here they are. That is [motion with a purpose](https://developer.apple.com/design/human-interface-guidelines/motion).
- **The graphic is the tool.** The frame says where to aim, that the code was found and that the number was read. Then it leaves. No illustration stands beside the interface, so nobody has to ask [what is a picture and what is a tool](../onboarding.md#keep-it-apart-from-the-working-screen).
- **One thing changes at a time.** While the columns travel, nothing else asks to be read, and the ground is plain. Many animations at once [overwhelm people](https://www.nngroup.com/articles/animation-purpose-ux/).
- **People do it instead of reading about it.** All [onboarding](https://developer.apple.com/design/human-interface-guidelines/onboarding) should teach through interactivity and be brief.
- **The device compares, a person allows.** The one question goes to the person who gives access.

## How it is built

These are the places where it is easy to go wrong. For your own times, start with the values of [Motion](../motion.md#specifications).

### From the symbol to the first page

- **Draw a part and its goal as one shape with changing numbers:** place, direction, length, width and bend. Then nothing is swapped on the way. Read the goal from the real layout, so that it is right at every text size.
- **Begin after the system has finished** its own [fade from the launch screen](../onboarding.md#start-at-the-icon). The whole takes under a second. The words come into focus while the parts settle.
- **Never make people wait for it.** The real button lies below from the start. A touch ends the movement and also reaches the button.

### The frame over the camera

- **Keep the picture as bright as it is.** People look for something in it. Only the card and the corners lie on it.
- **The corners must stand out from any picture.** They tell people where to aim, so they need [3:1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html). Take white or black by what lies below them now, and change it while the camera moves. On a middle gray, `mix-blend-mode: difference` leaves almost no contrast, so it is not enough.
- **Make it easier to stay than to enter.** Once the number is found, a trembling hand or a very short loss does not end the reading. Otherwise the frame flickers.

### From the code to the number

- **A column travels in one piece.** The words on the card leave first. Then the columns go from left to right, so that their paths cross as little as possible. The next one starts before the last one has arrived. The frame moves on when the first ones have left, so that it does not cut through them.
- **Every square has a place.** The digits have as many squares as the code has dark ones. The squares take their places only when the column arrives. At the end, real text takes over in the same place.
- **Make the number easy for a camera:** large, dark on white. In a dark appearance, it keeps a piece of the white ground of the code.

### The two devices and the pace

- **Each device waits for the message of the other,** not for a time. The computer then shows its digits a moment later, about 0.8 s in the model, when the phone has cleared the place.
- **Show a success only when there is one.** The camera finds the whole number at once. Its digits then blur and get sharp one after another, so that people can see it.
- **What flies is quick. What is to be read stays.** This scene goes on by itself, so a short line stands until people have read it, even if the answer comes sooner. In the model that is about a second for the news alone and two for the last lines. Nothing waits where people can press.
- **An answer that takes the place of another button** works only after a short moment, about 0.7 s in the model, for touch, keys and screen readers alike. The second tap of a quick finger was meant for the old button.

## When it does not work

- **Connected before:** the app goes to the notes instead.
- **The camera is off:** the reason and **Open Settings** take the place of the words and the button. Pasting an invitation stays possible.
- **No code at hand:** **Other ways to connect** opens a low sheet with [two ways](../onboarding.md#when-someone-else-has-to-help): ask for an invitation, or paste one.
- **A code of something else:** the card says so and which code is meant. The camera goes on.
- **The search takes longer:** a second line says what to do, `Keep the app open.` If it ends without an answer, the first page is back, with [the reason and one button](../onboarding.md#when-a-step-fails) in the usual places.
- **The number leaves the picture:** the reading starts again when it is back.
- **The number cannot be read:** after several seconds, without a camera or with a screen reader, the sheet asks `Does the computer show the same number?`, with **Different number** and **Same number**.
- **No connection in the end:** someone chooses **Do not connect**, the time is over or the connection breaks. Each has words of its own and leads to a new invitation, on both devices.

## Before you use it in a product

- **The words on the phone.** The model already says `You are connected` while the person at the computer can still refuse. Whether the model keeps these words is still open. In your own product, follow [Controls](../controls.md#feedback): while someone else still has to answer, say only what is done, such as `The numbers match`.
- **The request for the camera.** The first page shows the task, so it may keep one quiet way for people without a code, where the thumb reaches it. This is a decision of this guide. A page that only prepares for the system's question has [only one button](https://developer.apple.com/design/human-interface-guidelines/privacy), which is not called **Allow**.
- **The safety of the connection.** This case is only about the design. Have someone who knows security check whether a short number and a camera are enough.
- **Reduced motion.** The first page is simply there, the digits appear in the sheet [without traveling](../motion.md#reduced-motion), and the news fades in as a whole.
- **Voice output.** The movement is [never the only sign](https://developer.apple.com/design/human-interface-guidelines/motion). That the code was found, the digits, the news and the end are also words, and the digits are read one by one.
- **Real devices.** Try it with a trembling hand, a tilted screen, little light, and a phone on its side, where the sheet stands beside the picture.

## Take from it

In a flow with a camera, a code and a second device, take the whole order of moments. In any other, take the idea, not the squares and the corners. There they mean nothing, and [a graphic without a meaning](../onboarding.md#when-there-is-no-graphic) does not belong in a first run. These questions help to find your own, again our reading:

- Which part of the task already has a shape, such as a frame, a code, a page or an edge?
- Can that shape be there at the first moment, do a job in each step and leave when its work is over?
- Where does each new thing on the screen come from?
- If the movement were taken away, would [every step still be clear](https://developer.apple.com/design/human-interface-guidelines/motion)?

## Related

- [Onboarding](../onboarding.md): when a first run needs a scene at all, and [two devices](../onboarding.md#when-two-devices-take-part) in general
- [Motion](../motion.md#between-a-picture-and-a-control): how a picture turns into a control
