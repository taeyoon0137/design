# Motion

Motion shows that a press arrived, what it changed and where things went.

It [conveys status, gives feedback and instructs](https://developer.apple.com/design/human-interface-guidelines/motion). It matters because people [can miss a change that happens at once](https://www.nngroup.com/articles/animation-purpose-ux/), above all one away from the place where they look. Done wrong, it is worse than none: a movement that makes no sense [leaves people disoriented](https://developer.apple.com/design/human-interface-guidelines/motion), and one they have to wait for holds them up.

Small interactions matter very much here. That is a decision of this guide.

The names in `code` are values from the [table](#specifications) or functions of `moves.js`, one of the web files.

## Best practices

**Use the movement of the system first.** If the system already has a movement or a transition for a change, use it and build none beside it. [Let the system move it](#let-the-system-move-it) says why and what to do when it is missing. The values and tables of this chapter are for parts that you build yourself.

**Give every movement a purpose.** [Never add motion for its own sake](https://developer.apple.com/design/human-interface-guidelines/motion). It may answer a press, show a change of state, show where something is, or hint at a gesture. These are [the uses](https://www.nngroup.com/articles/animation-purpose-ux/) that help people. If it does none of them, leave it out. [Decide whether to move it](#decide-whether-to-move-it) helps you judge.

**Answer within 100 ms.** Up to about 0.1 second, a reaction [feels immediate](https://www.nngroup.com/articles/response-times-3-important-limits/). In an experiment, buttons that lit up after 150 ms [were rated worse](https://eprints.gla.ac.uk/104653) than after 100 ms. It used small lights, not app screens. Give every custom button [a pressed state](https://developer.apple.com/design/human-interface-guidelines/buttons), because without one it can feel as if it did not respond. [Every tap and press](https://developer.apple.com/videos/play/wwdc2018/803/) gets an instant response. [Answer the press](#answer-the-press) says how.

**Move what stays the same. Replace what does not.** When something that is already on the screen gets a new place, [animate it there](https://developer.apple.com/design/human-interface-guidelines/live-activities) instead of removing it and showing it again. People [followed marks in a chart more easily](https://homes.cs.washington.edu/~jheer/files/2007-AnimatedTrans-InfoVis.pdf) when they moved for 1.25 s than when they jumped. Shorter movements on app screens were not tested. Where the content is different, the web files replace the old through a [blur](#several-movements-at-once).

**Keep one story of where things are.** What comes from one side [leaves by the same side](https://developer.apple.com/videos/play/wwdc2018/803/). What a button opens can grow out of that button, which [shows how the two are connected](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md). If people pull a view down from the top, they [do not expect to push it away sideways](https://developer.apple.com/design/human-interface-guidelines/motion). The way out is [usually shorter](https://www.nngroup.com/articles/animation-duration/) than the way in.

**Make frequent things smaller.** For what people do often, [generally avoid extra motion](https://developer.apple.com/design/human-interface-guidelines/motion). The more often people see an animation, [the shorter and the more subtle](https://www.nngroup.com/articles/animation-duration/) it should be.

**Do not make people wait for it.** As much as possible, let people act [before an animation is over](https://developer.apple.com/design/human-interface-guidelines/motion). A new press [turns the movement around](https://developer.apple.com/videos/play/wwdc2018/803/) from where it is.

**Protect an answer that appears under a finger.** If yes, pay or delete takes the place of another button or appears by itself, a press meant for what was there before could trigger it. Put it somewhere else. If you cannot, let it take a press only when a double tap would be over, after about 0.7 s, for touch, keys and screen readers alike. A button that only goes on never waits. This is a decision of this guide.

**Never let motion be the only sign.** Not everyone can see it or wants it, so [say the important things in another way too](https://developer.apple.com/design/human-interface-guidelines/motion). Some changes can also be [felt](#let-people-feel-it).

**Give the same meaning the same movement.** One kind of change [moves alike everywhere](https://carbondesignsystem.com/elements/motion/choreography/), so people have to learn it only once.

## Decide whether to move it

Begin with no movement, and add one only where something is missing. Look at the finished screen without it, then answer these questions. Keep the movement only if every answer is yes. This order is a decision of this guide.

1. **Do people miss something without it?** Say in one sentence what: that the press arrived, what changed, where it went or what they can do. "It looks smoother" and "the browser can do it" are no reasons. [Excessive motion distracts](https://developer.apple.com/design/human-interface-guidelines/motion).
2. **Do they need it at this moment?** Someone who opens a page wants to read it. If its title already says where they are, a title that flies there from the list tells them nothing new.
3. **Is it still good the hundredth time?** Go through ten pages in a row, or do the same thing ten times. In apps, [avoid extra motion](https://developer.apple.com/design/human-interface-guidelines/motion) for what happens often. If you notice the movement before the content, it is too much.
4. **Can people read and press at once?** Never let something that comes late push away what is already there, and never make people wait for a scene. A text that moves suddenly [makes people lose their place or press the wrong thing](https://web.dev/articles/cls).
5. **Is there always something to see?** Leave a trace of the old content, too blurred to read, until the new one lies over it. If the old one fades out completely first, the empty ground between them flashes.

A no does not mean that the change has to be abrupt. First make it quieter: move nothing, and [replace what differs through a blur](#several-movements-at-once) in its place. Leave the movement out altogether only if nothing is missing then either.

**Before you take a movement out, write down what it was for.** A complaint is about one fault, such as a heading that comes too late. The movement may still have a job, such as the first impression. Remove the fault and keep the job. Then look at each moment by itself: the first visit, loading anew, one page to the next, and the way back. A cure for one of them can spoil another.

Ask the same about movements that are already there, all of them together, because each one may be fine alone and the screen still restless.

**Between the pages of a website, change only the text.** The old text goes out of focus, and the new one comes into focus over it, title and all, as [between a row and its detail beside the list](#choose-the-transition). A list beside it stands still, and no title or name travels. Two texts meet [only while neither can be read](#let-a-text-come-into-focus). In the browser, [a view transition between two pages](https://developer.chrome.com/docs/web-platform/view-transitions/cross-document) does this. Let the old page blur without fading, so that no empty ground shows, and give the list a name of its own. This is a decision of this guide.

**Let the first screen arrive.** It is the first impression, and people see it once, not a hundred times. A page that is suddenly there wastes it. So everything has its place from the start and gets sharp there. The title leads, [in the order of reading](#let-a-text-come-into-focus). Then one group after the other follows, each together with its heading, and each begins while the one before is still coming. If all the rest comes at once, it is suddenly there again, only softer. Nothing travels, nothing pushes, and all of it is over in about a second. People can press at any time. This is a decision of this guide.

## Let the system move it

Switching tabs, opening a screen, raising a sheet, opening a menu, turning a switch: the system has a movement for each of these. A copy can look the same in a recording and still be worse, for four reasons.

- **People already know it.** The system's components make an app [familiar and consistent](https://developer.apple.com/design/human-interface-guidelines/motion) with the others on the device. People do not have to learn what a movement means a second time. In a copy, a small difference is enough to make a known thing feel strange.
- **It handles what a recording does not show.** People can [catch it, slow it down and turn it around](https://developer.apple.com/documentation/uikit/enhancing-your-app-with-fluid-transitions). It adjusts to [accessibility settings and to how people point](https://developer.apple.com/design/human-interface-guidelines/motion). A copy has only the cases that its author thought of.
- **It stays current.** Standard components [take on the look of a new system](https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass) when you build with its tools. A copy stays as it was, beside bars and sheets that have changed.
- **It belongs to the whole change.** The system moves the bar, the content and the focus as one. A movement of your own on a part of it runs beside the others, with another time and another spring.

**See it in the tab bar of iOS.** In an empty app on iOS 27, the mark lifts off the bar as soon as a finger rests on it. It follows the finger, enlarges the symbol it passes and settles where the finger lets go. A copy made from watching a quick tap would only move a gray shape, and only after the finger has let go. It would lose what answers the finger. So study a component with a slow press and a drag, not only with a tap.

<!-- figure: system-tab-bar | Avoid: a copy of the tab bar with a gray shape and a fade; Prefer: the tab bar of iOS in the same moments, pressed, dragged between two tabs and let go | the system's bar follows the finger, the copy only plays -->

So go through these in order, and stop at the first that does the job:

1. **The standard component, as it is.** A tab bar, a navigation stack, a sheet, a menu or a switch brings its movement along. Add nothing to it. There is one exception: the system swaps the screens above a tab bar without a movement, so they get [the same change in every app](#from-one-tab-to-another).
2. **A transition that the system offers.** You say what belongs together, and the system moves it. Examples are the [zoom](#on-each-platform) from a picture to its screen, `.blurReplace`, `.numericText` and, in a browser, [view transitions](https://developer.chrome.com/docs/web-platform/view-transitions/same-document).
3. **The standard spring, on a part of your own.** In SwiftUI, that is [the default](https://developer.apple.com/videos/play/wwdc2023/10158/).
4. **A movement of your own.** Only for a part that is yours and a change that none of the others can show, such as [the scene of a first run](onboarding.md#compose-the-scene). You then also owe what the system would have done: turning around midway, reduced motion, every way to point, and the way back.

**A part is your own only if the system has no component for it.** That your code draws it by hand today does not make it yours. If screens are switched by hand above a tab bar of the system, the tab bar is only half used. Put the screens into the component first, so that it switches them itself and keeps what people left in each. Then add [the change between them](#from-one-tab-to-another). The same goes for a list that is hidden and shown instead of pushed, or a panel that is slid up instead of presented as a sheet.

On the web, the browser brings few movements for controls. There, the web files take the place of the first step: use their parts and functions before you write a movement.

**If a movement of the system is missing, find out what stops it.** Do not build a replacement. Put the same standard component into an empty screen and use it there. That shows what it does by itself. If it moves there and not in your app, something in your app is in the way. Often it is one of these:

- A part drawn by hand stands in the place of the standard one. Use the standard one.
- The content is swapped outside of the component that should change it, or is created anew each time. Move it into the component.
- Animations are turned off around it, or a movement of your own covers it. Take that away.

There can be more than one cause, so go through all three. Afterwards the code has less in it than before, and no time or curve that was not there. If it has more, you have built a replacement. If it does not move in the empty screen either, first check whether the device asks for less motion. If it does not, the system has decided that this change needs no movement. Leave it.

The reasons and the order are a decision of this guide. The links show what each builds on.

## Answer the press

Everything that people can press gives way under the finger, stays down as long as the finger is on it, and comes back up when the finger leaves. This holds for buttons, and just as much for rows, cards, pictures, symbols and words with an action.

### What a press imitates

A real key moves when you push it. You feel and see that it went down, and you know that it is down until you let go. Glass does none of this. The screen has to show what the finger cannot feel. People bring [their knowledge of the real world](https://developer.apple.com/design/human-interface-guidelines/design-principles) to every screen, and movements can build [on that shared intuition](https://developer.apple.com/videos/play/wwdc2018/803/). So do not think of an effect that plays after a tap. Think of a surface that is pushed, and ask what it would do:

| In the hand | On the screen | What breaks if you leave it out |
| --- | --- | --- |
| It gives way as soon as it is pushed | The answer is there [when the finger lands](https://developer.apple.com/videos/play/wwdc2018/803/), not when the tap is over | People [wonder whether it took their input](https://developer.apple.com/design/human-interface-guidelines/buttons) and press again |
| It goes away from you | It gets a little smaller, toward its center, and darker, because less light falls on it. Its shadow gets smaller. On a dark surface there is no darker left, so it gets lighter | A change without a direction, such as a flash, says that something happened, but not that it went down |
| It stays down while you hold it | It keeps exactly this look, for as long as the finger stays. Nothing runs back and nothing repeats | A press that plays down and up by itself says that you have let go, while your finger is still there |
| It comes back by its own spring | On release it returns in its own time, a little slower than it went in | If it is simply back, a quick tap shows nothing |
| A key acts when it is pushed far enough, and you can feel when | It [acts on release](https://developer.apple.com/videos/play/wwdc2018/803/), so there is time to change your mind | A slip of the finger cannot be taken back |
| It comes up if your finger slips off | It comes up and does not act. It [goes down again](https://developer.apple.com/videos/play/wwdc2018/803/) if the finger returns | People do not know whether letting go will act |
| Pushed again on its way up, it goes down from there | A new press starts from where it is | It jumps to its place first, and quick presses are lost |
| Only the key moves | Its neighbors stay where they are, and its words move with it | The layout shakes under the finger |

**So a press is a state, not an event.** It is down or it is up, and the finger decides which. Tie the look to whether it is pressed now, never to the tap that follows. An animation that starts with the action always comes too late and cannot be held.

**Keep it small.** A key moves a little, and it is enough to know that it moved. A press happens all the time, so it [must not ask for attention](https://developer.apple.com/design/human-interface-guidelines/motion).

**Give it to everything, from one shared style.** If one button gives way and the next does not, the silent one seems broken or switched off.

### How far it goes in

**The size decides, not the kind of control.** One percentage for everything looks wrong at both ends. A small symbol would hardly move, and a button as wide as the screen would lurch at its edges. One distance for everything is wrong, too: the same 3 px is a lot for a symbol and nothing for a card. What looks alike lies between the two. The edge of a larger thing moves further, but less far for its size.

So let the way of each edge grow with the square root of the longer side:

`scale = 1 - 0.4 / √(longer side in pt or CSS px)`

| Longer side | Shrinks to | Each edge moves |
| --- | --- | --- |
| 28, a small symbol | 92.4% | 1.1 |
| 44, a button | 94% | 1.3 |
| 170, a card in two columns | 96.9% | 2.6 |
| 360, a button as wide as a phone | 97.9% | 3.8 |
| 1000, a wide card on a desktop | 98.7% | 6.3 |

Read the size while the control is on the screen, so that longer words, enlarged text and a wider window need no value of their own. The table shows results of the rule. Do not copy them.

### Choose the sign

The surface can show it in three ways: its size, a dimmer and its opacity. Choose by what the control is made of, because each needs something to work on.

| The control | Its answer | Why |
| --- | --- | --- |
| Has a fill, a color or a picture | It shrinks, and a dimmer lies over all of it, cut to its shape | The dimmer works on every color. A dark one on a light surface, a light one on a dark surface |
| Is only a symbol or a word | A fill appears behind it, and both shrink. Without room for a fill, it loses opacity | There is no surface that could go down |
| Is a row in a list | Its fill changes and may draw in a little, as in the web files. The words stay where they are | It is a part of a larger surface, which does not move |
| Is dragged, such as a slider or a sheet | It follows the finger | That is already the answer |

- **Never rely on opacity where the ground looks like the control.** A light button on white lets white through and stays the same. In a test app on iOS 27, SwiftUI's `.plain` style changed a light gray button by 4 of 255 steps, which nobody sees. On a dark button the same style was clear.
- **Ask for the color the control has now.** A button that is black in the light appearance is often white in the dark one. Its dimmer has to turn around with it. A light dimmer on a button that has become white is not there at all.
- **Let the color say it, and the size support it.** People who asked for [less motion](#reduced-motion) get only the color.
- **Keep it apart from the other states.** Pressed is stronger than hover and ends with the finger. Chosen stays. The words [stay readable](color.md#contrast).
- **What is off does not give way.** What is chosen still does, because people can press it.
- **In a card with a button inside, only the one under the finger answers.** The other did not get the press.
- **A tap that people feel does not replace it.** An ordinary press [needs none of its own](#let-people-feel-it).

<!-- figure: press-signs | a gray button, the main button, a picture card, a symbol and a row, each at rest, held and coming back; below it a gray button with only opacity, whose surface looks the same all three times | each control goes down in the way it is made -->

### Keep a quick tap visible

The color goes down at once, without a fade. A fade would use up the time in which it has to be seen. The size follows with the spring `press`, and on release both come back.

A list that scrolls [waits before it passes a touch on](https://developer.apple.com/documentation/uikit/uiscrollview/delayscontenttouches), to learn whether people want to scroll. A quick tap is then over in the moment it arrives. In the test app, its answer was gone after 0.05 s, and almost nothing of it was seen. So a surface that went down stays down for at least about 0.1 s. The action does not wait for it. When people begin to scroll, the surface comes up and nothing acts. In the test app, the style below did all of this: it stayed down for two seconds without a change, came up when the finger slid off, and went down again when it returned.

### Where to get it

1. **A control of the system.** It has [its states built in](https://developer.apple.com/design/human-interface-guidelines/buttons#Style). Add nothing.
2. **One shared style for everything you draw.** In SwiftUI, that is a [`ButtonStyle`](https://developer.apple.com/documentation/swiftui/buttonstyle), which knows [whether it is pressed now](https://developer.apple.com/documentation/swiftui/buttonstyleconfiguration/ispressed). On the web, it is `:active` in the web files, and `moves.js` finds the scale.
3. **Never a bare tap handler.** `onTapGesture` or a click on a `div` knows only that a tap is over. It cannot show that something is down. Make it a button and give it the style. Then it also has a name, a role and its keys.

```swift
struct PressStyle: ButtonStyle {
    var shape = AnyShape(.rect(cornerRadius: 14))   // the shape of the control, here with the corner sm
    var onDark = false                              // the control itself is dark now: the main button in light, the others in dark
    var row = false                                 // a row changes only its fill, so its words stay as they are

    func makeBody(configuration: Configuration) -> some View {
        Pressed(configuration: configuration, style: self)
    }

    struct Pressed: View {
        let configuration: Configuration, style: PressStyle
        @Environment(\.accessibilityReduceMotion) private var reduceMotion
        @State private var down = false
        @State private var since = Date.distantPast

        var body: some View {
            let shrinks = down && !reduceMotion && !style.row
            configuration.label
                .background { if style.row { dimmer } }
                .overlay { if !style.row { dimmer } }
                .visualEffect { content, geometry in
                    let side = max(geometry.size.width, geometry.size.height, 16)
                    return content.scaleEffect(shrinks ? 1 - 0.4 / side.squareRoot() : 1)
                }
                .animation(.spring(response: 0.22, dampingFraction: 0.7), value: down)   // press
                .contentShape(style.shape)
                .task(id: configuration.isPressed) {
                    if configuration.isPressed {
                        since = .now
                        down = true
                    } else if down {
                        try? await Task.sleep(for: .seconds(max(0, 0.1 + since.timeIntervalSinceNow)))
                        if !Task.isCancelled { down = false }
                    }
                }
        }

        private var dimmer: some View {
            style.shape.fill(style.onDark ? .white : .black)
                .opacity(down ? (style.onDark ? 0.2 : 0.1) : 0)
                .animation(down ? nil : .easeOut(duration: 0.15), value: down)   // fade
                .allowsHitTesting(false)
        }
    }
}
```

Find the strength of the dimmer by looking. Take a picture at rest and one while you hold, in light and in dark, and put them side by side. If you have to search for the difference, it is too weak. If the words are harder to read, it is too strong.

The rule for the scale, the 0.1 s and the choice of signs are decisions of this guide.

## Watch it move

**A still picture cannot show a movement.** It shows where something began or where it ended. Both can be right while everything between them is broken: a jump, an empty screen, two movements one after the other, a thing that flickers. So never judge a transition or a press by pictures of the screens before and after it. The steps and the table are a decision of this guide.

1. **Record it.** An iOS simulator records with `xcrun simctl io booted recordVideo --codec h264 out.mov`. Do each thing in it: hold for half a second, tap quickly, slide away, go forward and back, and go back while it still moves.
2. **Lay the frames side by side.** `node film.mjs out.mov` finds each change in the recording. It needs `ffmpeg`. It writes a strip of its frames, cut to the place that changed, and lists how far the change was at each moment. Without the tool, take a frame every 16 ms with `ffmpeg`.
3. **Read the numbers.** They find what eyes miss at full speed. The tool points out a jump, an empty moment, a stop midway and a step back.
4. **Look at every strip.** Cover the first and the last frame. Can you still tell what is going where? Does one thing move, or does one vanish while another appears? Does the movement end where the still screen has it?
5. **Play it at full speed.** Only then can you say whether it feels like an answer.

| In the strip | What it means | What to do |
| --- | --- | --- |
| Nothing between the first and the last state | It jumps. Right for the color of a press, wrong for what travels | Find [what stops the movement](#let-the-system-move-it) |
| A frame in which both states are gone | The old one left before the new one came | Let them overlap, or move what stays |
| The same frame several times, then it goes on | Two movements run one after the other | Give them [one start, or begin the second one earlier](#several-movements-at-once), unless it is [a pause for reading](#pace-a-scene-that-plays-once) |
| Two copies of one thing | It was faded out and in instead of moved | [Move what stays the same](#best-practices) |
| During a hold, the pressed look fades | The look hangs on a time and not on the finger | Tie it to [whether it is pressed now](#answer-the-press) |
| It passes its place and comes back, or shakes | Too little damping, or two owners of one value | Look at [the bounce](#bounce) and at who else sets the value |

Report a movement with its strip or its recording, never with a picture of the end. On the web, hold a press with the mouse button down: a touch that a script sends may not show the pressed look. You can also pause `document.getAnimations()` and set `currentTime` to look at single moments.

<!-- figure: film-strip | strips of the same change of two screens: one slides, one cuts, one goes through an empty screen; the first and last frames of all three are the same | the ends are alike, only the frames between them show what is wrong -->

## Spring or curve

This section is for parts that you build yourself. The choice decides whether a thing feels attached to the hand or played back.

- **A curve is a fixed plan.** Its time and path are set before it starts. It [cannot take over a speed](https://developer.apple.com/videos/play/wwdc2023/10158/), so a thing that already moves gets a jolt.
- **A spring is a pull toward a goal.** Its *response* says how quickly it pulls, its *damping* how little it swings past. It goes on [from the place and the speed](https://developer.apple.com/videos/play/wwdc2023/10158/) a thing has, so the goal can change on the way.

So [place, size and shape](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md) take a spring where a hand can catch or turn them. What plays from rest to rest [takes a curve](#acceleration) that is just as soft at both ends. Color and opacity take a movement that [never passes its goal](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md). In SwiftUI, a spring is [the default](https://developer.apple.com/videos/play/wwdc2023/10158/), after a plain press too.

Take the first row that fits. One thing can need two rows, one for its place and one for its color.

| What happens | Use | From |
| --- | --- | --- |
| The system or a shared component already moves it, or can | [Its own movement](#let-the-system-move-it), and nothing on top. Stop here | [Motion](https://developer.apple.com/design/human-interface-guidelines/motion) |
| A finger or pointer drags it | No animation. It moves [one to one](https://developer.apple.com/videos/play/wwdc2018/803/) with the finger | Designing Fluid Interfaces |
| A hand lets it go or throws it | A spring that starts with the speed of the hand | [Animate with springs](https://developer.apple.com/videos/play/wwdc2023/10158/) |
| Different content takes its place | A blur in between: `refocus()`, in SwiftUI [`.blurReplace`](https://developer.apple.com/documentation/swiftui/blurreplacetransition) | The web files |
| People open a short text to read it | It [comes into focus](#let-a-text-come-into-focus) in the order of reading: `giveWay()` or `read()` | [Custom visual effects](https://developer.apple.com/videos/play/wwdc2024/10151/) |
| A short line turns into its own result, such as a checked number into good news | It [changes in the order of reading](#let-a-text-come-into-focus) | This guide |
| A number changes | It counts on: `count()`, in SwiftUI [`.numericText`](https://developer.apple.com/documentation/swiftui/contenttransition/numerictext(value:)) | [Live Activities](https://developer.apple.com/design/human-interface-guidelines/live-activities) |
| It shows that work goes on | Constant speed, [as for a spinner](https://developer.apple.com/videos/play/wwdc2023/10158/) | Animate with springs |
| It is pressed or let go | `press` for its size. Its color [changes at once](#keep-a-quick-tap-visible) when it goes down and takes `fade` when it comes back. A row under a pointer [has no fade](desktop.md#the-pointer) | The web files |
| Only its color, opacity or blur changes, or it disappears where it is | `fade` | [Material](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md) |
| It leaves the screen for good | `leave` | [Carbon](https://carbondesignsystem.com/elements/motion/overview/) |
| It answers a press by changing its place or size, such as a knob or rows that make room | `move` | The web files |
| It goes from one place of the screen to another, such as a name that becomes a title | [`travel`](#acceleration), from rest to rest | This guide |
| It was not there before | `enter` for place and size, `fade` for opacity | The web files |

These cases are easy to get wrong. The sheet, the menu and the switch are ones you built, such as on the web. Those of the system move by themselves:

| Situation | Decision | Why |
| --- | --- | --- |
| A sheet is closed with its button. Another time it is thrown down | `leave`. Then a spring | Only the hand gives it a speed, and [a curve would drop it](https://developer.apple.com/videos/play/wwdc2023/10158/) |
| A menu closes | `fade`, not `leave` | It passes no edge. What comes and goes inside the screen, such as a menu, [fades](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md) |
| A setting is turned on | `move` for the knob, `fade` for the track | [One movement for the shape and another for the color](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md), because color should not swing past |
| A price changes with the chosen size | It counts on | It is still the price, and [the count shows that it changed](https://developer.apple.com/design/human-interface-guidelines/live-activities) |

<!-- figure: curve-and-spring | left a sheet on a curve that is caught and thrown midway, right the same on a spring, both drawn as place over time | the curve has a kink where the hand lets go, the spring goes on in the direction of the hand -->

### Acceleration

In nature nothing is fast at once, and nothing stops at once. A ball that is pushed gathers speed, then rolls more and more slowly until it rests. What keeps one speed, or is at its fastest in the first moment, looks pushed by a machine. So let the speed change as it does for a thing with weight. This section is a decision of this guide, except where it links to a source.

**Read the speed from the slope.** A curve shows time from left to right and the way from bottom to top. Where it is steep, the thing is fast. Where it is flat, it is slow or stands still. What goes from rest to rest has a curve that is flat at both ends.

**Set speed and influence, not control points.** Four numbers of a Bézier curve do not tell how it feels. These two do, once for the start and once for the end:

- **Speed** is how fast the thing is there. At rest it is 0.
- **Influence** is how much of the time that speed keeps its effect. With a speed of 0, more influence makes a longer, softer start or stop. Begin with 60%.

The first control point is (influence, speed) of the start. The second is (1 − influence, 1 − speed) of the end.

| What people see | Start: speed, influence | End: speed, influence | Curve |
| --- | --- | --- | --- |
| It goes from one place of the screen to another | 0, 60% | 0, 60% | `cubic-bezier(.6, 0, .4, 1)`, which is `travel` |
| It comes in from outside and stops | 60%, 0 | 0, 60% | `cubic-bezier(0, .6, .4, 1)`. In the web files, `enter` does it with a spring, because a hand can catch a sheet |
| It starts here and goes out | 0, 60% | 60%, 0 | `cubic-bezier(.6, 0, 1, .4)`, which is `leave` |

- **Leave out what happens outside the screen.** A thing that comes in has gathered its speed where nobody sees it, and a thing that goes out slows down there. If you show that part inside, it hesitates at the edge. What [stays close by and can come back](https://carbondesignsystem.com/elements/motion/overview/) slows down like an arrival.
- **The curve is not the duration.** It says how the speed changes. The time follows from the length of the way and the size of the change, so look at it on the screen: long enough to follow, short enough that nobody waits.
- **Answer the press before the travel.** A start from rest can [feel slow to respond](https://www.nngroup.com/articles/animation-duration/). So the pressed thing [goes down at once](#answer-the-press), and what follows may gather speed. A knob, or rows that make room, are the answer themselves. They take the spring `move`, which is quick from the first moment.
- **Go on with the speed it has.** If people turn it around on its way, its speed is not 0. Begin the new curve with that speed, and give it less influence the higher it is, or the thing swings too far. `follow()` does so. After a throw, use a spring, because a curve [comes to a sudden halt](https://developer.apple.com/videos/play/wwdc2023/10158/).
- **Keep one speed only for what has no goal,** such as [a spinner](https://developer.apple.com/videos/play/wwdc2023/10158/).

The CSS words `ease-in-out` and `ease-in` are other curves, with a shorter start and stop. Write the numbers. In SwiftUI, use [`.timingCurve(0.6, 0, 0.4, 1, duration: 0.45)`](https://developer.apple.com/documentation/swiftui/animation/timingcurve(_:_:_:_:duration:)). Color and opacity do not travel, so `fade` keeps a plain `ease-out`.

[One experiment](https://cs.au.dk/~elm/pdf/timedistort.pdf) points the same way: dots were easiest to follow with a slow start and end.

### Bounce

- **Start without a bounce.** Begin with [a damping of 100%](https://developer.apple.com/videos/play/wwdc2018/803/), and use [no bounce](https://developer.apple.com/videos/play/wwdc2023/10158/) if you are unsure.
- **A bounce belongs to the end of a gesture.** When the gesture had momentum, [go down to about 80%](https://developer.apple.com/videos/play/wwdc2018/803/). A tap has none, so it [does not overshoot](https://developer.apple.com/videos/play/wwdc2018/803/).
- **Be careful above a bounce of 0.4.** It can [feel exaggerated](https://developer.apple.com/videos/play/wwdc2023/10158/) for interface elements.
- **Color and opacity never pass their goal.** Give them [a damping of 1](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md).

In the web files, `press` has a damping of 0.7 and `move` one of 0.88. The bounce stays small: `move` passes its goal by about 0.3% of the way. `press` passes it by about 5% of the way, but that way is so short that it comes to about 0.3% of the size of the control. So never give the damping of `press` to something that travels: on the long way of a sheet, the same 5% is a swing everyone sees. For a spring of your own, start at a damping of 1, go lower only if a gesture gave it speed, and look at the longest way it can travel.

## Design one interaction

These five questions describe one interaction. For the hand-over, name [each element with its time and its curve](https://www.nngroup.com/articles/animation-duration/), and add a recording.

1. **Trigger.** What starts it, and [how often](https://developer.apple.com/design/human-interface-guidelines/motion)?
2. **Answer.** [What changes at once](https://developer.apple.com/design/human-interface-guidelines/buttons)? It [goes down and stays down](#answer-the-press) while the finger is there. Its size decides [how far](#how-far-it-goes-in).
3. **Progress.** What moves to its new state? A wait shows a bar [if the amount is known](https://developer.apple.com/design/human-interface-guidelines/progress-indicators), otherwise a spinner. It keeps moving, because one that stands still looks stuck.
4. **End.** What is there [without the movement](https://developer.apple.com/design/human-interface-guidelines/motion)?
5. **Way back.** What happens on [undo](https://developer.apple.com/design/human-interface-guidelines/undo-and-redo), on failure and on [a second press midway](https://developer.apple.com/videos/play/wwdc2018/803/)?

| Interaction | Answer | Progress | End | Way back |
| --- | --- | --- | --- | --- |
| Choose a size | The size shrinks, its fill appears | The mark travels, the price counts on | The mark, the new price | Another size: the mark turns around from where it is |
| Delete an album | The button shrinks | The album fades while the others close the gap, [as feedback for the deletion](https://developer.apple.com/design/human-interface-guidelines/collections) | An offer to undo | Undo: the gap opens and the album comes back [into sight](https://developer.apple.com/design/human-interface-guidelines/undo-and-redo) in it |
| Save a document | The button shrinks | A spinner in [the button itself](https://developer.apple.com/design/human-interface-guidelines/buttons) | The document is saved | Failure: the reason stands [close to the problem](https://developer.apple.com/design/human-interface-guidelines/writing) |

<!-- figure: deleted-row | left a list in which a row is gone at once, right the same list at 0, 50, 100 and 200 ms and at the end | only the right one shows which row went and that the others are the same -->

### When the device does the work

Some steps succeed without a press, through a camera, a sensor or a connection. Show [what is happening](https://developer.apple.com/design/human-interface-guidelines/feedback) and leave a way out: it is looking, it has it, it is done. The rest is a decision of this guide.

- **Make it easier to stay than to enter.** Once the thing is caught, allow more movement and forgive a very short loss. Otherwise the picture flickers at the limit.
- **Show a success only when there is one.** It may appear more slowly than the device found it, so that the eye can follow. If the thing is lost meanwhile, take the sign back and begin again.
- **Follow a trembling hand with a short spring without a bounce.**
- **Offer the same step by hand,** in the same place, after several seconds without success. Offer it at once where the device cannot do it or a screen reader is on.

### Follow the scroll or play

Something that changes while people scroll can hang on the scroll position, or start at one point and then play by itself. Which one fits is a decision of this guide:

- **Let it follow the scroll if it has a meaning halfway.** The text behind a bar gets paler the further it has gone under it, and that is right at every place where people stop.
- **Let it play if it has only two states.** A title is in the bar or it is not. Tied to the scroll, a quick swipe takes it through its whole change within one frame, and it seems to jump in without any movement. With a slow finger it stops half blurred. So the scroll only decides when, and the title then takes its own time.

For one that plays:

1. **Choose the point by what people see.** The small title comes when the large one has gone behind the middle of the bar, so the same words are never readable twice, and there is hardly a moment without a title.
2. **Come with `enter`, leave with `leave`.** Leaving is quicker, because the large title is already back.
3. **Let it turn around on its way.** People scroll up and down across the point. It goes on from where it is and never starts again.
4. **Do not play what was never away.** If a page opens further down, as after Back, the title is there from the start.

On Apple platforms, the bar of the system does this. In the web files, `moves.js` does it for every `.top` above an `h1`. To check it, swipe as fast as you can from the top, then creep across the point with a slow finger.

### Let people feel it

Choose a haptic by what happened. The system's have [meanings that people know](https://developer.apple.com/design/human-interface-guidelines/playing-haptics), so do not use one for something else.

| What happens | Haptic |
| --- | --- |
| Something [snaps into place](https://developer.apple.com/design/human-interface-guidelines/playing-haptics#Impact) | One rigid impact |
| Something light lands, or a message leaves | One light impact |
| People are asked something | One medium impact. A question is not an error |
| A task [ends](https://developer.apple.com/design/human-interface-guidelines/playing-haptics#Notification) | Success, warning or error, by its outcome |

- **Play it once, at the moment people see the contact,** not on the way there, and [match its strength](https://developer.apple.com/design/human-interface-guidelines/playing-haptics) to the movement.
- **Give an ordinary press none of your own.** What happens often [becomes tiresome](https://developer.apple.com/design/human-interface-guidelines/playing-haptics).
- **Do not disturb [the camera or the microphone](https://developer.apple.com/design/human-interface-guidelines/playing-haptics).** While one of them works, keep it short and light, and test on a real device that it still works.
- **Let people [turn it off](https://developer.apple.com/design/human-interface-guidelines/playing-haptics),** and say the same on the screen.

The kind of impact in each row is a decision of this guide.

## Several movements at once

- **Keep movements from colliding.** Many animations at once [overwhelm people](https://www.nngroup.com/articles/animation-purpose-ux/). For lists in a Live Activity, [move only the item that gets a new place](https://developer.apple.com/design/human-interface-guidelines/live-activities) and fade the others.
- **What moves together starts together.** When rows make room, they go at the same time and with the same spring. In [an experiment](https://inria.hal.science/hal-01054408), a delay from one dot to the next did not help people to follow them and sometimes made it harder, because it hid which ones belonged together. So in the web files, rows that appear do so together, without [a short delay between them](https://carbondesignsystem.com/elements/motion/choreography/).
- **Show what people add, delete or reorder.** Consider [animating the row](https://developer.apple.com/design/human-interface-guidelines/collections). In the web files, a new row opens its own place and comes into focus on the way, and a deleted one closes it.
- **Use two steps only if one would hide the other.** For charts, researchers advise [simple movements](https://homes.cs.washington.edu/~jheer/files/2007-AnimatedTrans-InfoVis.pdf) and splitting a complex change into simple steps.
- **Start the next step when its place is free.** Ask what has to be out of the way first, because things that cover each other are [harder to follow](https://homes.cs.washington.edu/~jheer/files/2007-AnimatedTrans-InfoVis.pdf). Words leave before something flies over them, and new words come into focus when the things around them are nearly in place. If each step waits until the last spring is completely still, the chain stutters, and that moment [is hard to predict](https://developer.apple.com/videos/play/wwdc2023/10158/). If none waits, two things ask to be read at once. That the free place decides is a decision of this guide.
- **Let people pause what keeps moving.** What starts by itself and runs for more than five seconds beside other content [needs a way to pause it](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html). A sign that work goes on is an exception only while people cannot do anything else there.

**Replace through a blur.** When a text or a group changes in place, `refocus()` takes it out of focus and brings the new one into focus. What stays the same moves or counts instead. Blur only the words, not the card or the button that holds them: a ground that fades lets through what lies behind it. [Shape and depth](shape-and-depth.md#blur) has the rule and the other uses.

**Hold the place while the words change.** Keep things [in predictable positions](https://developer.apple.com/design/human-interface-guidelines/design-principles), so that only the meaning changes. The rest is a decision of this guide:

- **Reserve the room.** The old and the new share one place, as large as the longer one needs. A button keeps its width while it works. The reason for a failure stands [near the button or the thing](controls.md#feedback). Only where a whole step failed, as in [a first run](onboarding.md#when-a-step-fails), does it take the place of the title.
- **The wider a thing is, the less it shrinks as it changes:** a lone symbol clearly, a short word a little, a whole line not at all. Its ends would travel.
- **Animate only a change that people could have seen.** What is there when a screen opens simply stands there. Only [the first screen of a visit](#decide-whether-to-move-it) arrives.
- **If a second line joins one that stood alone in the middle,** the first moves up in the same movement, until both together have the middle.

<!-- figure: same-or-different | left the mark of a choice that cross-fades, so that two are visible midway, right the mark that travels, below a title that changes through a blur | what stays the same travels, what is different is replaced -->

### Let a text come into focus

When people open a short text to read it, let its words get sharp one after another, from the first to the last. The effect can also go [line by line and letter by letter](https://developer.apple.com/videos/play/wwdc2024/10151/). Word by word, it is [a common technique](https://motion.dev/docs/text-animation) for text that appears while people scroll. The blur makes the text seem to form out of something that was already there.

- **The order is the order of reading.** It shows where to begin. Nothing travels here, so there is nothing to follow with the eyes, and the experiment above does not speak against the delay.
- **The movement runs ahead of the eye.** The first words are sharp while the last ones are still coming. Adults read an English text silently at [about 240 words a minute](https://gwern.net/doc/psychology/linguistics/2019-brysbaert.pdf), a quarter of a second for each word. The delay from word to word has to be far shorter than that. In a longer text it gets shorter, so that the whole does not take longer.
- **What goes, goes as a whole,** and faster. The new text begins when the old one can no longer be read.
- **The blur fits the size of the letters.** About half of it makes a word unreadable but leaves its place visible. More only makes a cloud.
- **Use it seldom.** It fits an About text, a greeting, the first screen. [What people do often](https://developer.apple.com/design/human-interface-guidelines/motion) should get no added motion, so rows, values, settings and answers to a press do not get it.
- **Everything else keeps its place.** Two such texts at the same time have no first word. On a first screen, the groups below get sharp one after the other while the title is still coming.

**Turn one short line into another only if the second is the result of the first,** as when a number that was checked becomes the news that it was right. The change runs through the line in the order of reading: each part goes out of focus, becomes the new one and gets sharp, while the rest can still be read. Two texts may meet in one place only while both are out of focus. Any other new text, such as a label, [replaces the old one as a whole](#several-movements-at-once), or this sign loses its meaning. In the web files: `refocus.letters(element, text)`. This is a decision of this guide.

On the web, put both contents into `.layers` and call `giveWay(from, to)`, on the way back `giveWay(from, to, true)`. For a text that comes alone, `read(element)`. Many large blurs at once [cost the browser a lot](https://motion.dev/docs/text-animation), so keep it to a few paragraphs. In SwiftUI, a [`TextRenderer`](https://developer.apple.com/documentation/swiftui/textrenderer) draws each part of a text with its own blur. We found no study of words that get sharp one after another, so the order, the times and the size of the blur are a decision of this guide, taken from [the case of an About text](cases/about.md).

### Pace a scene that plays once

Some scenes go on by themselves, such as the moment in which a connection succeeds. **Slow them with pauses, not with slower travel.** What flies to its place stays quick. The time goes between the movements.

- **A pause is as long as the reading.** For steps in a chart, researchers ask for pauses [long enough to follow the change, and no longer](https://homes.cs.washington.edu/~jheer/files/2007-AnimatedTrans-InfoVis.pdf). For a short English line, begin with [a quarter of a second for each word](https://gwern.net/doc/psychology/linguistics/2019-brysbaert.pdf) and add a moment to find the line. That is an average, so many people need more. Read it aloud in each language and let the slowest one decide.
- **An early event waits for the reader.** If the answer of another device comes while people still read, let them finish the line. The work behind it goes on.
- **Nothing people need later stands only in such a pause,** and where people press something to go on, there is none.

The calculation is a decision of this guide.

## From one screen to the next

A transition answers two questions: where did I go, and how do I get back? First decide [where the new screen goes](#what-holds-the-screens). Then look for [what appears on both screens](https://carbondesignsystem.com/elements/motion/choreography/). That continues, and the rest is replaced.

- **Carry one thing across.** What appears on both screens, such as a picture, a card or a title, [makes the change continuous](https://carbondesignsystem.com/elements/motion/choreography/). If the two screens have no strong relation, [fade from one to the other](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md). [Onboarding](onboarding.md#carry-it-from-step-to-step) shows this in a first run.
- **Continue the surface, replace the content.** When a card or a button grows into a screen, [its surface goes on](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md) while the old content fades out and the new content fades in.
- **Keep still what stays.** Keep controls [in predictable places](https://developer.apple.com/design/human-interface-guidelines/design-principles). A header that slides out only to slide in again [looks wrong](https://developer.chrome.com/docs/web-platform/view-transitions/same-document), so [animate the header apart from the rest](https://developer.chrome.com/docs/web-platform/view-transitions/same-document).
- **Never wait for the transition.** Be ready for [the next one at any time](https://developer.apple.com/videos/play/wwdc2024/10145/). Do not hold back a press, or work, until the movement is over.
- **Do heavy work behind a still picture.** Building a large screen or starting a camera can stop every movement for a moment. Let the last line of the old screen stand, build the new screen behind it, and only then let the line go. Add no time for this. A live picture sinks into the color of the page before you switch it off. If a frame comes late in a scene that plays by itself, go on from what people last saw instead of jumping ahead. This is a decision of this guide.

### What holds the screens

The same product can live in a browser tab, in windows and on a phone. [Structure](structure.md) says what each of them holds and what Back does there. For the transition, one thing matters first:

| | The new screen | So |
| --- | --- | --- |
| Web page | [Takes the place](https://html.spec.whatwg.org/multipage/document-sequences.html) of the old one in its tab | It gets an entry in [the history](https://developer.mozilla.org/en-US/docs/Web/API/History_API/Working_with_the_History_API), so that the browser's Back leads to what people [saw as the page before](https://baymard.com/blog/back-button-expectations). A layer that looks like a page [has to close with Back too](https://baymard.com/blog/back-button-expectations) |
| Desktop app | Stands beside the others, in [a part of the window or a window of its own](https://developer.apple.com/design/human-interface-guidelines/windows) | Change the part that depends on the choice. The list stays, and [the selected row stays marked](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables). If a window already shows the thing, [bring it to the front](https://developer.apple.com/documentation/swiftui/openwindowaction) |
| Phone app | Lies [on top of a stack](https://developer.apple.com/documentation/swiftui/navigationstack) | One step down adds one screen, one step back takes it away. A sheet is no level of the stack. It is for [one short task](https://developer.apple.com/design/human-interface-guidelines/sheets) and has its own way out |

### Choose the transition

The table says what people should see. Who moves it is decided first: where the system has the component, [it does all of it](#let-the-system-move-it), and the names in `code` do not apply. They are for the web and for parts that the system has no component for.

| From → to | What continues | What changes | From |
| --- | --- | --- | --- |
| The app icon → the first screen, on iPhone and iPad | What the launch screen and the first screen [share](onboarding.md#start-at-the-icon), such as the ground and [the symbol](onboarding.md#start-at-the-icon). The system moves the icon | On the first day, the symbol goes to its place, then the words appear. Later, what people left is there from the start | [Launching](https://developer.apple.com/design/human-interface-guidelines/launching) |
| A large picture or card → its detail | The picture, with `move`. On iOS the system's zoom | Text and bars, with `fade` | [Zoom transition](https://developer.apple.com/videos/play/wwdc2024/10145/), [container transform](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md) |
| A row of text → its detail | On a phone the system's push. On the web `follow()`: the name of the row, which becomes the title with `move` | Everything else | [`NavigationStack`](https://developer.apple.com/documentation/swiftui/navigationstack) |
| A row → its detail beside the list | The list. The mark changes at once | The item, with `refocus()` | [Lists and tables](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables) |
| A button → a small surface, such as a panel. A menu of the system opens by itself | The surface, growing from the button with `enter` | The words, with `fade` | [Container transform](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md) |
| A button → a short task of its own | Nothing. A sheet rises from its edge | The content | [Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets) |
| A button → a long task | Nothing. A screen of its own, or on a Mac a window | The content | [Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets) |
| A step → the next step | The frame, the main button, and what connects the steps, with `move` | The question, with `refocus()` | The web files. [Sliding from step to step](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md) is another way |
| The last step → the product | What connects the steps, with `move`, into its place | The step, with `fade` | [Shared elements](https://carbondesignsystem.com/elements/motion/choreography/) |
| A tab → another tab | The bar. Its mark moves as the system moves it, on the web with `choose()` | The screen: [out of focus, a little along the bar and back into focus](#from-one-tab-to-another) | This guide |
| A search button → search | The button, which [grows into the field](https://developer.apple.com/design/human-interface-guidelines/search-fields) | The content below it | Search fields |
| Loading → content | What is already known | The placeholder, [piece by piece as content arrives](https://developer.apple.com/design/human-interface-guidelines/loading) | Loading |
| An action → done | The button, or the thing it changed | Its state, [right there](https://developer.apple.com/design/human-interface-guidelines/feedback) | Feedback |

These cases are easy to get wrong:

| Situation | Decision | Why |
| --- | --- | --- |
| Someone opens a photo, swipes to the next one and closes it | It returns to the place of the photo they see now | The screen [names that photo](https://developer.apple.com/videos/play/wwdc2024/10145/) as its source when it closes |
| People go back after paying | Show that it is done, not the form | [The form would invite a second payment](https://design-system.service.gov.uk/patterns/question-pages/) |
| Work goes on after the press | Let people leave, and finish it in the background | People expect a task they started [to go on without them](https://developer.apple.com/design/human-interface-guidelines/multitasking) |
| The connection fails while there is older content | The older content stays, with a quiet label | [An alert](https://developer.apple.com/design/human-interface-guidelines/alerts) would only interrupt |

<!-- figure: transition-surface | left: a button "Add a date" that opens a panel, midway, as two pictures that overlap, with the button still in sight; right: the same moment with the surface half grown, its new words coming into focus and no second button; shows that the surface continues and the content is replaced -->

<!-- demo: button-to-panel | a button "Add a date" that grows into a small panel and can be turned around at any moment -->

### Between a picture and a control

A graphic can turn into a part of the interface. A [first run](onboarding.md#compose-the-scene) uses this to bring people into the product.

- **They need something in common.** If one thing turns into another that has nothing to do with it, the movement [claims a relation that is not there](https://homes.cs.washington.edu/~jheer/files/2007-AnimatedTrans-InfoVis.pdf). A page can become the small page in a row. The digits that a code contains can form from its squares, as in [Connect by scanning a code](cases/scan.md). If the two are not the same, the web files use `refocus()` in the place of the first.
- **Only one of it is in sight.** While the picture travels, the control in its goal cannot be seen, but it can already be pressed. It shows when the picture arrives. A copy that also stands in the picture behind leaves first. This is a decision of this guide.
- **Take the corner along.** The shape [changes together with the size](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md), in the same movement.
- **It works before the movement is over.** The real control lies below from the start, so people can [press it](https://developer.apple.com/design/human-interface-guidelines/motion) while the picture still flies.
- **A symbol can come apart into the parts of the screen,** if it already has as many simple parts as the screen needs, and only in a scene that plays once. Draw each part and its goal as one shape, such as a bar with a direction, a length, a width and a bend. Then nothing is swapped on the way. Each part leaves in the direction in which it points and flies one curve, because a path that people [can predict](https://homes.cs.washington.edu/~jheer/files/2007-AnimatedTrans-InfoVis.pdf) is easier to follow. Read the goals from the real layout, or they miss with larger text. If the symbol does not fit without force, [move it as a whole](onboarding.md#start-at-the-icon). This is a decision of this guide.
- **Consider moving only the chosen one.** If several pictures were shown, the others can fade where they are. The same [holds for lists](https://developer.apple.com/design/human-interface-guidelines/live-activities) in Live Activities.

### Across two devices

When [two devices take part](onboarding.md#when-two-devices-take-part) in one step, let one hand over and the other receive. This is a decision of this guide.

- **One after the other.** The second device begins as the thing leaves the first, so people know where to look. What arrives stands where the old thing was.
- **By an event, not by the clock.** Each device waits for the message of the other. A short delay after it lets the first movement clear the place.
- **Each screen makes sense alone.** The other one may be late or out of sight.

### The way back

- **It leads to the same place, whatever people use:** [the button, a swipe](https://developer.apple.com/videos/play/wwdc2018/803/) or [Escape](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/).
- **What moved in moves back** [the way it came](https://developer.apple.com/videos/play/wwdc2018/803/). A sheet leaves by its edge, and a picture returns to its place.
- **It turns around from where it is.** On iOS, going back while a zoom still opens [starts there](https://developer.apple.com/videos/play/wwdc2024/10145/). Your own transitions should [do the same](https://developer.apple.com/videos/play/wwdc2018/803/). Do not block the press.
- **It keeps what people left:** the scroll position, the choice and what they typed. This holds even [after a restart](https://developer.apple.com/design/human-interface-guidelines/launching). A step back in a form shows [the answer they gave](https://design-system.service.gov.uk/patterns/question-pages/). If something unsaved would be lost, [ask before the sheet goes](https://developer.apple.com/design/human-interface-guidelines/sheets).
- **Focus goes back too.** When a layer closes, the keyboard focus returns to [the control that opened it](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/).

### From one tab to another

**One tab dissolves into the next: the old screen goes out of focus and fades, the new one comes into focus, and both move a little along the bar.** This is the common change of tabs in every app that follows this guide, and a decision of this guide. Three things are said at once:

- **The blur and the fade say that this is another place,** not the next page of the same one. Areas without a strong relation [fade](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md) instead of sliding past each other.
- **The small shift says on which side it lies.** Things that lie beside each other [move along the axis they share](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md). The new screen comes from the side where its tab stands, and the old one gives way to the other side. If the bar stands at the side of the window, both move up or down. In a language that runs from right to left, the direction turns around with the bar.
- **The short time says that nobody has to wait.** People switch tabs often, and [should not wait](https://developer.apple.com/design/human-interface-guidelines/motion) for it.

| Part | Value | How to judge it |
| --- | --- | --- |
| Time | 0.2 s for the whole change, slowing down at the end | Press three tabs quickly. The last one is there as soon as you look up |
| Shift | About the margin at the side of a phone, 20 points | You notice the side, but nothing seems to slide. If it looks like a page being turned, it is too far |
| Blur | 10 points at its strongest | Halfway, no word of either screen can be read, so two texts never lie on each other |

- **The bar is not part of it.** Only what is above or beside it changes. Both screens stand on the same ground, so the ground does not flicker.
- **The change is over at once, and only the picture follows.** The new screen takes touches from the first moment. A new press starts the next change from what is there now, without a queue.
- **Each tab still [keeps what people left](structure.md#in-a-mobile-app).** The shift moves the picture of a screen, not its layout and not its scroll position.
- **With reduced motion,** the two screens only fade, without blur and shift.
- **It belongs to the tabs of the app.** Inside a tab, opening an item is still the push of the system.

**In SwiftUI,** a `TabView` swaps its screens at once, whatever animation you give it. In our tests on iOS 27, a transition on its controller held back every touch until it was over. So let the `TabView` change by itself, lay a picture of the old screen over the new one in the same moment, without touches and hidden from screen readers, and let that picture go. **On the web,** `refocus.place(page, change, was, now)` does it: give it the area that changes, what to change in it, and the tab that was chosen and the one that is.

### On each platform

**iOS and iPadOS.** Use the system's tab bar, push, sheet, search and zoom, with [the movements they bring](#let-the-system-move-it). Only the screens above the tab bar get [a change of their own](#from-one-tab-to-another). People can catch them and swipe back. For the zoom, give the source `.matchedTransitionSource(id:in:)` and the destination [`.navigationTransition(.zoom(sourceID:in:))`](https://developer.apple.com/documentation/swiftui/navigationtransition/zoom(sourceid:in:)). The zoom suits [large cells](https://developer.apple.com/videos/play/wwdc2024/10145/).

**iPadOS.** Avoid [transitions that fill the screen](https://developer.apple.com/design/human-interface-guidelines/designing-for-ipados) and modal layers as far as you can.

**macOS.** The system's zoom [is not available](https://developer.apple.com/documentation/swiftui/navigationtransition/zoom(sourceid:in:)). A detail beside the list needs no change of screen.

**SwiftUI, inside one screen.** [`matchedGeometryEffect`](https://developer.apple.com/documentation/swiftui/view/matchedgeometryeffect(id:in:properties:anchor:issource:)) connects two views and needs exactly one source. It shares place and size, not how the views are drawn. For content that is replaced, `.blurReplace` is the counterpart of `refocus()`.

**Android.** The back gesture [shows where it leads](https://developer.android.com/guide/navigation/custom-back/predictive-back-gesture) before people let go. Keep this preview in screens of your own.

**visionOS.** When a part changes because people look at it, keep [at least one of its main views unchanged](https://developer.apple.com/design/human-interface-guidelines/eyes), so that they can follow the change.

**Web.** What has a counterpart in the web files uses it: `follow()`, `refocus()`, `refocus.place()`, `room()`, `choose()`, `drag(sheet)`. In a narrow window, `follow()` carries the name of a row to the title of its item and back. The rest of the item moves with its title, so the title never passes over it, and a press on the way turns it around. `refocus.stay()` takes a change back halfway. `room()` opens and closes a row and keeps its speed when it is turned around. All of these are for changes inside one page. Between two pages, [only the text changes](#decide-whether-to-move-it). For a picture that travels, `document.startViewTransition()` is an extra: without it, the screen simply changes. It has [limits](https://www.w3.org/TR/css-view-transitions-1/) that decide where it fits:

- It cannot turn around. A second one skips the first to its end. So it does not suit what people drag or repeat quickly.
- The page stands still while the new screen is prepared. [Load the data](https://developer.chrome.com/docs/web-platform/view-transitions/same-document) before you start it.
- A name belongs to one thing at a time. Give it to the pressed picture, not to all of them.
- It does not stop for reduced motion. [Turn it off yourself](https://developer.chrome.com/docs/web-platform/view-transitions/same-document).
- Some browsers already animate a swipe back. Then [skip your own](https://developer.chrome.com/docs/web-platform/view-transitions/same-document), or people see two.

## Reduced motion

Movement makes some people dizzy or sick. At its strictest level, AAA, WCAG asks that people can [turn off motion that a press starts](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html), unless it is essential. When the system asks for less, reach the same result with `fade` or at once. [What to change](https://developer.apple.com/design/human-interface-guidelines/accessibility):

- Take away zooming, scaling, bounce and travel. Fade instead. In the web files, a press still changes the fill.
- Do not animate into and out of a blur. A text that would [come into focus](#let-a-text-come-into-focus) fades in as a whole.
- What a finger drags still follows it directly. In the web files, it fades or is in its place at once when people let go.
- Numbers show their new value at once, and a spinner becomes a slow fade in and out. The web files do both.

## Platform considerations

**iOS and iPadOS.** People expect to [pull a sheet down](https://developer.apple.com/design/human-interface-guidelines/sheets) and [swipe back](https://developer.apple.com/design/human-interface-guidelines/designing-for-ios). The system's sheets and navigation do this.

**macOS.** Liquid Glass answers a trackpad with [less movement](https://developer.apple.com/design/human-interface-guidelines/motion) than a finger. Do not make people who use shortcuts [wait for an animation](https://developer.apple.com/design/human-interface-guidelines/motion) either.

**visionOS.** Keep movement away from [the edge of what people see](https://developer.apple.com/design/human-interface-guidelines/motion), give them something that stands still, and avoid a slow, lasting swing. If a change of place tells people nothing, fade the object out and in again.

**watchOS.** Changes of layout and appearance [start and end gently](https://developer.apple.com/design/human-interface-guidelines/motion) by themselves. You cannot turn that off.

**SwiftUI.** Use [`.spring(response:dampingFraction:)`](https://developer.apple.com/documentation/swiftui/animation/spring(response:dampingfraction:blendduration:)). A spring that follows another on the same value keeps the speed. After a drag, pass the speed on with [`.interpolatingSpring(_:initialVelocity:)`](https://developer.apple.com/documentation/swiftui/animation/interpolatingspring(_:initialvelocity:)). Check `accessibilityReduceMotion` in your own movements.

**Web.** `transition: translate var(--design-motion-move)` plays a recording of a spring. Interrupted, it keeps the place but loses the speed. So use it for presses, marks and menus. What people drag or throw needs `spring()` from `moves.js`. On a phone, `drag(sheet)` lets people pull a sheet down. The close button stays, because [a gesture is never the only way](https://developer.apple.com/design/human-interface-guidelines/gestures). Safari on the iPhone shows `:active` only while a page listens for touches. `moves.js` does that and finds [the scale of a press](#how-far-it-goes-in), so load it even on a page without a movement of its own. The variables switch with reduced motion. Scripts must check `prefers-reduced-motion`.

## Specifications

{{table motion}}

A response is not a duration. After one response, a spring with a damping of 1 has covered more than 98% of its way, but it settles later.

| Value | Size | On the web |
| --- | --- | --- |
| A pressed control | [From its size](#how-far-it-goes-in) | `moves.js` sets `--sized`. Before that, `--design-scale-press` ({{scale.press}}) or `--design-scale-press-wide` ({{scale.press-wide}}) |
| Blur between two contents | {{blur.change}} | `--design-blur-change` |

These are the values of the web files. Read as the time people perceive, they lie in [the recommended range](https://www.nngroup.com/articles/animation-duration/) of 100 to 500 ms. Larger surfaces can [take longer](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md), but the web files have one value for each kind of change.

## Check

Answer these from [a recording and its frames](#watch-it-move), never from pictures of the screens before and after.

1. Take each movement out. Is [something missing](#decide-whether-to-move-it)? If not, leave it out. If the change is now abrupt, replace what differs through a blur.
2. Open the site as a stranger, in a new tab. Does [the first screen arrive](#decide-whether-to-move-it), in the order of reading, or is it suddenly there, all at once? Is any heading later than what belongs to it?
3. Load the first page anew, then open ten pages in a row, in light and in dark. Does everything stand in its place [from the first picture on](#decide-whether-to-move-it), and does the page change softly, without an empty one in between?
4. Does the system have a movement for this change? If so, is it [the one people see](#let-the-system-move-it), with nothing on top? Compare with the same component in an empty screen.
5. Hold down each thing that can be pressed, then tap it quickly, also inside a list that scrolls. Does [each go down both times](#answer-the-press), [within 100 ms](https://www.nngroup.com/articles/response-times-3-important-limits/), in light and in dark? Does it stay down as long as you hold it, and come up without acting when you slide away?
6. Is the result clear [without the movement](https://developer.apple.com/design/human-interface-guidelines/motion)?
7. Press twice quickly, and close it while it opens. Does it [go on from where it was](https://developer.apple.com/videos/play/wwdc2018/803/) and end in the right state?
8. If it can be dragged: does it [go on at the speed of the hand](https://developer.apple.com/videos/play/wwdc2023/10158/)?
9. With [reduced motion](#reduced-motion), is every result still there, without travel?
10. Does it [leave the way it came](https://developer.apple.com/videos/play/wwdc2018/803/)?
11. Halfway between two screens, does what is on both of them [continue](https://carbondesignsystem.com/elements/motion/choreography/)?
12. Go back while it still moves. Does it [turn around from there](https://developer.apple.com/videos/play/wwdc2024/10145/), to the same place, with scroll position, choice and text intact?
13. Load slowly, then fail. Is there [something to see at once](https://developer.apple.com/design/human-interface-guidelines/loading), and a way on?
14. If a scene goes on by itself, can a slow reader [finish each line](#pace-a-scene-that-plays-once), in every language?

## Related

- [Controls](controls.md): the sign of each state, deletions and undo
- [Shape and depth](shape-and-depth.md): blur behind a sheet or under a bar
- [Accessibility](accessibility.md): the other settings, and what is read aloud
- [Onboarding](onboarding.md): the same movements in a first run
- [Structure](structure.md): what a page, a window and a screen hold
- [Planning](planning.md): states and the way back
- Apple: [Motion](https://developer.apple.com/design/human-interface-guidelines/motion), [Gestures](https://developer.apple.com/design/human-interface-guidelines/gestures), [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility), [Animate with springs](https://developer.apple.com/videos/play/wwdc2023/10158/), [Designing Fluid Interfaces](https://developer.apple.com/videos/play/wwdc2018/803/)
