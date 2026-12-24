---
bump: minor
---
Under a `.top`, content now goes on behind the bar, paler and softer the higher it gets. No strip lies behind the bar, and as much shows in dark as in light. The new token `blur-top` holds its blur, and [Layout](https://design.taeyoon.xyz/layout#the-bar-at-the-top) says how to find the values. A sheet that only lists places or choices can have its `h2` in the `.top`, on one line with a small Close button that shares its center with the corner of the sheet. When a sheet opens, give its title `tabindex="-1"` and `autofocus` unless it has a field, so the ring no longer lands on Close.
