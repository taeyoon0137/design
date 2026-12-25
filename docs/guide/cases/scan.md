# Case: Connect by scanning a code

A model for a first run in which each thing turns into the next one, from the icon to the first real screen, on two devices at once.

A notes app on a phone has to be connected once to the computer that keeps the notes. The computer shows a QR code. The phone reads it, and both show the same six digits. The phone reads the digits on the computer, too. Then the person at the computer allows the connection.

That this case is a model is a decision of this guide. Why it works is our reading of it, not a finding. Where a document says the same, it is linked.

<!-- figure: case-scan-scene | five moments, each with the phone and the computer side by side: the symbol whose parts fly out to four corners and a button; the frame around the code; the columns of the code on their way to the digits, while the same digits appear on the computer; the digits turning into "You are connected", with the question on the computer; the first note; shows that each thing becomes the next, on both devices -->

## What both screens show

At each moment, people have one thing to do, on one of the two devices.

| Moment | The phone | The computer | People |
| --- | --- | --- | --- |
| 1. Launch | The symbol of the icon, alone | Whose new device it is for, one instruction, the code, the time left, **Send as message** | Wait less than a second |
| 2. First page | Four corners. Inside them the title `Code on your computer`, one sentence that says what to do and why, and the dark button. At the thumb, a quiet **Other ways to connect** | The same | Press **Turn on camera** |
| 3. Camera | The camera picture on the whole screen, the corners in their place, and a low card: `Hold the code inside the frame.` and **Other ways to connect** | The same | Point at the code |
| 4. Code found | The corners close around the code. The card says `Looking for the computer`, with a spinner before it, and has **Stop** | `Checking the device`. The buttons are gone, but their room stays | Hold the phone |
| 5. Number | A low sheet. From top to bottom: `Point at the number on the computer` as its title, six digits as the largest text, in `muted` whose notes will open, and **Stop**. The corners wait where the code was | The same digits in the middle of that place, and `Point the other device at this number.` | Hold the phone |
| 6. Number read | `You are connected`, alone in the middle | The kind of device, its name, `Connect this device?`, who will use it, and two answers, **Do not connect** and **Yes, connect**. The no already stops everything, so no **Stop** stands beside them | Read |
| 7. Waiting | Below the news: `Waiting for the computer. Press “Yes, connect” there to finish.` At the bottom, **Stop** | The same question | Press **Yes, connect** on the computer |
| 8. Allowed | A checkmark in the place of the spinner, and `Allowed on the computer. Opening your notes.` | The question becomes `You are connected`. The name stays where it was | Read |
| 9. Product | The notes, and the field for the first one | What still matters, such as to keep this computer on | Write |

<!-- pending: decision | the words of moment 6. The phone says "You are connected" while the person at the computer can still say no. Keep this, as in the model, or first say what is done, such as "The numbers match" -->

## What moves, and what helps when it does not work

