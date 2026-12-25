import SwiftUI

extension Color {
    /// With more contrast, every gray for reading turns into the color of the text
    init(_ light: UInt32, _ dark: UInt32) {
        self.init(uiColor: UIColor { let more = $0.accessibilityContrast == .high; let v: UInt32 = $0.userInterfaceStyle == .dark ? (more ? 0xE6E7E9 : dark) : (more ? 0x1D1E1F : light); return UIColor(red: CGFloat(v >> 16 & 255) / 255, green: CGFloat(v >> 8 & 255) / 255, blue: CGFloat(v & 255) / 255, alpha: 1) })
    }
}
let ink = Color(0x1D1E1F, 0xE6E7E9), muted = Color(0x4B4D52, 0xA7AAB1), step = Color(0x64676D, 0x868A92)
/// Place alone, without the grays
let plain = CommandLine.arguments.contains("plain")
/// Read once: the month. Read after the name: the weekday and the time
let once = plain ? ink : muted, after = plain ? ink : step
/// The version for the Avoid side: every row says all of it
let avoid = CommandLine.arguments.contains("avoid")

struct Event: Hashable { let time: String, name: String }
struct Day: Hashable { let short: String, number: Int, events: [Event] }
struct Month: Hashable { let name: String, days: [Day] }
let months = [
    Month(name: "12월", days: [
        Day(short: "수", number: 23, events: [Event(time: "오후 2:30", name: "시 낭독회"), Event(time: "오후 5:00", name: "독서 모임")]),
        Day(short: "월", number: 28, events: [Event(time: "오후 4:00", name: "처음 배우는 책 제본")]),
        Day(short: "수", number: 30, events: [Event(time: "오전 11:00", name: "이야기 시간"), Event(time: "오후 3:00", name: "오후의 체스")]),
    ]),
    Month(name: "1월", days: [
        Day(short: "토", number: 2, events: [Event(time: "오전 10:00", name: "물건 고치는 날")]),
        Day(short: "화", number: 5, events: [Event(time: "오후 4:30", name: "자연을 보고 그리기"), Event(time: "오후 6:30", name: "글쓰기 모임")]),
        Day(short: "목", number: 7, events: [Event(time: "오후 5:00", name: "기록실에서 꺼낸 편지")]),
        Day(short: "토", number: 9, events: [Event(time: "오후 1:00", name: "지도 만들기")]),
    ]),
]

struct Agenda: View {
    @ScaledMetric(relativeTo: .title3) private var lane = 56
    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 0) {
                if avoid { flat } else { ForEach(months, id: \.self) { month($0) } }
            }
            .frame(maxWidth: .infinity, alignment: .leading).foregroundStyle(ink).padding(.horizontal, 16).padding(.bottom, 32)
        }
        .navigationTitle("행사")
    }
    /// The month holds its days, a day holds its events, and a row says only the time.
    func month(_ month: Month) -> some View {
        VStack(alignment: .leading, spacing: 24) {
            Text(month.name).font(.title2.bold()).foregroundStyle(once)
            ForEach(month.days, id: \.self) { day in
                HStack(alignment: .firstTextBaseline, spacing: 0) {
                    VStack(alignment: .leading, spacing: 2) {
                        Text("\(day.number)").font(.title3.weight(.semibold)).monospacedDigit()
                        Text(day.short).font(.footnote).foregroundStyle(after)
                    }.frame(width: lane, alignment: .leading)
                    VStack(alignment: .leading, spacing: 16) {
                        ForEach(day.events, id: \.self) { event in
                            VStack(alignment: .leading, spacing: 2) { Text(event.name); Text(event.time).font(.subheadline).foregroundStyle(after) }
                        }
                    }
                }
            }
        }.padding(.top, month == months.first ? 16 : 40)
    }
    @ViewBuilder var flat: some View {
        VStack(alignment: .leading, spacing: 20) {
            ForEach(months, id: \.self) { month in ForEach(month.days, id: \.self) { day in ForEach(day.events, id: \.self) { event in
                VStack(alignment: .leading, spacing: 2) { Text(event.name); Text("\(month.name) \(day.number)일 \(day.short)요일 \(event.time)").foregroundStyle(ink) }
            } } }
        }.padding(.top, 16)
    }
}

@main struct Entry: App {
    var body: some Scene { WindowGroup { NavigationStack { Agenda() }.tint(ink) } }
}
