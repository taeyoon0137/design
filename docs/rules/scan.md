<!-- chapters: cases/scan, onboarding, controls, motion, accessibility, devices -->
# Connect by scanning a code

Plan the phone and computer screens together for QR code pairing. Ask people to act on only one device at a time. On the other device, say who should act and name the exact button. For other tasks use shapes from that task. Get expert security review.

| Moment | Phone and computer |
| --- | --- |
| Already connected | Open the notes. When adding another connection skip the opening animation and offer Close. |
| First connection | Open setup full screen on the phone. Show `Code on your computer`, one reason for camera access and `Turn on camera`. On the computer show `Connect phone`, `Scan this code with your phone.`, the code, intended owner, time left and Send as message. |
| Aiming | Keep the computer code visible. Expand the undimmed camera preview. Overlay only four steady frame corners and a card near the bottom. Say `Hold the code inside the frame.` Offer Other ways to connect below. |
| Code found | Fit corners to the code even at a tilt. Show a spinner on the card, `Looking for the computer` and Stop. Show `Checking the device` on the computer. Hide the computer’s buttons but keep their space. |
| Checking the number | On the phone sheet make the six digits the largest text. Say `Point at the number on the computer`. Use [`muted`](color.md) text to name whose notes will open. Put Stop below. Replace the computer code with the same digits centered, large and dark on white even in dark mode. Say `Point the phone at this number.` |
| The numbers match | Raise `The numbers match` slightly. Below show a spinner and `Waiting for the computer. Press “Yes, connect” there to finish.` Keep Stop. Ask `Connect this device?` once on the computer giving access. Show device type, name and user. Offer Do not connect and Yes, connect. Closing the question neither approves nor refuses. |
| Approval received | On the phone replace just the waiting line with a check and `Allowed on the computer. Opening your notes.` Then open them. On success the computer says You are connected, names the device and says Keep this computer on. |
| A button turns into Yes, connect or Stop | Block taps, keys and screen reader actions for about 0.7 s against double taps. Do the same when either appears alone. |
| Either device advances | Wait for the other device's message. Update the screen people are watching first. Show the computer digits when the phone clears space for them (about 0.8 s later). Even after fast replies allow 1 s to read the match and 2 s for the final lines here. Never delay presses for reading. |

## What moves

- After launch fades, reshape the symbol parts into frame corners and button in under a second. Match each part’s position, direction, length, width and bend to its destination in the actual layout. Sharpen words as parts settle. Let one touch finish the opening and press the button.
- Switch corners between black and white for 3:1 against moving video. Difference blending fails on gray.
- Clear card text first. Move whole QR code columns from left to right on a plain background. Start each before the previous column lands. Frame the number as the first columns clear. Place every dark square into a digit on arrival. Replace the assembled digits with real text in place.
- Have the phone compare the digits. Blur and sharpen digits in sequence. Turn digits into the result with `refocus.letters(element, text)`. Remove the frame.
- Always announce finding the code, each digit, the match and the outcome. With reduced motion show page and digits at once and fade the whole result.

## If it stalls

| What | Rule |
| --- | --- |
| Camera access off | Explain why the camera is unavailable where the camera request was. Offer Open Settings and allow pasting an invitation. |
| No QR code at hand | Keep **Other ways to connect** quiet and within reach on the task page. Open a short sheet to request or paste an invitation. A permission preface alone has only Continue. |
| Wrong QR code | On the card say which code to aim at. Keep scanning. |
| Slow search | Add `Keep the app open.` If unanswered return to page one, explain and offer retry. |
| Number leaves view | Ignore brief shakes. Otherwise restart reading when the number returns to view. |
| Checking six digits | After several seconds without a reading, or with no camera or a screen reader on, ask if both devices show the same number. Offer Different number and Same number. |
| Refusal, expiry or interruption | Give the cause and offer a new invitation on both screens. If numbers differed, say refusing was right. |

Keep the phone awake. Leave room for Camera Control in both orientations. Test shaking, tilt, low light and landscape with the sheet beside the preview.

[First run](first-run.md) · [Access](access.md) · [Scan](../guide/cases/scan.md#what-both-screens-show)
