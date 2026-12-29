# Case: Open a text on the same page

On a minimal page, additional text comes into focus in place of the title. Surrounding elements stay fixed.

The app's home page contains little more than its symbol and a single line. **About** reveals three paragraphs about the app without loading a page or sliding in another screen.

## How the title gives way to the text

The figures show this transition in a diary app. Timings come from measurements on the original page.

<!-- figure: case-about-scene | five moments of one page, each in a picture of its own: the title alone, the title going out of focus, the first sentence sharp while the last paragraph is a trace, all sharp, the title back while the text fades as a whole; shows that the text arrives in the order of reading and that everything else stands still -->

## Why it works

These interpretations are distinct from research findings. Links identify supporting sources.

<!-- figure: text-in-focus | halfway through the change, left a plain cross-fade with the title and the text over each other, right the text getting sharp from its first words on after the title is gone -->

- **Use one transition throughout.** The title, bar, text and button label blur as they disappear and sharpen as they appear. This consistent effect adds visual detail without cluttering the page.
- **Reading can start immediately.** Words appear several times faster than [people read](https://gwern.net/doc/psychology/linguistics/2019-brysbaert.pdf), so reading can begin during the transition.
- **The return path stays clear.** Controls remain [in predictable places](https://developer.apple.com/design/human-interface-guidelines/design-principles). Escape or a click outside the text also closes it.
- **The opening sentences summarize the app.** Each paragraph starts with a sentence in `text`. These three sentences explain the app. The rest uses `muted` and remains [legible](../color.md#contrast).

## What is hard to get right

- **Time the text reveal.** An early start overlaps the title. A late start leaves a blank page. [Motion](../motion.md#let-a-text-come-into-focus) provides the timing rule and functions.
- **Match the title’s vertical position.** Keep the text the same proportion above center as the title. See [Aesthetics](../aesthetics.md#optical-correction) for the rationale.
- **Keep lines short.** Short lines make three paragraphs look manageable at a glance. See [Typography](../typography.md) for the width.
- **Restore continuous text for screen readers.** Screen readers may [misread or skip](https://adrianroselli.com/2026/02/you-know-what-just-dont-split-words-into-letters.html) fragmented words. Reassemble the text when the transition ends.

## When something is different

- **The window is low:** the text scrolls. It gets paler toward the bar and the foot, so [nothing is cut off suddenly](../layout.md).
- **Someone presses again in the middle:** the change turns around and goes on from what is on the screen.
- **Someone has reduced motion:** the title and the text fade from one to the other in {{motion.fade}}, [without the blur](https://developer.apple.com/design/human-interface-guidelines/accessibility) and without an order.

## Before you use it in a product

- **Is it opened seldom, and read from the beginning?** An About text, a first greeting and a note after an update are. In apps, [avoid adding motion](https://developer.apple.com/design/human-interface-guidelines/motion) to what people do often. For lists, settings, values and search results, the text is simply there.
- **Does it need an address?** People may want to send a link to a longer text, or [expect Back to close it](https://baymard.com/blog/back-button-expectations). Then give it one.
- **What can stay exactly where it is?** Decide this first, and then which words should be sharp first.
- **Does the rest of the product follow the same rule?** What comes and what goes should look alike everywhere.

## Related

- [Motion](../motion.md#let-a-text-come-into-focus): when a text may come into focus, and how to build it
- [Shape and depth](../shape-and-depth.md#blur): the other uses of blur
