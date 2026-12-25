# Case: Open a text on the same page

A model for a quiet page with one more thing to say: the text comes into focus in the place of the title, and everything around it stands still.

The home page of an app shows its symbol, one line and very little else. **About** opens three paragraphs about the app. No page loads and nothing slides in.

## How the title gives way to the text

The pictures retell the change with a diary app. The times were measured on the page of the case.

<!-- figure: case-about-scene | five moments of one page, each in a picture of its own: the title alone, the title going out of focus, the first sentence sharp while the last paragraph is a trace, all sharp, the title back while the text fades as a whole; shows that the text arrives in the order of reading and that everything else stands still -->

## Why it works

That this case is a model is a decision of this guide. The reasons are our reading of it, not a finding. Where a document says the same, it is linked.

<!-- figure: text-in-focus | halfway through the change, left a plain cross-fade with the title and the text over each other, right the text getting sharp from its first words on after the title is gone -->

- **One rule holds for the whole page.** What is not there yet, or no longer, is out of focus. The title, the bar, the text and the word on the button all follow it. The richness lies in this one way to come and go, so the page itself can stay quiet.
- **Nobody has to wait.** The words come many times faster than [people read](https://gwern.net/doc/psychology/linguistics/2019-brysbaert.pdf), so people can begin before the movement is over.
- **People always know the way back.** Controls stay [in predictable places](https://developer.apple.com/design/human-interface-guidelines/design-principles). Escape and a click beside the text close it, too.
- **The strong sentences are enough.** Each paragraph begins with one, in `text`. Who reads only these three knows what the app is. The rest is `muted`, still [easy to read](../color.md#contrast).

## What is hard to get right

- **The moment when the text begins.** Too early, and it lies over the title. Too late, and the page is empty for a moment. [Motion](../motion.md#let-a-text-come-into-focus) has the rule and the functions that keep it.
- **The height of the text.** It stands above the middle by the same share as the title before it. [Aesthetics](../aesthetics.md#optical-correction) says why.
- **The length of the lines.** Short lines make three paragraphs look like something people can read now. [Typography](../typography.md) has the width.
- **The text for screen readers.** Words in pieces can be [read badly or not at all](https://adrianroselli.com/2026/02/you-know-what-just-dont-split-words-into-letters.html). When the movement is over, the text has to be one text again.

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
