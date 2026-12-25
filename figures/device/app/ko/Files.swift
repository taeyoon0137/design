// The Files product on iPhone and iPad. Every bar, list and split view is the system's own, except where a figure is about a copy.
import SwiftUI

let words = ProcessInfo.processInfo.arguments
func has(_ word: String) -> Bool { words.contains(word) }
func number(_ word: String, _ usual: CGFloat) -> CGFloat { words.firstIndex(of: word).flatMap { Double(words[$0 + 1]) }.map { CGFloat($0) } ?? usual }

struct File: Identifiable, Hashable { let name, owner, changed, size: String; var id: String { name } }
let draft = "2026년 4분기 이사회 보고서 초안.pdf"
let files = [
    File(name: draft, owner: "서미나", changed: "오전 11:52", size: "2.4MB"),
    File(name: "2027년 예산.xlsx", owner: "박준", changed: "오전 9:20", size: "184KB"),
    File(name: "2026년 4분기 이사회 보고서 국문본.pdf", owner: "이하나", changed: "12월 21일", size: "3.1MB"),
    File(name: "2026년 4분기 이사회 보고서 최종본.pdf", owner: "서미나", changed: "12월 18일", size: "2.6MB"),
    File(name: "독자 인터뷰.zip", owner: "이네스 두아르테", changed: "12월 16일", size: "1.8GB"),
]
let everything = files.prefix(3) + [File(name: "12월 회의록.md", owner: "이하나", changed: "12월 21일", size: "12KB")] + files.suffix(2) + [File(name: "독자 인터뷰 요약.pdf", owner: "이네스 두아르테", changed: "12월 16일", size: "1.1MB")]
struct Message: Identifiable { let from, subject, text, time: String; var id: String { subject } }
let messages = [
    Message(from: "서미나", subject: "초안이 준비됐어요", text: "4쪽과 9쪽에 넣을 숫자는 아직 준 님에게 받지 못했어요.", time: "오전 11:54"),
    Message(from: "박준", subject: "2027년 예산", text: "출장비가 작년보다 적은데 맞나요?", time: "오전 9:24"),
    Message(from: "이네스 두아르테", subject: "독자 인터뷰", text: "압축 파일이 올라가지 않아요. 둘로 나눠서 올릴게요.", time: "어제"),
    Message(from: "대니얼 오카포", subject: "이사회 발표 연습", text: "숫자가 확정되기 전에 할 수 있을까요?", time: "어제"),
    Message(from: "서미나", subject: "국문본", text: "고마워요. 이제 표에 있는 이름이 자연스럽게 읽혀요.", time: "12월 21일"),
    Message(from: "대니얼 오카포", subject: "부록에 있는 급여는 누가, 언제부터 볼 수 있나요?", text: "1월 15일까지는 이사회만 볼 수 있어요.", time: "12월 18일"),
]
let reviews = [(draft, "오늘까지"), ("2027년 예산.xlsx", "12월 28일까지"), ("독자 인터뷰 2차 질문지.docx", "기한 없음")]
let kinds = [("동영상", "82.4GB"), ("이미지", "39.1GB"), ("문서", "14.9GB"), ("삭제한 파일", "12.2GB")]

// MARK: The grid of one pane

let gutter: CGFloat = 12
let fill = Color(.secondarySystemFill).opacity(0.7)
let mark = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.42, green: 0.67, blue: 1, alpha: 1) : UIColor(red: 0.12, green: 0.44, blue: 0.92, alpha: 1) }) // the color of the marks in the figures

/// The width of the content decides how many columns there are.
func columns(for content: CGFloat) -> Int { content >= 960 ? 12 : content > 640 ? 8 : 4 }

