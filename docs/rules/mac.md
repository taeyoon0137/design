<!-- chapters: desktop, devices, structure, layout -->
# Mac window

Show more to save steps. Keep the system frame. Test keys and pointer separately per job.

| Situation | Rule |
| --- | --- |
| Several levels | In `NavigationSplitView` give the longest task most room. Add panes only for revisited levels. |
| A sidebar | Open the sidebar initially. List only destinations. Give level three its own list pane. Allow hiding via `SidebarCommands`. Use `Label` in a sidebar `List` for system size and accent. |
| Sidebar rows | Align icons and names separately. Indent children to the name column. Align iconless groups with icons. Use short quiet group titles. Mark the open place even after search. |
| Many places or long names | Let people sort and remove places and widen the sidebar. Keep distinctive words. Show full names on hover. |
| Pane widths | Fit the longest usual name and row end with `navigationSplitViewColumnWidth(min:ideal:max:)`. Keep thin dividers and system gaps below titles. Widen the item pane. Cap text at {{measure}}. Match row, bar and image margins or leave clearly more trailing space. |
| Opening a list | If opening changes data, select nothing. Otherwise open the last item, the first on first use or the next after deletion. If none opens, say what to choose. |
| List | One click or arrow key marks the row and updates the adjacent pane at once, title first if slow. Double-click for the main action. |
| Several chosen rows | Show the count and only actions that work for all. |
| Details of an item | Keep the trailing `inspector` closed until requested unless every item needs it. |
| Custom selected row | Read `backgroundProminence`. If the list has focus, use light text throughout on the accent. If another pane has focus, fill with [`chosen`](color.md) and change only step 15 text to `muted`. Inactive windows gray the selection and dim the sidebar. |
| App accent | For Multicolor use `action` as `AccentColor` or the nearest legible gray. Test buttons, selections and sidebar icons in both themes. Honor user accents. Keep meaningful sidebar colors. |
| App preferences | Restore the last [Settings](settings.md) pane. For one pane use the app name plus Settings as title and no toolbar. Disable minimize and zoom. Fit the longest name, control and margins in one width. |
| Window title | Name the open item once. If content repeats it, hide only the toolbar title. Keep it for speech and menus. |
| Frequent actions | Aim for up to three system toolbar groups. Lead with Back, sidebar and title. Center tools. End with search, inspector and main action. Make only that action prominent. Give borderless icons tooltips. Add no toolbar fill or line. Rank overflow with `visibilityPriority`. For hidden toolbars add `WindowDragGesture`. |
| A command | Include every action in the [menu bar](menu.md). Dim unavailable items. In context menus omit them. Cut, Copy and Paste may stay dim. |
| A custom menu | Use `CommandMenu` between View and Window. Name it for content, like Recipe. |
| Shortcuts | Keep Command-N (New), Command-F (Find), Option-Command-F (search), Command-comma (Settings). Return confirms the likely safe choice. Escape cancels. Add shortcuts only for frequent actions. Use Command, then Shift, rarely Option, never Control. |
| Hovering over a row | Apply `hover` instantly across the row without gaps, growth or fading. Offer actions like Rename on hover, on selection and in context menus. Never shift or shorten names. |
| Still pointer | Delay opening on hover by 0.3 to 0.5 s. Keep the arrow over buttons. |
| Small controls | Make targets at least 28 by 28 pt. For touch enlarge only targets. Tapping near hidden controls reveals them without changing selection. |
| The bottom edge | It may be offscreen. Keep important things away except the chat field or its replacement. |
| First launch | Fit usual panes above the Dock on the smallest display. Show just beyond the first answer (`defaultWindowPlacement`). Later restore windows. |
| Smallest window | Hide the sidebar. Keep the main pane usable. Zoom fits content. |

For frequent jumps or a usually hidden sidebar, add [Quick Search…](../guide/desktop.md#a-quick-search-over-the-window) by menu and shortcut alongside [search](search.md). Blur behind the opaque `floating` panel. Fix the field near the window top. Grow results below it. Align names with input. Fit the longest usual row up to `measure` with `inset-edge` side margins. Resize if a side aligns or nearly aligns with a divider. Hint at more with a partial row. Search names and row ends, then content only if no other search exists. Show recents. Select the first place other than the current one. Arrows select while typing. Return opens and focuses the item. Escape, outside click or the shortcut closes and restores focus and selection.

[Second window](navigation.md) · [Saving and closing](other-devices.md) · [App tokens](app-tokens.md)
