<!-- chapters: devices, structure, layout, shape-and-depth, motion, accessibility, onboarding, controls -->
# iPhone, iPad and Android

People may have one free hand. Keep actions in reach. Save drafts at once.

| Situation | Rule |
| --- | --- |
| A link or notification | Open that item. Let people finish in the app. |
| iPhone or iPad launch | Use one launch screen without text. Match the first screen in both themes and orientations. Show only the background unless the icon symbol belongs on the first screen. |
| The launch symbol on iPhone or iPad | Center the symbol [by eye](better.md) on the icon color. Hold size and position through the system fade. Then move the symbol before revealing the words. A touch ends the motion and activates any button tapped. Skip travel for reduced motion. Film the launch to catch flashes or duplicate symbols. On return show content at once. |
| Android launch | From Android 12 use the app icon on one plain color per theme. Limit animation to 1 s. Never make login or setup the start screen. |
| Bars, tabs, menus, sheets or search | Use native parts like `TabView`, `.sheet` and `.searchable` with their corners and backgrounds. Reserve Liquid Glass for controls and navigation. |
| An item opens on iPhone | Push the item view onto `NavigationStack`. Keep Back in the top toolbar and allow the swipe. |
| A task to finish or cancel | Present it modally with one path. Short tasks take a [sheet](sheet.md). Use full screen for iPhone [setup](first-run.md) with several steps or a camera. |
| Android Back | Use device Back alone. Preview the screen below as people swipe. Back drops the top screen. From Android 12, Back at the start screen sends the app to the background. Home keeps the stack. For deep links build the stack people would follow to reach the item. |
| Changing tabs | Restore each tab’s previous place. Hide tabs only under a modal view. Keep empty tabs enabled and explain why they are empty. |
| Main action | Show it in the middle or at the bottom. Put only rare actions in menus. Put iPhone search at the bottom if it fits. |
| A small control | Enlarge only the target to at least 44 by 44 pt on iPhone and iPad or 48 by 48 dp on Android. |
| Screen edges | Move or remove any swipe that blocks Back or another system gesture. Respect safe areas and Camera Control in both orientations. Test Back. Give swipes a button or menu too and expose `.accessibilityAction`. |
| An open keyboard | Keep the question, field and button above it. |
| Turning or unfolding | Keep one pane on a phone with little vertical room. Retain functions, draft, cursor, scroll position and open search. |
| Very large text | Stack with `ViewThatFits` or `dynamicTypeSize.isAccessibilitySize`. Enlarge meaningful symbols. Let people hold fixed bar controls to see them large. |
| Leaving | Hide private facts in the switcher and Always On. Restore each window and position on relaunch. On Android restore searches and results after calls but start clean after deliberate closure. |

At step 6 test with VoiceOver, Voice Control and Switch Control.

**Bottom field or bar.** Use the system toolbar if it fits. Otherwise make the side and bottom gaps equal, measured from screen edges. Use page margins above keyboards, on square screens, away from round corners or for cards replacing the field. On square screens film width changes with the page transition. Move the gaps with the keyboard. A zero bottom safe area inset on iPhone with the keyboard closed indicates square corners.

In round corners align alternating round ends by center per [layers](layers.md). From iOS 27.1 query the window again with an oversized bar height for the minimum gap. Earlier, record measurements by device and version. Without matching ends move inward until the corner gap looks as wide as the side gaps. As fields grow keep their one-line gap and corners.

**iPhone Duo.** Let the system place bars and title. Test both displays for identical functions and states. Bars sit at the sides on the outer display and in inner landscape, above and below in inner portrait. Read `toolbarVerticalEdge`. With side bars match the field width to the text above and line it up with the last bar item.

**iPad.** Use `NavigationSplitView` from launch. Size class sets panes. Pane width sets columns. Stack list and item only in narrow windows. Keep controls clear of window buttons and either hand. Support touch, keys and pointer without the hidden menu bar. Pencil marks at once and operates controls.

**Haptics.** Skip vibration for ordinary presses. Give one haptic tap at visible contact. Use rigid for a snap, light for a landing or sent message, medium for a question. Match success, warning or error to the outcome. Allow opting out. With camera or mic active test short, light haptic taps on the device.

[App tokens](app-tokens.md) · [Navigation](navigation.md) · [Other devices](other-devices.md) · [Devices](../guide/devices.md#iphone)