| Moment | Movement | If it does not work |
| --- | --- | --- |
| 1 → 2 | The parts of the symbol fly out, each the way it points. Four become the corners, one becomes the button. The words come into focus while the parts settle | A touch ends the movement and also reaches the button. Who was connected before goes to the notes instead |
| 2 → 3 | The camera picture opens inside the corners and grows to the whole screen | The camera is off: the reason and **Open Settings** take the place of the words and the button, and pasting an invitation stays possible. **Other ways to connect** opens a low sheet with [two ways](../onboarding.md#when-someone-else-has-to-help): ask for an invitation, or paste one |
| 3 → 4 | The corners close in on the code and take its tilt. The card stays, and only its words change | It is a code of something else: the card says so and which code is meant. The camera goes on |
| 4 → 5 | The words on the card leave first. Then six columns of the code go down, one after another, and become the digits | The search takes longer: a second line says what to do, `Keep the app open.` It ends without an answer: the first page is back, with [the reason and one button](../onboarding.md#when-a-step-fails) in the usual places |
| 5 → 6 | The corners close around the number, and its digits blur and get sharp one after another. Then the number rises to the middle and turns into the news, from the first letter to the last. The camera picture sinks into the plain ground | The number leaves the picture: the reading starts again when it is back. It is not read within several seconds, there is no camera, or a screen reader is on: the sheet asks `Does the computer show the same number?`, with **Different number** and **Same number** |
| 6 → 7 | The news moves up a little, so that it and the lines below have the middle together | Someone chooses **Do not connect**, the time is over or the connection breaks: each has words of its own and leads to a new invitation, on both devices |
| 7 → 8 | Only the lines below the news change | The answer comes before the words: they still stay until they can be read |
| 8 → 9 | The words go out of focus, and the notes come | |

## Why it works

1. **Each thing is made of the last one.** The symbol becomes the frame, the code becomes the digits, and the digits become the news. A movement between two things [says that they are related](https://homes.cs.washington.edu/~jheer/files/2007-AnimatedTrans-InfoVis.pdf), and here they are. Use [motion with a purpose](https://developer.apple.com/design/human-interface-guidelines/motion).
2. **The graphic does the work, and then it leaves.** The frame says where to aim, that the code was found, and that the number was read. No illustration stands beside the interface, so nobody has to ask [what is a picture and what is a tool](../onboarding.md#keep-it-apart-from-the-working-screen).
3. **The real world is part of the screen.** The camera shows the computer in front of people, and the frame follows the code there.
4. **Two devices, one scene.** The number stands where the code was, so the phone stays where it points.
5. **The device compares, a person allows.** Nobody has to check six digits, and the one question goes to the person who gives access.
6. **One thing changes at a time.** While the columns travel, nothing else asks to be read. Many animations at once [overwhelm people](https://www.nngroup.com/articles/animation-purpose-ux/).
7. **People do it instead of reading about it.** The same holds for all [onboarding](https://developer.apple.com/design/human-interface-guidelines/onboarding): teach through interactivity, and keep it brief.
8. **The rest is quiet.** The ground is plain, and the richness is in movements that people see once.

## How it is built

**The symbol**

- **Draw a part and its goal as one shape with changing numbers:** place, direction, length, width and bend. Then nothing is swapped on the way. Read the goal from the real layout, so that it is right at every text size.
- **Begin after the system has finished** its own [fade from the launch screen](../onboarding.md#start-at-the-icon). The whole takes under a second. The real button lies below from the start.

**The code and the digits**

- **A column travels in one piece.** Its squares take their places in the digit only when it arrives.
- **Every square has a place.** The digits have as many squares as the code has dark ones. The columns go to the digits from left to right, so that their paths cross as little as possible.
- **The next column starts before the last one has arrived.** The frame moves on when the first ones have left, so that it does not cut through them.
- **At the end, real text takes over** in the same place.

**The frame over the camera**

- **Keep the picture as bright as it is.** People look for something in it. Only the card and the corners lie on it.
- **The corners must stand out from any picture.** They tell people where to aim, so they need [3:1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html). Take white or black by what lies below them now, and change it while the camera moves. On a middle gray, `mix-blend-mode: difference` leaves almost no contrast, so it is not enough.

**The two devices**

- **Each waits for the message of the other,** not for a time. The computer then shows its digits a moment later, about 0.8 s in the model, when the phone has cleared the place.
- **Make the number easy for a camera:** large, dark on white. In a dark appearance, it keeps a piece of the white ground of the code.
- **Show a success only when there is one.** The camera finds the whole number at once, and the digits then change one after another so that people can see it.
- **Make it easier to stay than to enter.** Once the number is found, a trembling hand or a very short loss does not end the reading. Otherwise the frame flickers.

**The pace**

- **What flies is quick. What is to be read stays.** This scene goes on by itself, so a short line has to stand until people have read it: in the model about a second for the news alone, two for the last lines. Nothing waits where people can press.
- **An answer that takes the place of another button** works only after a short moment, about 0.7 s in the model, for touch, keys and screen readers alike. The second tap of a quick finger was meant for the old button.

For your own times, start with the values of [Motion](../motion.md#specifications).

## Before you use it in a product

- **The request for the camera.** The first page shows the task, so it may keep one quiet way for people without a code. This is a decision of this guide. A page that only prepares for the system's question has [only one button](https://developer.apple.com/design/human-interface-guidelines/privacy), which is not called **Allow**.
- **The words of moment 6.** The model already says `You are connected` while the person at the computer can still refuse. Whether the model keeps these words is still open. In your own product, follow [Controls](../controls.md#feedback): while someone else still has to answer, say only what is done, such as `The numbers match`.
- **The safety of the connection.** This case is only about the design. Have someone who knows security check whether a short number and a camera are enough.
- **Reduced motion.** The first page is simply there, the digits appear in the sheet [without traveling](../motion.md#reduced-motion), and the news fades in as a whole.
- **Voice output.** The movement is [never the only sign](https://developer.apple.com/design/human-interface-guidelines/motion). That the code was found, the digits, the news and the end are also words, and the digits are read one by one.
- **Real devices.** Try it with a trembling hand, a tilted screen, little light, and a phone on its side, where the sheet stands beside the picture.

## Take from it

Questions this case raises for a picture in another first run, again our reading:

- Which part of the task already has a shape, such as a frame, a code, a page or an edge?
- Can that shape be there at the first moment, do a job in each step and leave when its work is over?
- Where does each new thing on the screen come from?
- If the movement were taken away, would [every step still be clear](https://developer.apple.com/design/human-interface-guidelines/motion)?

In a flow with a camera, a code and a second device, take the whole order of moments. In any other, take the idea, not the squares and the corners. There they mean nothing, and [a graphic without a meaning](../onboarding.md#when-there-is-no-graphic) does not belong in a first run.

## Related

- [Onboarding](../onboarding.md): when a first run needs a scene at all, and [two devices](../onboarding.md#when-two-devices-take-part) in general
- [Motion](../motion.md#between-a-picture-and-a-control): how a picture turns into a control
