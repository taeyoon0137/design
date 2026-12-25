# Writes the Korean apps to app/ko from the English ones and names the words without Korean: python3 app/ko/make.py, in device/
import re,os
os.chdir(os.path.dirname(os.path.abspath(__file__))+'/..')
draft='2026년 4분기 이사회 보고서 초안.pdf'
files={
 '"Quarterly report for the board, draft.pdf"':f'"{draft}"','"Budget 2027.xlsx"':'"2027년 예산.xlsx"','"Quarterly report for the board, Korean.pdf"':'"2026년 4분기 이사회 보고서 국문본.pdf"','"Quarterly report for the board, final.pdf"':'"2026년 4분기 이사회 보고서 최종본.pdf"',
 '"Reader interviews.zip"':'"독자 인터뷰.zip"','"December minutes.md"':'"12월 회의록.md"','"Reader interview summary.pdf"':'"독자 인터뷰 요약.pdf"','"Interview questions, second round.docx"':'"독자 인터뷰 2차 질문지.docx"',
 '"Mina Seo"':'"서미나"','"Jun Park"':'"박준"','"Hana Lee"':'"이하나"','"Ines Duarte"':'"이네스 두아르테"','"Daniel Okafor"':'"대니얼 오카포"',
 '"11:52 AM"':'"오전 11:52"','"9:20 AM"':'"오전 9:20"','"11:54 AM"':'"오전 11:54"','"9:24 AM"':'"오전 9:24"','"Dec 21"':'"12월 21일"','"Dec 18"':'"12월 18일"','"Dec 16"':'"12월 16일"','"Yesterday"':'"어제"',
 '"2.4 MB"':'"2.4MB"','"184 KB"':'"184KB"','"3.1 MB"':'"3.1MB"','"2.6 MB"':'"2.6MB"','"1.8 GB"':'"1.8GB"','"12 KB"':'"12KB"','"1.1 MB"':'"1.1MB"','"82.4 GB"':'"82.4GB"','"39.1 GB"':'"39.1GB"','"14.9 GB"':'"14.9GB"','"12.2 GB"':'"12.2GB"',
 '"The draft is ready for you"':'"초안이 준비됐어요"','"Pages 4 and 9 still wait for numbers from Jun."':'"4쪽과 9쪽에 넣을 숫자는 아직 준 님에게 받지 못했어요."','"Budget 2027"':'"2027년 예산"','"The travel line is lower than last year. Is that right?"':'"출장비가 작년보다 적은데 맞나요?"',
 '"Reader interviews"':'"독자 인터뷰"','"The archive would not upload. I will split it into two parts."':'"압축 파일이 올라가지 않아요. 둘로 나눠서 올릴게요."','"Rehearsal for the board"':'"이사회 발표 연습"','"Can we do it before the numbers are final?"':'"숫자가 확정되기 전에 할 수 있을까요?"',
 '"Korean version"':'"국문본"','"Thank you. The names in the table read well now."':'"고마워요. 이제 표에 있는 이름이 자연스럽게 읽혀요."','"Who may see the salaries in the appendix, and from which day on?"':'"부록에 있는 급여는 누가, 언제부터 볼 수 있나요?"','"Only the board, until January 15."':'"1월 15일까지는 이사회만 볼 수 있어요."',
 '"Due today"':'"오늘까지"','"Due Dec 28"':'"12월 28일까지"','"No date"':'"기한 없음"','"Video"':'"동영상"','"Images"':'"이미지"','"Documents"':'"문서"','"Deleted files"':'"삭제한 파일"',
 '"Board"':'"이사회"','"Interviews"':'"인터뷰"','"Budget"':'"예산"','"Shared"':'"공유"','"7 files"':'"파일 7개"','"9 files"':'"파일 9개"','"4 files"':'"파일 4개"','"12 files"':'"파일 12개"',
 '"Changed last"':'"최근 수정한 파일"','"51.4 GB free"':'"51.4GB 남음"','"3 reviews wait for you"':'"검토할 파일 3개"','"Files"':'"파일"','"Search"':'"검색"','"New file"':'"새 파일"','"Comment"':'"댓글"','"Download"':'"다운로드"',
 '"Changed today by \\(file.owner.split(separator: " ")[0])"':'"\\(file.owner) 님이 오늘 수정함"','"Owner"':'"소유자"','"Changed"':'"수정일"','"Today, \\(file.changed)"':'"오늘 \\(file.changed)"','"Size"':'"크기"','"1 comment"':'"댓글 1개"',
 '"Reviews"':'"검토"','"Messages"':'"메시지"','"Storage"':'"저장 공간"','"Calendar"':'"캘린더"','"Pinned"':'"고정한 폴더"','"Work"':'"업무"','"New message"':'"새 메시지"','"Your review is due today"':'"오늘까지 검토해 주세요"','"Today, 11:52 AM"':'"오늘 오전 11:52"','"Comments", nil, "3"':'"댓글", nil, "3개"',
 'navigationTitle("Messages")':'navigationTitle("받은 메시지")','"Reply"':'"답장"','"Move to"':'"이동"','"Delete"':'"삭제"','"Can you read the draft today?"':'"오늘 초안 봐 주실 수 있어요?"','"Yes, at two"':'"네, 2시에 볼게요"','"Pages 4 and 9 still wait for numbers from Jun"':'"4쪽과 9쪽에 넣을 숫자는 아직 준 님에게 받지 못했어요"','"I will ask him"':'"제가 물어볼게요"',
 '"Thank you. And the Korean version?"':'"고마워요. 국문본은 어떻게 됐나요?"','"The names on page 9 are right now"':'"9쪽에 있는 이름까지 다 고쳤어요"','"Then Daniel can see it tomorrow"':'"그럼 대니얼 님도 내일 볼 수 있겠네요"','"Message"':'"메시지"','"Search files"':'"파일 검색"'}
