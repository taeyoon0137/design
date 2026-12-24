# Case: Open a text on the same page

A model for a quiet page with one more thing to say: the text comes into focus in the place of the title, and everything around it stands still.

The home page of an app shows its symbol, one line and very little else. **About** opens three paragraphs about the app. No page loads and nothing slides in.

That this case is a model is a decision of this guide. The times were measured on the page. Why it works is our reading of it, not a finding. Where a document says the same, it is linked.

<!-- figure: text-in-focus | three moments: the title going out of focus, the first paragraph sharp while the last one is a trace, all sharp; above it the same change as a plain cross-fade with two texts over each other; shows that the text arrives in the order of reading -->

## What happens

| Moment | The title | The text | The button |
| --- | --- | --- | --- |
| **About** is pressed | Goes out of focus as a whole, in 0.3 s | Not there yet | The word rolls over to **Close** |
| After 0.2 s | Too blurred and pale to read | The first word begins to get sharp | **Close** |
| Up to about 1.5 s | Gone | Word after word follows, 9 ms apart, 0.55 s for each | **Close** |
| At rest | Gone | One ordinary text | **Close** |
| **Close** is pressed | Comes back into focus at once | Goes as a whole, in 0.3 s | Rolls back to **About** |

## Why it works

1. **One rule for the whole page.** What is not there yet, or no longer, is out of focus. The title, the bar, the text and the word on the button all follow it, from the first second on.
2. **It arrives in the order of reading.** The first words are sharp while the last ones are only a trace. The order leads the eye to the beginning, and nobody has to wait: the words come many times faster than [people read](https://gwern.net/doc/psychology/linguistics/2019-brysbaert.pdf).
3. **It leaves as a whole.** Nobody reads what goes, so it needs no order and less time.
4. **There is never a mess, and never a hole.** The text begins while the title can no longer be read. A plain cross-fade shows two texts over each other in the middle.
5. **The rest stands still.** The name, the button and the foot do not move, so people know that they are on the same page. Controls stay [in predictable places](https://developer.apple.com/design/human-interface-guidelines/design-principles).
6. **The way back lies under the pointer.** **Close** stands where **About** was. Escape and a click beside the text close it, too.
7. **The strong sentences are enough.** Each paragraph begins with one, in `text`. Who reads only these three knows what the app is. The rest is `muted`, still [easy to read](../color.md#contrast).
8. **It is quiet.** The page has one symbol, one line and one text. The richness lies in how they come and go, and afterwards nothing moves.

## Details that carry it

- **The text stands a little above the middle,** by the same share as the title before it. [Aesthetics](../aesthetics.md#optical-correction) says why.
- **The lines are short,** so three paragraphs look like something people can read now. [Typography](../typography.md) has the width.
- **On a low window the text scrolls** and gets paler toward the bar and the foot, so [nothing is cut off suddenly](../layout.md).
- **It can turn around.** A second press in the middle goes on from what is on the screen.

## Before you use it in a product

- **Is it opened seldom, and read from the beginning?** An About text, a first greeting, a note after an update. In apps, [avoid adding motion](https://developer.apple.com/design/human-interface-guidelines/motion) to what people do often. For lists, settings, values and search results, the text is simply there.
- **Does it need an address?** People may want to send a link to a longer text, or [expect Back to close it](https://baymard.com/blog/back-button-expectations). Then give it one.
- **Reduced motion.** Fade from one to the other in {{motion.fade}}, [without the blur](https://developer.apple.com/design/human-interface-guidelines/accessibility) and without an order.
- **Screen readers.** Words in pieces can be [read badly or not at all](https://adrianroselli.com/2026/02/you-know-what-just-dont-split-words-into-letters.html). When the movement is over, the text has to be one text again.

## Take from it

- What on this page can stay exactly where it is?
- Which words should be sharp first?
- Can people begin to read before the movement is over?
- Does what comes and what goes follow the same rule everywhere in the product?

## Related

- [Motion](../motion.md#let-a-text-come-into-focus): the rule, and how to build it
- [Shape and depth](../shape-and-depth.md#blur): the other uses of blur