struct Page<Content: View>: View {
    let title: String
    @ViewBuilder var content: (Int) -> Content
    @State private var width: CGFloat = 0
    @State private var margin: CGFloat = 16
    private var count: Int { columns(for: width - 2 * margin) }
    var body: some View {
        ScrollView { content(count).padding(.horizontal, margin).padding(.top, 16).padding(.bottom, 40) }
            .onGeometryChange(for: CGFloat.self) { $0.size.width } action: { width = $0 }
            .overlay { if has("grid") { Lines(count: count, margin: margin) } }
            .background(SystemMargin { margin = $0 }.ignoresSafeArea())
            .navigationTitle(title)
    }
}
struct Lines: View {
    let count: Int, margin: CGFloat
    var body: some View {
        HStack(spacing: gutter) { ForEach(0..<count, id: \.self) { _ in mark.opacity(0.15) } }
            .padding(.horizontal, margin).allowsHitTesting(false).ignoresSafeArea(edges: .vertical)
    }
}
/// The side margin the system uses in this pane. The large title starts on it.
struct SystemMargin: UIViewControllerRepresentable {
    let found: (CGFloat) -> Void
    final class Reader: UIViewController {
        var found: ((CGFloat) -> Void)?
        private var last: CGFloat = -1
        override func viewDidLayoutSubviews() { super.viewDidLayoutSubviews(); read() }
        override func viewLayoutMarginsDidChange() { super.viewLayoutMarginsDidChange(); read() }
        func read() {
            let now = (navigationController?.topViewController ?? self).systemMinimumLayoutMargins.leading
            if now != last { last = now; DispatchQueue.main.async { self.found?(now) } }
        }
    }
    func makeUIViewController(context: Context) -> Reader { let reader = Reader(); reader.view.isUserInteractionEnabled = false; reader.found = found; return reader }
    func updateUIViewController(_ reader: Reader, context: Context) { reader.found = found }
}
/// Groups side by side, each as wide as its share of the columns.
struct Shares: Layout {
    let parts: [Int]
    func widths(_ width: CGFloat) -> [CGFloat] { let all = parts.reduce(0, +), one = (width - gutter * CGFloat(all - 1)) / CGFloat(all); return parts.map { one * CGFloat($0) + gutter * CGFloat($0 - 1) } }
    func sizeThatFits(proposal: ProposedViewSize, subviews: Subviews, cache: inout ()) -> CGSize {
        let width = proposal.width ?? 640
        return CGSize(width: width, height: zip(subviews, widths(width)).map { $0.sizeThatFits(.init(width: $1, height: nil)).height }.max() ?? 0)
    }
    func placeSubviews(in box: CGRect, proposal: ProposedViewSize, subviews: Subviews, cache: inout ()) {
        var x = box.minX
        for (view, width) in zip(subviews, widths(box.width)) { view.place(at: CGPoint(x: x, y: box.minY), proposal: .init(width: width, height: nil)); x += width + gutter }
    }
}

// MARK: Files

