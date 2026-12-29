# Structure

Define the content of each page, window or screen and how Back and Close behave.

Web, desktop and mobile apps organize screens differently. The same command, such as Back or Close, can have different effects.

Each rule links to its source. [Devices](devices.md) covers how people open and hold devices, handle interruptions and resume work. It also covers watches, Apple Vision Pro, Apple TV and cars, which this comparison excludes.

## How the structures differ

| | Web page in a browser | Desktop app | iPhone app | Android app |
| --- | --- | --- | --- | --- |
| **Holds** | A tab shows [one active page](https://html.spec.whatwg.org/multipage/document-sequences.html) of its history | Can have several windows. Those of one group [each keep their own state](https://developer.apple.com/documentation/swiftui/windowgroup) | [One screen at a time](https://developer.apple.com/documentation/uikit/uinavigationcontroller#Overview). A new one covers the last and lies on a stack. Separate windows are [not supported](https://developer.apple.com/design/human-interface-guidelines/windows#Platform-considerations) | [A stack of screens](https://developer.android.com/guide/navigation/principles) with a fixed start screen at the bottom |
| **The same thing twice** | One site in [several tabs](https://www.nngroup.com/articles/multi-tab-page-parking), to compare or to do [two separate things](https://html.spec.whatwg.org/multipage/webstorage.html) | Some apps show [several views of one file](https://developer.apple.com/design/human-interface-guidelines/the-menu-bar) | No guidance from Apple found | The same screen can lie on the stack [more than once](https://developer.android.com/guide/components/activities/tasks-and-back-stack) |
| **Opening more** | [In the same tab](https://www.nngroup.com/articles/new-browser-windows-and-tabs) for most links | In place, unless a [new window](https://developer.apple.com/design/human-interface-guidelines/windows#Best-practices) makes sense for the app | [Push](https://developer.apple.com/videos/play/wwdc2022/10001/) to go deeper, a modal view for a task that is complete in itself | On top of [the stack](https://developer.android.com/guide/navigation/principles) |
| **Back means** | The [page visited before in this tab](https://developer.mozilla.org/en-US/docs/Web/API/History_API) | On a Mac, [back through the hierarchy](https://developer.apple.com/design/human-interface-guidelines/toolbars) | The screen below, [back through the hierarchy](https://developer.apple.com/design/human-interface-guidelines/toolbars#Navigation) | The screen below, and at the end [out of the app](https://developer.android.com/guide/navigation/principles) |
| **Who offers Back** | The [frame of the browser](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/What_is_a_progressive_web_app) | The app | The app, [in the top toolbar](https://developer.apple.com/design/human-interface-guidelines/gestures#Custom-gestures). A swipe is an extra | The device. The app [adds no button](https://developer.android.com/guide/navigation/navigation-custom-back) |
| **Arriving in the middle** | Easy: people [land on a deep page](https://www.nngroup.com/articles/mobile-native-apps) | A document [opened from the Finder](https://developer.apple.com/documentation/swiftui/documentgroup) | A universal link opens [that content in the app](https://developer.apple.com/documentation/xcode/allowing-apps-and-websites-to-link-to-your-content) | A deep link [builds the stack](https://developer.android.com/guide/navigation/principles) people would have made by hand |
| **Leaving** | Closing the tab [ends what belonged to it](https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage) | Closing a window, closing a document and quitting are [separate](https://developer.apple.com/design/human-interface-guidelines/the-menu-bar) [commands](https://developer.apple.com/design/human-interface-guidelines/keyboards) | The app goes to the background, and the system [may end it](https://developer.apple.com/documentation/uikit/preserving-your-app-s-ui-across-launches#Overview) | Back [drops the state of that screen](https://developer.android.com/guide/components/activities/tasks-and-back-stack). At the start screen, from Android 12, it sends the app to the background instead. Home keeps the whole stack |
| **Returning** | A page may come back [as it was](https://web.dev/articles/bfcache), but typed text is [up to the browser](https://html.spec.whatwg.org/multipage/browsing-the-web.html) | Windows that were open when the app quit [come back](https://support.apple.com/guide/mac-help/quit-apps-mchl834d18c2/mac) unless people turn that off. The app restores [their state and place](https://developer.apple.com/design/human-interface-guidelines/launching#Best-practices) | The screens can be restored [in the same order](https://developer.apple.com/documentation/uikit/uinavigationcontroller) | The stack [is intact](https://developer.android.com/guide/components/activities/tasks-and-back-stack), unless people stay away for a long time. Then the system clears all but the first screen |

On iPad, [windows are resizable](https://developer.apple.com/design/human-interface-guidelines/windows#iPadOS). In narrow windows, columns [collapse into one stack](https://developer.apple.com/documentation/swiftui/navigationsplitview).

<!-- figure: structure-back-and-close | three drawings of the same three pages, side by side: a browser with two tabs, each with its own line of back and forward; a desktop with two windows of one app beside each other; a phone with three screens lying on each other and the Back button; shows what "back" and "close" act on in each -->

## Best practices

**Adapt layout to available space.** On iOS and iPadOS, use [size classes](https://developer.apple.com/design/human-interface-guidelines/layout#Size-classes) instead of device type or orientation. Adjust how much content is visible while keeping all features available.

**Preserve state when the layout changes.** On resize, rotation or unfolding, keep drafts, cursor position, scroll position and active searches. Rearrange content within the existing structure. Device type [stays constant as windows resize](https://developer.apple.com/design/human-interface-guidelines/layout#Size-classes), so it can determine whether the app starts with tabs or a sidebar. Available space determines the number of panes. Preserve the same state if tabs become a sidebar in a wider window.

### On the web

- **Let users decide when to open a new tab.** Tabs help users [collect items for later comparison](https://www.nngroup.com/articles/multi-tab-page-parking) or consult several sources at once. Opening tabs automatically adds clutter and [breaks Back navigation](https://www.nngroup.com/articles/new-browser-windows-and-tabs). Base the choice on the task rather than the link type.
- **Distinguish tabs from the same site.** Only a few title characters may be visible. [Put the distinguishing word first](https://www.nngroup.com/articles/multi-tab-page-parking) and use a recognizable favicon.
- **Keep work in progress separate by tab.** Otherwise purchases in different windows [can interfere with each other](https://html.spec.whatwg.org/multipage/webstorage.html). Signing out [applies to all open tabs](https://web.dev/articles/sign-out-best-practices) for the site.
- **Add distinct views to browser history.** Users may perceive a content update as [a new page](https://developer.mozilla.org/en-US/docs/Web/API/History_API/Working_with_the_History_API) and expect Back to restore the previous view. Give each state a URL to [support bookmarks and history](https://html.spec.whatwg.org/multipage/nav-history-apis.html).
- **Say where people are on every page.** They may arrive [without passing the first page](https://www.nngroup.com/articles/mobile-native-apps), or look at a tab again [when they have forgotten much of it](https://www.nngroup.com/articles/multi-tab-page-parking).
- **Save when the page is hidden.** That is often [the last moment you can count on](https://developer.chrome.com/docs/web-platform/page-lifecycle-api).
- **Check a page that comes back.** What was restored [may be out of date](https://web.dev/articles/bfcache), such as a cart or whether someone is signed in.
- **An installed web app** gets [its own window and icon, without the address bar](https://www.w3.org/TR/appmanifest/). A back button of your own, shown [only in that mode](https://web.dev/learn/pwa/app-design), is one answer.
- **A Back button on the page does what the Back of the browser does.** It returns to the page people came from and to the place where they left it, not to a page above it that opens again at its top. That page is only for people who came by a link from elsewhere and have nothing to go back to. In the web files, the first link of a `.top` works like this, and its `href` is the page for those people.

### In a desktop app

[Desktop](desktop.md) says how such a window is built: its sidebar, toolbar, menus and settings.

- **Open a new window for a reason.** It helps people [do two things at once or keep the context](https://developer.apple.com/design/human-interface-guidelines/windows#Best-practices). Too many create clutter. Consider a command that opens the content in a new window, in a context menu or the File menu.
- **Give each window a useful title.** People [tell windows apart](https://developer.apple.com/design/human-interface-guidelines/toolbars) by it.
- **Decide what happens when something is opened again.** In SwiftUI, a window group that opens a value [brings the window forward that already shows it](https://developer.apple.com/documentation/swiftui/windowgroup).
- **Use the width.** A large display shows [more content in fewer levels and with fewer modal views](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos).
- **Support every task in one window.** The app must be [fully usable in a single view](https://learn.microsoft.com/en-us/windows/apps/design/layout/show-multiple-views). Additional windows are optional.
- **Include [all commands](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos) in the menu bar.** Include [every toolbar command](https://developer.apple.com/design/human-interface-guidelines/toolbars). [Disable unavailable commands](https://developer.apple.com/design/human-interface-guidelines/the-menu-bar) and keep them visible.
- **Keep the four commands apart.** Command-W closes the window, Command-M minimizes it, Command-H hides the app and Command-Q [quits it](https://developer.apple.com/design/human-interface-guidelines/keyboards). In a window with tabs, **Close Tab** [takes the place of **Close**](https://developer.apple.com/design/human-interface-guidelines/the-menu-bar).
- **A sheet blocks one window.** People can still [use the others](https://developer.apple.com/design/human-interface-guidelines/sheets).

### In a mobile app

- **Use a push for deeper navigation and a modal view for a separate task.** The transitions [communicate different purposes](https://developer.apple.com/videos/play/wwdc2022/10001/). A push opens the next level of content. A modal task ends with completion or cancellation.
- **Keep the way back visible on iPhone.** People expect [a Back button in the top toolbar](https://developer.apple.com/design/human-interface-guidelines/gestures#Custom-gestures), even if they can also swipe.
- **Omit the app’s Back button on Android.** Every Android device provides [its own Back control](https://developer.android.com/guide/navigation/navigation-custom-back).
- **Show where Back leads.** On Android, while people swipe, the system can [preview the destination](https://developer.android.com/design/ui/mobile/guides/patterns/predictive-back), and they can still change their mind.
- **Keep each area as people left it.** An iOS tab bar [preserves where people are in each section](https://developer.apple.com/design/human-interface-guidelines/tab-bars). If it is hidden, they [can forget which section they are in](https://developer.apple.com/design/human-interface-guidelines/tab-bars#Best-practices), except under a modal view.
- **Be careful with screens inside a modal view.** People [can lose the way back](https://developer.apple.com/design/human-interface-guidelines/modality#Best-practices). If they are needed, there is one path through them.
- **Let the app be enough.** On most phones, people see [one window at a time](https://www.nngroup.com/articles/mobile-ux), so they should not have to leave the app for something it asks for.

## Example: one app in three structures

This example uses a fictional recipe collection app. Each cell links to the rule it applies.

| People want to | On the web | On a Mac | On iPhone |
| --- | --- | --- | --- |
| Open a recipe from the list | The page changes in the same tab. The recipe has an address. [Same tab](https://www.nngroup.com/articles/new-browser-windows-and-tabs), [address](https://html.spec.whatwg.org/multipage/nav-history-apis.html) | It appears beside the list, and the list keeps showing which one is chosen. [Split view](https://developer.apple.com/design/human-interface-guidelines/split-views) | It covers the list as a new screen. [Stack](https://developer.apple.com/documentation/uikit/uinavigationcontroller#Overview) |
| Compare two recipes | Each entry is a real link, so people can open two tabs. The title begins with the name of the dish. [Page parking](https://www.nngroup.com/articles/multi-tab-page-parking) | **Open in New Window** is in the context menu and the File menu. Each window has the name of its dish. [Windows](https://developer.apple.com/design/human-interface-guidelines/windows#Best-practices), [titles](https://developer.apple.com/design/human-interface-guidelines/toolbars) | The app itself lets people compare, so that they do not have to rely on their memory. [Single window](https://www.nngroup.com/articles/mobile-ux) |
| Add a recipe | A form at its own address, whose draft belongs to this tab. [Address](https://html.spec.whatwg.org/multipage/nav-history-apis.html), [two windows](https://html.spec.whatwg.org/multipage/webstorage.html) | A new window, if people copy from another recipe while they write. [Preserve context](https://developer.apple.com/design/human-interface-guidelines/windows#Best-practices) | A modal view, because the task is complete in itself. [WWDC22](https://developer.apple.com/videos/play/wwdc2022/10001/) |
| Go back to the list | The browser's back button. [Frame](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/What_is_a_progressive_web_app) | Nothing to do. The list is still there. [Fewer levels](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos) | The Back button, or a swipe. [Gestures](https://developer.apple.com/design/human-interface-guidelines/gestures#Custom-gestures) |
| Continue tomorrow | The draft was saved when the tab was hidden, because the browser may discard it. [Page lifecycle](https://developer.chrome.com/docs/web-platform/page-lifecycle-api) | The windows open where they were. [Launching](https://developer.apple.com/design/human-interface-guidelines/launching#Best-practices) | The recipe is open at the same line, even if the system ended the app. [Launching](https://developer.apple.com/design/human-interface-guidelines/launching#Best-practices), [restoration](https://developer.apple.com/documentation/uikit/preserving-your-app-s-ui-across-launches#Overview) |

On an iPad, the list and the recipe stand side by side in a wide window. In a narrow one, they [collapse into one stack](https://developer.apple.com/documentation/swiftui/navigationsplitview), as on iPhone.

<!-- figure: structure-one-app | the recipe app at the moment of comparing two recipes: a browser with two tabs whose titles begin with the dish; a Mac with two windows side by side; a phone with both recipes on one screen; shows one job in three structures -->

## Check

Each question repeats a rule from above.

- Press Back at each step. Does it lead where this platform says it does? ([How the structures differ](#how-the-structures-differ))
- Open the site in two tabs and begin a different task in each. Does each keep its own? Does signing out reach both? ([On the web](#on-the-web))
- Type half a sentence, then resize the window, turn the device or unfold it. Is every function still there, and the sentence with the cursor in it? ([Size classes](https://developer.apple.com/design/human-interface-guidelines/layout#Size-classes))

## Related

- [Devices](devices.md): how people open, use, leave and return on each device
- [Planning](planning.md): the job, the facts and the path of a visit
- [Layout](layout.md#narrow-and-wide): what changes with the width
- [Motion](motion.md#from-one-screen-to-the-next): how one screen turns into the next
- [Controls](controls.md#sheets-and-menus): sheets and menus
- Apple: [Windows](https://developer.apple.com/design/human-interface-guidelines/windows), [Modality](https://developer.apple.com/design/human-interface-guidelines/modality), [Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars)
- Android: [Principles of navigation](https://developer.android.com/guide/navigation/principles)
- Web: [Page lifecycle](https://developer.chrome.com/docs/web-platform/page-lifecycle-api), [Back/forward cache](https://web.dev/articles/bfcache)
