# Search

How people begin a search, what stands there before they type, how results appear, and what helps when there are none.

People search because they know something about a thing but not where it is. So a search is good when they recognize the right thing after a few letters, and when the screen never claims something that is not true, such as **No results** while it still looks.

The rules come from the documents they link to. What this guide has decided itself is marked as *a decision of this guide*. Words in `code` are tokens, or roles from [Color](color.md#specifications) and [Typography](typography.md#specifications).

## Work it out in this order

1. **Write down five real searches,** with the words people would type: a name they know, half a name, a word from inside the content, a spelling mistake, and something that is not there.
2. **Say what is searched.** Everything, or only what is on this screen? The answer decides the [place](#choose-the-place) and the words in the field.
3. **Name what tells two results apart,** such as the date of two notes with the same title. That, and nothing else, joins the name in the row.
4. **Decide what comes first,** for each of the five searches.
5. **Go through [the moments](#the-moments-of-a-search)** and give each one its picture.

The order is a decision of this guide.

## Choose the place

Give people [one clearly identified place](https://developer.apple.com/design/human-interface-guidelines/searching#Best-practices) to find anything in the app. A second search only makes sense for a clearly distinct part, right beside what it filters.

| People | On a phone | On a Mac and a wide iPad |
| --- | --- | --- |
| Look for something in a list they already see, and the app has no other search | A field [at the bottom](https://developer.apple.com/design/human-interface-guidelines/search-fields#Search-in-a-toolbar), if there is room | A field at the [trailing side of the toolbar](https://developer.apple.com/design/human-interface-guidelines/search-fields#iPadOS-macOS) |
| Come from any part of the app and want to be done quickly | A search tab [that looks like a button](https://developer.apple.com/design/human-interface-guidelines/search-fields#Search-as-a-tab). It opens the keyboard at once and leads back to the tab before | The same field, or a [quick search](desktop.md#a-quick-search-over-the-window) |
| Want to look around as well | A [standard search tab](https://developer.apple.com/design/human-interface-guidelines/search-fields#Search-as-a-tab) with content of its own | An item [in the sidebar](https://developer.apple.com/design/human-interface-guidelines/search-fields#iPadOS-macOS) |
| Filter one view while the main search of the app is elsewhere, as in the library of a music app | A field [above the list](https://developer.apple.com/design/human-interface-guidelines/search-fields#Search-as-an-inline-field) | A field at the [top of the sidebar](https://developer.apple.com/design/human-interface-guidelines/search-fields#iPadOS-macOS), if it filters what the sidebar shows, as in settings |
| Look for a word in the open text | Find, in the text itself | **Find** in the [Edit menu](https://developer.apple.com/design/human-interface-guidelines/the-menu-bar#Edit-menu), with Command-F |

- **On a phone, move search to the top** only if it would [cover something important at the bottom](https://developer.apple.com/design/human-interface-guidelines/search-fields#Search-in-a-toolbar), or if there is no bottom toolbar.
- **On the home page of a website, and on every page that is not very simple, show a field and not a link,** because people [look for a box to type into](https://www.nngroup.com/articles/search-visible-and-simple/). It is wide enough for what they usually type.
- **Let the words in the field say what is searched:** `Recipes and ingredients`, not only `Search`. This [shows the scope](https://developer.apple.com/design/human-interface-guidelines/searching#Best-practices). On the web, the field also has [a name](accessibility.md#name-what-people-hear).

## The moments of a search

**Nothing on the screen may say more than the app knows.** This is a decision of this guide, and it settles most of the table.

| Moment | What stands there |
| --- | --- |
| Before the first letter | What people [searched or opened last](https://developer.apple.com/design/human-interface-guidelines/searching#Best-practices), if you have it. A quiet title says which: **Recent searches** or **Recently opened**. Otherwise the list stays as it is, and a search tab without one says what can be found: `Titles, authors and your notes`. Never **No results** |
| From the first letter | Results, [as people type](https://developer.apple.com/design/human-interface-guidelines/search-fields#Best-practices). What the device has itself comes at once |
| The rest is still on its way | The results that still match, and a sign that the search goes on, [if it takes longer than a moment](https://developer.apple.com/design/human-interface-guidelines/loading#Showing-progress) |
| Everything has answered | The results, without the sign |
| Everything has answered, and nothing matches | [A clear sentence and a way on](#when-nothing-matches) |
| A part could not be searched | The results there are, and below them which part is missing, with **Try again** |
| People go to a result and come back | The same words, the same results, [the same place in the list](devices.md#best-practices) |
| The search is cleared or left | The list, where it was before |

- **Between two letters, keep what is still true.** After `lem` comes `lemo`. Take out the rows that no longer match and leave the others in place until the new answer is there. The list then gets shorter instead of blinking. If a slower source answers later for the same words, its results come below those people already see, or in a group of their own. Sort everything anew only when the words change. This is a decision of this guide.
- **An old answer never replaces a newer one.** Answers can arrive in another order than the questions. Stop the old search when the words change, and check before you show an answer that it belongs to the words in the field. This is a decision of this guide.
- **If a search is costly, ask less often.** [Update the results less often, or wait for Return](https://developer.apple.com/documentation/swiftui/performing-a-search-operation#Conduct-the-search). The letters themselves appear at once in any case.
- **Results do not travel.** The rows change in place, without a movement of your own. People type quickly, and a movement for each letter would run [in something they do often](https://developer.apple.com/design/human-interface-guidelines/motion).
- **Recent searches can be seen by others.** Offer [a way to clear them](https://developer.apple.com/design/human-interface-guidelines/searching#Best-practices), and leave them out where the subject is private.

<!-- figure: search-moments | one phone screen in four moments, each with the field above the keyboard: before typing, with the quiet title Recently opened and four rows; after "lem", with three rows whose found letters are dark and the rest gray; after "lemo", with two of these rows still in place and a small sign that the search goes on; nothing found, with the sentence No recipe with "lemongrass" and the button Add "lemongrass". Shows that rows stay in place and that the last picture comes only after every source has answered -->

## Order the results

[The most relevant comes first](https://developer.apple.com/design/human-interface-guidelines/search-fields#Best-practices), so that nobody has to scroll. What is relevant follows from how sure you can be that people meant it. Start with this order and correct it with your five searches:

1. The name begins with the words.
2. A later word of the name begins with them.
3. They stand somewhere else in the name.
4. They stand in the content.

Within one step, what people used last comes first. This order is a decision of this guide.

- **Be generous about how people write.** They are [poor at changing a search that failed](https://www.nngroup.com/articles/search-visible-and-simple/), so the first one has to work. Capitals and accents make no difference. In Korean, spaces make none either, because some words [may be written with or without one](writing.md#spaces-and-particles). This is a decision of this guide.
- **Group results only if they are of different kinds,** such as people and files. [Categories help](https://developer.apple.com/design/human-interface-guidelines/search-fields#Best-practices) people pass over what they do not need. The titles are [quiet](hierarchy.md#choose-the-title-of-a-group). A single group has none. The order above then holds inside each group, and the group with the best match comes first. That order is a decision of this guide.
- **Search everything first, narrow it down afterward.** [Begin with the broader scope](https://developer.apple.com/design/human-interface-guidelines/search-fields#Scope-bars-and-tokens). People [overlook and forget a limit](https://www.nngroup.com/articles/scoped-search/) they did not set themselves, and then believe that the thing does not exist. If a limit is on, say so at the results and offer everything [with one press](https://www.nngroup.com/articles/scoped-search/).

## Show why a result is there

A row answers one question: *Is this the one I mean?*

- **The found words stay `text`, the rest of the line is `muted`.** [Controls](controls.md#choosing) has the rule. All of the line keeps one size and one weight, so the letters do not shift while people type. Only when people [ask for more contrast](accessibility.md) is the match strong as well, because `muted` then turns into `text`. That exception is a decision of this guide. Before the first letter nothing is found yet, so names are `text`.
- **If the match is not in the name, show the line that has it,** beginning shortly before the match, so that it is never cut off. The name above it is then `text`, because it says what people would open. Where the line begins is a decision of this guide.
- **If the match is in the name, one line is enough.** A second line only holds [what tells results apart](#work-it-out-in-this-order).
- **Suggestions are the opposite.** A suggestion that only completes what people typed says something new in the letters they have *not* typed, so [those stand out](https://www.nngroup.com/articles/site-search-suggestions/). Suggest only what [has good results](https://www.nngroup.com/articles/site-search-suggestions/).
- **Show no count while people type.** It changes with each letter, and a short list shows it anyway. If the results fill several pages, a count helps people decide whether to narrow the search. A screen reader [announces it](#keyboard-and-screen-reader) in any case. This is a decision of this guide.

**Bad:** eight rows with a symbol, a name, a folder, a date and a yellow mark behind each match. **Good:** eight names in which only the found letters are dark, and a date where two of them have the same name.

## When nothing matches

1. **Say it where the results would stand,** in the middle of what people look at. A small line beside the field [is overlooked](https://www.nngroup.com/articles/search-no-results-serp/).
2. **Repeat the words,** so a spelling mistake shows: `No recipe with "lemongras"`. The field [keeps them](https://www.nngroup.com/articles/search-no-results-serp/), too.
3. **Offer one way on that fits the cause.** Is a limit on? **Search all recipes**. Is there something very similar? Show it below its own title. Can people add what is missing? **Add "lemongrass"**. If none fits, offer **Clear search**. The words stay in the field, so people can also correct them there. Which one to offer is a decision of this guide.
4. **Make no fun of what happened.** Even a brand with humor has to be careful here, because people [may think the joke is about them](https://www.nngroup.com/articles/search-no-results-serp/).

[Writing](writing.md#empty-screens) has the words for the other reasons why a screen is empty.

## Phone and Mac

[Choose the place](#choose-the-place) decides where the field stands. The words, the order and the moments are the same. The arrangement is not, because a phone shows the results *instead of* the content and a Mac shows them *beside* it. Where the table has no link, it is a decision of this guide.

| | Phone | Mac |
| --- | --- | --- |
| **Field** | Usually above the keyboard, near the thumb | Usually in the toolbar, always in sight |
| **Results** | Cover the list | Stand in the list, while [the open item stays beside them](https://developer.apple.com/design/human-interface-guidelines/search-fields#iPadOS-macOS) |
| **A row** | Two lines are fine. The width is small and the height scrolls | One line where possible. What tells results apart stands at the trailing end |
| **Next result** | Back, then the next row | Down Arrow. The item beside the list changes |
| **Leaving** | The Close button beside the field | Escape |

- **On a phone, the best result is at the top** even if the field is at the bottom, because people [read from top to bottom](https://developer.apple.com/design/human-interface-guidelines/layout#Visual-hierarchy).
- **The last result can be scrolled above the field and the keyboard.** A scroll [puts the keyboard away](https://developer.apple.com/documentation/swiftui/view/scrolldismisseskeyboard%28_:%29) in a system list.
- **On an iPad without a keyboard attached,** do not open the keyboard by yourself in a search area. It [would cover the view](https://developer.apple.com/design/human-interface-guidelines/search-fields#iPadOS-macOS).
- **In a narrow window on an iPad,** the field moves [above the list it searches](https://developer.apple.com/design/human-interface-guidelines/search-fields#iPadOS-macOS).

<!-- figure: search-phone-mac | the same search for "lem" twice. Phone: three rows of two lines from the top, the field directly above the keyboard. Mac: a window with a sidebar, the list with the same three results in one line each and the first one chosen, beside it the open recipe, the field at the trailing end of the toolbar. Shows the same answer in two arrangements -->

## Keyboard and screen reader

- **Decide what Return does.** If results appear as people type and a keyboard is attached, it opens the first one, unless people have chosen another. Show which one that is with the fill `chosen`. If the search waits for Return, it starts the search and opens nothing. On the keyboard of a phone's screen, it only puts the keyboard away, and no row is marked. This is a decision of this guide.
- **Where results stand in a panel, or in a list on a Mac, arrow keys walk through them and typing goes on in the field.** On the web, results that open in a panel below the field are a [combobox](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/): focus stays in the field, and `aria-activedescendant` names the row. Results in the main content are ordinary links, and people reach them with Tab.
- **Escape goes back one step.** First it [closes what the search has opened](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/) and keeps the words. Pressed again, it can clear them, and the list is as it was before.
- **Return can also finish a letter.** In Korean, Japanese and Chinese, people compose letters and confirm them. On the web, do nothing while [`isComposing`](https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/isComposing) is true [or `keyCode` is 229](https://developer.mozilla.org/en-US/docs/Web/API/Element/keydown_event). The key that ends the composition can arrive with `isComposing` already false.
- **Say what came out,** as in `12 results` or `No results`. WCAG counts this as [a status message](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html). Say it [when people pause](accessibility.md#say-what-changed), not after each letter.

## Platform considerations

**iOS, iPadOS and macOS.** Use the search of the system before you build one.

- [`searchable`](https://developer.apple.com/documentation/swiftui/adding-a-search-interface-to-your-app) puts the field where the platform has it, and `prompt` holds its words. On a split view, that is the trailing end of the toolbar on a Mac. With the placement `.sidebar` it is the sidebar.
- A tab with [the role `search`](https://developer.apple.com/documentation/swiftui/tabrole/search) is the search tab. [`tabViewSearchActivation(.searchTabSelection)`](https://developer.apple.com/documentation/swiftui/view/tabviewsearchactivation%28_:%29) lets it start with the keyboard. Without it, people have to press the field first.
- [`searchSuggestions`](https://developer.apple.com/documentation/swiftui/suggesting-search-terms) shows recent searches, [`searchScopes`](https://developer.apple.com/documentation/swiftui/scoping-a-search-operation) a limit.
- [`task(id:)`](https://developer.apple.com/documentation/swiftui/view/task%28id:name:executorpreference:priority:file:line:_:%29) with the words as its `id` cancels the old search when they change. Cancelling only asks the work to stop, so still check whose answer you have.
- [`ContentUnavailableView.search`](https://developer.apple.com/documentation/swiftui/contentunavailableview/search) says that nothing matches and repeats the words. Show it only once every source has answered. An empty list alone does not prove that, because it is also empty before the first answer.
- [`localizedStandardRange(of:)`](https://developer.apple.com/documentation/foundation/nsstring/localizedstandardrange%28of:%29) ignores capitals and accents and gives the place of the match, for its color.
- [Spotlight](https://developer.apple.com/design/human-interface-guidelines/searching#Systemwide-search) can find the content without the app. Keep the index [up to date](https://developer.apple.com/documentation/corespotlight/adding-your-app-s-content-to-spotlight-indexes), deletions included.
- We found no source for when SwiftUI hands over a Korean letter that is still being composed. [Try it](#check).

**Web.** Put the field into [`<search>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/search) and the results into the main content. Mark a match with [`<mark>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/mark), without its yellow. [An `AbortController`](https://developer.mozilla.org/en-US/docs/Web/API/AbortController) ends an old request. An address for each search [lets Back work](structure.md#on-the-web).

## Check

Use the five searches from [the start](#work-it-out-in-this-order).

1. Does the right thing stand first, or at least in sight without a scroll?
2. Can you say for each row why it is there, without opening it?
3. Slow the answers down by two seconds and type quickly. Does **No results** ever appear before the end? Does an old answer ever come back?
4. Type one letter more. Do the rows that still match stay where they are?
5. Turn off the network. Is it clear what was searched and what was not?
6. Type in Korean, letter by letter. Do the results follow each step without a flicker, and does Return open something only when you mean it?
7. Open the fifth result and go back. Are the words, the rows and the place the same? Leave the search. Is the list where it was?
8. Search and open something with the keyboard alone, and once with a screen reader.
9. Enlarge the text. On a phone, is there still a whole result above the keyboard?

## Related

- [Desktop](desktop.md#a-quick-search-over-the-window): a search panel over the window
- [Controls](controls.md#fields): the field, its clear button and its states
- [Planning](planning.md#plan-the-states): every state a screen can have
- [Layout](layout.md#scroll): what happens at the edges of a list
- Apple: [Searching](https://developer.apple.com/design/human-interface-guidelines/searching), [Search fields](https://developer.apple.com/design/human-interface-guidelines/search-fields)
- NN/g: [No results](https://www.nngroup.com/articles/search-no-results-serp/), [Scoped search](https://www.nngroup.com/articles/scoped-search/)
