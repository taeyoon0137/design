# Desktop

How to build a Mac window: its sidebar, its toolbar, a list beside what is open, the pointer, menus and shortcuts, settings, a quick search and the first size.

A Mac window is not a large phone screen. People [sit in front of it](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos) for minutes or hours, use a keyboard and a pointer, and have other windows beside it. So it shows [more at once, in fewer levels](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos), and its frame is so quiet that people see only what they work on.

The rules come from the documents they link to. What this guide has decided itself is marked as *a decision of this guide*. How people open a Mac app, leave it and return is in [Devices](devices.md#mac), when something gets a window of its own in [Structure](structure.md#in-a-desktop-app). Words in `code` are tokens, or roles from [Color](color.md#specifications) and [Typography](typography.md#specifications).

## Work it out in this order

1. **Name what people look at longest.** That is the main pane. It gets the space, and everything else is measured by what it takes away from it.
2. **Count the levels above it.** For each pane, ask: *Do people go back and forth here while they work?* If not, it gets no pane. Choose what fits: a group that closes, a menu, a window of its own, or a sheet for one short task.
3. **Fill it with real content,** long names included. That gives [the widths](#a-list-beside-what-is-open) and then [the first size](#the-first-size-of-a-window).
4. **List every action.** Each goes into [the menu bar](#menus-and-shortcuts). Then decide which few also stand in the window.
5. **Take the pointer away, then the keyboard.** Each job still works with the other one.

The order is a decision of this guide.

**Let the system draw the frame.** Windows that people know [look and behave in a known way](https://developer.apple.com/design/human-interface-guidelines/windows#Best-practices), and a copy that is not perfect feels broken. In SwiftUI, begin with a [`NavigationSplitView`](https://developer.apple.com/documentation/swiftui/navigationsplitview), a `List` in the [style `sidebar`](https://developer.apple.com/documentation/swiftui/liststyle/sidebar), the toolbar and a [`Settings`](https://developer.apple.com/documentation/swiftui/settings) scene. They bring materials, heights, the change between an active and an inactive window, and the keyboard. The rest of this chapter is about what they leave to you.

<!-- figure: desktop-window | one Mac window with recipes, with its parts named in small words at the side: a sidebar whose symbols and names stand on two straight lines, a list with one chosen row, the open recipe, one title on the height of the window controls, no line below the toolbar, two symbols at the trailing end. Shows that the open recipe is the only strong thing -->

## The sidebar

A sidebar answers *Where can I go?* It is read by its first letters, so everything that is not a name steps back.

- **Put places into it, not actions that belong to one item.** It is for [areas of the app or collections at the top level](https://developer.apple.com/design/human-interface-guidelines/sidebars).
- **In general, at most [two levels](https://developer.apple.com/design/human-interface-guidelines/sidebars#Best-practices).** A third one becomes a list in a pane of its own.
- **Two straight lines hold it together:** one for the symbols, one for the names. A row below another begins [on the line of the names](layout.md#align), so it needs no lines or branches to show where it belongs. If the rows of a group have no symbol, all their names start on the line of the symbols. This is a decision of this guide.
- **The titles of groups are [quiet](hierarchy.md#choose-the-title-of-a-group),** because people look for a name and not for the group. They are [short](https://developer.apple.com/design/human-interface-guidelines/sidebars#Best-practices).
- **Few rows have something [at the end](layout.md#pairs-on-one-line):** a count, or a dot where something is new. Whatever people can do with a row [appears under the pointer](#the-pointer).
- **The chosen row says where people are.** It [stays marked](https://developer.apple.com/design/human-interface-guidelines/split-views#Best-practices), also if the item was opened from somewhere else, such as a search or a menu. The second part is a decision of this guide.
- **Nothing important [at the bottom](https://developer.apple.com/design/human-interface-guidelines/sidebars#macOS).** People often move a window until its lower edge is off the screen. An account or a state may stand there if there is a second way to it, such as **Settings** in the app menu.
- **Long names:** let people make the sidebar wider. If names still get cut off, find out [what tells them apart](typography.md#line-length-and-wrapping), and show the whole name in a tooltip.
- **If people collect many places, let them [sort and remove them](https://developer.apple.com/design/human-interface-guidelines/sidebars#Best-practices).** Groups can be closed.

**Do not fix the height of its rows.** People choose [the size of a sidebar](https://developer.apple.com/design/human-interface-guidelines/sidebars#macOS) for the whole Mac. A `Label` in a system list [follows it](https://developer.apple.com/documentation/swiftui/environmentvalues/sidebarrowsize). Rows you draw yourself have to read that value. The symbols take [the accent color people chose](icons.md#platform-considerations). A [fixed color](https://developer.apple.com/design/human-interface-guidelines/sidebars#Best-practices) is for the rare one that has a meaning of its own.

**Let people hide it.** The system has [a button and the menu item](https://developer.apple.com/design/human-interface-guidelines/sidebars#Best-practices) **Hide Sidebar** for this. In SwiftUI, the item comes with [`SidebarCommands`](https://developer.apple.com/documentation/swiftui/sidebarcommands). It is [open at first](https://developer.apple.com/design/human-interface-guidelines/sidebars#Best-practices), or people do not find it. While it is hidden, the title still says where they are.

## The title and the toolbar

The strip at the top holds the window controls, the title and a few actions. It is the frame and not the content.

- **The title names what is open,** in [a few words](https://developer.apple.com/design/human-interface-guidelines/toolbars#Titles), and never the app. It also has to [tell two windows apart](structure.md#in-a-desktop-app). It appears once: if the content begins with the same words, leave the title [off the toolbar](https://developer.apple.com/design/human-interface-guidelines/toolbars#Titles). The window still has it for [the Window menu and screen readers](https://developer.apple.com/documentation/swiftui/customizing-window-styles-and-state-restoration-behavior-in-macos).
- **Three places:** what leads back and the button of the sidebar [at the leading edge](https://developer.apple.com/design/human-interface-guidelines/toolbars#Item-groupings), then the title. Common tools in the center. At the trailing end, what has to stay in sight at any width: search, the inspector, the main action.
- **Take the few actions [people use most often](https://developer.apple.com/design/human-interface-guidelines/toolbars#Actions)** with what is open. For each other one, the menu bar is enough. In general, stay within [three groups](https://developer.apple.com/design/human-interface-guidelines/toolbars#Item-groupings), or the toolbar looks cluttered. If something does not fit, [the system puts it into a menu](https://developer.apple.com/design/human-interface-guidelines/toolbars#Best-practices). [`visibilityPriority`](https://developer.apple.com/documentation/swiftui/toolbarcontent/visibilitypriority%28_:%29) says what goes last.
- **Symbols [without a border](https://developer.apple.com/design/human-interface-guidelines/toolbars#Actions),** each with [a tooltip](icons.md#give-it-a-name). An action no symbol says well, such as **Edit**, is [a word](https://developer.apple.com/design/human-interface-guidelines/toolbars#Actions).
- **No background and no line of your own.** Only the one main action, such as **Done**, is filled, with the system's [prominent style](https://developer.apple.com/design/human-interface-guidelines/toolbars#Actions). What scrolls below [goes out of focus](shape-and-depth.md#blur). In several panes, that effect has [the same height](https://developer.apple.com/design/human-interface-guidelines/scroll-views), so the panes line up. The system does this for its toolbar. [Layout](layout.md#scroll) has the reason, and the way for a bar you draw yourself.
- **Keep it something to grab.** People move a window by its frame. If you hide the toolbar, give that area a [`WindowDragGesture`](https://developer.apple.com/documentation/swiftui/windowdraggesture).

## A list beside what is open

People choose at the left and read at the right, without losing either. That is the gain over a phone, so protect both sides.

- **Give each pane the width of its content.** For the list: its longest usual name, and what stands at the end of the row. For the open item: a [line that is comfortable to read](typography.md#line-length-and-wrapping), with its margins. [Layout](layout.md#each-pane-has-its-own-grid) says which pane gives way first.
- **Set how narrow and how wide each pane can get,** so that people can drag the divider and [never lose it](https://developer.apple.com/design/human-interface-guidelines/split-views#macOS). In SwiftUI, [`navigationSplitViewColumnWidth`](https://developer.apple.com/documentation/swiftui/view/navigationsplitviewcolumnwidth%28min:ideal:max:%29) takes the smallest, the usual and the largest width. Keep [the thin divider](https://developer.apple.com/design/human-interface-guidelines/split-views#macOS).
- **When the window grows, the open item takes the room,** and its text stops at `measure`. Text beside empty space is fine, a line across the whole window is not. What is no text, such as rows with a value at the end, bars and pictures, ends as far from the trailing edge as it begins from the leading one. If all of it stops only a little earlier, the side looks forgotten: let it reach the margin, or leave clearly more room. This is a decision of this guide.
- **The first line of a pane begins below its title.** The system sets [that margin](layout.md#each-pane-has-its-own-grid), so it wins over `inset-edge` here.
- **Choosing shows at once.** One click or an arrow key marks the row and [changes the pane beside it](https://developer.apple.com/documentation/swiftui/navigationsplitview). If the content needs a moment, its title comes first, so people see that the right thing is opening. The second part is a decision of this guide.
- **A double click does the main thing,** such as opening the item in [a window of its own](https://developer.apple.com/documentation/swiftui/view/contextmenu%28forselectiontype:menu:primaryaction:%29).
- **Usually something is open:** at the start what was open last, the first time the first row, after a deletion the next row. If opening changes something, such as marking a message as read, nothing opens by itself. If nothing can be, the pane says in one line [what to choose](writing.md#empty-screens). This is a decision of this guide.
- **If several rows are chosen, the pane says how many** and shows only what works for all of them. This is a decision of this guide.
- **Details about the item go into [an inspector](https://developer.apple.com/documentation/swiftui/view/inspector%28ispresented:content:%29)** at the trailing side. It is closed until people ask for it, unless they need it for every item. When it is closed is a decision of this guide.

**The chosen row has three looks.** The system [draws them](https://developer.apple.com/design/human-interface-guidelines/focus-and-selection#Best-practices). If you draw a row yourself, you owe all three:

| The list | The chosen row |
| --- | --- |
| Has the keyboard | The accent color, with all its text light, also what is `muted` in other rows |
| Another pane has the keyboard | The fill `chosen`, the text as before |
| The window is not in front | Gray, and the sidebar [dimmer](https://developer.apple.com/documentation/swiftui/environmentvalues/appearsactive) |

In a row of the system, text in `primary` and `secondary` changes by itself. For a bar, a symbol or a gray of your own, ask [`backgroundProminence`](https://developer.apple.com/documentation/swiftui/environmentvalues/backgroundprominence) inside the row.

### The accent color

An app without an accent color of its own shows one its design never chose. People can choose one for the whole Mac, and then [it replaces yours](https://developer.apple.com/design/human-interface-guidelines/color#App-accent-colors). Yours only counts while their setting is Multicolor. So there are two cases, and both have to work:

1. **Set your own** as [`AccentColor`](https://developer.apple.com/documentation/xcode/specifying-your-apps-color-scheme) in the asset catalog. Begin with `action`, because it fills the main button.
2. **Look at everything it reaches:** [buttons, the chosen row and the symbols of the sidebar](https://developer.apple.com/design/human-interface-guidelines/color#App-accent-colors), in light and in dark. `action` is light in dark mode. If the words on a chosen row are then hard to read, take the nearest step of [your palette](color.md#two-palettes-of-gray) that carries them.
3. **Look at the main button while it is off.** If its fill still looks like the next step, give it the ordinary style until it can be pressed, as [everywhere](color.md#the-dark-button).
4. **Choose blue in System Settings and look again.** Do not paint over it.

The steps are a decision of this guide.

## The pointer

A pointer hits small things and can rest on something without pressing it. The first allows a higher density. The second is useful for what helps but would disturb if it were always there.

- **Sort the things in a row.** What people need in order to choose is always in sight: the name, a state. What they do *after* they chose a row, such as rename or close, can wait until the pointer is on the row or the row is chosen, so that it also appears for people who use the keyboard. This is a decision of this guide.
- **Nothing moves when it appears.** Keep its place free, or let it take the place of the date or the count. The name does not get shorter under the pointer. This is a decision of this guide.
- **It is not the only way.** The same action stands in [the context menu](https://developer.apple.com/design/human-interface-guidelines/context-menus#Best-practices) and in the menu bar. On a Mac with a touch display, [a tap near its place](https://developer.apple.com/design/human-interface-guidelines/pointing-devices#Touch-support-for-hidden-controls) shows it, and the choice stays as it was.
- **What can be pressed answers with `hover`,** the whole row and without gaps between two rows. In a gap, the fill disappears for a moment, which is [distracting](https://developer.apple.com/design/human-interface-guidelines/pointing-devices#Standard-pointers-and-effects) in the bars of an iPad. A row does not [grow under the pointer](https://developer.apple.com/design/human-interface-guidelines/pointing-devices#Customizing-pointers) either, because it would cover its neighbors. The `hover` fill comes and goes without a transition, also after a press. Otherwise a trail follows the pointer down the list. This is a decision of this guide.
- **The arrow stays an arrow,** also over a button. It changes [for what it means](https://developer.apple.com/design/human-interface-guidelines/pointing-devices#Pointers): text, a link, an edge to drag. The system does this for its own parts.
- **A tooltip says what the control does,** in [a short phrase](https://developer.apple.com/design/human-interface-guidelines/offering-help). It does not repeat a name people can already read, and nothing they need stands only there.
- **What opens because the pointer rests on it waits [0.3 to 0.5 seconds](https://www.nngroup.com/articles/timing-exposing-content/).** A pointer that is only passing opens nothing. The hover fill itself does not wait.

## Menus and shortcuts

The menu bar is the list of everything the app can do. People [look there](https://developer.apple.com/design/human-interface-guidelines/the-menu-bar#App-specific-menus) for commands, above all in an app that is new to them, and see each shortcut on the way.

1. **Put every action from your list into a menu,** also the ones in a toolbar or a context menu. [Structure](structure.md#in-a-desktop-app) has the rule.
2. **Take the standard menus in [their order](https://developer.apple.com/design/human-interface-guidelines/the-menu-bar#Anatomy).** New things go into File, what changes the look of the window into View. Your own menus stand between View and Window and [follow what the app holds](https://developer.apple.com/design/human-interface-guidelines/the-menu-bar#App-specific-menus): **Recipe**, not **Actions**.
3. **Take the [known shortcut](https://developer.apple.com/design/human-interface-guidelines/keyboards#Standard-keyboard-shortcuts) if there is one:** Command-N for a new item, Command-F to find, Option-Command-F for the search field, Command-comma for settings.
4. **Invent shortcuts [only for what people do often](https://developer.apple.com/design/human-interface-guidelines/keyboards#Custom-keyboard-shortcuts),** with Command, then Shift, seldom Option and not Control.
5. **Write what will happen now.** The item says [**Hide Sidebar** or **Show Sidebar**](https://developer.apple.com/design/human-interface-guidelines/the-menu-bar#View-menu), and **Undo Delete** [names what comes back](https://developer.apple.com/design/human-interface-guidelines/the-menu-bar#Edit-menu). An ellipsis says that [a question follows](https://developer.apple.com/design/human-interface-guidelines/menus#Labels).
6. **Dim what cannot be used now, never hide it.** In a context menu it is [the other way around](controls.md#when-the-button-cannot-work-yet).

**A context menu is short.** It has [the few things people most likely want](https://developer.apple.com/design/human-interface-guidelines/context-menus#Best-practices) with this one item, in at most about three groups, and no shortcuts. If one kind of row has such a menu, all of them do.

In SwiftUI, a [`CommandMenu`](https://developer.apple.com/documentation/swiftui/commandmenu) is a menu of your own, a [`CommandGroup`](https://developer.apple.com/documentation/swiftui/commandgroup) adds to a standard one, and [`keyboardShortcut`](https://developer.apple.com/documentation/swiftui/view/keyboardshortcut%28_:modifiers:%29) gives an item its shortcut.

## Settings

A window for what people [set once and rarely change](https://developer.apple.com/design/human-interface-guidelines/settings#General-settings). First ask whether each setting is needed: choose [a good default](https://developer.apple.com/design/human-interface-guidelines/settings#Best-practices), and leave to the Mac what [the Mac already asks](https://developer.apple.com/design/human-interface-guidelines/settings#Best-practices). What belongs to the current task, such as sorting, stays [at that task](https://developer.apple.com/design/human-interface-guidelines/settings#Task-specific-options).

- **It opens from the app menu and with Command-comma,** and [not from a toolbar](https://developer.apple.com/design/human-interface-guidelines/settings#macOS).
- **It is a window of its own,** with [panes in a toolbar](https://developer.apple.com/design/human-interface-guidelines/settings#macOS) that always shows which one is open. The title is the name of the pane. With only one pane there is no toolbar, and the title is the [name of the app and **Settings**](https://developer.apple.com/design/human-interface-guidelines/settings#macOS). It opens where people were last. In SwiftUI, a `TabView` in the [`Settings`](https://developer.apple.com/documentation/swiftui/settings) scene builds it.
- **Name a pane after what people want to change,** not after a part of the code: **Notifications**, not **Services**. This is a decision of this guide.
- **The window is [as high as its pane](https://developer.apple.com/design/human-interface-guidelines/settings#macOS).** All panes have one width, so only the lower edge moves, which is a decision of this guide. It neither minimizes nor zooms.
- **One line for the names, one for the values.** A `Form` with the [style `grouped`](https://developer.apple.com/documentation/swiftui/groupedformstyle) does this: names at the leading side, controls at the trailing one. Keep the window narrow enough that the eye finds the way across. That width is a decision of this guide: try the longest name and its control on one line, and add no more than the margin.
- **A change works at once,** without **Save**. A value that only works as a whole, such as the address of a server, takes effect when people press Return or a button beside it, and says whether it worked. If a change cannot be undone or concerns other people, it asks first. This is a decision of this guide.
- **An explanation stands below its setting,** only where the name leaves a question open, in [one sentence](writing.md#say-it-once).

## A quick search over the window

A small panel for people who know where they want to go: they press a shortcut, type three letters and press Return. It covers the window for a few seconds, and their place behind it does not change. Everything here without a link is a decision of this guide.

**Decide whether you need one.** The field in the toolbar is [the known place](search.md#choose-the-place). A panel is worth it if people often jump between far places of the app, or if the sidebar is usually hidden. It never replaces the field or the menus, because nobody can see that it exists. So **Quick Search…** stands in a menu with its shortcut.

- **It lies over the window and is no window of its own.** [A floating panel is no place for fields to type into](https://developer.apple.com/design/human-interface-guidelines/panels#Best-practices), and a quick search belongs to one window.
- **Only its own words can be read.** A menu is small, but this panel lies in the middle of a window full of words, and lines cut off at its edge read on into its rows. So its ground is `floating` and opaque, and the window behind it goes out of focus, as [behind a sheet](shape-and-depth.md#blur). In a picture, read along the edge of the panel: no word outside it can be read. One field stands across its top, the results below. The words in the field and the names in the rows start on one line, and the fill of the chosen row [reaches outward](layout.md#align).
- **The field never moves.** The panel hangs from a fixed line in the upper part of the window and grows downward with its results. If it were centered, the field would jump with each letter.
- **Its width comes from the longest usual row,** and ends at `measure`. In a narrow window, it keeps `inset-edge` from both sides. If one of its edges falls on the divider of a pane, or almost, change the width: two edges on one line look like one thing.
- **Its height ends above the lower edge of the smallest window.** What does not fit scrolls, and [a row that is cut off](layout.md#scroll) shows that there is more.
- **It is useful before the first letter.** It shows [what was opened last](search.md#the-moments-of-a-search). The first row that is not the place where people already are is chosen.
- **One line for each row,** and at its end only what tells two rows apart, such as a folder or a day. So it finds names and what stands at the end of the row, not words inside the content. Those belong to the field in the toolbar. If this panel is the only search, it finds those words too, below all names. The [order](search.md#order-the-results) and the [color of the match](search.md#show-why-a-result-is-there) are those of every search.
- **It is there at once.** People open it many times a day, so it gets no scene, only [the usual way in](motion.md#specifications).

| Key | What it does |
| --- | --- |
| Arrow up, arrow down | Choose a row, while [typing goes on in the field](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/) |
| Return | Opens the row and closes the panel. Focus goes to what has opened |
| Escape, or a click outside | [Closes it](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/). Focus is [where it was](accessibility.md#where-focus-goes), with the same selection |
| The shortcut again | Closes it, too |

<!-- figure: desktop-quick-search | the same panel three times over a window that is out of focus: before typing, with the quiet title Recently opened and six rows; after three letters, with two rows, found letters dark and the rest gray; nothing found, with one sentence. A thin guide line runs through all three at the height of the field. Shows that the field stays and only the lower edge moves -->

## The first size of a window

The first size is seen once, because the system [restores the one people chose](https://developer.apple.com/documentation/swiftui/scene/defaultsize%28width:height:%29). It decides the first impression, and people judge by it what kind of app this is. So calculate it from the content and not from your own display:

1. **Width:** the usual widths of all panes that are open at first, one beside the other. For the main one, that is `measure` with its margins.
2. **Height:** the first answer and enough below it that people see how it goes on. A list that ends exactly at the edge [looks finished](https://www.nngroup.com/articles/illusion-of-completeness/).
3. **Look for empty areas.** If one pane is mostly empty, the window is too large. The rule was written [for windows in visionOS](https://developer.apple.com/design/human-interface-guidelines/windows#visionOS-windows), and this guide takes it over for the Mac.
4. **Try it on the smallest display** you support, with the menu bar and the Dock. All of it fits. [`defaultWindowPlacement`](https://developer.apple.com/documentation/swiftui/scene/defaultwindowplacement%28_:%29) knows how much room there is.
5. **Smallest size:** make the window narrower until the sidebar is gone and the main pane still works. The content sets this limit, and the window [follows it](https://developer.apple.com/documentation/swiftui/windowresizability/contentminsize) by default.
6. **Zoom:** a click on **Zoom** in the Window menu goes to [a size that suits the content](https://developer.apple.com/design/human-interface-guidelines/the-menu-bar#Window-menu), not to the whole display. In SwiftUI, that is [`windowIdealSize`](https://developer.apple.com/documentation/swiftui/scene/windowidealsize%28_:%29).

Where a step has no link, it is a decision of this guide.

## Platform considerations

**iPadOS.** The same structure fits a wide window: sidebar, list, open item, and [search in the same place](https://developer.apple.com/design/human-interface-guidelines/search-fields#iPadOS-macOS). Three things change. What people press gets [the size for a finger](layout.md#platform-considerations). Nothing waits for a pointer, so the actions of a row are in a swipe and a context menu. And the menu bar [is hidden](devices.md#ipad), so every function is in the interface.

**Windows and Linux.** This chapter does not cover them. Take the frame, the menus and the shortcuts from the guidelines of that system.

**Web.** A web app in a wide window can use the panes, the rows and the pointer from here. The frame and most shortcuts [belong to the browser](structure.md#how-the-structures-differ). What appears on hover [also appears on focus](controls.md#platform-considerations).

## Check

1. Blur a picture of the window. Is the open item the strongest area, and not the sidebar or the toolbar?
2. Lay a ruler on the sidebar. Is there one line for the symbols and one for the names?
3. Move the pointer slowly down a list. Does any name shift or get shorter? Does the fill flicker between two rows?
4. Click into another app. Does the window step back, and is the chosen row gray?
5. Put the mouse away. Choose a place, an item and an action, open settings, use the quick search and come back to where you were typing.
6. Go through your list of actions. Is each in the menu bar, and does each control that is only a symbol have a tooltip?
7. Make the window as small as it goes, then as large as the display. Is something cut off? Does a line of text run across the whole width?
8. Scroll each pane halfway. Does everything [go out of focus or behind an edge](layout.md#scroll) below the toolbar?
9. Change the sidebar size and the accent color in System Settings. Does the app follow?
10. Delete the saved state and open the app on the smallest display. Is the first window whole, and without a large empty area?
11. Move the window until its lower edge is off the screen. Is anything important gone?

## Related

- [Devices](devices.md#mac): opening, leaving and returning on a Mac
- [Structure](structure.md#in-a-desktop-app): windows, tabs and commands
- [Layout](layout.md#each-pane-has-its-own-grid): panes, their columns and what gives way
- [Search](search.md): the moments, the order and the rows of a search
- [Accessibility](accessibility.md#work-without-a-pointer): work by keyboard
- Apple: [Designing for macOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos), [Sidebars](https://developer.apple.com/design/human-interface-guidelines/sidebars), [Toolbars](https://developer.apple.com/design/human-interface-guidelines/toolbars), [Split views](https://developer.apple.com/design/human-interface-guidelines/split-views), [The menu bar](https://developer.apple.com/design/human-interface-guidelines/the-menu-bar), [Settings](https://developer.apple.com/design/human-interface-guidelines/settings), [Pointing devices](https://developer.apple.com/design/human-interface-guidelines/pointing-devices)
