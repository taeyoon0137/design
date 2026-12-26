<!-- chapters: writing, typography -->
# Korean

Write as if Korean came first. Read each line aloud without the screen or English. Fix only ambiguous or unnatural wording, everywhere it occurs.

| What | Rule |
| --- | --- |
| A project choosing its voice | Read the hardest sentence aloud in the mixed style below and again using only `-어요`. Record the choice in the project design document. If unsure use mixed endings. |
| A project using only `-어요` | Use it even for errors. Name any loss in the warning title and buttons so it sounds serious. |
| A request | End in `-세요` in both styles, even after `-습니다`. Write `이름을 입력하세요.` |
| Mixed endings | Use `-습니다` for facts people rely on, including results, errors, limits and warnings. Use `-어요` for offers and tips like `별을 누르면 저장돼요.` Keep one ending per paragraph except for requests. |
| A result | Write a sentence like `예약을 취소했습니다.` or `예약을 취소했어요.` to suit the project. Never cut sentences to `-음` or `-함`. A standalone state can be `취소됨`. |
| A title, button or menu item | End names with a noun or noun form without a period. Put the action last, as in `전체 내역 삭제` and `파일 보내기`. Omit `하기` after `취소`, `추가` and `완료`. |
| A state, group, total or action | Check names on the platform in Korean, then in similar Korean products. Use established terms like `이동 중`, `합계`, `날짜 선택`. Say if you could not check those Korean names. Check spellings like `메시지`. |
| Every word | Read every dictionary sense and check which words go together. Prefer `장식을 절제한` to ambiguous `장식을 아끼는`. In titles and documents choose the more formal of equally clear, exact words. |
| Leaving or finishing a step | Use `취소` to leave a task unless the task itself cancels something. Then name both outcomes, `예약 취소` and `예약 유지`. Use `계속` to advance and `완료` to finish without another action. Use `확인` only without a decision. |
| Undo, Close or Try again | Use `실행 취소` for Undo, `닫기` for Close and `다시 시도` for Try again. |
| Someone acts | Say what they did, `신청했습니다.` Keep the passive when clearer or nobody acts, `내일 만료됩니다.` Avoid double passives like `보여지는`. Don't give things human actions. Write `지난 검색어가 목록에 표시됩니다.` |
| Addressing people | Omit needless `당신` and `-시-`. If that sounds rude, make the information you need the subject, as in `도착지가 어디예요?` |
| An explanation | Avoid translated phrases like `-에 의해서` and strings of three or more nouns. Use verbs as in `효과적으로 읽는 방법`. Introduce a product by what it does without nested descriptions. |
| Spacing | Separate dependent nouns and auxiliary verbs even in states, as in `예약 중`, `할 수 있어요` and `골라 보세요`. Attach particles to words and units to digits, `PDF를` and `3개`. |
| A changing name | First avoid the particle, as in `받는 사람: 민준`. Otherwise let code choose the particle by the last sound of the name, even for Latin letters, as in `지우를`, `민준을` and `iPhone으로`. For `로` treat final `ㄹ` like a vowel, `서울로` but `부산으로`. Use `을(를)` only when the word is unknown. |
| Dates and amounts | Use system formats for the chosen region. By hand use `12월 24일 목요일`, `12월 24일 (목) 오후 3:05`, `2026. 12. 24.` (keep the last period), `12,000원` and digits like `사진 3장`. Use `만` and `억` for large counts. Have screen readers say `3~5일` as `3일에서 5일`. |
| An error | Say what failed and how to fix it. `사진을 올리지 못했습니다. 다시 시도하세요.` Avoid `잘못된`, `유효하지 않은` and `앗`. |

Set `<html lang="ko">` and mark changes like `<span lang="en">Next</span>` for speech and wrapping. For up to ten Korean letters allow 150 to 250% of the original width in translation. At the very end check each language at 200% text size. Use font weight 500 only for quiet group titles. In Korean it looks like weight {{font.weight.regular}}, so show rank with size, gray and space.

Check the rendered font with `ㅊ`. Its top is level in Apple SD Gothic Neo, upright in Pretendard. Break between words (`controls.css` or `hangulWordPriority` in UIKit and AppKit). If SwiftUI splits words, join syllables with U+2060 for display only. Leave long addresses and filenames out of this joining step. Keep joiners out of copied, spoken and searched text.

[Words](words.md) · [Text](text.md) · [Writing](../guide/writing.md#korean)
