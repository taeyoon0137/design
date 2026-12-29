<!-- chapters: desktop, devices, structure, layout -->
# Mac window

Show more to save steps. Keep the system frame. Test keys and pointer separately per job.

| Situation | Rule |
| --- | --- |
| Several levels | In `NavigationSplitView` give the longest task most room. Add panes only for revisited levels. |
| Sidebar | Start open. List only destinations. Give level three a list pane. Allow hiding via `SidebarCommands`. Use `Label` in a sidebar `List` for system size and accent. |
| Sidebar rows | Align icons and names separately. Indent children to the name column. Align iconless groups with icons. Use short quiet group titles. Mark the open place even after search. |
| Long lists or names | Allow sorting, removal and sidebar widening. Keep distinctive words. Reveal full names on hover. |
| Pane widths | Fit the longest usual name and row end with `navigationSplitViewColumnWidth(min:ideal:max:)`. Keep thin dividers and system gaps below titles. Widen the item pane. Cap text at {{measure}}. Match row, bar and image margins or leave clearly more trailing space. |
| Opening a list | Select nothing if opening changes data. Otherwise open the last item, first on first use, next after deletion. If none opens, say what to choose. |
| List | Click or arrow key selects and updates the next pane at once, title first if slow. Double-click for main action. |
| Selected rows | Show count and shared actions only. |
| Details | Hide the trailing `inspector` until requested unless always needed. |
| Custom selected row | Read `backgroundProminence`. In focused lists use light text on accent. When focus moves to another pane use [`chosen`](color.md), changing only `pale` text to `muted`. In inactive windows gray the selection and dim the sidebar. |
| App accent | For Multicolor set `AccentColor` to `action` or the nearest legible gray. Test buttons, selections and sidebar icons in both themes. Honor user accents. Keep meaningful sidebar colors. |
| Preferences | Restore the last [Settings](settings.md) pane. Title single panes “App Name Settings” and omit the toolbar. Disable minimize and zoom. Fit the longest name, control and margins. |
| Window title | Name the open item once. Keep duplicate toolbar titles only for speech and menus. |
| System toolbar | Aim for up to three groups. Lead with Back, sidebar and title. Center tools. End with search, inspector and main action. Make only that action prominent. Give borderless icons tooltips. No fill or line. Rank overflow via `visibilityPriority`. If hidden, add `WindowDragGesture`. |
| [Inactive toolbar line](../guide/desktop.md#a-line-under-the-title-bar) on macOS 26+ | Hide only the background. Grow each pane’s fade with scroll (0–24 pt). Keep titles clear. |
| Commands | Put all actions in the [menu bar](menu.md). Dim unavailable ones. Omit them in context menus. Cut, Copy and Paste may stay dim. |
| Custom menu | Use `CommandMenu` between View and Window. Name it for content, like Recipe. |
| Shortcuts | Keep Command-N (New), Command-F (Find), Option-Command-F (search), Command-comma (Settings). Return confirms the likely safe choice. Escape cancels. Add only for frequent actions. Use Command, then Shift, rarely Option, never Control. |
| Row hover | Apply `hover` instantly across the row without gaps, growth or fading. Offer actions like Rename on hover, on selection and in context menus. Never shift or shorten names. |
| Still pointer | Delay opening on hover by 0.3 to 0.5 s. Keep the arrow over buttons. |
| Small controls | Make targets at least 28 by 28 pt. For touch enlarge only targets. Tapping near hidden controls reveals them without changing selection. |
| The bottom edge | It may be offscreen. Keep important things away except the chat field or its replacement. |
| First launch | Fit usual panes above the Dock on the smallest display. Show just beyond the first answer (`defaultWindowPlacement`). Later restore windows. |
| Smallest window | Hide the sidebar. Keep the main pane usable. Zoom fits content. |

For frequent jumps or a usually hidden sidebar, add [Quick Search…](../guide/desktop.md#a-quick-search-over-the-window) by menu and shortcut alongside [search](search.md). Blur behind the opaque `floating` panel. Fix the field near the window top. Grow results below it. Align names with input. Fit the longest usual row up to `measure` with `inset-edge` side margins. Resize if a side aligns or nearly aligns with a divider. Hint at more with a partial row. Search names and row ends, then content only if no other search exists. Show recents. Select the first place other than the current one. Arrows select while typing. Return opens and focuses the item. Escape, outside click or the shortcut closes and restores focus and selection.

[Second window](navigation.md) · [Saving and closing](other-devices.md) · [App tokens](app-tokens.md)
