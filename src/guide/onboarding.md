# Onboarding

Onboarding takes people from opening the product to their first useful result, and asks only for what that result needs.

At best, people understand a product [simply by using it](https://developer.apple.com/design/human-interface-guidelines/onboarding). If they need help to start, make the flow fast, fun and optional. So first leave steps out. This chapter treats what remains in two parts:

- **The opening** is a visual scene. Controls, graphic elements and real pictures come together in it, with restraint. It asks for a high level of craft, but not for complex graphics.
- **The steps** are a job. Plan them from the side of the person who has to finish them.

## Best practices

**Try it without onboarding first.** Test [the bare product](https://www.nngroup.com/articles/mobile-app-onboarding/) with new people, and fix the design where they stop. In [one study with four simple iPhone apps](https://www.nngroup.com/articles/mobile-tutorials/), people who read a tutorial did no better than people who skipped it, and found the tasks harder. Complex tools were not tested.

**Begin where people open it.** The experience starts when people press an icon, open a file or follow a link, and it goes on from there without a break. This is a decision of this guide. The work is still in two parts, because onboarding [comes after the launch](https://developer.apple.com/design/human-interface-guidelines/onboarding) and is not a part of it. [Start at the icon](#start-at-the-icon) says what stands in between on each device.

**Keep onboarding apart from the working screen.** It never stands inside the working screen, between the sidebar, the list and the toolbar. This is a decision of this guide. [Keep it apart](#keep-it-apart-from-the-working-screen) says what the working screen shows instead.

**Let one thing connect the steps.** What two screens share [makes the change between them smoother](https://carbondesignsystem.com/elements/motion/choreography/). [Compose the scene](#compose-the-scene) shows how.

**Let people do it, not read about it.** People remember better what they [have done themselves](https://developer.apple.com/design/human-interface-guidelines/onboarding). Let them try the action itself, where nothing can go wrong.

**Prefer a tip in its place to a long tour.** Give [tips that fit what people are doing](https://developer.apple.com/design/human-interface-guidelines/onboarding) instead of one flow at the start. If a flow has to come first, keep it short, and do not make people remember much.

**Say what the product is for.** What an app is there for should be [clear from the start](https://developer.apple.com/design/human-interface-guidelines/design-principles), and onboarding can give people [a high-level view](https://developer.apple.com/design/human-interface-guidelines/launching) of it.

**Give each screen one idea.** If a screen says more than one thing, [consider splitting it](https://developer.apple.com/design/human-interface-guidelines/writing), and think about the order of the screens.

**Ask only for what you need.** Know [why you ask each question](https://design-system.service.gov.uk/patterns/question-pages/) and what you do with the answer. Set [good defaults](https://developer.apple.com/design/human-interface-guidelines/onboarding) and move the rest to later. The look of the product, such as its colors, [does not belong](https://www.nngroup.com/articles/mobile-app-onboarding/) in a first run.

**Make it easy to leave.** A guided flow has to be [easy to skip](https://developer.apple.com/design/human-interface-guidelines/design-principles). It does not come back at the next launch, but people [can find it again](https://developer.apple.com/design/human-interface-guidelines/onboarding) in the help or the settings.

**End where people can act.** After the last step, people land [where it is easy to start](https://m1.material.io/growth-communications/onboarding.html).

## Decide whether you need it

Take the first row that fits.

| Situation | Do | From |
| --- | --- | --- |
| People come back | Return them to [where they were](https://developer.apple.com/design/human-interface-guidelines/launching) | Launching |
| They follow a link, a notification or a widget | Open [what it is about](https://developer.apple.com/design/human-interface-guidelines/notifications) | Notifications, [Widgets](https://developer.apple.com/design/human-interface-guidelines/widgets) |
| People can start without help | No onboarding. [Fill the first screen](#fill-the-first-screen) | [Onboarding](https://developer.apple.com/design/human-interface-guidelines/onboarding) |
| Nothing can be shown without an answer from them | Ask for [that answer](https://www.nngroup.com/articles/mobile-app-onboarding/), then show the result | When onboarding is worth it |
| The product works on data that people have elsewhere | Bring it in. Do not ask people to type [what you can gather yourself](https://developer.apple.com/design/human-interface-guidelines/entering-data) | Entering data |
| One gesture or method is truly new | [Let people do it once](#teach-one-thing-by-doing) | When onboarding is worth it |

These cases are easy to get wrong:

| Situation | Decision | Why |
| --- | --- | --- |
| The screen is hard to understand | Change the screen | An explanation [does not replace](https://www.nngroup.com/articles/mobile-app-onboarding/) a clear design |
| The product should be shown from its best side | Put that in the store | People have [already installed it](https://www.nngroup.com/articles/mobile-app-onboarding/) |
| You want to know what people like | [See what they use](https://m1.material.io/growth-communications/onboarding.html) | They should not have to answer what you can learn from use |
| The product got a new feature | Show a tip [at the feature](https://developer.apple.com/design/human-interface-guidelines/offering-help), only to people it can help | A first run is [for new people](https://m1.material.io/growth-communications/onboarding.html) |

## Start at the icon

The press, the opening, the launch and the first scene are one experience for people, and two jobs for you. The launch only has to [feel quick](https://developer.apple.com/design/human-interface-guidelines/launching#Launch-screens). The onboarding begins when it is over. What people press differs from device to device: an icon on the Home Screen, the Dock or Spotlight on a Mac, a file, a notification, a link. [Devices](devices.md#start-with-the-press) lists the ways in. This section says what stands between the press and the first screen.

| Device | Between the press and the first screen | Your part |
| --- | --- | --- |
| iPhone, iPad, Apple TV | The system shows [your launch screen](https://developer.apple.com/design/human-interface-guidelines/launching) at once and quickly replaces it | A launch screen that is nearly the same as the first screen |
| Mac | No launch screen [is required](https://developer.apple.com/design/human-interface-guidelines/launching) | A first window that is ready quickly |
| Apple Watch | None is required either | [The content at once](https://developer.apple.com/design/human-interface-guidelines/loading#watchOS), if possible without a sign that it loads |
| Apple Vision Pro | None is required either. By default, the app opens [beside other apps](https://developer.apple.com/design/human-interface-guidelines/designing-for-visionos) | [A window](https://developer.apple.com/design/human-interface-guidelines/launching#visionOS), even if the app is fully immersive later |
| Android 12 and later | The system shows [the app icon on one plain color](https://developer.android.com/develop/ui/views/launch/splash-screen) | The icon and the color, for light and for dark |
| Web | The page itself | [Something to see soon](https://developer.apple.com/design/human-interface-guidelines/loading) |

**The launch screen, on iPhone, iPad and Apple TV**

- **Make it nearly the same as the first screen,** also in the light or dark appearance. If they differ, people may see [an unpleasant flash](https://developer.apple.com/design/human-interface-guidelines/launching).
- **Count on one launch screen.** When people press the icon, iOS shows [the default launch screen](https://developer.apple.com/documentation/bundleresources/information-property-list/uilaunchscreens/uidefaultlaunchscreen). Others are documented only for [URL schemes](https://developer.apple.com/documentation/bundleresources/information-property-list/uilaunchscreens), none for the first day. If the app shows one plain color before its first screen, the launch screen shows [only that color](https://developer.apple.com/design/human-interface-guidelines/launching#Launch-screens).
- **Put no text on it,** because it [cannot be translated](https://developer.apple.com/design/human-interface-guidelines/launching). A logo belongs there [only if it is a fixed part of the first screen](https://developer.apple.com/design/human-interface-guidelines/launching#Launch-screens).
- **Do not make the launch a show.** The launch screen is [no place for artistic expression](https://developer.apple.com/design/human-interface-guidelines/launching#Launch-screens). A welcome begins after it.

**Carry the symbol on**

The icon is the last thing people touched and the first thing they look for. If its color stays but its symbol is gone, the press led nowhere, and what follows seems to be another place. So let what people pressed become what they see next. This section is a decision of this guide.

1. **Give the symbol a place or a job on the first screen.** It can stand there as a whole, such as above the title. Or its parts become parts of the page, such as the corners of a frame and the main button, and the page shows no other logo. That needs a symbol made of separate parts and a page with a use for each of them. Do not force it. With neither a place nor a job, the symbol is only advertising, and the launch screen shows the plain color.
2. **Show the same symbol on the launch screen,** alone in the [optical center](aesthetics.md#optical-correction), on the color of the icon.
3. **Begin the app with the same picture.** Its first image has the symbol in the same place and size, or it jumps.
4. **Let the system finish.** iOS fades from the launch screen to the app. A symbol that leaves during the fade is seen twice.
5. **Then move the symbol to its place,** and let the words appear when it has passed them. It is one thing that moves, so nothing fades in its stead. If its parts become controls, [each part changes its shape](cases/scan.md#how-it-is-built) and is never swapped. With [reduced motion](motion.md#reduced-motion), all of it is in its place at once.
6. **Let a touch end the opening at once.** The same touch also reaches the button below.

On later days, the app opens with what people left, which has no place for the symbol. There, the symbol simply goes with the launch screen. This guide makes an exception here to the rule that a logo belongs on the launch screen [only if it is a fixed part of the first screen](https://developer.apple.com/design/human-interface-guidelines/launching). Do not hold the page back for a movement. On Android, the system shows the icon first, and [an app can animate it](https://developer.android.com/develop/ui/views/launch/splash-screen#customize-animation) as it leaves.

**Check it with a film at real speed,** from the press on. Single pictures of the launch screen and of the app can both be right while the change between them shows two symbols.

**The first scene**

- **If something has to load, show the frame** and fill in the rest [as it arrives](https://developer.apple.com/design/human-interface-guidelines/loading). Never keep people from starting [while a large file loads](https://developer.apple.com/design/human-interface-guidelines/onboarding). Consider putting the pictures of the first scene [into the app itself](https://developer.apple.com/design/human-interface-guidelines/onboarding).
- **A splash screen is only for when you need one.** It belongs to [the beginning of the onboarding](https://developer.apple.com/design/human-interface-guidelines/launching), not to the launch screen, and stays [only as long as a glance takes](https://developer.apple.com/design/human-interface-guidelines/onboarding). [Aesthetics](aesthetics.md#optical-correction) says where a symbol alone in the middle stands.

**Every other time**

- **Bring people back** to [where they stopped](https://developer.apple.com/design/human-interface-guidelines/launching), down to the scroll position and the windows. The launch screen is the same as on the first day, but the first thing the app shows is what people left. The welcome is [only for new people](https://m1.material.io/growth-communications/onboarding.html).
- **Open what they pressed.** A [widget](https://developer.apple.com/design/human-interface-guidelines/widgets) or a [notification](https://developer.apple.com/design/human-interface-guidelines/notifications) leads to its own content, not to a start page.

> **An app for reading.** This example applies the rules above. *Avoid:* icon → white screen → logo → "Welcome" → **Next**. *On iPhone and iPad:* icon → the same symbol on the same color → the symbol moves above the title, and the first choice and its button appear. *On a Mac, not in the picture:* icon in the Dock → the window with that choice. *On every later day:* icon → the same launch screen, if there is one → the page where people stopped.

<!-- figure: onboarding-from-icon | two strips on an iPhone. Avoid: pressed icon, white screen, logo, welcome. Prefer: pressed icon, launch screen with the same symbol, the symbol on its way, the first choice with the symbol above the title. Shows what stands between the press and the first screen -->

## Keep it apart from the working screen

This section is a decision of this guide. When a graphic stands among the menus and tools of the working screen, people cannot tell what belongs to the introduction and what is a tool. For a first run, this guide has decided only on the Mac and, on iPhone, on one short task such as connecting. Everywhere else, keep it out of the working screen too, take the form from the guidelines of the platform, and mark your choice [as an assumption](planning.md#best-practices).

| People | They see |
| --- | --- |
| Open the product for the first time and have to set something up | On a Mac, onboarding alone in the window. On an iPhone, for one short task such as an address and a key, [a form sheet](#a-sheet-or-the-middle) over the app, which itself says only that nothing is connected. This shows that the screen is temporary. For several steps or a camera, a full screen. None of them has a sidebar, tabs, a search or a toolbar of the working screen in it |
| Come back, and the connection is missing | The working screen in its usual arrangement. If earlier content is there, it stays, with [a quiet label](https://developer.apple.com/design/human-interface-guidelines/alerts) instead of an alert. If there is none, [the state](planning.md#plan-the-states) stands in its place. No welcome and no graphic |
| Have to sign in again before they can go on | What they need, [directly in the middle](#a-sheet-or-the-middle), without a sheet or a card. The content behind is blurred so strongly that nobody can read it |
| Meet another exception they have to solve | A form sheet over the working screen. A sheet is for [one short task](https://developer.apple.com/design/human-interface-guidelines/sheets), and its title [names it](https://developer.apple.com/design/human-interface-guidelines/modality) |

- **Show the mark once.** If the graphic is made from it, the screen has no second logo. This is a decision of this guide. People [seldom need to be reminded](https://developer.apple.com/design/human-interface-guidelines/branding) which app they are using.

### A sheet or the middle

- **A form sheet can be put away.** People expect to [swipe it down](https://developer.apple.com/design/human-interface-guidelines/sheets#iOS-iPadOS), and it needs [an obvious way out](https://developer.apple.com/design/human-interface-guidelines/modality#Best-practices). Behind it, the app says that nothing is connected and has [a button](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices) for the same step. On an upright iPhone, the system leaves [a part of the app in sight](https://developer.apple.com/documentation/uikit/uimodalpresentationstyle/formsheet) above it. When the height is compact, as on its side, the same sheet fills the screen.
- **A sheet is for something short.** For several steps or a camera, use [a full-screen view](https://developer.apple.com/design/human-interface-guidelines/sheets#Best-practices). [Connect by scanning a code](cases/scan.md) is such a flow: it is the first screen itself, with nothing behind it, and a sheet serves only the side path, such as **Other ways to connect**. When people add a second connection later, the same screen gets a way to close it and leaves out the opening. This is a decision of this guide.
- **Signing in again stands in the middle,** without a sheet or a card, because the content behind must not show through. This is a decision of this guide. The blur has to hide the content, so the one behind a sheet [is not enough](shape-and-depth.md#blur). [Aesthetics](aesthetics.md#optical-correction) says where the middle is.

<!-- pending: decision | signing in again: whether the blur also covers the sidebar and the toolbar, and the way out for someone who forgot the password or wants another account -->
<!-- pending: decision | a first run on a Mac: where the content and the button stand in the window, and whether people can go on without connecting. A first run on iPad and Android: a screen of its own or a form sheet -->

<!-- figure: onboarding-apart | Avoid: a welcome with a graphic, a server and a button inside a window with sidebar, search and toolbar; Prefer: the first time the same welcome alone, every later time the same window with only "Not connected"; shows that each screen has one job -->

## Compose the scene

A first run has three materials. They come together naturally in one scene, and the whole stays restrained. This is a decision of this guide.

- **The interface:** such as a button, a field or a row.
- **Graphic elements,** such as repetition, cropping, position.
- **True graphics,** such as a photo, a scan, an object, a map, a cover.

For example, a photo is the choice, a line of repeated marks is the slider, or a real row shows what the product does. People who do not know the interface yet [cannot tell whether a picture of it can be used](https://m1.material.io/growth-communications/onboarding.html). Parts of it may appear all the same, a decision of this guide. Let people [try them](https://developer.apple.com/design/human-interface-guidelines/onboarding) as far as possible. [Connect by scanning a code](cases/scan.md) is a model of such a scene.

### Choose the picture

Give each picture [one point of focus](https://m1.material.io/growth-communications/onboarding.html). If there are several screens, [connect them](https://m1.material.io/growth-communications/onboarding.html), for example with one thing that appears on all of them, such as the page people will return to or the photo they will send.

**Different ideas, not different pictures.** If you offer several scenes to choose from, each has [an idea of its own](planning.md#offer-alternatives). This is a decision of this guide.

### Choose by situation

| Situation | What to show |
| --- | --- |
| People choose a starting point | The choices themselves, each with [a noticeable effect](https://m1.material.io/growth-communications/onboarding.html) on what follows |
| It asks for access | [What people get for it](https://www.nngroup.com/articles/permission-requests/) |
| It only asks: an email, a code, a payment | The field. [Avoid distracting](https://developer.apple.com/design/human-interface-guidelines/motion) from it |
| It has to wait | [What is there already](https://developer.apple.com/design/human-interface-guidelines/loading), with the rest filling in |

### Keep it restrained

- **Show only what the idea needs.** [Reduce a picture to the essentials](https://m1.material.io/growth-communications/onboarding.html). If words say it better, use words and go to [the first question](#build-one-step). [Aesthetics](aesthetics.md#proportion) says how to find its size.
- **Bring in no ground without a reason.** A gray area needs [a job](color.md#choose-a-gray), and being a step is none.
- **Use color with restraint, but do not remove it.** This is a decision of this guide. [Color](color.md#best-practices) says which color has a job and stays.
- **What goes on moving can be paused.** [Motion](motion.md#several-movements-at-once) says when this is needed.
- **The button works as soon as it is there.** As much as possible, people do not wait [for an animation](https://developer.apple.com/design/human-interface-guidelines/motion).

### Carry it from step to step

What appears in two steps [connects them](https://carbondesignsystem.com/elements/motion/choreography/). So it can go to its new place while the words change, and in the last step it can take its place in the product. Keep [the style of pictures, text and buttons](https://m1.material.io/growth-communications/onboarding.html) the same throughout. [From one screen to the next](motion.md#from-one-screen-to-the-next) has the movements.

### When there is no graphic

Without a photo or an illustration, something from the product can be the graphic. For example:

1. **The content is the graphic.** A page of a book, a week with its appointments, the waveform of the recording.
2. **The real part is the graphic.** One row, card or notification at its real size, going through its states.
3. **The tool of the task is the graphic.** The frame that finds a code, for example. In [Connect by scanning a code](cases/scan.md) it is made from the symbol, does a job in every step and leaves when its work is over.

Two things do not count as a graphic. This is a decision of this guide:

- **Enlarged text.** On a screen that already has its text, a word set very large is no idea. It only adds more to read.
- **An abstract shape** that means nothing and is not beautiful. [Branding defers to content](https://developer.apple.com/design/human-interface-guidelines/branding), and a space that only shows a brand takes room from it.

### What makes it look cheap

| Mistake | Why | Instead |
| --- | --- | --- |
| A graphic without a meaning | It only fills the space, a decision of this guide | Something from the product, or no graphic |
| A new style on each page | It breaks [the visual continuity](https://m1.material.io/growth-communications/onboarding.html) | The same style throughout |
| Pictures of controls that do not work | People cannot tell [whether they can press them](https://m1.material.io/growth-communications/onboarding.html) | A part that works |
| Everything moves all the time | It [distracts](https://developer.apple.com/design/human-interface-guidelines/motion), and people cannot [stop it](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) | Less movement, and a way to pause what goes on |

### Test the scene

- Does every graphic mean something here?
- Can people tell [what is a control and what is a picture](https://m1.material.io/growth-communications/onboarding.html)?
- Is there [one point of focus](https://m1.material.io/growth-communications/onboarding.html)? Does each graphic leave [what people need](https://developer.apple.com/design/human-interface-guidelines/branding), such as the title and the button, its room?
- Does something [connect each step with the next one](https://m1.material.io/growth-communications/onboarding.html)?

<!-- figure: onboarding-scene | left (Avoid): a phone screen with a large symbol of an open book above "The page you stopped at" and a plain number field; right (Prefer): the same title, field and button, with the printed page 412 of the chosen book and its neighbors past the edges of the screen, which people swipe; only the graphic differs; shows that the content can be the graphic -->

<!-- demo: book-to-row | the page people choose becomes smaller beside its page number and ends in the first row of the list -->

## Choose the shape of the steps

This choice is a decision of this guide.

| Situation | Shape |
| --- | --- |
| People do it once, in one go | [One question to a screen](#build-one-step) |
| People leave in the middle, to install something or to sign in elsewhere, and come back | One page with a line for each step |

[One page of tasks](https://design-system.service.gov.uk/patterns/complete-multiple-tasks/) also fits when people need several sessions. In such a page:

- **The step that is due stands open.** Only it has a dark button.
- **A finished step closes,** with a checkmark in the place of its number and its answer at the end of the line. People can open it again to change it.
- **A step that cannot be done yet** shows only its number and its name.
- **The end appears on the same page:** one sentence, and the button that starts the real work.

The page needs no "Step 2 of 3". It still stands [apart from the working screen](#keep-it-apart-from-the-working-screen).

## Build one step

[Start with one question to a screen](https://design-system.service.gov.uk/patterns/question-pages/). Several fields may stand together if they belong together. From top to bottom:

1. **Back.** Every step has [a way back](https://design-system.service.gov.uk/patterns/question-pages/).
2. **Title:** the question or [a short statement](https://design-system.service.gov.uk/patterns/question-pages/) of its subject. This guide has decided on a noun phrase: "Name of the shared space".
3. **Reason:** [one short sentence](https://design-system.service.gov.uk/patterns/question-pages/) that helps people answer or says how the answer is used. "Everyone you invite sees this name." is a reason. "For a better experience." [is not](https://www.nngroup.com/articles/permission-requests/). Write it as a full sentence with a period, a decision of this guide.
4. **Answer:** a choice [instead of typing](https://developer.apple.com/design/human-interface-guidelines/entering-data) where possible. Fill in [reasonable values](https://developer.apple.com/design/human-interface-guidelines/entering-data), but never a password. If a slider is the main way, [add a field](https://design-system.service.gov.uk/patterns/question-pages/), because a slider is hard for some people to use.
5. **Main button:** in a step that only leads to the next one, [one word for going on](https://developer.apple.com/design/human-interface-guidelines/writing), such as **Continue**, the same each time. In a step that does something, [a verb](https://developer.apple.com/design/human-interface-guidelines/buttons) that says what, such as **Create space**. [Controls](controls.md#when-the-button-cannot-work-yet) says what it does while the answer is missing.

- **A choice does not go on by itself.** Choosing something [must not move people on](https://www.w3.org/WAI/WCAG22/Understanding/on-input.html) without a warning. They press the button.
- **Do not ask twice.** What people entered earlier in the flow [is filled in or can be selected](https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html).
- **Say at once what is wrong,** [next to the field](https://developer.apple.com/design/human-interface-guidelines/writing), and how to correct it.

<!-- figure: onboarding-question | left: "Let's get to know each other" with a name, a role and "How did you hear about us?"; right: "Name of the shared space", one sentence that says who sees it, one filled field and the button "Create space"; both in the same style and size, only the questions differ; shows that each part of the right one can be answered at once -->

## When a step fails

Show the failure in the step itself, not in an alert. The title says [what has happened](https://design-system.service.gov.uk/components/error-message/), the reason says what helps, and the main button does it. They stand where the title, the reason and the button of the step stood, so people find the answer where they already look. The place and the table are decisions of this guide.

To find the main button, ask: **can people still use what they have?**

| What they have, such as a code or a key | Main button | Quiet button |
| --- | --- | --- |
| It still works, but nobody answered | Try the same again | Start with a new one |
| It is used up or too old | Get a new one | Bring in one that is already there |
| It could not be read | Bring it in again | Get a new one |
| An access is off | **Open Settings** | A way that needs no access |
| Nothing on this device helps | None. Say who can help | Start again |

- **Say only what you know.** [Writing](writing.md#errors) has the words. A refusal can also be right: if two numbers differed, say that it was correct not to connect.
- **Go on when the cause is gone.** If people turn on a setting or the network comes back, try again once without another press, and say so before they leave: "Turn it on in Settings. Connecting goes on when you come back." If the product cannot do this, name the button to press instead. Never repeat by yourself what counts only once, such as a payment or a code that was already accepted. This is a decision of this guide.
- **Do not count the time people need to read.** Some people [need more time](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html) than others. While the system asks something, an attempt does not fail because it took too long, and the page behind says which answer lets people go on. Only a limit that protects people, such as the life of a code, keeps running.
- **Keep the screen on** while people wait with the device in their hand, if a locked screen would end the step. This is a decision of this guide.

## When someone else has to help

Sometimes another person has the code, the key or the right to approve. Whoever waits should not have to explain that person's job. This section is a decision of this guide.

1. **Offer a finished message.** One button opens the system's share sheet. The message says what is needed, when to do it, and each step on the other device in the exact words of its menus.
2. **Remember that they asked.** When they come back, the first page is the same, but its sentence says what to do with the answer, and the way to bring it in is in sight. Do not say that the message arrived. You only know that it was sent.
3. **Make the answer easy to bring in.** The reply holds the code and says what to do with it. People paste the whole message, and the product finds the code in it.
4. **Say a time limit before it starts,** in the message that asks: "The invitation works for ten minutes. Please make it while we are together or on the phone." Then show the time left beside the code.

## When two devices take part

Plan both screens as one scene, because people look from one to the other. Write them side by side, one row for each moment, as in [Connect by scanning a code](cases/scan.md#what-both-screens-show). This section is a decision of this guide. Check each row:

1. **Only one of them asks at a time.** The other says who has to do what.
2. **The same thing has the same words.** If the phone waits for a button on the computer, it names the button exactly as it is written there.
3. **Things change in their place.** When a code becomes a number, the number stands in the middle of the place of the code. What is no longer needed leaves, but its room stays, so nothing moves under a camera or a finger.
4. **The change starts where people look.** The other screen follows a moment later, so that they can see both.
5. **The device compares, a person allows.** If a device can check something itself, such as a number on the other screen, do not ask people to do it. Ask them only when it cannot. Ask for consent once, on the device that gives access, and name what gets in: the kind of device, its name and who will use it. The other person sees whose access it is, too, because a matching number does not show that the right person was invited. Swiping the page away is not an answer.
6. **Both screens say [how it ended](https://www.nngroup.com/articles/visibility-system-status/).** If one person says no, the other learns that someone said no, and not only that it failed.

This is only about the design. Have someone who knows security check the method.

## Hold the frame

Between steps, the question and its answer change, and what connects the steps goes to its new place. The rest [stays where people expect it](https://developer.apple.com/design/human-interface-guidelines/design-principles). In a carousel, too, [the button stays in one place](https://m1.material.io/growth-communications/onboarding.html).

| Part | From step to step | Movement |
| --- | --- | --- |
| Title, reason, answer | Replaced | `refocus()`, all three together as one |
| What connects the steps | Stays itself. It gets a new place or size | `move` |
| Main button | Stays. A new word comes into focus in it | None. `refocus()` for the word |
| Back and progress | Stay. The number changes | None |
| The sheet or column around them | Stays. If a short second step makes a sheet higher, [animate it](https://developer.apple.com/design/human-interface-guidelines/popovers) as with a popover, so that it does not look like a new one | `move` for the height |

The movements are those of [Spring or curve](motion.md#spring-or-curve).

- **Phone:** people [reach the middle and the bottom more easily](https://developer.apple.com/design/human-interface-guidelines/designing-for-ios), so the button stands there, also [with the keyboard open](planning.md#plan-the-states).
- **A sheet you draw yourself** has distances on its four sides that belong together. [Controls](controls.md#sheets-and-menus) has them.
- **Back shows the earlier answer.** The step looks [as people last saw it](https://design-system.service.gov.uk/patterns/question-pages/).

<!-- demo: steps-in-a-frame | three steps in which only the question and the answer change, and Back works at any moment -->

<!-- figure: onboarding-frame | Avoid: three steps side by side with title and button at a different height in each; Prefer: the same three steps with title, answer and button on shared lines; shows that only the answer changes -->

## Progress, skipping and leaving

- **Show progress only if it helps.** [Test without it first](https://design-system.service.gov.uk/patterns/question-pages/). If people need it, a simple line such as "Step 2 of 4" is enough, and only if the number is reliable. For [a longer setup](https://developer.android.com/design/ui/mobile/guides/patterns/onboarding), [showing it](https://www.nngroup.com/articles/wizards/) is recommended.
- **Skipping is always in sight.** The way past a walkthrough stays [clear and always there](https://developer.android.com/design/ui/mobile/guides/patterns/onboarding). An answer without which nothing can be shown is no walkthrough: [ask for it](#decide-whether-you-need-it).
- **What people skip waits where it is used,** in an [empty state](https://www.nngroup.com/articles/empty-state-interface-design/) or in the settings.
- **Leaving keeps every answer.** People can [stop and go on later](https://www.nngroup.com/articles/wizards/) at the same step.
- **Two equal choices look equal.** Buttons of [the same size](https://developer.apple.com/design/human-interface-guidelines/buttons) say that they belong to one set of choices. If neither is preferred, both have the same style.
- **Say when it is done.** End with a word that [shows it](https://developer.apple.com/design/human-interface-guidelines/writing), such as **Done**.
- **Let one page carry the wait and the end.** The main sentence keeps its place. Below it, a line says what is still missing. When that arrives, a checkmark takes the place of the spinner, and only this line changes. This is a decision of this guide.

## Teach one thing by doing

At best, people [need none of this](https://developer.apple.com/design/human-interface-guidelines/onboarding). If something is [truly new](https://www.nngroup.com/articles/mobile-app-onboarding/):

1. Say in [one or two sentences](https://developer.apple.com/design/human-interface-guidelines/offering-help) what to do and what it gives: "Drag a tab down to keep it."
2. Let people try it [on the real control](https://developer.apple.com/design/human-interface-guidelines/onboarding), where nothing can go wrong. Put the text [close to it](https://developer.apple.com/design/human-interface-guidelines/onboarding).
3. Go on where people can [use what they just learned](https://m1.material.io/growth-communications/onboarding.html).

Do not explain [standard controls or the device](https://developer.apple.com/design/human-interface-guidelines/onboarding). If it takes [more than three actions](https://developer.apple.com/design/human-interface-guidelines/offering-help), it is too much for a tip. A gesture that is used everywhere can be [explained once](https://developer.apple.com/videos/play/wwdc2018/803/) and is then learned by use. A rare one is forgotten.

*Poor:* five pages, each with another drawing, a feature and **Next**. *Better:* an open list with one row, "Swipe this to finish it."

<!-- figure: onboarding-doing | left: a page with a drawing of a list, "Stay on top of your tasks" and "Next"; right: the real list with one row "Swipe this to finish it" and the row partly swiped; shows that the right one teaches with the thing itself -->

## Ask for an account and access late

**Account.** [Delay sign-in for as long as possible](https://developer.apple.com/design/human-interface-guidelines/managing-accounts). Let people look around first, and ask when they want something that needs it, such as buying. Few things [annoy people more](https://www.nngroup.com/articles/login-walls/) than a wall at the start. If nothing works without an account, say [on that screen](https://developer.apple.com/design/human-interface-guidelines/managing-accounts) what it is for.

**Access.** Ask [when people use the feature](https://developer.apple.com/design/human-interface-guidelines/privacy), because then they know why.

| Access | The moment |
| --- | --- |
| Microphone, camera, photos, location | They [press the thing that needs it](https://www.nngroup.com/articles/permission-requests/) |
| Notifications | They [know the app a little](https://developer.android.com/develop/ui/views/notifications/notification-permission) and have a reason to get them |
| What the product cannot work without | [In the onboarding](https://developer.apple.com/design/human-interface-guidelines/onboarding), with the reason |

If the place does not explain it, one screen before the system's question may. It has [one button](https://developer.apple.com/design/human-interface-guidelines/privacy), such as **Continue**, that opens the question, and no other way out. Never call it **Allow**, and never show a picture of the system's question. If people say no, explain [where the feature would be](https://www.nngroup.com/articles/permission-requests/) what is missing, and [link to the setting](https://developer.apple.com/design/human-interface-guidelines/writing).

## Fill the first screen

An empty screen [says what to do next](https://developer.apple.com/design/human-interface-guidelines/writing) and has a button for it. It also says [that it is empty](https://www.nngroup.com/articles/empty-state-interface-design/), so that nobody takes it for an error. It can show:

- **People's own content,** [brought in](https://developer.apple.com/design/human-interface-guidelines/entering-data) from elsewhere or made from an answer.
- **One real thing to do.** Put [the first important action](https://m1.material.io/growth-communications/onboarding.html) in front.
- **[Sample content](https://carbondesignsystem.com/patterns/empty-states-pattern/)** that people can try things with.

While the screen is empty, and as it fills:

- **Never say "empty" while it still loads.** People [stop trusting](https://www.nngroup.com/articles/empty-state-interface-design/) a message that is replaced a moment later.
- **Put nothing important only there.** An empty state [goes away](https://developer.apple.com/design/human-interface-guidelines/writing) with the first content.
- **The first result seldom needs an extra message.** Such a confirmation is best kept [for significant actions](https://developer.apple.com/design/human-interface-guidelines/feedback).

<!-- demo: first-entry | the first expense opens its row, and the words "No expenses yet" become the total -->

## Leave out

- Pages that [list features](https://www.nngroup.com/articles/mobile-app-onboarding/). They belong in the store, or beside the feature. Only a new kind of product may show [up to three benefits](https://m1.material.io/growth-communications/onboarding.html).
- Graphics that mean nothing here, a decision of this guide.
- Tips that explain [a tab, a search](https://developer.apple.com/design/human-interface-guidelines/offering-help) or another standard control.
- [Ratings and purchases](https://developer.apple.com/design/human-interface-guidelines/onboarding) before people know the product. An offer does not cover it as it opens.
- [License texts](https://developer.apple.com/design/human-interface-guidelines/onboarding). The store can show them.

## Example

The first launch of an app for household expenses. The examples apply the rules above.

- **Is onboarding needed?** No. An empty month can show what to do: enter an amount. So there are no steps.
- **Defaults.** The currency comes from the region of the device and stands beside the amount. The month starts on the 1st. The line below the total, "December 1–31", shows this and changes it.
- **First screen.** "No expenses yet" stands where the total will be. Below it are the amount, what it was for, and **Add**.
- **First result.** The new row opens its place in the list. The words above become the total. **Undo** takes it back.
- **Later.** *Notifications:* when someone turns on a reminder. *An account:* when someone wants the list on a second device or shares it.
- **Another way in.** Someone invited to a shared list sees that list at once.

The first launch of an app for reading is the other case. Without a book and a page it has nothing to show.

| Step | What connects the steps | Interface | Graphic element | True graphic |
| --- | --- | --- | --- | --- |
| The book you are reading | The first page of a book | The pages are the choices | The neighbors, cropped at the edge | The pages themselves |
| The page you stopped at | The same pages, now at the place in question | The pages to swipe, and a field for the number | The neighbors, cropped at the edge | The page with the lines people read last |
| Reading | The same page in the first row | The list | A thin line of progress | The page |

## Platform considerations

**iOS and iPadOS.** People expect to [swipe back](https://developer.apple.com/design/human-interface-guidelines/designing-for-ios). If the steps are screens of a `NavigationStack`, keep its push. The launch screen follows [the orientation and the appearance](https://developer.apple.com/design/human-interface-guidelines/launching) of the device.

**Android.** The system's splash screen appears [at a cold or warm start](https://developer.android.com/develop/ui/views/launch/splash-screen). If its icon is animated, keep that to 1,000 ms at most. You may design how the splash screen leaves. Login and setup screens [are not the start](https://developer.android.com/guide/navigation/principles) of the app: people who come back do not see them.

**macOS.** A window comes back [in the state and place](https://developer.apple.com/design/human-interface-guidelines/launching) where people left it. If there is none to bring back, [a start window](https://developer.apple.com/documentation/swiftui/scene/defaultlaunchbehavior(_:)) can open instead. That window is not the welcome of the first day. [Return](https://developer.apple.com/design/human-interface-guidelines/buttons) presses the main button.

**visionOS and watchOS.** [Devices](devices.md#apple-vision-pro) has the first window on visionOS. On the watch, if the content takes a second or two, a sign that it loads is still [better than a blank screen](https://developer.apple.com/design/human-interface-guidelines/loading#watchOS). Keep to [as few levels as possible](https://developer.apple.com/design/human-interface-guidelines/designing-for-watchos).

**Web.** The browser's back button [goes back one step](https://design-system.service.gov.uk/patterns/question-pages/), and answers kept in [the storage of the tab](https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage) survive a reload.

**Assistive technology.** Each step has [a title of its own](https://developer.apple.com/design/human-interface-guidelines/voiceover), because it is the first thing people hear. A change of the number is [announced without moving the focus](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html). With [reduced motion](motion.md#reduced-motion), the content changes with `fade`, and the object is at its new place at once. A picture that only sets a mood is [hidden from screen readers](https://www.w3.org/WAI/tutorials/images/decorative/).

## Specifications

| Part | Value | From |
| --- | --- | --- |
| Steps before the first result | None if possible | [Onboarding](https://developer.apple.com/design/human-interface-guidelines/onboarding) |
| From the icon | Where there is a launch screen, nearly the same as the first screen, and no text | [Launching](https://developer.apple.com/design/human-interface-guidelines/launching) |
| Between steps | Something that appears in both | [Choreography](https://carbondesignsystem.com/elements/motion/choreography/) |
| Prominent buttons to a step | At most one | [Color](color.md#the-dark-button) |
| Questions to a step | One to start with | [Question pages](https://design-system.service.gov.uk/patterns/question-pages/) |
| Progress | Only if tests show a need | [Question pages](https://design-system.service.gov.uk/patterns/question-pages/) |
| Main button | The same place in every step | [Design principles](https://developer.apple.com/design/human-interface-guidelines/design-principles) |

Movement uses the values of [Motion](motion.md#specifications).

## Check

1. Try the product without onboarding. Do new people [need it at all](https://www.nngroup.com/articles/mobile-app-onboarding/)?
2. Open it in [every way the device offers](devices.md#start-with-the-press), in light and in dark, and while it already runs. Where there is a launch screen, does it lead into the first screen [without a flash](https://developer.apple.com/design/human-interface-guidelines/launching), on the first day and on a later one? Does the symbol people pressed go on into the first screen, and is it never there twice? If something from the icon appears again, is it the same thing in light and in dark, as the icon itself [should be](https://developer.apple.com/design/human-interface-guidelines/app-icons)? Does each way lead to the right place?
3. For each question, [why do you ask it](https://design-system.service.gov.uk/patterns/question-pages/)?
4. Skip everything optional, refuse every access, turn off the network and use an old code. Does each place [say why](https://www.nngroup.com/articles/permission-requests/), and does its main button help?
5. Do the main button and the frame stay in place from step to step? Is every control part of this step, and is the mark there only once?
6. Go back from the last step, then leave and return. Is [every answer still there](https://www.nngroup.com/articles/wizards/)?
7. Does the last step end where people can act?
8. Does the scene pass its [own test](#test-the-scene)?
9. Press the main button while something still moves. [Does it work](https://developer.apple.com/design/human-interface-guidelines/motion)?

## Related

- [Connect by scanning a code](cases/scan.md): a first run on two devices, moment by moment
- [Planning](planning.md#plan-the-states): empty states, and where a step belongs
- [Devices](devices.md): how people open, use and leave the product on each device
- [Motion](motion.md#from-one-screen-to-the-next): how one screen turns into the next
- [Color](color.md), [Shape and depth](shape-and-depth.md): pictures on gray, corners and shadows
- [Writing](writing.md): titles, reasons and errors
- [Controls](controls.md): fields, choices and buttons that cannot work yet
- Apple: [Onboarding](https://developer.apple.com/design/human-interface-guidelines/onboarding), [Launching](https://developer.apple.com/design/human-interface-guidelines/launching)
- Nielsen Norman Group: [When onboarding is worth it](https://www.nngroup.com/articles/mobile-app-onboarding/)
- GOV.UK: [Question pages](https://design-system.service.gov.uk/patterns/question-pages/)
- Material: [Onboarding](https://m1.material.io/growth-communications/onboarding.html), an edition that is no longer updated
