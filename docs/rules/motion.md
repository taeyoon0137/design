<!-- chapters: motion, web-files, accessibility -->
# Motion

Answer each press. Write what people miss without each move. Drop a move if people lose nothing without it. Preserve its purpose when fixing it. Test each action ten times. Can people read and act at once? Do people see content first? Show results even without motion.

Try system or [web](web.md) parts, native transitions, then springs. If a part seems still, try it alone. Check for copies, external updates or blocked motion. Keep native behavior. Match motion for like changes.

| What | Rule |
| --- | --- |
| People ask for less motion | Check `prefers-reduced-motion` or `accessibilityReduceMotion`. Keep press color and direct dragging. Show numbers at once. Fade spinners in and out slowly. Otherwise use `fade` or no motion. Drop travel, scale, bounce and blur. |
| A screen opens | Leave content still except on the first page of a web visit. See [transitions](transitions.md). |
| A number changes | Use `.numericText` or `count(total, 41.5, 2)` for cents in the first text node. If the text node is empty, set the first number directly. |
| Short line becomes its result | In reading order use `refocus.letters(line, text)`. |
| Changing words | Reserve room for the longer text. Blur words alone via `refocus(words, change)` or `.blurReplace`. Keep the fill sharp. Swap while unreadable. |
| Another option is chosen | Move the mark with `choose(button)`. |
| Rows change | Move rows together on one spring. After insertion call `room(row, true)`. For [deletion](delete.md) move focus first. Fade with `room(row, false)` as the gap closes. |
| A drag | Follow the hand exactly. On release keep its speed with `spring()` or `.interpolatingSpring`. CSS transitions lose speed. Use `drag(sheet)` and keep Close. |
| A button changes in place or appears by itself | If it pays, approves, stops or deletes, move it or ignore taps, keys and screen reader activation for about 0.7 s. Test Continue becoming Pay. Continue alone never waits. |
| A second press during a request | Prevent duplicates with `busy(button, work)`. Check uncertain results before retrying. See [buttons](buttons.md). |
| Mid-motion press | Reverse from the current position and speed. Never queue, restart or block reversal. The faster the motion, the less time the starting speed should influence the curve. Still guard against accidental presses and duplicate requests. |
| Something changes on scroll | Follow the scroll only if intermediate states make sense. For two states play `enter` or `fade` when crossing the boundary. Restore without replay on Back. |
| Motion starts by itself beside other content | Let people pause motion lasting over 5 s except for essential progress while nobody can interact. |

**Custom presses.** Use a `Button` with a shared `ButtonStyle` or a web `button` with guide controls and `moves.js`. With tokens alone implement press feedback yourself.

- Only the pressed control responds, even when selected. Disabled controls stay still. Change color instantly and more than on hover. Hold the change for the entire press and at least 0.1 s.
- In rows change only the fill. Elsewhere dim within the shape or lighten dark fills. Give bare words and symbols a fill or, without room, lower opacity visibly. Keep words legible. Outside rows shrink fill and contents together to `1 - 0.4 / √(longer side in pt or CSS px)`. Keep neighbors still.
- Act immediately on release. Fade the color back except on pointer rows, where it returns instantly. Sliding off or scrolling cancels. Sliding back restores the pressed look.

**Custom timing.** For [curves](../guide/motion.md#acceleration) multiply finite slope by influence to get vertical offset. Springs use response and damping. Start damping at 1. Try 0.8 only after a gesture with momentum. Test the longest path. Use steady speed only without a destination. Never overshoot color.

| Change | Use |
| --- | --- |
| A press or release outside a row | Scale with `press` ({{motion.press.response}}, {{motion.press.damping}}). |
| Something moves or resizes after a press | Use `move` ({{motion.move.response}}, {{motion.move.damping}}). |
| A new object | Use `enter` ({{motion.enter.response}}, {{motion.enter.damping}}) and fade it in. |
| Color, opacity, blur or disappearance in place | Use `fade` ({{motion.fade}}). |
| Travel from rest to rest | Use `travel` ({{motion.travel}}). |
| A final exit offscreen from rest | Use `leave` ({{motion.leave}}). |

Film 0.5 s holds, quick taps in scrolling lists and reversals in both themes. Check response in 100 ms. Use `node film.mjs out.mov` or sample every 16 ms via ffmpeg. [Diagnose bad frames](../guide/motion.md#watch-it-move). Replay at normal speed. Report times, curves and film.

Show progress and an exit for sensors and [scans](scan.md). Tolerate sway and brief signal loss. For longer loss retract success and restart. [Haptics](phone.md).
