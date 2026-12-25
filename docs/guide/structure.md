# Structure

Plan what a page, a window or a screen holds, and what Back and Close do in it.

A web page, a desktop app and a mobile app hold their screens in different ways. The same word, such as "back" or "close", can mean something else in each.

The rules here come from the documents they link to. How people open a device, hold it, are interrupted and come back is in [Devices](devices.md). It also has the watch, Apple Vision Pro, Apple TV and the car, which this chapter does not compare.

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

An iPad has [windows that people resize](https://developer.apple.com/design/human-interface-guidelines/windows#iPadOS), and in a narrow one columns [collapse into one stack](https://developer.apple.com/documentation/swiftui/navigationsplitview).

<!-- figure: structure-back-and-close | three drawings of the same three pages, side by side: a browser with two tabs, each with its own line of back and forward; a desktop with two windows of one app beside each other; a phone with three screens lying on each other and the Back button; shows what "back" and "close" act on in each -->

## Best practices

**Lay out for the space, not for the device.** In iOS and iPadOS, [size classes](https://developer.apple.com/design/human-interface-guidelines/layout#Size-classes) decide, not the type of device or its orientation. What the app can do stays the same. How much of it is visible may change.

**Let a new size rearrange the page, never start it again.** What people were writing, the cursor, the scroll position and an open search are the same before and after they resize, turn or unfold. So change the arrangement inside one structure instead of swapping the structure. Whether an app begins with tabs or a sidebar may follow the kind of device, which [stays the same while the window changes](https://developer.apple.com/design/human-interface-guidelines/layout#Size-classes). How many panes it shows follows the space. If you do switch from tabs to a sidebar in a wider window, carry all of this over. This is a decision of this guide.

### On the web

- **Let people open things in tabs, but do not do it for them.** They [collect items in tabs and compare them later](https://www.nngroup.com/articles/multi-tab-page-parking). New tabs that open by themselves add clutter and [cut off the back button](https://www.nngroup.com/articles/new-browser-windows-and-tabs). When people compare or need several sources at once, a new tab helps. The task decides, not the kind of link.
- **Make tabs of one site easy to tell apart.** With many tabs open, only a few letters of a title show, so [the word that differs comes first](https://www.nngroup.com/articles/multi-tab-page-parking), and the favicon is easy to recognize.
- **Keep work in progress with its tab.** Otherwise two purchases in two windows [can mix](https://html.spec.whatwg.org/multipage/webstorage.html). Signing out is the opposite: it [applies to every open tab](https://web.dev/articles/sign-out-best-practices) of the site.
- **Put a view that looks new into the history.** If only the content changes, people still [see a new page](https://developer.mozilla.org/en-US/docs/Web/API/History_API/Working_with_the_History_API) and expect Back to undo the step. An address for each state [keeps bookmarks and history working](https://html.spec.whatwg.org/multipage/nav-history-apis.html).
- **Say where people are on every page.** They may arrive [without passing the first page](https://www.nngroup.com/articles/mobile-native-apps), or look at a tab again [when they have forgotten much of it](https://www.nngroup.com/articles/multi-tab-page-parking).
- **Save when the page is hidden.** That is often [the last moment you can count on](https://developer.chrome.com/docs/web-platform/page-lifecycle-api).
- **Check a page that comes back.** What was restored [may be out of date](https://web.dev/articles/bfcache), such as a cart or whether someone is signed in.
- **An installed web app** gets [its own window and icon, without the address bar](https://www.w3.org/TR/appmanifest/). A back button of your own, shown [only in that mode](https://web.dev/learn/pwa/app-design), is one answer.
- **A Back button on the page does what the Back of the browser does.** It returns to the page people came from and to the place where they left it, not to a page above it that opens again at its top. That page is only for people who came by a link from elsewhere and have nothing to go back to. This is a decision of this guide. In the web files, the first link of a `.top` works like this, and its `href` is the page for those people.

### In a desktop app

[Desktop](desktop.md) says how such a window is built: its sidebar, toolbar, menus and settings.

- **Open a new window for a reason.** It helps people [do two things at once or keep the context](https://developer.apple.com/design/human-interface-guidelines/windows#Best-practices). Too many create clutter. Consider a command that opens the content in a new window, in a context menu or the File menu.
- **Give each window a useful title.** People [tell windows apart](https://developer.apple.com/design/human-interface-guidelines/toolbars) by it.
- **Decide what happens when something is opened again.** In SwiftUI, a window group that opens a value [brings the window forward that already shows it](https://developer.apple.com/documentation/swiftui/windowgroup).
- **Use the width.** A large display shows [more content in fewer levels and with fewer modal views](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos).
- **Let the first window do everything.** Keep the app [fully usable in a single view](https://learn.microsoft.com/en-us/windows/apps/design/layout/show-multiple-views). More windows are a convenience.
- **Put every command into the menu bar.** It holds [all commands](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos), also [each one in the toolbar](https://developer.apple.com/design/human-interface-guidelines/toolbars). A command that cannot be used now is [disabled, not hidden](https://developer.apple.com/design/human-interface-guidelines/the-menu-bar).
- **Keep the four commands apart.** Command-W closes the window, Command-M minimizes it, Command-H hides the app and Command-Q [quits it](https://developer.apple.com/design/human-interface-guidelines/keyboards). In a window with tabs, **Close Tab** [takes the place of **Close**](https://developer.apple.com/design/human-interface-guidelines/the-menu-bar).
- **A sheet blocks one window.** People can still [use the others](https://developer.apple.com/design/human-interface-guidelines/sheets).

### In a mobile app

- **Go deeper with a push, and cover the screen for a task of its own.** The two [say different things](https://developer.apple.com/videos/play/wwdc2022/10001/): one step further into the content, or a job to finish or cancel.
- **Keep the way back visible on iPhone.** People expect [a Back button in the top toolbar](https://developer.apple.com/design/human-interface-guidelines/gestures#Custom-gestures), even if they can also swipe.
- **Do not carry that button over to Android.** Every device has [its own way back](https://developer.android.com/guide/navigation/navigation-custom-back).
- **Show where Back leads.** On Android, while people swipe, the system can [preview the destination](https://developer.android.com/design/ui/mobile/guides/patterns/predictive-back), and they can still change their mind.
- **Keep each area as people left it.** An iOS tab bar [preserves where people are in each section](https://developer.apple.com/design/human-interface-guidelines/tab-bars). If it is hidden, they [can forget which section they are in](https://developer.apple.com/design/human-interface-guidelines/tab-bars#Best-practices), except under a modal view.
- **Be careful with screens inside a modal view.** People [can lose the way back](https://developer.apple.com/design/human-interface-guidelines/modality#Best-practices). If they are needed, there is one path through them.
- **Let the app be enough.** On most phones, people see [one window at a time](https://www.nngroup.com/articles/mobile-ux), so they should not have to leave the app for something it asks for.

## Example: one app in three structures

An app for collecting recipes. It is an example made for this guide. Each cell applies the rule it links to.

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
