// The first run of an app for reading, launched from its icon. The same program is built twice: Reading.plist has a launch screen with the symbol of the icon on the ground of the first screen, Splash.plist (Avoid) a white one.
import SwiftUI

let avoid = Bundle.main.bundleIdentifier!.hasSuffix("splash")
let slow = ProcessInfo.processInfo.arguments.contains("slow") // the same movement, forty times slower, for a screenshot on the way
let ground = Color("Ground"), ink = Color("Ink")

let book = CGRect(x: 0.0625, y: 0.1875, width: 0.875, height: 0.75) // where the symbol lies in its picture, as shares of it
struct Book: Identifiable { let name, author: String; var id: String { name } }
let books = [Book(name: "Middlemarch", author: "George Eliot"), Book(name: "Moby-Dick; or, The Whale", author: "Herman Melville"), Book(name: "Walden", author: "Henry David Thoreau"), Book(name: "My Ántonia", author: "Willa Cather")]

/// Where the symbol of the icon stays on the first screen.
struct Place: PreferenceKey {
    static let defaultValue: Anchor<CGRect>? = nil
    static func reduce(value: inout Anchor<CGRect>?, nextValue: () -> Anchor<CGRect>?) { value = value ?? nextValue() }
}

/// The first choice and its button. The launch screen already showed the ground and the symbol. The app draws both once more in the same place, and then the symbol goes to where it stays.
struct Choice: View {
    @State private var chosen = "Middlemarch"
    @State private var gone = false
    @State private var here = false
    @Environment(\.accessibilityReduceMotion) private var still
    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            VStack(alignment: .leading, spacing: 32) {
                VStack(alignment: .leading, spacing: 20) {
                Color.clear.frame(width: 40, height: 34).anchorPreference(key: Place.self, value: .bounds) { $0 }
                Text("Which book are you reading?").font(.largeTitle.bold()).frame(maxWidth: 320, alignment: .leading)
                }
                VStack(spacing: 0) {
                    ForEach(books) { book in
                        Button { chosen = book.name } label: {
                            HStack {
                                VStack(alignment: .leading, spacing: 2) { Text(book.name).font(.title3.weight(chosen == book.name ? .semibold : .regular)); Text(book.author).opacity(0.65) }
                                Spacer()
                                if chosen == book.name { Image(systemName: "checkmark").font(.title3.weight(.semibold)) }
                            }.padding(.vertical, 19).contentShape(.rect)
                        }.buttonStyle(.plain)
                        Rectangle().fill(ink.opacity(0.15)).frame(height: 1)
                    }
                    Button {} label: { Text("Another book").font(.title3).frame(maxWidth: .infinity, alignment: .leading).padding(.vertical, 24).contentShape(.rect) }.buttonStyle(.plain)
                }
            }
            Spacer(minLength: 24)
            Button {} label: { Text("Start with \(chosen)").font(.title3.weight(.semibold)).foregroundStyle(ground).lineLimit(1).frame(maxWidth: .infinity, minHeight: 56).background(ink, in: .rect(cornerRadius: 16)) }.buttonStyle(.plain)
        }
        .foregroundStyle(ink).padding(.horizontal, 24).padding(.top, 24).padding(.bottom, 8)
        .geometryGroup().opacity(here ? 1 : 0).offset(y: here ? 0 : 12) // one group, or the words of the button lag behind its shape
        .frame(maxWidth: .infinity, maxHeight: .infinity).background(ground)
        .overlayPreferenceValue(Place.self) { place in
            GeometryReader { room in
                if let place {
                    let inset = room.safeAreaInsets, all = CGSize(width: room.size.width + inset.leading + inset.trailing, height: room.size.height + inset.top + inset.bottom)
                    let end = room[place], small = end.width / (112 * book.width)
                    // The launch screen centers the picture on the whole screen. Its clear space below lifts the symbol, so that it does not seem to sink.
                    let start = CGPoint(x: all.width / 2 - inset.leading, y: all.height / 2 - inset.top - 13)
                    Image("Mark").renderingMode(.template).resizable().frame(width: 112, height: 112).foregroundStyle(ink)
                        .scaleEffect(gone ? small : 1).position(gone ? CGPoint(x: end.midX, y: end.midY + 112 * small * (0.5 - book.midY)) : start)
                }
            }
        }
        .onAppear {
            // iOS fades from the launch screen to the app. Until that is over, the symbol stays where it is, or people see it twice. The words come when it has passed them.
            let pace: Double = slow ? 40 : 1, over = slow ? 1 : 0.35
            withAnimation(still ? nil : .smooth(duration: 0.4 * pace).delay(over)) { gone = true }
            withAnimation(.smooth(duration: 0.35 * pace).delay(still ? 0 : over + 0.3 * pace)) { here = true }
        }
    }
}

/// Avoid. A logo to wait for, then a page that says nothing.
struct Splash: View {
    @State private var step = 0
    var body: some View {
        ZStack {
            Color.white
            if step == 1 { Image("Mark").resizable().frame(width: 112, height: 112) }
            if step == 2 {
                VStack(spacing: 8) { Text("Welcome").font(.largeTitle.bold()); Text("All your books in one place").font(.title3).foregroundStyle(.secondary) }.offset(y: -12)
                VStack { Spacer(); Text("Next").font(.title3.weight(.semibold)).foregroundStyle(.white).frame(maxWidth: .infinity, minHeight: 56).background(.black, in: .rect(cornerRadius: 16)) }.padding(.horizontal, 24).padding(.bottom, 42)
            }
        }
        .ignoresSafeArea().preferredColorScheme(.light)
        .task { try? await Task.sleep(for: .seconds(0.8)); withAnimation { step = 1 }; try? await Task.sleep(for: .seconds(1.6)); withAnimation { step = 2 } }
    }
}
@main struct Start: App { var body: some Scene { WindowGroup { if avoid { Splash() } else { Choice() } } } }
