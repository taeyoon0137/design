# Writing

The words on a screen name what is there, say what a press will do and help when something goes wrong.

People [scan a screen](https://www.nngroup.com/articles/how-users-read-on-the-web/) and pick out single words. So most of the work is choosing few words, and the right ones. [The general rules](https://developer.apple.com/design/human-interface-guidelines/writing) hold in every language, and [Korean](#korean) adds its own. Where they differ, the general rules come first, and the text says why.

## Best practices

**Begin with the person and the moment.** Ask [what people are doing](https://developer.apple.com/design/human-interface-guidelines/writing#Getting-started) when they read this, and what they want to know next. Write that, with the most important part first.

**Fix the name before you add an explanation.** Label a setting [as practically as you can](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices), and explain it only if the label is not enough.

**Say each thing once.** A line that repeats the title is [an empty sentence](https://toss.tech/article/8-writing-principles-of-toss). [Say it once](#say-it-once) shows how to find it.

**Give one thing one name.** [Keep a list of the terms you use](https://developer.apple.com/design/human-interface-guidelines/writing#Getting-started) and stay with them. If a list is called **Trips**, its button is **New trip**, not **Add journey**. If people have to press something on another device, write its name exactly as it stands there. Use [the words people know](https://www.nngroup.com/articles/ten-usability-heuristics/), not the one in the code.

**Names are phrases, explanations are sentences.** A decision of this guide: titles and other names are phrases, and descriptions are complete sentences. Names end without punctuation and sentences with a period, as [in alerts](https://developer.apple.com/design/human-interface-guidelines/alerts#Content). Korean orthography, too, [leaves the period out of titles](https://korean.go.kr/kornorms/m/m_regltn.do).

**Put what differs first.** In a list, people see [about the first two words](https://www.nngroup.com/articles/first-2-words-a-signal-for-scanning/) of each line. `March invoice` and `April invoice` differ at once. `Invoice for March` and `Invoice for April` do not.

**Say it plainly.** People [dislike words that promote](https://www.nngroup.com/articles/how-users-read-on-the-web/), and [jokes confuse some and tire others](https://developer.apple.com/design/human-interface-guidelines/inclusion#Welcoming-language). Avoid [slang](https://developer.apple.com/design/human-interface-guidelines/inclusion#Welcoming-language), and explain a technical term where you cannot do without it.

**Speak to people directly.** Say [`you`, not `the user`](https://developer.apple.com/design/human-interface-guidelines/inclusion#Welcoming-language). Avoid [`we`](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices), because it is unclear who that is. Korean mostly [leaves the person out](#write-it-as-people-say-it).

**Remove, then read again.** [Check that each word needs to be there](https://developer.apple.com/design/human-interface-guidelines/writing#Getting-started), and read the text aloud.

## One voice, a tone for each moment

The voice is who speaks, and it [stays the same](https://developer.apple.com/design/human-interface-guidelines/writing#Getting-started). The tone is how it speaks, and it [follows the situation](https://developer.apple.com/design/human-interface-guidelines/writing#Getting-started). Choose the voice for the product, from [who uses it](https://developer.apple.com/design/human-interface-guidelines/writing#Getting-started). If the project has not chosen one, write calmly, exactly and briefly. This default is a decision of this guide.

| The moment | What people need | So write | Example |
| --- | --- | --- | --- |
| They are working | To find the next thing | Names, hardly a sentence | `Add a stop` · `경유지 추가` |
| They reached something | To know it worked | [Light](https://developer.apple.com/design/human-interface-guidelines/writing#Getting-started), and what they did | `You walked 10 km today.` · `오늘 10km를 걸었습니다.` |
| Something failed | A way on | [Plain, without blame](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices) | `The card was declined. Use another one.` · `카드가 승인되지 않았습니다. 다른 카드로 결제해 보세요.` |
| They may lose something | To see how serious it is | [Direct and neutral](https://developer.apple.com/design/human-interface-guidelines/alerts#Content). Never soften the loss | `This cannot be undone.` · `되돌릴 수 없습니다.` |
| You would like them to do something | To feel free to say no | [An offer, no pressure and no fear](https://toss.tech/article/8-writing-principles-of-toss) | `Turn on reminders to hear about changes.` · `알림을 켜면 일정 변경을 바로 확인할 수 있어요.` |

## Say it once

A title is often followed by a line that says the same in other words, because the place looked empty. That is [a reason to delete the sentence](https://toss.tech/article/8-writing-principles-of-toss), not to write one. An alert, too, gets a text [only if it adds something](https://developer.apple.com/design/human-interface-guidelines/alerts#Content).

1. Cover the line below the title. Is a fact gone that people need here? If not, delete the line.
2. Look at the content below. Does it already show what the line says, such as a count of three rows? Delete the line.
3. If the title is too vague without the line, correct the title.
4. What is left is a condition, a consequence or a time that nothing else on the screen shows. Write it as one sentence.

| Title | *Poor* line below | *Better* |
| --- | --- | --- |
| `Bookings` · `예약` | `Your 3 bookings at a glance` · `예약 3건을 한눈에 확인하세요` | No line. The three rows are in sight |
| `Cancel booking` · `예약 취소` | `You can cancel your booking here.` · `여기에서 예약을 취소할 수 있어요.` | `Free of charge until Friday.` · `금요일까지 무료로 취소할 수 있습니다.` |

An empty place is a question of [layout](layout.md), not of words. [Hierarchy](hierarchy.md#let-each-title-do-a-job) says which titles a screen needs at all.

<!-- figure: say-it-once | left (Avoid): "Bookings", below it "Your 3 bookings at a glance", then three rows; right (Prefer): "Bookings" and the same three rows; shows that the line took room and said nothing -->

## Introduce the product

The title of a front page, the line in a store and the description of a repository have the same job: someone who has never heard of the product now knows what it is. A title is one line in one piece. It may be long, if every part of it is a fact. A slogan leaves the job to the next line, and a title cut into two sentences reads like the start of a manual. Speak of the product, not of yourself: no `I` and no `my`. A description below the title or in a store has room for whole sentences. These are decisions of this guide.

1. **Say what it is and what it does.** [Begin with that](https://www.ycombinator.com/blog/how-to-pitch-your-company/), not with the problem or the reason it was made.
2. **Put a fact where the praise would stand.** [Definite and concrete words](https://www.gutenberg.org/files/37134/37134-h/37134-h.htm) hold attention. Name what is in it, what people do with it or what it leaves out.
3. **Say the opposite.** If [nobody would claim that](https://www.nngroup.com/articles/tagline-blues-whats-the-site-about/) of their own product, the sentence says nothing. No one offers a cluttered, unnatural app.
4. **Say it once.** Two words for [the same impression](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-titles/), such as `clean` and `uncluttered`, take the place of a fact.
5. **Cover the name.** If the sentence [fits another product as well](https://www.nngroup.com/articles/tagline-blues-whats-the-site-about/), go back to step 2.
6. **Send only the sentence to someone,** and ask them to [tell you what the product is](https://www.ycombinator.com/blog/how-to-pitch-your-company/). Change what they had to ask about.

| *Poor* | Why | *Better* |
| --- | --- | --- |
| `A simple, beautiful way to cook better every day` | Praise that fits any cooking app | `Choose the week's meals and get one shopping list.` |
| `The smart notes app built to unlock your ideas` | It says why it was made, not what it does | `Notes that stay on your Mac as plain text files.` |

Sentences in use that do the job: [`ripgrep recursively searches directories for a regex pattern while respecting your gitignore`](https://github.com/BurntSushi/ripgrep), and [`Design your service using GOV.UK styles, components and patterns`](https://design-system.service.gov.uk/). Neither has a word of praise.

Every language gets its own sentence with the same meaning, not a translation. [Korean](#introduce-it-in-korean) needs another build.

## Names and explanations

| Part | Form | English | Korean |
| --- | --- | --- | --- |
| Title | Phrase | `Reason for the refund` | `환불 사유` |
| Row, field, setting | Phrase | `Delivery address` | `배송지` |
| Button, menu item | Phrase with a verb | `Delete 3 files` | `파일 3개 삭제` |
| State | Phrase | `Paid` | `결제 완료` |
| Placeholder | [Phrase or example](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices) | `name@example.com` | `예: 홍길동` |
| Description, dialog text | Sentence | `Others can see your name.` | `다른 사람이 내 이름을 볼 수 있습니다.` |
| Error, text of an empty screen | Sentence | `This name is taken.` | `이미 사용 중인 이름입니다.` |

- In Korean, names end in a noun or a noun form: `전체 내역 삭제`, not `전체 내역을 삭제할까요?`. A decision of this guide.
- **States, groups, totals and buttons take the established word of a screen,** not a piece of conversation: `이동 중`, `도착 예상`, `합계`, `주소 등록`, not `지금 가고 있어요`, `곧 와요`, `다 더하면`, `주소 적기`. In English `In transit`, not `It is on its way`. People find such a word while scanning. A decision of this guide. In Korean, [look the word up](#replace-words-nobody-uses).
- English names [capitalize only the first word and proper nouns](https://www.carbondesignsystem.com/building-blocks/foundations/content). Keep [one style for each kind of element](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices).

**A setting is named by what is on.** Say the name and add [`on` or `off`](https://www.nngroup.com/articles/toggle-switch-guidelines/). If that makes no sense, change the name. Write `Read receipts`, not `Hide read receipts`. A description says [what happens while it is on](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices).

**Link to a setting you mention.** A [button that leads there](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices) is better than a description of the way.

**A field keeps its name.** A placeholder [disappears when people type](https://developer.apple.com/design/human-interface-guidelines/text-fields#Best-practices), so it shows an example or a format, and the name stands outside: `홈페이지` with `example.com` inside, not only `홈페이지를 입력하세요` inside.

## Buttons

[Start with a verb](https://developer.apple.com/design/human-interface-guidelines/buttons#Content) and say what the button does. In Korean, the verb stands at the end, in its noun form: `가져오기`, `파일 보내기`. A Sino-Korean noun that is itself the action, such as `취소`, `추가` or `완료`, [needs no `하기`](https://www.krds.go.kr/html/site/component/component_05_02.html).

| If | Write | Example |
| --- | --- | --- |
| The title above already names the thing | The verb | **Save** in the sheet **New contact** |
| It is [unclear what it applies to](https://primer.style/product/ui-patterns/saving/) | The verb and the thing | **Save as template** |
| It leads to a payment or a loss | The verb and [what will happen](https://www.nngroup.com/articles/confirmation-dialog/) | **Pay $42.00**, **Delete 3 files** |
| Something is missing first | [What to do](controls.md#when-the-button-cannot-work-yet) | **Choose a time** |

- **[OK, Yes or No](https://developer.apple.com/design/human-interface-guidelines/alerts#Buttons) alone never names an action.** OK, `확인`, is right only where people have nothing to decide.
- **A button does not ask.** In usability tests, some older people took the text `어떤 서류가 필요한가요?` for [a question to themselves](https://toss.tech/article/senior-usability-research). Write `필요한 서류 보기`.
- **Use one word for every step to the next,** such as [**Continue**](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices), `계속`, and another one when the flow is complete, `완료`.
- **The way out is called [Cancel](https://developer.apple.com/design/human-interface-guidelines/alerts#Buttons), `취소`,** so that the safe way out has the same word everywhere. This holds even though `취소` [can sound as if it stopped what people are doing](https://developers-apps-in-toss.toss.im/design/consumer-ux-guide.md). This guide makes one exception: where the action itself is a cancellation, [name each result](https://www.nngroup.com/articles/confirmation-dialog/), **Cancel booking** and **Keep booking**, `예약 취소` and `예약 유지`.
- **A link [names where it leads](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices):** `Refund rules`, `환불 규정`, not `Click here`, `여기`.

## Questions before a deletion

[Controls](controls.md#deleting-and-undoing) says when to ask at all.

- **Title:** [what this is about](https://developer.apple.com/design/human-interface-guidelines/alerts#Content), as a phrase. `Delete all records` · `전체 내역 삭제`
- **Text:** [what is lost and how much](https://www.nngroup.com/articles/confirmation-dialog/), and that it cannot come back, if it cannot. `128 expenses will be gone. This cannot be undone.` · `지출 내역 128건이 삭제됩니다. 되돌릴 수 없습니다.` What people can simply do again, such as a booking, needs no such warning. Leave out [what the buttons do](https://developer.apple.com/design/human-interface-guidelines/alerts#Content).
- **Buttons:** the way out, and [the verb of the title](https://developer.apple.com/design/human-interface-guidelines/alerts#Buttons). **Cancel**, **Delete** · `취소`, `삭제`

*Poor:* [`Are you sure?`](https://www.nngroup.com/articles/confirmation-dialog/) with **Yes** and **No**.

<!-- figure: delete-question | left: "Are you sure?" with Yes and No; right: "Delete all records", the sentence with 128 expenses, Cancel and Delete; shows that the right one can be answered from the buttons alone -->

## Words that are not yours

If a question of the product repeats what a website, an AI or a stranger wrote, put these words in quotation marks: `The assistant wants to press “Book now”.` Remove quotation marks inside them, and show characters that are normally invisible. Otherwise somebody could write words that read like yours, and people would agree to something else. The product asks first, and a reason that somebody else gives comes after it. A value on a line of its own needs no quotation marks if the text above says whose it is. This is a decision of this guide.

## Empty screens

An empty screen says [why it is empty and what people can do](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states).

| Why it is empty | Say | Offer |
| --- | --- | --- |
| Nothing was added yet | [What will stand here, and how to start](https://www.nngroup.com/articles/empty-state-interface-design/) | [The button that adds the first one](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices) |
| A search or filter has no match | [That nothing matches](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states), and what was searched for. [Search](search.md#when-nothing-matches) has the sentence | Change the search or the filter |
| Everything is done | [That it is done](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states) | What comes next, if there is something |
| It is still loading, or could not load | [That](https://www.nngroup.com/articles/empty-state-interface-design/). Never that there is nothing | Try again |
| What it shows is not connected | The name of [the state](#numbers-times-and-states), and what to do | [The button that connects it](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices) |
| This person may not see it | [That access is missing](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states) | The way to ask for access |

A short name can stand above the sentence, and the button stands with them. In SwiftUI, the [view for missing content](https://developer.apple.com/documentation/swiftui/contentunavailableview) is built this way: `No Mail`, then a sentence. The sentence says what the name does not: `저장한 장소 없음`, then `지도에서 별을 누르면 저장돼요.` Put [nothing important](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices) there, because it disappears.

<!-- figure: empty-causes | left: the same "No results" for a new list, a search and a failed load; right: three different sentences, each with its own button; shows that the cause decides what helps -->

## Errors

An error says [what happened and how to fix it](https://design-system.service.gov.uk/components/error-message/). Before you write one, see whether [the step can avoid it](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices). If many people meet the same error, change the step, not the words.

| Cause | Write | English | Korean |
| --- | --- | --- | --- |
| A field is empty | [What to enter](https://design-system.service.gov.uk/components/error-message/) | `Enter your name.` | `이름을 입력하세요.` |
| A rule is not met | [The rule, with its limit](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices) | `The password needs 12 characters or more.` | `비밀번호는 12자 이상이어야 합니다.` |
| It clashes with something | The clash, and [a way out](https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html) | `This name is taken. Choose another one.` | `이미 사용 중인 이름입니다. 다른 이름을 입력하세요.` |
| Something could not be done | [What, and the next step](https://design-system.service.gov.uk/components/file-upload/) | `The photo could not be uploaded. Try again.` | `사진을 올리지 못했습니다. 다시 시도하세요.` |
| The cause is unknown | [Only what you know](https://learn.microsoft.com/en-us/windows/win32/uxguide/mess-error#design-concepts) | `The page could not be opened. Try again.` | `페이지를 열지 못했습니다. 다시 시도하세요.` |

- **[Say which field you mean](https://design-system.service.gov.uk/components/error-message/).** The message has to make sense when it is heard alone.
- **[Do not blame](https://design-system.service.gov.uk/components/error-message/).** Avoid `invalid`, `forbidden` and `you forgot`, in Korean `잘못된` and `유효하지 않은`. Leave out [`oops`](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices), `앗`, too.
- **Apologize rarely.** In a field, `sorry` [does not help to fix the problem](https://design-system.service.gov.uk/components/error-message/). It fits where [the harm is serious](https://learn.microsoft.com/en-us/windows/win32/uxguide/mess-error), such as lost data, or where [the whole service is down](https://design-system.service.gov.uk/patterns/problem-with-the-service-pages/). Then say it once, and go on to what people can do.
- **Say what is not possible, then what is.** Do not hide a limit behind friendly words, and do not [mask how serious something is](https://developer.apple.com/design/human-interface-guidelines/alerts#Content). `이 파일은 열 수 없습니다. PDF로 변환하면 열 수 있습니다.`
- **Never guess a cause.** If you do not know why, [saying so is better](https://learn.microsoft.com/en-us/windows/win32/uxguide/mess-error#design-concepts) than a reason that may be wrong. Say what you saw and what people can check: `The computer does not answer. Check that it is on.`
- **[Keep codes out of the message](https://www.nngroup.com/articles/error-message-guidelines/).** Show one only where support needs it, as text people [can copy](https://developer.apple.com/design/human-interface-guidelines/labels#Best-practices).

## Notifications

People read a notification at a glance, somewhere else, and [others may see it](https://developer.apple.com/design/human-interface-guidelines/notifications#Best-practices).

- **Title:** [what it is about](https://developer.apple.com/design/human-interface-guidelines/notifications#Content), short and without a period. The system already shows the name and the icon of the app, so [leave them out](https://developer.apple.com/design/human-interface-guidelines/notifications#Content).
- **Text:** [complete sentences](https://developer.apple.com/design/human-interface-guidelines/notifications#Content) with the fact itself, so that people need not open the app to learn it.
- **Leave out** what is [private](https://developer.apple.com/design/human-interface-guidelines/notifications#Best-practices), and [instructions for the app](https://developer.apple.com/design/human-interface-guidelines/notifications#Best-practices), which people forget once the notification is gone.
- **Do not make it sound [more urgent than it is](https://developer.apple.com/design/human-interface-guidelines/managing-notifications#Best-practices).** People can turn all of them off.

*Poor:* `중요 알림!` / `지금 앱을 열어 배송 메뉴에서 확인하세요!` *Better:* `배송 완료` / `상품을 문 앞에 배송했습니다.`

## Onboarding and access

[Onboarding](onboarding.md) says which steps are needed and when to ask. The words follow the rules above, and these:

- **The title is the subject of the step, not a greeting:** `Name of the shared space`, `공유 공간 이름`, not `Welcome! Let's get started`. [Build one step](onboarding.md#build-one-step) has the parts.
- **A tip says [what to do](https://developer.apple.com/design/human-interface-guidelines/offering-help#Creating-tips) in one or two sentences.** `메모를 옆으로 밀면 고정할 수 있어요.` No advertising.
- **A request for access says [what the app does with it](https://developer.apple.com/design/human-interface-guidelines/privacy#Requesting-permission),** in one short, active sentence with a period.

| *Poor* | Why | *Better* |
| --- | --- | --- |
| `Camera access is needed for a better experience.` · `더 나은 경험을 위해 카메라 권한이 필요합니다.` | It says neither what happens nor why | `The app sends your picture to the people in the call.` · `통화 상대에게 카메라 영상을 보냅니다.` |
| `Turn on the camera.` · `카메라를 허용해 주세요.` | It gives an order without a reason | The same |

A screen before the system's question has one button, **Continue**, `계속`, and [never **Allow**](https://developer.apple.com/design/human-interface-guidelines/privacy#Pre-alert-screens-windows-or-views), `허용`.

## Numbers, times and states

- **[Spell out the month](https://learn.microsoft.com/en-us/style-guide/numbers).** `6/12` is June in one country and December in another.
- **A value nobody knows yet [says so in its place](https://analysisfunction.civilservice.gov.uk/policy-store/releasing-statistics-in-spreadsheets/):** `No date yet`, `날짜 미정`.
- **A state has the same words everywhere.** If a line of the app always shows a state and a message explains it, both [use the same words](https://www.nngroup.com/articles/ten-usability-heuristics/), and the message adds what to do.
- **If a word can be a state or an action, [write out the action](https://developer.apple.com/design/human-interface-guidelines/menus#Toggled-items).** `Open` can be both. **Open file**, with its object, cannot.
- **[Things people own](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices) rarely need `my` or `your`.** `Favorites` is enough, and so is `즐겨찾기` without `내`.
- **Undo [names what comes back](https://developer.apple.com/design/human-interface-guidelines/undo-and-redo#Best-practices)** in a menu: `Undo Rename`.

[Dates and amounts in Korean](#numbers-dates-and-money-in-korean) has the Korean forms.

## Korean

Names stay names, as in [the table above](#names-and-explanations). This section is about sentences, and [its search for made-up words](#replace-words-nobody-uses) covers names too.

### Choose the ending once

Choose one of two patterns for the ending of a Korean sentence, by the character the brand is meant to have:

| Pattern | Sounds | What to watch | From |
| --- | --- | --- | --- |
| **Two endings, the default:** `-습니다` for what people have to rely on, such as notices, results, errors, limits and warnings. `-어요` for what they are free to do, such as an offer or a tip | Reliable, and still friendly | Two endings can meet on one screen. Keep one within a paragraph, or let a request follow | [KB](https://kbthink.com/main/customerservice/kbcommunication.html), in a similar way |
| **One ending:** `-어요` everywhere, errors too | Close and informal | A serious warning can sound light, so its title and buttons have to name the loss | [Toss](https://developers-apps-in-toss.toss.im/design/consumer-ux-guide.md) |

- **Read the hardest sentence aloud in both,** such as a failed payment. Which one sounds like this brand, and would people believe it then?
- **If the brand gives no answer, take the default.** The examples in this guide do.
- **Write the choice down** in the design document of the project, and [keep to it](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices).
- **A sentence cut to `-음` or `-함` is neither.** A result such as `예약을 취소함` sounds like an office memo. Write `예약을 취소했습니다.` or `예약을 취소했어요.`, by the pattern. A state that stands alone is a noun, such as `취소됨`. This is a decision of this guide.
- **A request ends in `-세요` in both.** Except in legal texts, that is [more natural than `-하십시오`](https://aka.ms/korean-styleguide).

| | Two endings | One ending |
| --- | --- | --- |
| Error | `카드가 승인되지 않았습니다. 다른 카드로 결제해 보세요.` | `카드가 승인되지 않았어요. 다른 카드로 결제해 보세요.` |
| Warning | `되돌릴 수 없습니다.` | `되돌릴 수 없어요.` |
| Tip | `별을 누르면 저장돼요.` | The same |

These two patterns and the default are decisions of this guide.

### Write it as people say it

| Check | *Poor* | *Better* | From |
| --- | --- | --- | --- |
| Honorifics only where needed | `파일을 5개까지 올리실 수 있으십니다.` | `파일을 5개까지 올릴 수 있습니다.` | [Karrot](https://seed-design.io/foundations/writing) |
| No word for the person where the sentence is clear without it | `당신의 사진을 선택하세요.` | `사진을 선택하세요.` | [Microsoft](https://aka.ms/korean-styleguide) |
| Active, if somebody acts | `파일이 삭제되었습니다.` | `파일을 삭제했습니다.` | [Apple](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices), [Toss](https://developers-apps-in-toss.toss.im/design/consumer-ux-guide.md) |
| No double passive | `나에게만 보여지는 메모입니다.` | `나에게만 보이는 메모입니다.` | [Karrot](https://seed-design.io/foundations/writing) |
| No translated phrases, such as `-에 대해서`, `-에 의해서`, `-에 있어서` | `관리자에 의해 변경된 설정입니다.` | `관리자가 변경한 설정입니다.` | [National Institute of Korean Language](https://korean.go.kr/common/download.do?c_file_name=901b4032-ae19-4457-87b7-e0f61c04378e.pdf&file_path=etcData&o_file_name=guide.pdf) |
| No row of three nouns or more | `예약 취소 수수료 발생 안내` | `지금 취소하면 수수료가 부과됩니다.` | [The same](https://korean.go.kr/common/download.do?c_file_name=901b4032-ae19-4457-87b7-e0f61c04378e.pdf&file_path=etcData&o_file_name=guide.pdf) |
| What people did, not what the system processed | `신청 처리가 완료되었습니다.` | `신청했습니다.` | [Karrot](https://seed-design.io/foundations/writing) |

- **The passive is right where nobody acts,** as when [a period ends](https://developers-apps-in-toss.toss.im/design/consumer-ux-guide.md), or where it is simply clearer: `이용권이 내일 만료됩니다.` A good sentence [comes before the rule](https://seed-design.io/foundations/writing).
- **If a sentence sounds rude without `-시-`, rebuild it.** Make [what you want to know the subject](https://developers-apps-in-toss.toss.im/design/consumer-ux-guide.md): not `어디로 가시겠어요?` but `도착지가 어디예요?` As the title of a field, `도착지` is enough.

### Replace words nobody uses

A text can keep every rule above and still sound odd, because it was thought in English, or because a common word was spelled out in simpler ones. Check names and sentences alike, in this order. The order is a decision of this guide.

1. **Read each text alone,** in a plain list without the screen or the English. If it [can mean two things](https://korean.go.kr/common/download.do?c_file_name=901b4032-ae19-4457-87b7-e0f61c04378e.pdf&file_path=etcData&o_file_name=guide.pdf), make it exact: `첫 화면` can be where the app starts or the view it shows by default, `기본 보기`.
2. **Look each name up.** Search for the same action or state in the Korean interface of the platform, then in Korean products of this kind, and [take their word](https://www.nngroup.com/articles/ten-usability-heuristics/), whether it is Korean, Sino-Korean or borrowed: `날짜 선택`, not `날짜 고르기`, and `일정 확정`, not `일정 컨펌`. If you find your word nowhere, you probably made it up. If you could not look, say so. Spell borrowed words by the standard: `메시지`, not `메세지`.
3. **Ask who acts in each sentence.** A thing that does what only people do is [translated English](https://korean.go.kr/common/download.do?c_file_name=901b4032-ae19-4457-87b7-e0f61c04378e.pdf&file_path=etcData&o_file_name=guide.pdf): `이 목록은 지난 검색을 기억합니다.` Write `지난 검색어가 이 목록에 표시됩니다.`
4. **Change only what failed,** and then change it everywhere it stands. What people already say stays as it is.

### Introduce it in Korean

An English phrase names the thing first: `a guide for …`. In Korean everything that describes it stands in front, and the thing comes last. A translated phrase makes people hold all of it until the final word. So think of the answer to `이게 뭐예요?` and write that down.

| Check | *Poor* | *Better* | From |
| --- | --- | --- | --- |
| One layer in front of a noun, never a description inside a description | `바쁜 직장인이 건강한 식단을 챙기기 위해 만든 간편한 식단 관리 앱` | `먹은 음식을 사진으로 남기면 하루 영양을 계산해 줍니다.` | [Stacked modifiers are hard to read](https://www.korean.go.kr/nkview/nklife/2012_1/22_0106.pdf) |
| A verb in place of nouns tied together | `효과적인 읽기의 방법` | `효과적으로 읽는 방법` | [National Institute of Korean Language](https://www.korean.go.kr/nkview/nklife/2012_1/22_0108.pdf) |
| A verb at the end of a description, once the phrase is long | `가족이 함께 일정을 공유하고 관리할 수 있는 캘린더 서비스` | `가족의 일정을 한 달력에 모아 보여 줍니다.` | [Too many endings in a noun weaken a text](https://sgsg.hankyung.com/tag/20230829104512053) |
| No description without an exact meaning | `스마트한 가계부` | `카드 문자를 읽어 지출을 적는 가계부` | [Ministry of Government Legislation](https://opinion.lawmaking.go.kr/file/static/pdf/CF1704) |

- **A title ends in the noun that says what it is,** without `-입니다`. One description leads to it, with at most two verbs joined by `-고`: `먹은 음식을 기록하고 영양을 계산하는 앱`. Another in use: [`어느 플랫폼에서든 사용할 수 있는 system-ui 대체 글꼴`](https://github.com/orioncactus/pretendard).
- **Take `-을 위한` and `-기 위해` apart.** Who does what? If the verb says more, write the verb: not `기록을 위한 앱` but `기록하는 앱`.
- **If you stop for breath, take something out of a title.** Only in a description, make two sentences: the first says what it is, the second how it differs.

Read two sentences in use aloud: [`한글라이즈는 외래어를 한글로 변환하는 도구입니다.`](https://github.com/hangulize/hangulize) and [`프로그래밍 문제를 풀고 온라인으로 채점받을 수 있는 곳입니다.`](https://www.acmicpc.net) Both unfold from the front, and nobody has to go back.

These three rules, and the order of the words above, are decisions of this guide.

### Spaces and particles

- **A particle [is attached](https://korean.go.kr/kornorms/m/m_regltn.do) to the word before it, a dependent noun [is not](https://korean.go.kr/kornorms/m/m_regltn.do).** `할 수 있어요`, `배송 중`, `3일 만에`. Keep the space in a state, too, `예약 중` and not `예약중`, so that the state and the sentence have the same word. A decision of this guide.
- **Where two spellings are allowed, choose one.** After a digit, the unit [may be attached](https://korean.go.kr/kornorms/m/m_regltn.do), and it reads faster: `3개`, `20분`. An auxiliary verb is [apart by rule](https://korean.go.kr/kornorms/m/m_regltn.do): `골라 보세요`.
- **A name that changes changes its particle.** `지우를`, but `민준을`. First try to put the name where it needs none: `받는 사람: 민준`. If that is not possible, let the code choose the particle by the last sound. With `로` and `으로`, a final `ㄹ` counts like a vowel: `서울로`, but `부산으로`. For a name in Latin letters, the sound decides, not the letter: `iPhone으로`. `을(를)` is [a way out](https://aka.ms/korean-styleguide) when nobody knows the word, and it reads like a form. This order is a decision of this guide.

### Numbers, dates and money in Korean

Let [the system format them](https://developer.apple.com/design/human-interface-guidelines/inclusion#Languages). If you have to write one yourself:

| Kind | Write | From |
| --- | --- | --- |
| Number of things | Digits: `사진 3장`, not `사진 세 장` | [Karrot](https://seed-design.io/foundations/writing) |
| Date in words | `12월 24일 목요일`, with a time `12월 24일 (목) 오후 3:05` | [Karrot](https://seed-design.io/foundations/international-design) |
| Date in digits | `2026. 12. 24.` The last period stands for `일`, so it stays | [Orthography](https://korean.go.kr/kornorms/m/m_regltn.do) |
| Time | `오후 3:05` | [Karrot](https://seed-design.io/foundations/international-design) |
| Range | `3~5일` | [Orthography](https://korean.go.kr/kornorms/m/m_regltn.do) |
| Money | `12,000원`, with the unit attached | [Orthography](https://korean.go.kr/kornorms/m/m_regltn.do) |
| A large count | In `만` and `억`: `조회수 3만` | [Karrot](https://seed-design.io/foundations/international-design) |

## Work the product does by itself

Where people ask for the work in a chat, [Conversation](conversation.md#while-it-works) says where each of these words stands.

- [Say where the product uses AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai#Transparency), and never let people take it for a person.
- While it runs, say [what it is doing](https://developer.apple.com/design/human-interface-guidelines/generative-ai#Outputs): `Reading 12 files`, `파일 12개 읽는 중`, not `Processing`, `처리 중`.
- Put [ways to undo, edit or repeat](https://developer.apple.com/design/human-interface-guidelines/generative-ai#Outputs) next to the result.
- Say how sure a result is [in words people can act on](https://developer.apple.com/design/human-interface-guidelines/machine-learning#Confidence). A percentage helps only where people expect statistics.
- Say [what a suggestion is based on](https://developer.apple.com/design/human-interface-guidelines/machine-learning#Attribution), if that helps people to judge it.
- When it cannot do something, [help people to ask differently](https://developer.apple.com/design/human-interface-guidelines/generative-ai#Outputs).

## Words that are heard

[Accessibility](accessibility.md#name-what-people-hear) says how to name what a screen reader reads. For the text itself:

- **Every text has to work alone.** People can hear a link, a button or an error without what stands around it. `More` and `여기` say nothing then.
- **Signs may be [read wrongly](https://aka.ms/korean-styleguide),** such as `~`, `&` and `+`. Where a range matters, give the spoken name in words: `3일에서 5일`.
- **Do not let a text [disappear by itself](https://developer.apple.com/design/human-interface-guidelines/accessibility#Cognitive)** if people need it. Some need longer to read it.

## Translation

- **Keep a sentence whole.** Do not [build it from pieces](https://www.w3.org/International/articles/composite-messages/), because word order differs between languages.
- **Translate the meaning, then forget the original.** Rewrite it [as if you were the author](https://aka.ms/korean-styleguide), and read it aloud. Idioms and jokes are [hard to translate](https://developer.apple.com/design/human-interface-guidelines/inclusion#Welcoming-language).
- **Give each [plural its own form](https://cldr.unicode.org/index/cldr-spec/plural-rules).** Languages have between one and six. `1 file(s)` fits none.
- **Format dates, times and money [for the region people chose](https://developer.apple.com/design/human-interface-guidelines/inclusion#Languages).** It can differ from their language.
- **Leave room.** A short English word can [grow to twice or three times its length](https://www.w3.org/International/articles/article-text-size) in another European language. Korean is short, too: for a text of up to ten letters, plan [150 to 250 percent](https://seed-design.io/foundations/international-design).
- **[Translate what is read aloud](accessibility.md#name-what-people-hear), too.**

## Platform considerations

- **Apple platforms:** In English, [menus](https://developer.apple.com/design/human-interface-guidelines/menus#Labels) and [system buttons](https://developer.apple.com/design/human-interface-guidelines/buttons#Content) use title-style capitalization. A menu item that needs more input before it can finish [ends in `…`](https://developer.apple.com/design/human-interface-guidelines/menus#Labels), and so does a button on a Mac that [opens another window](https://developer.apple.com/design/human-interface-guidelines/buttons#Push-buttons). On every platform, a state that is still going on may end in it too, such as `Sending…`. These are the only exceptions to names without punctuation. The one for states is a decision of this guide.
- **Touch and mouse:** If you name a gesture, [name the one of this device](https://developer.apple.com/design/human-interface-guidelines/writing#Best-practices): never `click` on a phone. [`Choose`](https://developer.apple.com/design/human-interface-guidelines/alerts#Content), `선택`, is right everywhere.
- **macOS:** A [tooltip](https://developer.apple.com/design/human-interface-guidelines/offering-help#macOS-visionOS) starts with a verb, does not repeat the name, has at most 60 to 75 characters and, unlike other sentences, usually [no period](https://developer.apple.com/design/human-interface-guidelines/offering-help#macOS-visionOS).
- **Web:** The page title [starts with the name of the page](https://www.w3.org/WAI/tips/writing/), followed by the name of the site.

## Check

Do these in order.

1. Cover each line below a title. Is anything lost?
2. Read only the titles and buttons. Do they say what this screen does?
3. Can each dialog be answered from its buttons alone?
4. Does each error say what happened and what to do next? Read it as someone who did nothing wrong.
5. Do an empty list, a search without a match and a failed load say different things?
6. Search for each term of your list. Does each thing have the same name everywhere, and each state the same word?
7. Do names have no closing punctuation, and sentences a period?
8. Read everything aloud, in each language. In Korean, did you [look up every name](#replace-words-nobody-uses), and does one message keep one ending, apart from a request in `-세요`? Try names with and without a final consonant.
9. Set the longest language and the largest text. Is anything cut off?
10. Turn on the screen reader. Is any word left in another language, or without a meaning of its own?
11. Read only the sentence that [introduces the product](#introduce-the-product). Would a stranger know what it is, with its name covered?

## Related

- [Planning](planning.md): which facts and states exist
- [Hierarchy](hierarchy.md): what a title says, and whether it is needed
- [Typography](typography.md): line breaks, units, Korean and Latin together
- [Controls](controls.md): where a message stands, and when to ask
- [Onboarding](onboarding.md): the steps and the moment for a request
- [Accessibility](accessibility.md): names that are read aloud
- Apple: [Writing](https://developer.apple.com/design/human-interface-guidelines/writing), [Inclusion](https://developer.apple.com/design/human-interface-guidelines/inclusion), [Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts), [Notifications](https://developer.apple.com/design/human-interface-guidelines/notifications)
- Korean, in Korean: [Toss, eight principles](https://toss.tech/article/8-writing-principles-of-toss), [Karrot, Writing](https://seed-design.io/foundations/writing), [LINE Voice](https://designsystem.line.me/about/line-voice-ko), [National Institute of Korean Language, orthography](https://korean.go.kr/kornorms/m/m_regltn.do)
- Microsoft: [Korean style guide](https://aka.ms/korean-styleguide)