/// A title and its rows: the name on the left, the value at the right end.
struct Rows: View {
    let title: String, rows: [(String, String?, String)]
    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            Text(title).font(.title3.bold()).padding(.bottom, 4)
            ForEach(rows.indices, id: \.self) { at in
                HStack(alignment: .firstTextBaseline, spacing: 16) {
                    VStack(alignment: .leading, spacing: 2) { Text(rows[at].0); if let note = rows[at].1 { Text(note).font(.footnote).foregroundStyle(.secondary) } }
                    Spacer(minLength: 0)
                    Text(rows[at].2).foregroundStyle(.secondary).fixedSize()
                }.padding(.vertical, 11)
                if at < rows.count - 1 { Divider() }
            }
        }
    }
}
struct Folder: View {
    let name: String, note: String
    var body: some View {
        VStack(alignment: .leading, spacing: 2) {
            Image(systemName: "folder.fill").font(.title3).foregroundStyle(.secondary).padding(.bottom, 10)
            Text(name).fontWeight(.medium).lineLimit(1)
            Text(note).font(.footnote).foregroundStyle(.secondary)
        }.padding(16).frame(maxWidth: .infinity, alignment: .leading).background(fill, in: .rect(cornerRadius: 16))
    }
}
struct FilesPage: View {
    let folders = [("이사회", "파일 7개"), ("인터뷰", "파일 9개"), ("예산", "파일 4개"), ("공유", "파일 12개")]
    var recent: some View { Rows(title: "최근 수정한 파일", rows: files.prefix(4).map { ($0.name.replacingOccurrences(of: "보고서 ", with: "보고서\n"), $0.owner, $0.changed) }) }
    var storage: some View { Rows(title: "51.4GB 남음", rows: kinds.map { ($0.0, nil, $0.1) }) }
    var review: some View { Rows(title: "검토할 파일 3개", rows: reviews.map { ($0.0, nil, $0.1) }) }
    var body: some View {
        Page(title: "파일") { count in
            VStack(alignment: .leading, spacing: 36) {
                LazyVGrid(columns: Array(repeating: GridItem(.flexible(), spacing: gutter), count: count == 4 ? 2 : 4), spacing: gutter) { ForEach(folders, id: \.0) { Folder(name: $0.0, note: $0.1) } }
                switch count {
                case 4: recent; review; storage
                case 8: Shares(parts: [4, 4]) { recent.padding(.trailing, 28); VStack(spacing: 36) { review; storage } }
                default: Shares(parts: [4, 4, 4]) { recent.padding(.trailing, 28); review.padding(.trailing, 28); storage }
                }
            }
        }
        .toolbar {
            ToolbarItem(placement: .primaryAction) { Button("검색", systemImage: "magnifyingglass") {} }
            ToolbarItem(placement: .primaryAction) { Button("새 파일", systemImage: "plus") {} }
        }
    }
}
struct FilePage: View {
    let file: File
    var body: some View {
        Page(title: file.name) { _ in
            VStack(alignment: .leading, spacing: 36) {
                HStack(spacing: gutter) { ForEach(["댓글", "다운로드"], id: \.self) { Text($0).fontWeight(.medium).frame(maxWidth: .infinity, minHeight: 48).background(fill, in: .rect(cornerRadius: 14)) } }
                Rows(title: "\(file.owner) 님이 오늘 수정함", rows: [("소유자", nil, file.owner), ("수정일", nil, "오늘 \(file.changed)"), ("크기", nil, file.size)])
                Rows(title: "댓글 1개", rows: [("출장비가 작년보다 적은데 맞나요?", "박준", "오전 9:24")])
            }
        }
    }
}
/// A quiet fill in the place of the tint. It looks the same whether the list has the focus or not.
struct Chosen: View { let on: Bool; var body: some View { RoundedRectangle(cornerRadius: 16).fill(on ? Color(.systemFill) : .clear) } }
struct Side: View {
    @State private var pick: String? = "파일"
    var body: some View {
        List(selection: $pick) {
            ForEach([("파일", "doc.fill"), ("검토", "checkmark.circle.fill"), ("메시지", "bubble.fill"), ("저장 공간", "internaldrive.fill")], id: \.0) { row in entry(row.0, row.1) }
            Section("고정한 폴더") { ForEach(["이사회", "예산"], id: \.self) { entry($0, "folder.fill") } }
        }.navigationTitle("업무")
    }
    func entry(_ name: String, _ icon: String) -> some View { Label { Text(name) } icon: { Image(systemName: icon).opacity(0.55) }.foregroundStyle(Color(.label)).listRowBackground(Chosen(on: pick == name)).tag(name) }
}
/// iPad: a sidebar and the files, or a sidebar, the files and one file.
struct Panes: View {
    @State private var seen: NavigationSplitViewVisibility = has("closed") ? .detailOnly : .all
    var body: some View {
        if has("three") { NavigationSplitView(columnVisibility: $seen) { Side() } content: { FilesPage() } detail: { FilePage(file: files[1]) } }
        else { NavigationSplitView(columnVisibility: $seen) { Side() } detail: { FilesPage() } }
    }
}

// MARK: Mail, the app of devices-ipad-window

