# Shape and depth

Using corners, layers, shadows and blur to show what kind of thing something is and what lies in front.

Corners say [which things are of one kind](https://fluent2.microsoft.design/shapes). Depth says [what lies in front](https://atlassian.design/foundations/elevation) and has the attention now. Words in `code` are roles from [Color](color.md#specifications) or sizes from the [tables below](#specifications).

## Best practices

**Start with a rounded square,** unless the project [chose another shape](#rounded-square-or-fully-round). Buttons, fields, choices and groups all have it. Fully round is kept for a [short list](#rounded-square-or-fully-round), so it can stand out. This is a decision of this guide. [Circles and pills serve only a few uses](https://fluent2.microsoft.design/shapes), and tags are not among them here: they are rounded squares. On Apple platforms, the controls of the system [are rounder](https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass).

**Give one kind of thing one corner.** Choose the corner [by what the thing is](https://atlassian.design/foundations/radius), not by its height. On the Mac, the taller buttons of the system, too, keep [the corner of the others](https://developer.apple.com/design/human-interface-guidelines/buttons), so they still look like one set.

**Keep the shape when something is chosen.** It changes its fill, edge or text, never its corners. This is a decision of this guide. The web files do the same for what is pressed or disabled.

**Give a shadow to what lies over other content,** such as [a menu, a dialog or a floating button](https://atlassian.design/foundations/elevation). For a group on the page, [space or a line is enough](https://atlassian.design/foundations/elevation), or a [fill](layout.md#when-space-is-not-enough).

**Use blur for "behind" and "changing".** Never blur what people should read. In a study, people [disliked looking at blurred things](https://www.cvast.tuwien.ac.at/sites/default/files/bibcite/168/kos_vissym2002.pdf), and its authors advise to keep everything important sharp.

## Rounded square or fully round

**This is a choice, not a level.** The table is the default of this guide. If the project chose another shape, such as round main buttons, follow it and report no fault. What holds for every choice: one job has one shape, [buttons side by side](#rounded-square-or-fully-round) share it, it stays when something is chosen, and corners inside each other [fit](#corners). This line is a decision of this guide.

Without another choice, take the first row that fits:

| Question | Shape |
| --- | --- |
| Does the operating system draw it, or is it a radio button, a switch or the grip of a slider? | Leave it as it is |
| Is it the photo or the initials of a person? | Fully round |
| Is it a count, with only a number inside? | Fully round |
| Is it the chosen day in a calendar, with only the number inside? | Fully round |
| Is it a button that floats over content, such as a list, a map or a photo? | Fully round |
| Is it a button that only filters what a list shows? | Fully round |
| Does it send what a person has just written, such as a message or a comment? | Fully round |
| Anything else | Rounded square |

[Round pictures](https://atlassian.design/components/avatar/usage) stand [for people](https://fluent2.microsoft.design/shapes). The [count of unread notifications](https://developer.apple.com/design/human-interface-guidelines/notifications) on an app's icon is a small oval. That badge should not be imitated, so a count inside a screen should not look like one.

**Cases that are easy to confuse:**

- **The main button is a rounded square,** also when it is as wide as the screen or stands in a bar at the bottom. A button that starts something new, such as **New task**, floats over the list and is fully round.
- **Close is a rounded square,** with or without a fill.
- **A filter is not a view or a choice.** A filter narrows one list. A segmented control switches views, and a time or a size becomes part of what people order. Both are rounded squares.
- **A day with its weekday in the same cell** is a rounded square. Only a number alone is round.
- **A day in a calendar has no drawn shape before it is chosen.** Its hover, press and focus use the same circle, so the shape never changes.
- **A tag with words,** such as **New** or **Draft**, is a rounded square.
- **A company or an app is not a person.** Its picture [is a square](https://atlassian.design/components/avatar/usage) with rounded corners, unless the company publishes its icon in another form.
- **Save and Submit at the end of a form** are main buttons. Send belongs to a message, a comment or a post.
- **A notice, a small player or a search field on a map** floats, but it is no button. It is a rounded square.

**Buttons side by side share one shape.** This is a decision of this guide. If one of them would be round and the other not, the default decides: the whole row is rounded squares. Send is the exception: it stays round, whatever stands beside it.

<!-- pending: decision | the shape of the buttons beside a round Send -->

<!-- figure: two-shapes | left: the review of a document where the filters and the main button are both pills; right: the filters, the faces and the floating add button round, and the main button a rounded square | two shapes tell people two kinds of things only if one of them is rare -->

## Corners

**A bar or a field that floats at the bottom of a round screen has its own steps.** There, the question is not how round it is but how far it stands from the edge. Go to [At the bottom of the screen](#at-the-bottom-of-the-screen).

For everything else, decide in this order:

1. **Does it sit in the corner of another shape, with the same gap on both sides?** Both corners [share one center](https://developer.apple.com/documentation/swiftui/concentricrectangle), so the inner corner is the outer corner minus the gap. If the gap is as large as the outer corner, nothing is left to round. Go on to step 3.
2. **Does it wrap controls closely, as a menu does?** Its corner is theirs plus the gap. [Focus rings](https://atlassian.design/foundations/radius) are drawn this way, too.
3. **Is it a button or a segmented control lower than a full-size one?** Its corner is `xs`. Smaller parts have [smaller corners](https://fluent2.microsoft.design/shapes) elsewhere, too. Here this also keeps a small button from looking like a filter, which is a decision of this guide.
4. **Everything else** takes a size from the [table](#specifications).

<!-- pending: decision | the corner of a tag with words. It is lower than any button, and xs would make it look fully round. No token yet. The part takes the corner of a checkbox, which is about as high -->

**Good:** a button stands {{inset.edge}} inside a sheet with a corner of {{radius.lg}}. The corner minus the gap is {{radius.sm}}, which is `sm`. This is why `lg` has its value.

**Bad:** a picture with a corner of 14 px, 6 px inside a frame that also has 14 px. The two curves have different centers. Give the picture 8 px.

- **What reaches the edge of the screen needs [no round corners](https://fluent2.microsoft.design/shapes) there.** Where the screen itself is round, as on an iPhone, let the system draw the [curve of what touches the edge](https://developer.apple.com/documentation/swiftui/concentricrectangle).
- **A group with a fill and only one row takes `sm`,** from two rows on `md`. A single row looks too round with the larger corner. This is a decision of this guide.

<!-- figure: nested-corners | left: outer and inner corner with the same value, strip swelling in the corner; right: inner corner reduced by the gap, strip even | how to calculate a nested corner -->

### At the bottom of the screen

A bar or a text field at the bottom of a phone often stands further from the edge than the content above it. Four things decide how far. Ask each of them about your screen, because on another device or in another state some of them fall away:

| What acts on the bar | When it holds | What it asks for |
| --- | --- | --- |
| **The corner of the screen** | Most phones have round corners. An iPhone with a Home button has square ones | A round corner curves toward the bar and narrows the gap there. The bar has to move inward. A square corner asks for nothing, and neither does a round one that the bar does not reach, because the system already leaves room beside it or [a bar of its own stands there](devices.md#iphone) |
| **What happens at the edge** | Swiping up from the bottom is a gesture of the system. A Home button takes it off the screen | Keep the bar out of the way of the gesture |
| **The other bars** | Bars take turns in one place, in your app and between apps | The new one stands where the old one stood, so that eyes and thumbs find it again |
| **The content** | Always | Without another reason, the bar lines up with the margin of the content |

**Let the system place it if you can.** Put the button or the text field into the bottom toolbar of the system. Use [standard components](https://developer.apple.com/design/human-interface-guidelines/toolbars) there, and [no typed copies of their sizes](https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass). The system then keeps the distance, also when the keyboard opens and on the next device. **If the toolbar can hold it, you are done:** write no distance at all and skip the steps.

The steps below are only for a bar or a field that the system cannot place, and whose ends are half circles.

**[A card in the place of the field](conversation.md#ask-for-an-approval) takes the margin of the page,** the same at the side and below. It holds sentences and choices, so it needs the width. Its corners are no half circles and can [follow the corner of the screen](https://developer.apple.com/documentation/swiftui/concentricrectangle), so it does not have to move inward like a bar. The field and the card then have different widths in one place, each for its reason. This is a decision of this guide. For any other shape, set the distance by eye, as below.

**Never take the distance from another app.** It is what came out for the height of that bar and for what lay beside it. Change one of the two, and the same distance is wrong. Take the way to it instead:

1. **Look at the edge it stands at.** At the top of an open keyboard, the bar belongs to the keyboard. That edge is straight, and the usual margin of the screen is enough, at the side and at the bottom. The next steps do not apply. While the keyboard opens and closes, let the gap move with it from one value to the other, so that it never jumps. For a screen with square corners, read [the part below](#a-screen-with-square-corners). In a round corner that margin is not enough: the screen curves toward the bar, and the ends of the bar are as round as they can be.
2. **Make the distance at the side and at the bottom the same.** Keep [even margins](https://developer.apple.com/design/human-interface-guidelines/live-activities) between a rounded shape and the edge around it. If one of the two has to change, both change.
3. **Give bars that take turns the same center.** Look at the circle that makes the round end. When a low bar replaces a high one, the center of that circle stays where it is, and the gap becomes larger. So the gap is calculated: *gap = distance from the center to the edge − half the height of the bar you are placing*. It never falls below a smallest gap. Without that limit, a high bar, or one that grew with larger text, would end up at the edge. This one gap goes to the side and to the bottom. A field that grows with its text takes its height with one line. While it grows, the gap and the round corners stay.
4. **Take the center from the bar it takes turns with.** This is the center of the round end of that bar, not the center of the corner of the screen. For a bar of your own, calculate it from its height and its gap. For a system bar, ask the system from iOS 27.1 on: `edgeInsets(for: .bar(onEdge: .bottom, extent: height))` on the window gives the gap of a bar of that height. The gap plus half of the height is the center. Ask a second time with a height that is far too large, and you get the smallest gap the system keeps. Before iOS 27.1 the code cannot read it: the frame of a `UITabBar` is as wide as the screen and not the round shape people see. There, measure the round end in a picture of your running app, and keep the center as one named value, with the device and the system version you measured. Measure again on other devices and after a new system version. Until you have measured, the screen is not finished: say so. Neither a guess nor the usual margin may stand in for the value.

**If there is no other bar,** or the ends are not half circles, move the bar inward by eye until the gap in the corner no longer looks narrower than beside it.

#### A screen with square corners

The iPhone SE has a Home button, and iOS 27 runs on it. Go through the four things again. Nothing in the corners narrows the gap. There is no gesture at the bottom edge to avoid. What is left is the content.

**So a bar or field you place yourself lines up with the content, and the gap below is as wide as the margin at the side.** This is the usual margin of the screen. A field that is narrower than everything above it would need a reason, and here there is none: people see an edge that almost lines up. The keyboard changes nothing at the sides, because the edge below was straight before it opened. The field only moves up.

**Ask for the corner, not for the name of the device.** On an iPhone, a safe area of 0 at the bottom while the keyboard is closed means that there is no home indicator, and that the corners are square. So the same code has two cases: the steps above for a round screen, the usual margin for a square one and above the keyboard.

**A bar the system places stays where the system puts it.** On the iPhone SE, iOS keeps the wide gap of the round screens for its tab bar and its toolbar, and Messages does the same with its field. We looked at both on a square screen and chose the one that lines up. This is a decision of this guide and differs from what iOS does. This holds as well when your field takes the place of a system bar. The two then have different widths, so let the change of the page carry the one into the other, and film it.

**A shape that follows the corner does need care here.** `ConcentricRectangle` takes a square corner as it is, and a round card becomes a hard box. Give it a smallest radius: `ConcentricRectangle(corners: .concentric(minimum: 20))`, with the radius of your other cards.

<!-- figure: square-corner | one message field with the usual margin and with the wide one, each on a screen with square and with round corners | in the round corner the usual margin breaks; in the square one it lines up with the content and the wide one does not -->

Measure from the edge of the screen, not from the safe area. SwiftUI adds the safe area by itself, so let the bar ignore it at the bottom, but not the keyboard. With the keyboard open, the bottom is measured from the top of the keyboard.

**See the first two steps in Messages on an iPhone.** With the keyboard closed, the message field stands at the end of the screen, far from the side and just as far from the bottom. With the keyboard open, its lower neighbor is the keyboard. Now both gaps shrink together to the margin that the back button at the top has all the time.

**See the third step in the bars of iOS.** The tab bar is high and stands close to the edge. The toolbar is lower and stands further away. The centers of their round ends lie on the same point.

The documentation does not explain these distances. We measured them in iOS 27, on screens with four different corners, from square to very round. The system bars did not change with the corner. So they are not calculated from it, and the reasons above are ours: they explain the distances, but the real ones may differ. We read steps 1, 3 and 4 from the measurements. The field in Messages does not follow step 3: it is lower than the toolbar and keeps the toolbar's gap. For your own bars and fields, follow all four. This is a decision of this guide.

**Bad:** a low bar takes over the gap of the high one. The number is the same, and the center of its end has moved into the corner.

**Bad:** the keyboard opens, and the field keeps the wide gap of the corner. It now floats over a straight edge with a space that nothing explains.

To check it, run it on a screen with round corners and on an iPhone SE, with the keyboard closed and open. Then draw the circle of each round end into a picture of the screen. Do the centers of bars that take turns fall on one point? Is the gap at the side as wide as the one below? Then change the height of a bar that takes its center from another one. If its gap in the corner does not change, somebody typed the gap and not the center.

<!-- figure: screen-corner | left: a low field with the distance of the high bar, its center has moved into the corner; right: both bars with one center, the low one further from the edge | the distance follows from the center and the height -->

## Layers

From back to front, a screen of the web files has at most these layers:

| Layer | Background | What sets it apart |
| --- | --- | --- |
| Page | `canvas`, with `surface` for a serving area | Space, a line or a fill |
| Bar | A veil in the color of the page | The blur `under`. No shadow and no line |
| Floating button, notice, menu, a field or player detached from the edge | `floating` | The floating shadow and a hairline |
| Dark floating button | `action` | Only its fill |
| Dialog, sheet | `floating` | The same, and `shade` and the blur `behind` over the rest |

- **Ask: does it lie over other content?** If not, it belongs to the page. A card in a feed or a chosen plan covers nothing. Keep a raised shadow for [cards people can move](https://atlassian.design/foundations/elevation) and, in special cases, for emphasis.
- **Controls lie above content.** On Apple platforms, Liquid Glass is [for controls and navigation](https://developer.apple.com/design/human-interface-guidelines/materials), not for the content itself. Use it sparingly on controls of your own.
- **A sheet dims what it covers.** On the Mac, the darker window behind says that people [cannot use it now](https://developer.apple.com/design/human-interface-guidelines/sheets).
- **Put no needless container into a sheet.** The sheet already is one, and [Layout](layout.md#when-space-is-not-enough) says what shows the groups in it. [Boxes in boxes](https://developer.apple.com/design/human-interface-guidelines/boxes) make a screen busy.

## Shadows

- **Wide and faint.** This is a decision of this guide. The tokens let it fall straight down. A [larger, softer shadow](https://fluent2.microsoft.design/elevation) says that a thing is far from what lies below, a sharp one that it is near.
- **One light.** All shadows [fall the same way](https://fluent2.microsoft.design/elevation). More blur alone does not lift a thing. In an experiment, people judged height by [how far the shadow had moved](https://pmc.ncbi.nlm.nih.gov/articles/PMC8631054/).
- **A dark button that floats has neither shadow nor hairline.** Its fill is far enough from the page to keep the edge, and a wide shadow around it looks like dirt. This is a decision of this guide.
- **A hairline keeps the edge.** Half a pixel in `chosen` goes around anything else that floats. This line [takes the place of a sharp shadow](https://fluent2.microsoft.design/elevation). Controls on a map need [a thin line or a light shadow](https://developer.apple.com/design/human-interface-guidelines/maps).
- **The grip is the exception.** What slides on a track has the small shadow `grip`, because it lies close to the track.
- **In dark, lightness helps the shadow.** Shadows are [harder to see](https://atlassian.design/foundations/elevation) there, so what lies higher [is lighter](https://developer.apple.com/design/human-interface-guidelines/dark-mode).

<!-- figure: shadow | left: a menu with a narrow shadow and a gray border; right: the same menu with the wide shadow and a hairline, both also in dark | why a wide shadow looks calmer -->

## Blur

Use blur often. This is a decision of this guide. The [table](#specifications) has the values.

- **Under a bar.** Content that scrolls below a bar goes out of focus and gets paler, so that [the bar stays easy to read](https://developer.apple.com/design/human-interface-guidelines/materials). There is no line and no ground. [The bar at the top](layout.md#the-bar-at-the-top) says how much of it stays in sight. Use this only where [something scrolls below](https://developer.apple.com/design/human-interface-guidelines/scroll-views), and once in each view. It is no decoration. If you use the soft style, [test the bar over different content](https://developer.apple.com/design/human-interface-guidelines/scroll-views).
- **Beside a pane that stays,** such as the names in a table that scrolls sideways. There, unlike under a bar, a line belongs to the edge. [Layout](layout.md#scroll) builds it in steps.
- **Behind a sheet.** The sheet becomes the only sharp thing, and sharp things among blurred ones are [found at a glance](https://www.cvast.tuwien.ac.at/sites/default/files/bibcite/168/kos_vissym2002.pdf). On the watch, the system [blurs what a sheet covers](https://developer.apple.com/design/human-interface-guidelines/sheets), too, and still keeps the context. On iPad and Mac, it dims it. A sheet of the system keeps what the system does. The blur is for one you draw yourself, and for [a panel that covers other words](desktop.md#a-quick-search-over-the-window). If people have to use the screen behind at the same time, take [a view that does not block it](https://developer.apple.com/design/human-interface-guidelines/sheets).
- **Over content nobody may see,** as when people have to [sign in again](onboarding.md#keep-it-apart-from-the-working-screen). Here the blur has to hide everything, so `behind` is not made for it. This is a decision of this guide. A blur hides only from the eye: [Accessibility](accessibility.md#work-without-a-pointer) says what else it needs.
- **While something changes.** Two texts that swap places go out of focus as they do. A short text that people open to read can [come into focus word by word](motion.md#let-a-text-come-into-focus). [Motion](motion.md) has the timing. At rest, nothing in front is blurred.
- **Blur has no ranks.** In [the same study](https://www.cvast.tuwien.ac.at/sites/default/files/bibcite/168/kos_vissym2002.pdf), people could tell two degrees of blur apart, but not say how blurred one thing was. Do not show importance with it.

<!-- pending: decision | how strong the blur behind a sheet is, or whether the shade alone is enough there, whether the state behind the form sheet of a first run on iPhone has to be readable, and the value of the blur that hides content. No token yet for the last -->

When people ask for less transparency, [backgrounds have to be opaque](https://developer.apple.com/documentation/swiftui/environmentvalues/accessibilityreducetransparency). In the web files, bars and columns that stay then are opaque and the shade behind a sheet is darker. [Motion](motion.md#reduced-motion) says what changes with less movement.

## Platform considerations

- **iOS, iPadOS, macOS.** Keep the corners, shadows and [materials](https://developer.apple.com/design/human-interface-guidelines/materials) of the system for its bars, menus, sheets and controls, also where they are rounder. They [adapt by themselves](https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass) to less transparency and more contrast, and a background of your own in a bar gets in their way. For what you draw yourself, the table of shapes applies, but a button beside a system button takes its shape. In a bar, its corner is [concentric with the bar](https://developer.apple.com/design/human-interface-guidelines/toolbars). For nested shapes, use [`ConcentricRectangle`](https://developer.apple.com/documentation/swiftui/concentricrectangle) instead of a number.
- **Materials.** Choose one [by its purpose](https://developer.apple.com/design/human-interface-guidelines/materials), not by the color it seems to have. A thicker one carries small text better, a thinner one lets people see where they are.
- **visionOS.** In general, [round buttons and capsules](https://developer.apple.com/design/human-interface-guidelines/buttons) are preferred there, because eyes are drawn to corners. Buttons with words that stand in a column are rounded rectangles. Follow the system.
- **Shadows on other systems.** A system may count the blur of a shadow in another way than [the token](../DESIGN.md#tokens), so compare pictures.
- **Web.** Take corners, shadows and blurs from the variables. A parent with `overflow: hidden` [cuts off](https://developer.mozilla.org/en-US/docs/Web/CSS/overflow) what lies outside it, also shadows and focus rings, so put the clipping on an inner element.

## Specifications

{{table radius}}

| Shadow | Value | Use for |
| --- | --- | --- |
| `floating` | {{shadow.floating}} | Floating buttons, notices, menus, dialogs and sheets |
| `grip` | {{shadow.grip}} | A grip on its track |

{{table blur}}

## Check

- Can you name the row of the table, or the project's own choice, for everything that is fully round?
- Do buttons side by side have one shape, and does it stay when one is chosen?
- By default, can a small button be told from a filter by its shape alone?
- Do nested corners seem to share one center?
- In a round corner of the screen, does a bar that takes its center from another one get its gap from its height, not from a typed number?
- Does everything with a shadow lie over other content, apart from grips?
- Is everything people should read sharp, and is nothing readable that has to stay hidden?
- In dark and with less transparency, is it still clear what lies in front?

## Related

- [Color](color.md): fills, lines and dark mode
- [Layout](layout.md): distances and groups
- [Controls](controls.md): the signs of each state
- [Motion](motion.md): how layers and blurs move
- Apple's [Materials](https://developer.apple.com/design/human-interface-guidelines/materials)
