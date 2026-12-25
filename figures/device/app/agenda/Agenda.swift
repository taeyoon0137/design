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
    Month(name: "December", days: [
        Day(short: "Wed", number: 23, events: [Event(time: "2:30 PM", name: "Poetry reading"), Event(time: "5:00 PM", name: "Book club")]),
        Day(short: "Mon", number: 28, events: [Event(time: "4:00 PM", name: "Bookbinding for beginners")]),
        Day(short: "Wed", number: 30, events: [Event(time: "11:00 AM", name: "Story hour"), Event(time: "3:00 PM", name: "Chess afternoon")]),
    ]),
    Month(name: "January", days: [
        Day(short: "Sat", number: 2, events: [Event(time: "10:00 AM", name: "Repair café")]),
        Day(short: "Tue", number: 5, events: [Event(time: "4:30 PM", name: "Drawing from nature"), Event(time: "6:30 PM", name: "Writing group")]),
        Day(short: "Thu", number: 7, events: [Event(time: "5:00 PM", name: "Letters from the archive")]),
        Day(short: "Sat", number: 9, events: [Event(time: "1:00 PM", name: "Map workshop")]),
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
        .navigationTitle("Events")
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
                VStack(alignment: .leading, spacing: 2) { Text(event.name); Text("\(day.short), \(month.name) \(day.number), \(event.time)").foregroundStyle(ink) }
            } } }
        }.padding(.top, 16)
    }
}

@main struct Entry: App {
    var body: some Scene { WindowGroup { NavigationStack { Agenda() }.tint(ink) } }
}