/// The list of messages and the open one. In a narrow window the system makes one stack of the two.
struct Mail: View {
    @State private var open: String? = messages[0].id
    @State private var column = NavigationSplitViewColumn.detail
    @Environment(\.horizontalSizeClass) private var size
    var body: some View {
        NavigationSplitView(preferredCompactColumn: $column) {
            List(messages, selection: $open) { message in
                VStack(alignment: .leading, spacing: 2) {
                    HStack(alignment: .firstTextBaseline) { Text(message.from).fontWeight(.semibold); Spacer(); Text(message.time).font(.footnote).foregroundStyle(Color(.secondaryLabel)) }
                    Text(message.subject).lineLimit(1)
                    Text(message.text).font(.footnote).foregroundStyle(Color(.secondaryLabel)).lineLimit(1)
                }.padding(.vertical, 4).foregroundStyle(Color(.label)).listRowBackground(Chosen(on: open == message.id && size == .regular))
            }
            .navigationTitle("받은 메시지")
            .toolbar { ToolbarItem(placement: .topBarTrailing) { Button("새 메시지", systemImage: "square.and.pencil") {} } }
            .navigationSplitViewColumnWidth(320)
        } detail: {
            let message = messages.first { $0.id == open } ?? messages[0]
            ScrollView {
                VStack(alignment: .leading, spacing: 24) {
                    VStack(alignment: .leading, spacing: 4) { Text(message.subject).font(.title.bold()); Text("\(message.from), \(message.time)").foregroundStyle(.secondary) }
                    Text(message.text).font(.title3)
                    HStack(spacing: 12) {
                        Image(systemName: "doc.fill").foregroundStyle(.secondary)
                        VStack(alignment: .leading, spacing: 2) { Text(size == .compact ? draft.replacingOccurrences(of: "보고서 ", with: "보고서\n") : draft); Text("2.4MB").font(.footnote).foregroundStyle(.secondary) }
                        Spacer(minLength: 0)
                    }.padding(16).background(fill, in: .rect(cornerRadius: 16))
                    Rows(title: "오늘까지 검토해 주세요", rows: [("소유자", nil, "서미나"), ("수정일", nil, "오늘 오전 11:52"), ("댓글", nil, "3개")]).padding(.top, 12)
                }.frame(maxWidth: 640, alignment: .leading).padding(24).frame(maxWidth: .infinity, alignment: .leading)
            }
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItemGroup(placement: .topBarLeading) { Button("답장", systemImage: "arrowshape.turn.up.left.fill") {} }
                ToolbarItemGroup(placement: .topBarTrailing) { Button("이동", systemImage: "folder.fill") {}; Button("삭제", systemImage: "trash.fill") {} }
            }
        }
    }
}

// MARK: Tabs on iPhone

let tabs = [("파일", "folder.fill"), ("검토", "checkmark.circle.fill"), ("메시지", "bubble.fill")]
struct TabPage: View {
    let at: Int
    var body: some View {
        NavigationStack {
            Group {
                switch at {
                case 0: List(everything) { file in row(file.name, "\(file.owner), \(file.changed)") }
                case 1: List(reviews, id: \.0) { row($0.0, $0.1) }
                default: List(messages.prefix(5)) { row($0.subject, "\($0.from), \($0.time)", $0.text) }
                }
            }.listStyle(.plain).contentMargins(.top, has("low") ? (at == 2 ? 118 : 52) : 0, for: .scrollContent).navigationTitle(tabs[at].0) // low: the last row ends just above the bar
        }
    }
    func row(_ name: String, _ note: String, _ text: String? = nil) -> some View {
        VStack(alignment: .leading, spacing: 2) { Text(name); if let text { Text(text).foregroundStyle(.secondary) }; Text(note).font(.footnote).foregroundStyle(.secondary) }.padding(.vertical, 6)
    }
}
struct SystemTabs: View {
    @State private var tab = 0
    var body: some View { TabView(selection: $tab) { ForEach(0..<3) { at in Tab(tabs[at].0, systemImage: tabs[at].1, value: at) { TabPage(at: at) } } } }
}
/// Avoid. What somebody builds who only watched a quick tap: a gray shape that slides and screens that fade.
struct CopiedTabs: View {
    @State private var tab = 0
    @Namespace private var bar
    let width: CGFloat = 92
    var body: some View {
        ZStack { ForEach(0..<3) { at in TabPage(at: at).opacity(tab == at ? 1 : 0) } }
            .overlay(alignment: .bottom) {
                HStack(spacing: 0) {
                    ForEach(0..<3) { at in
                        VStack(spacing: 3) { Image(systemName: tabs[at].1).font(.system(size: 20)).frame(height: 24); Text(tabs[at].0).font(.system(size: 11, weight: .semibold)) }
                            .frame(width: width, height: 54)
                            .background { if tab == at { Capsule().fill(Color(.secondarySystemFill)).matchedGeometryEffect(id: "chosen", in: bar) } }
                    }
                }
                .padding(4).background(.bar, in: .capsule).overlay { Capsule().strokeBorder(Color(.separator).opacity(0.5), lineWidth: 0.5) }
                .contentShape(.capsule)
                .gesture(DragGesture(minimumDistance: 0).onEnded { end in withAnimation(.easeInOut(duration: 0.35)) { tab = min(2, max(0, Int((end.location.x - 4) / width))) } })
                .padding(.bottom, 21).ignoresSafeArea()
            }.ignoresSafeArea(edges: .bottom)
    }
}

