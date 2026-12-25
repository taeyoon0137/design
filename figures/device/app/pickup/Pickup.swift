// Picking up a book. The day and the time are one line, so there is one choice to make instead of two.
import SwiftUI

extension Color {
    init(_ light: UInt32, _ dark: UInt32) {
        self.init(uiColor: UIColor { let v = $0.userInterfaceStyle == .dark ? dark : light; return UIColor(red: CGFloat(v >> 16 & 255) / 255, green: CGFloat(v >> 8 & 255) / 255, blue: CGFloat(v & 255) / 255, alpha: 1) })
    }
}
let ink = Color(0x1D1E1F, 0xE6E7E9), quiet = Color(0x4B4D52, 0xA3A6AD), line = Color(0xE6E7E9, 0x2A2C31), ground = Color(0xFFFFFF, 0x000000)

struct Day: Hashable { let short, name, spoken: String; let number: Int; let times: [String] }
let days = [
    Day(short: "Wed", name: "Wednesday", spoken: "today", number: 23, times: ["2:30 PM", "3:00 PM", "4:30 PM", "5:00 PM", "5:30 PM"]),
    Day(short: "Thu", name: "Thursday", spoken: "tomorrow", number: 24, times: ["2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM", "4:00 PM"]),
    Day(short: "Sat", name: "Saturday", spoken: "Saturday", number: 26, times: ["2:30 PM", "3:00 PM", "3:30 PM"]),
    Day(short: "Mon", name: "Monday", spoken: "Monday", number: 28, times: ["2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM"]),
    Day(short: "Tue", name: "Tuesday", spoken: "Tuesday", number: 29, times: ["2:00 PM", "3:30 PM", "4:00 PM", "4:30 PM", "5:00 PM"]),
    Day(short: "Wed", name: "Wednesday", spoken: "on December 30", number: 30, times: ["2:00 PM", "2:30 PM", "5:00 PM", "5:30 PM"]),
    Day(short: "Thu", name: "Thursday", spoken: "on December 31", number: 31, times: ["2:00 PM", "2:30 PM", "3:00 PM"]),
]
struct Press: ButtonStyle {
    var out: CGFloat = 12
    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .background { RoundedRectangle(cornerRadius: 14, style: .continuous).fill(ink.opacity(configuration.isPressed ? 0.08 : 0)).padding(.horizontal, -out).animation(configuration.isPressed ? nil : .easeOut(duration: 0.15), value: configuration.isPressed) }
    }
}
/// The version for the Avoid side: a bar in the color of the screen cuts the list off
let avoid = CommandLine.arguments.contains("avoid")

/// For pictures: opens on the longest day, scrolled this far
let start = CommandLine.arguments.compactMap(Double.init).first.map { CGFloat($0) }

struct Bottom<Bar: View>: ViewModifier {
    @ViewBuilder var bar: Bar
    func body(content: Content) -> some View {
        if avoid { content.safeAreaInset(edge: .bottom, spacing: 0) { bar.background(ground) } }
        else { content.scrollEdgeEffectStyle(.soft, for: .bottom).safeAreaBar(edge: .bottom, spacing: 0) { bar } }
    }
}

struct Main: ButtonStyle {
    var off = false
    func makeBody(configuration: Configuration) -> some View {
        configuration.label.font(.headline).foregroundStyle(off ? quiet : ground).multilineTextAlignment(.center).padding(.horizontal, 16).padding(.vertical, 8).frame(maxWidth: .infinity, minHeight: 52)
            .background(off ? line : ink, in: .rect(cornerRadius: 14, style: .continuous))
            .overlay { RoundedRectangle(cornerRadius: 14, style: .continuous).fill(ground.opacity(configuration.isPressed ? 0.2 : 0)) }
            .scaleEffect(configuration.isPressed ? 1 - 0.4 / 19 : 1).animation(.spring(duration: 0.22, bounce: 0.3), value: configuration.isPressed)
    }
}

