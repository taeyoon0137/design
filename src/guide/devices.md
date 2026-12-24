# Devices

Plan how people open the app on each device, how they hold and use it, what interrupts them, and how they leave and come back.

People on a Mac typically [run more than one app at a time and switch between windows as they work](https://developer.apple.com/design/human-interface-guidelines/multitasking#macOS), and people on iPhone [like to switch between apps frequently](https://developer.apple.com/design/human-interface-guidelines/designing-for-ios).

The rules here come from the documents they link to. What this guide has decided itself is marked as *a decision of this guide*. What windows, tabs and screens hold is in [Structure](structure.md).

<!-- figure: devices-moments | one line with six moments (reach, open, use, interruption, leave, return) and below it the same app on a Mac, an iPad and an iPhone, each with the real system part people meet at that moment: Dock, menu bar and windows; Dock, resizable window and app switcher; Home Screen, notification and app switcher; shows that the screens of the app are only one part of the visit -->

## Best practices

**Open what people pressed.** A [widget](https://developer.apple.com/design/human-interface-guidelines/widgets#Adding-interactivity) and a [Live Activity](https://developer.apple.com/design/human-interface-guidelines/live-activities#Offering-interactivity) open the app at the details they show, so that people do not have to look for them. When people tap a [notification](https://developer.apple.com/design/human-interface-guidelines/notifications#Notification-actions), they expect related content.

**Let people finish without the app where the system has a place for it.** [Controls](https://developer.apple.com/design/human-interface-guidelines/controls#Best-practices) are for actions that help most without opening the app. A [notification button](https://developer.apple.com/design/human-interface-guidelines/notifications#Notification-actions) that only opens the app is one too many.

**Launch at once, and bring people back to where they were.** Sometimes people do not want to wait [more than a couple of seconds](https://developer.apple.com/design/human-interface-guidelines/launching#Best-practices). When the app starts again, it restores as much detail as possible, such as the scroll position and the state and place of windows.

**Be ready to be left at any moment.** You cannot know when people will switch, so the app is [always prepared to save and restore](https://developer.apple.com/design/human-interface-guidelines/multitasking#Best-practices) what they were doing. Pause what needs their attention. Finish what they started, such as a download.

**Give what can be hidden another way in.** People can hide or change a [toolbar](https://developer.apple.com/design/human-interface-guidelines/toolbars), and the system hides [menu bar extras](https://developer.apple.com/design/human-interface-guidelines/the-menu-bar) regularly. Items of a [context menu](https://developer.apple.com/design/human-interface-guidelines/context-menus) also belong in the main interface. [Drag and drop](https://developer.apple.com/design/human-interface-guidelines/drag-and-drop) needs an alternative.

**Hide private facts where others can see them.** Notifications [leave them out](https://developer.apple.com/design/human-interface-guidelines/notifications#Best-practices), because you cannot predict what people are doing when one arrives, and others may see it. The [Always On display](https://developer.apple.com/design/human-interface-guidelines/always-on#Best-practices) redacts them, and the [picture in the app switcher](https://developer.apple.com/documentation/uikit/preparing-your-ui-to-run-in-the-background#Prepare-your-UI-for-the-app-snapshot) is taken without them.

## Start with the press

**The experience begins with the press, and it goes on from there without a break.** This is a decision of this guide. Plan the press, the opening and the first screen as one experience, for every way in.

An icon on the Home Screen is only one of them, and the same press can mean different things:

| Device | People press | They get |
| --- | --- | --- |
| iPhone, iPad | An icon, a widget, a notification, a link | The app where they left it, or [what they pressed](#best-practices). If the app has to start, [the launch screen](onboarding.md#start-at-the-icon) comes first |
| [Mac](#mac) | An icon in the Dock or the list of apps, a result in Spotlight, a file | The windows of last time, the windows that are already open, or the document |
| [Apple Watch](#apple-watch) | A complication or a notification, more often than the app itself | What it showed |
| [Apple Vision Pro](#apple-vision-pro) | An icon | A window [beside those of other apps](https://developer.apple.com/design/human-interface-guidelines/designing-for-visionos), where [the system places it](https://developer.apple.com/design/human-interface-guidelines/windows#visionOS) |
| [Apple TV](#apple-tv-and-carplay) | An icon, with the remote | A launch screen that [does not move](https://developer.apple.com/design/human-interface-guidelines/launching#tvOS), then the first screen |

What stands between the press and the first screen is in [Onboarding](onboarding.md#start-at-the-icon). It also says how the symbol people pressed goes on into the first screen, which is a decision of this guide. The documents read for this chapter do not say how an app should continue the movement of its icon.

## Answer these before the layout

The system and the device are part of the design from the start. This is a decision of this guide. So answer these questions for each device the app runs on.

| Moment | Ask |
| --- | --- |
| Reach | Which ways lead here, and what does each one promise? Can part of the job be done without opening the app? |
| Open | What stands there before the content has loaded? |
| Use | How is the device held, from what distance, and with what do people point? Which places belong to the system or the hardware? |
| Interruption | What pauses, and what goes on? |
| Leaving | What do Back, Close and Quit [end here](structure.md#how-the-structures-differ)? What stays visible afterward, and to whom? |
| Returning | What is exactly as it was, and what is new? |

## Mac

People mostly use a keyboard and a pointing device and [stay in one place, often with the Mac on a desk](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos), for minutes or for hours. [Desktop](desktop.md) builds the window itself. On a Mac with a touch display, they tend to use touch for brief actions.

**Reach and open**

- **There are many ways in.** The Dock, the list of apps, Spotlight, Siri, recent items and the Finder [all open an app](https://support.apple.com/guide/mac-help/open-apps-mchlp1014/mac). People can also drag [a file onto its icon](https://support.apple.com/guide/mac-help/open-apps-from-the-dock-mh35859/mac), or have it [open when they log in](https://support.apple.com/guide/mac-help/open-items-automatically-when-you-log-in-mh15189/mac).
- **A menu bar extra is the person's choice.** [People decide](https://developer.apple.com/design/human-interface-guidelines/the-menu-bar) whether it is there. It opens a menu, and a popover only if a menu is too simple for the task.
- **Restore the windows** [in the state and place](https://developer.apple.com/design/human-interface-guidelines/launching#Best-practices) people left them. The default size and position count only [the first time](https://developer.apple.com/documentation/swiftui/scene/defaultwindowplacement%28_:%29).

**Use**

- **Keep controls and important facts away from the bottom of a window.** It is [often below the edge of the screen](https://developer.apple.com/design/human-interface-guidelines/layout).
- **Keep the meaning of standard shortcuts** and in general [do not reuse them](https://developer.apple.com/design/human-interface-guidelines/keyboards). When possible, support work [by keyboard alone](https://developer.apple.com/design/human-interface-guidelines/keyboards).
- **For touch, [enlarge the area and not the control](https://developer.apple.com/design/human-interface-guidelines/gestures#macOS).** [Size and density stay the same](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos). Essential controls that appear only under a pointer [need a way by touch](https://developer.apple.com/design/human-interface-guidelines/pointing-devices#Touch-support-for-hidden-controls).

**Interruption**

- **Show news quietly while the app is in front.** Its own notifications [do not appear then](https://developer.apple.com/design/human-interface-guidelines/notifications#Best-practices). A badge or a new row is enough.

**Leave and return**

- **Closing the last window need not end the app.** Usually [the app stays open](https://support.apple.com/guide/mac-help/quit-apps-mchl834d18c2/mac), with a dot below its icon.
- **Save without being asked.** That happens [while people edit, when they close a file and when they switch](https://developer.apple.com/design/human-interface-guidelines/file-management).
- **A press on the Dock icon brings all windows forward,** in [their place, size and order](https://developer.apple.com/design/human-interface-guidelines/the-menu-bar). The one used last [takes the input](https://developer.apple.com/design/human-interface-guidelines/windows#macOS-window-states).
- **People also come back by keyboard.** Command-Tab goes to [the app used most recently](https://developer.apple.com/design/human-interface-guidelines/keyboards), and Command-grave accent to the next window of the app in front.
- **Answer the press even if no window is open.** AppKit then [starts a new untitled document](https://developer.apple.com/documentation/appkit/nsapplicationdelegate/applicationshouldhandlereopen%28_:hasvisiblewindows:%29) by default. In SwiftUI, you can choose [which window appears](https://developer.apple.com/documentation/swiftui/scene/defaultlaunchbehavior(_:)) then, such as [a start window](onboarding.md#platform-considerations).

<!-- figure: devices-mac-return | one app on a Mac in three states, each before and after a press on its Dock icon: windows behind other apps, which come forward in their old order; no window open, where a new document appears; not running, where the windows of last time return; shows that one press has three meanings -->

## iPad

People [hold it, lay it down or put it on a stand](https://developer.apple.com/design/human-interface-guidelines/designing-for-ipados), and often mix fingers, keyboard, pointer and Apple Pencil.

- **The first width is not yours to choose.** People decide in Settings whether apps fill the screen or stand in windows, and the app [is not told](https://developer.apple.com/design/human-interface-guidelines/multitasking#iPadOS).
- **The width can change while the app is open,** because people resize and arrange windows to suit their needs. The app [adapts](https://developer.apple.com/design/human-interface-guidelines/multitasking#iPadOS).
- **Make room for the window controls.** They appear at the start of the toolbar and [can cover buttons](https://developer.apple.com/design/human-interface-guidelines/windows#iPadOS), so move those inward.
- **Do not count on the menu bar.** It is [hidden until people call it](https://developer.apple.com/design/human-interface-guidelines/the-menu-bar), so every function is also in the interface.
- **Put controls within easy reach,** but [not in the way](https://developer.apple.com/design/human-interface-guidelines/designing-for-ipados).
- **Treat the pointer as an addition to touch.** Make a difference between the two [only if it helps](https://developer.apple.com/design/human-interface-guidelines/pointing-devices).
- **Let people stay with Apple Pencil.** If it marks, it [does so from the moment it touches](https://developer.apple.com/design/human-interface-guidelines/apple-pencil-and-scribble), and controls respond to it too. Avoid placing them where either hand may cover them.
- **Restore each window, not only the app.** An app in the switcher [is not necessarily running](https://developer.apple.com/documentation/swiftui/restoring-your-app-s-state-with-swiftui), and people do not know that it was ended.

<!-- figure: devices-ipad-window | the same app full screen, as a wide window and as a narrow one; the title moves inward beside the window controls, and the split view becomes one stack with Back; shows that width decides and that nothing is lost -->

## iPhone

People hold it in one or both hands, turn it as needed and use it [for a minute or for an hour](https://developer.apple.com/design/human-interface-guidelines/designing-for-ios).

**Reach**

- **The Home Screen icon is one of many ways.** Others are [quick actions](https://developer.apple.com/design/human-interface-guidelines/home-screen-quick-actions), [widgets](https://developer.apple.com/design/human-interface-guidelines/widgets), [notifications](https://developer.apple.com/design/human-interface-guidelines/notifications), [Live Activities](https://developer.apple.com/design/human-interface-guidelines/live-activities), [Spotlight](https://developer.apple.com/design/human-interface-guidelines/searching), [controls](https://developer.apple.com/design/human-interface-guidelines/controls) and the [Action button](https://developer.apple.com/design/human-interface-guidelines/action-button).

**Use**

- **The middle and the bottom tend to be easier to reach.** So [swiping back and swiping a row](https://developer.apple.com/design/human-interface-guidelines/designing-for-ios#Best-practices) are especially important here. If there is room, [search stands at the bottom](https://developer.apple.com/design/human-interface-guidelines/search-fields#Search-in-a-toolbar).
- **Stay clear of the edges the system uses.** The safe area avoids [the bars and the Dynamic Island](https://developer.apple.com/design/human-interface-guidelines/layout#Guides-and-safe-areas), and your gestures [do not conflict with those of the system](https://developer.apple.com/design/human-interface-guidelines/gestures#Custom-gestures).
- **Leave room beside Camera Control.** In a camera app, [its overlay](https://developer.apple.com/design/human-interface-guidelines/camera-control#Best-practices) covers that part of the screen, upright and sideways.
- **Plan for the keyboard,** also on iPad. [Important parts stay visible](https://developer.apple.com/design/human-interface-guidelines/virtual-keyboards#iOS-iPadOS) while it is open. On Apple Vision Pro it is [a window of its own](https://developer.apple.com/design/human-interface-guidelines/virtual-keyboards#visionOS) that needs no room in your layout.
- **On iPhone Duo, leave the bars where the system puts them.** On the outer display, and on the inner one in landscape, they [stand at the side](https://developer.apple.com/design/human-interface-guidelines/designing-for-iphone-duo#Vertical-controls). Functions and states are [the same on both displays](https://developer.apple.com/design/human-interface-guidelines/designing-for-iphone-duo#Best-practices), and the inner one may show one more level. If you place a field at the bottom yourself, ask the system [where its bars stand](https://developer.apple.com/documentation/swiftui/environmentvalues/toolbarverticaledge) and not which device it is. With the bars at the side, the page ends at a bar, a list or the fold and not in a round corner. So the field keeps the width of the text above it and stands on one line with the last item of the side bar. That is a decision of this guide. Let the system place the title, too. On the inner display in portrait, the bars [are above and below again](https://developer.apple.com/design/human-interface-guidelines/designing-for-iphone-duo#Vertical-controls), so test that as well.

**Interruption**

- **State the urgency of a notification truthfully.** Only [some levels](https://developer.apple.com/design/human-interface-guidelines/managing-notifications#Best-practices) break through a Focus. If people do not react, [do not send it again](https://developer.apple.com/design/human-interface-guidelines/notifications#Best-practices).

**Leave and return**

- **The system keeps a picture for the app switcher.** It appears [for a moment on return](https://developer.apple.com/documentation/uikit/preparing-your-ui-to-run-in-the-background#Prepare-your-UI-for-the-app-snapshot), also on iPad. If the phone lies face up, widgets and Live Activities can stay visible on the [Always On display](https://developer.apple.com/design/human-interface-guidelines/always-on).

## Android

- **Returning is not starting again.** After a phone call, people expect [their search and its results](https://developer.android.com/topic/libraries/architecture/saving-states). If they closed the screen completely, they expect a clean start.

## Apple Watch

- **Expect presses without a look.** What a second press of the Action button does [should follow from the first](https://developer.apple.com/design/human-interface-guidelines/action-button#watchOS).
- **Design the outside first.** A tap on a complication leads [straight into the app](https://developer.apple.com/design/human-interface-guidelines/designing-for-watchos#Best-practices). People often use [complications, notifications and Siri](https://developer.apple.com/design/human-interface-guidelines/designing-for-watchos) more than the app. A complication is most welcome when it shows [something current](https://developer.apple.com/design/human-interface-guidelines/complications#Best-practices).
- **One screen, one or two gestures.** A visit can last [less than a minute](https://developer.apple.com/design/human-interface-guidelines/designing-for-watchos#Best-practices).
- **Build vertically for the Digital Crown.** Turning it is [the main way to move](https://developer.apple.com/design/human-interface-guidelines/digital-crown#Apple-Watch), and touch does the same. A press on it belongs to the system.
- **When the wrist goes down, come to rest.** Movement [ends gently](https://developer.apple.com/design/human-interface-guidelines/always-on#Best-practices), controls look unavailable instead of disappearing, and private facts are hidden.

## Apple Vision Pro

- **Consider beginning in a window,** even if the app is [fully immersive](https://developer.apple.com/design/human-interface-guidelines/launching#visionOS). People choose when to go further.
- **Let the hands rest.** People look at a thing and [gesture with their hands in their lap](https://developer.apple.com/design/human-interface-guidelines/designing-for-visionos#Best-practices). Direct touch is for [close, specific interaction](https://developer.apple.com/design/human-interface-guidelines/gestures#visionOS).
- **Leave room between things people look at.** Give each a margin of at least 16 pt, or place [their centers at least 60 pt apart](https://developer.apple.com/design/human-interface-guidelines/eyes#Making-items-easy-to-see).
- **In the Shared Space, closing the window does not quit the app.** It [goes to the background](https://developer.apple.com/design/human-interface-guidelines/multitasking#visionOS).

## Apple TV and CarPlay

- **TV: people are often [8 feet or more away](https://developer.apple.com/design/human-interface-guidelines/designing-for-tvos)** and move a focus, which has to [reach every element](https://developer.apple.com/design/human-interface-guidelines/focus-and-selection#Best-practices). At the top of the app, Back [leads to the Home Screen](https://developer.apple.com/design/human-interface-guidelines/remotes#Best-practices). An app for live programs can [start playing by itself](https://developer.apple.com/design/human-interface-guidelines/launching#tvOS) after a few seconds in which people press nothing.
- **Car: as little interaction as possible.** The app works [while the iPhone is locked](https://developer.apple.com/design/human-interface-guidelines/carplay#iPhone-interactions), and an error never [sends people to their phone](https://developer.apple.com/design/human-interface-guidelines/carplay#Error-handling).

## Where the sources are silent

For these questions, no answer was found in the documents read for this chapter, so it gives none.

- which Mac apps should quit with their last window
- how long after leaving an app should still restore the old place
- how to place iPhone controls for the left or the right hand

## Check

Each question repeats a rule from above.

- Does each widget, notification and link open what it showed? ([Open what people pressed](#best-practices))
- Can people do everything without the menu bar on iPad, the toolbar on a Mac, a context menu or a drag? ([Another way in](#best-practices))
- Close the last window on a Mac and press the Dock icon. Does something appear? ([Mac](#mac))
- Leave in the middle, let the system end the app and return. Are the place, the scroll position and other details there? ([Launching](https://developer.apple.com/design/human-interface-guidelines/launching#Best-practices))
- Is the picture in the app switcher free of private facts? ([Snapshot](https://developer.apple.com/documentation/uikit/preparing-your-ui-to-run-in-the-background#Prepare-your-UI-for-the-app-snapshot))

## Related

- [Structure](structure.md): pages, windows, screens, Back and Close
- [Planning](planning.md#best-practices): the job, the facts and the path of a visit
- [Onboarding](onboarding.md#start-at-the-icon): from the press to the first screen
- Apple: [Launching](https://developer.apple.com/design/human-interface-guidelines/launching), [Multitasking](https://developer.apple.com/design/human-interface-guidelines/multitasking), [Windows](https://developer.apple.com/design/human-interface-guidelines/windows), [Designing for macOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos), [iPadOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-ipados), [iOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-ios)
