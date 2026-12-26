<!-- chapters: arrangements, hierarchy, controls, color, layout, web-files, planning, accessibility -->
# Schedule

People judge duration by length and position. Draw bookings and gaps to scale. Leave {{space.6}} between the page head and an axis directly below. Blur a screenshot to check the time axis. Do bookings stand out? Can you see gaps without color?

| What | Rule |
| --- | --- |
| Entering a time freely | Offer common times. Start the time picker (`input type="time"` on web) at a likely time. Try quarter hours if exact minutes don't matter. |
| Booking a time | Keep the day and its times visible, [`gap-part`](../tokens.yaml) apart. If lengths or gaps matter use an axis with filled bookings. Otherwise show one day's [slots](choose.md) side by side. In a grid disable taken slots and use `muted` text without fill. Commit only on a button naming the booking. |
| A chosen option is no longer possible | Switch automatically only if the lost choice was an untouched default. Keep valid answers. Clear the lost choice, disable it and explain why. Ask again on the button, as in **Choose a time** after a day change. |
| Picking a nearby day | Use a calendar or a full-width week (`.days`). Leave `gap-group` below the title, which can name the chosen date. On unchosen days check that the weekday is closer to its number than to the title. |
| A chosen day | Leave days unfilled. Circle the chosen number with a 1.5 px ring in the `text` color. Start with a circle {{size.small}} wide. Recheck spacing for custom cells. Make each whole cell a button including the weekday (`small` before the number in `span`). Set `aria-pressed` to true only on the chosen day. Use `disabled` for unavailable days. |
| Finding an event by name or date | Use a [list](list.md). Show each month once as a strong `muted` heading. Nest events by day. Omit repeated dates. Use `text` for names and day numbers, step 15 for weekdays and times. In timetables time leads in `text`. Keep past dates readable at step 15 or darker. |
| A delay is expected | Use a gray [tag](color.md). Combine state and value. |
| Something is late or has failed | Use a red tag with state and value. Use gray instead on light `surface` pages for contrast. |
| Comparing people or places | Align the column of `muted` hour labels with the start of the title. Give each person or place a lane. Fit three lanes across on phones. Widen `--lane` for long times. Scroll extras sideways behind fixed hours. Use strong `caption` for lane names 20 px above the first hour line. Keep lane details paler than lane names and in regular weight at the same size. |
| Short entries | Start with {{size.control}} of height per half hour. End blocks {{space.1}} early to separate them. Increase `--hour` for all lanes until the shortest block is at least a control high after that gap. Never stretch one block for words. |
| My entries | In `.entry.mine` use `<span><span>Title</span> <strong>Mine</strong></span>`. Keep Mine visible and spoken. Until the entry ends, keep Mine strong and all text in `on-action` on `action`. Only mine gets that fill. |
| Taken time | Use `fill` for other people’s bookings. In `caption` put title first, then owner. Use `div` for read-only entries and `button type="button"` for edits. For small edits open a popover there or a [sheet](sheet.md) when narrow. |
| Free time | Leave it unboxed. Show Free in `muted` with a plus and thin hour lines in step 4 (`line` for more contrast). On press offer start and end within the gap, defaulting to usual length. |
| Intervals | In the first `span` name the booking and owner or say Free. If they fit, put both times on one line in a second `span`. Always include visible words, both times and any owner in `aria-label`. If the main answer is hard to see, say it in the title or remark, as in `Free until 3`. |
| Today | Draw a thin `alert` line for now over all lanes with a dot and the time at its start. Check its visibility on every fill. Keep Free below the line. Open at page start. Scroll just enough to show now. |
| Time passes | Hide elapsed gaps. Move the start of ongoing gaps to now on the axis, in words and in fields. Make past entries read-only with regular step 15 text. Use `muted` on `chosen` so my past entries stay legible. |

Use decimal hours (13.5 is 1:30 PM). Set `--first` and `--last` on `.axis`. Set `--now` inline on today’s `.axis` all day, even outside the displayed hours. In `ul.hours` set `--at` on each hour's `li`. While the current time is on the axis, show it in `li.now` and give its `--at` the same value as `--now`. On opening use `document.querySelector('.hours > .now')?.scrollIntoView({block: 'nearest'})`. Put `h3` then a `div` in each `.lane`. Set `--from` and `--to` on `button.gap` and `.entry`. Use `type="button"` for gaps. Update `--from` to now for ongoing gaps only. Mark ended bookings `div.entry.past`, even `.mine`.

[Arrangements](../guide/arrangements.md#time-on-an-axis)