// MARK: A field at the bottom of the screen

struct Field: View {
    let words: String, gap: CGFloat
    var start: CGFloat = 18 // where the words begin
    var body: some View {
        VStack { Spacer(); Text(words).foregroundStyle(.secondary).frame(maxWidth: .infinity, alignment: .leading).padding(.horizontal, start).frame(height: 48).glassEffect(.regular, in: .capsule).padding([.horizontal, .bottom], gap) }
            .ignoresSafeArea(.container, edges: .bottom)
    }
}
struct Chat: View {
    let gap = number("gap", 16)
    let said = [("오늘 초안 봐 주실 수 있어요?", false), ("네, 2시에 볼게요", true), ("4쪽과 9쪽에 넣을 숫자는 아직 준 님에게 받지 못했어요", false), ("제가 물어볼게요", true), ("고마워요. 국문본은 어떻게 됐나요?", false), ("9쪽에 있는 이름까지 다 고쳤어요", true), ("그럼 대니얼 님도 내일 볼 수 있겠네요", false)]
    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 10) {
                    ForEach(said.indices, id: \.self) { at in
                        Text(said[at].0).padding(.horizontal, 14).padding(.vertical, 10)
                            .background(said[at].1 ? Color(.systemGray4) : Color(.secondarySystemBackground), in: .rect(cornerRadius: 20))
                            .frame(maxWidth: .infinity, alignment: said[at].1 ? .trailing : .leading)
                    }
                }.padding(16).padding(.bottom, 72) // the messages stay where they are, whatever the gap
            }
            .ignoresSafeArea(.container, edges: .bottom).defaultScrollAnchor(.bottom)
            .navigationTitle("서미나").navigationBarTitleDisplayMode(.inline)
        }.overlay { Field(words: "메시지", gap: gap) }
    }
}
/// The tab bar of the system over the whole width, or a lower field in its place.
struct Corner: View {
    var body: some View {
        if has("bar") { TabView { ForEach(["파일", "검토", "메시지", "캘린더", "저장 공간"], id: \.self) { name in Tab(name, systemImage: ["파일": "folder.fill", "검토": "checkmark.circle.fill", "메시지": "bubble.fill", "캘린더": "calendar", "저장 공간": "internaldrive.fill"][name]!) { TabPage(at: 0) } } } }
        else { TabPage(at: 0).overlay { Field(words: "파일 검색", gap: number("gap", 28), start: 28) } } // the words begin after the center of the round end, so its mark covers none of them
    }
}

@main struct Start: App {
    var body: some Scene {
        WindowGroup {
            Group {
                if has("mail") { Mail() } else if has("tabs") { SystemTabs() } else if has("copy") { CopiedTabs() }
                else if has("chat") { Chat() } else if has("corner") { Corner() } else { Panes() }
            }.tint(.primary)
        }
    }
}