/// The days, and under them what is free on the chosen one. Everything that can be chosen is in sight, and one touch chooses it.
struct Pickup: View {
    @State private var day = start == nil ? 0 : 3
    @State private var place = ScrollPosition(y: start ?? 0)
    @State private var wish: String? // the time people chose themselves
    @State private var later = true // the way the list moves
    @Namespace private var space
    @Environment(\.dynamicTypeSize) private var size
    @ScaledMetric(relativeTo: .title3) private var disc = 40
    /// Until people choose, the first free time. Their own time is never exchanged for another one.
    private var time: String? { wish.map { wish in days[day].times.first { $0 == wish } } ?? days[day].times.first }

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 0) {
                Text("My Ántonia").font(.system(.title, weight: .bold))
                Text("On the shelf in Central until December 31").foregroundStyle(quiet).padding(.top, 2)
                    Text("\(days[day].name), December \(days[day].number)").font(.headline).contentTransition(.numericText()).padding(.top, 32)
                Group {
                    if size.isAccessibilitySize { // The days take several lines, so that none is cut off
                        LazyVGrid(columns: [GridItem(.adaptive(minimum: disc * 1.25), spacing: 8, alignment: .leading)], alignment: .leading, spacing: 16) { ForEach(days.indices, id: \.self) { cell($0) } }
                    } else {
                        HStack(spacing: 0) {
                            ForEach(days.indices, id: \.self) { at in
                                if at > 0 { Spacer(minLength: 0) }
                                cell(at)
                            }
                        }
                    }
                }.padding(.top, 16)
                line.frame(height: 1).padding(.top, 16)
                VStack(spacing: 0) { ForEach(days[day].times, id: \.self) { row($0) } }
                    .id(day).transition(.push(from: later ? .trailing : .leading))
            }
            .foregroundStyle(ink).padding(.horizontal, 20).padding(.top, 8).padding(.bottom, 16)
        }
        .scrollPosition($place).scrollBounceBehavior(.basedOnSize)
        .background(ground)
        .modifier(Bottom { button })
        .navigationBarTitleDisplayMode(.inline)
    }
    var button: some View {
        Button { } label: { Text(time.map { "Pick up \(days[day].spoken) at \($0)" } ?? "Choose a time").contentTransition(.numericText()) }
                .buttonStyle(Main(off: time == nil)).disabled(time == nil).padding(.horizontal, 20).padding(.vertical, 8)
    }
    func cell(_ at: Int) -> some View {
        Button { later = at > day; withAnimation(.smooth(duration: 0.35)) { day = at } } label: {
            VStack(spacing: 6) {
                Text(days[at].short).font(.footnote).fixedSize().foregroundStyle(quiet)
                Text("\(days[at].number)").font(.title3.weight(at == day ? .semibold : .regular)).monospacedDigit().foregroundStyle(at == day ? ground : ink).transaction { $0.animation = nil }
                    .fixedSize().frame(width: max(40, size.isAccessibilitySize ? disc : 40), height: max(40, size.isAccessibilitySize ? disc : 40))
                    .background { if at == day { Circle().fill(ink).matchedGeometryEffect(id: "day", in: space) } }
            }
            .padding(.horizontal, 6).padding(.vertical, 4).contentShape(.rect)
        }
        .buttonStyle(Press(out: 0)).padding(.horizontal, -6).padding(.vertical, -4)
        .accessibilityLabel("\(days[at].name), December \(days[at].number)").accessibilityAddTraits(at == day ? .isSelected : [])
    }
    func row(_ one: String) -> some View {
        Button { withAnimation(.smooth(duration: 0.3)) { wish = one } } label: {
            HStack {
                Text(one).monospacedDigit().fontWeight(one == time ? .semibold : .regular).animation(nil, value: one == time)
                Spacer()
                if one == time { Image(systemName: "checkmark").fontWeight(.semibold).matchedGeometryEffect(id: "mark\(day)", in: space) }
            }
            .frame(minHeight: 48).contentShape(.rect)
        }
        .buttonStyle(Press()).accessibilityAddTraits(one == time ? .isSelected : [])
    }
}

@main struct Entry: App {
    @State private var path = [0]
    var body: some Scene { WindowGroup { NavigationStack(path: $path) { ground.ignoresSafeArea().navigationDestination(for: Int.self) { _ in Pickup() } }.tint(ink) } }
}