reading={'"Middlemarch"':'"미들마치"','"George Eliot"':'"조지 엘리엇"','"Moby-Dick; or, The Whale"':'"모비 딕"','"Herman Melville"':'"허먼 멜빌"','"Walden"':'"월든"','"Henry David Thoreau"':'"헨리 데이비드 소로"','"My Ántonia"':'"나의 안토니아"','"Willa Cather"':'"윌라 캐더"',
 '"Which book are you reading?"':'"지금 어떤 책을\\n읽고 있나요?"','"Another book"':'"다른 책"','"Start with \\(chosen)"':'"\\(chosen)부터 시작하기"','"Welcome"':'"환영합니다"','"All your books in one place"':'"내 책을 모두 한곳에"','"Next"':'"다음"'}
time=lambda t: re.sub(r'"(\d+:\d\d) ([AP])M"',lambda m:f'"{"오전" if m[2]=="A" else "오후"} {m[1]}"',t)
week={'"Mon"':'"월"','"Tue"':'"화"','"Wed"':'"수"','"Thu"':'"목"','"Sat"':'"토"'}
agenda={**week,'"December"':'"12월"','"January"':'"1월"','"Poetry reading"':'"시 낭독회"','"Book club"':'"독서 모임"','"Bookbinding for beginners"':'"처음 배우는 책 제본"','"Story hour"':'"이야기 시간"','"Chess afternoon"':'"오후의 체스"','"Repair café"':'"물건 고치는 날"','"Drawing from nature"':'"자연을 보고 그리기"','"Writing group"':'"글쓰기 모임"','"Letters from the archive"':'"기록실에서 꺼낸 편지"','"Map workshop"':'"지도 만들기"','"Events"':'"행사"',
 '"\\(day.short), \\(month.name) \\(day.number), \\(event.time)"':'"\\(month.name) \\(day.number)일 \\(day.short)요일 \\(event.time)"'}
pickup={**week,'"Monday"':'"월요일"','"Tuesday"':'"화요일"','"Wednesday"':'"수요일"','"Thursday"':'"목요일"','"Saturday"':'"토요일"','"today"':'"오늘"','"tomorrow"':'"내일"','"on December 30"':'"12월 30일"','"on December 31"':'"12월 31일"','"My Ántonia"':'"나의 안토니아"','"On the shelf in Central until December 31"':'"12월 31일까지 중앙도서관에 보관"',
 '"\\(days[day].name), December \\(days[day].number)"':'"12월 \\(days[day].number)일 \\(days[day].name)"','"\\(days[at].name), December \\(days[at].number)"':'"12월 \\(days[at].number)일 \\(days[at].name)"','"Pick up \\(days[day].spoken) at \\($0)"':'"\\(days[day].spoken) \\($0)에 받기"','"Choose a time"':'"시간을 고르세요"'}
for source,name,words in [('Files.swift','Files',files),('Reading.swift','Reading',reading),('agenda/Agenda.swift','Agenda',agenda),('pickup/Pickup.swift','Pickup',pickup)]:
    text=open(source).read()
    for a in sorted(words,key=len,reverse=True):
        if a not in text: print(name,'not found',a)
        text=text.replace(a,words[a])
    if name in('Agenda','Pickup'): text=time(text)
    if name=='Pickup': text=text.replace('.scrollPosition($place)','.scrollPosition($place).task { if let start { try? await Task.sleep(for: .seconds(1)); place.scrollTo(y: start) } }') # The first place stops at the height before the text grows, so it moves there once more
    if name=='Files': text=text.replace('has("low") ? 52 : 0','has("low") ? (at == 2 ? 118 : 52) : 0') # The Korean messages have fewer lines, so the last row moves down to pass behind the bar
    if name=='Reading': text=text.replace('@State private var step = 0','@State private var step = CommandLine.arguments.compactMap(Int.init).first ?? 0').replace('.task { try? await','.task { if CommandLine.arguments.contains(where: { Int($0) != nil }) { return }; try? await') # Splash stays at one moment when it is opened with 0, 1 or 2
    if name=='Files': text=text.replace('files.prefix(4).map { ($0.name,',r'files.prefix(4).map { ($0.name.replacingOccurrences(of: "보고서 ", with: "보고서\n"),').replace('\"','"') # A line break keeps a long name in a narrow column from breaking after a dot
    if name=='Files': text=text.replace('Text(draft); Text("2.4MB")','Text(size == .compact ? draft.replacingOccurrences(of: "보고서 ", with: "보고서\\n") : draft); Text("2.4MB")')
    open(f'ko/{name}.swift','w').write(text)
    for line in text.split('\n'):
        for s in re.findall(r'"([^"]*)"',re.sub(r'//.*','',line)):
            if re.search('[A-Z][a-z]|[a-z] [a-z]',s): print(name,'left',s)
for source,name,shown in [('Files.plist','Files','업무'),('Reading.plist','Reading','독서'),('Splash.plist','Splash','독서'),('agenda/Agenda.plist','Agenda','도서관'),('pickup/Pickup.plist','Pickup','도서관')]:
    text=open(source).read()
    text=re.sub(r'(<key>CFBundleName</key><string>)[^<]*',r'\g<1>'+shown,text).replace('<key>CFBundleDevelopmentRegion</key><string>en<','<key>CFBundleDevelopmentRegion</key><string>ko<')
    text=re.sub(r'(<string>example\.)',r'\1ko.',text); text=text.replace('example.ko.pickup','example.ko.'+name.lower()); open(f'ko/{name}.plist','w').write(text)
