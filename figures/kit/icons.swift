// Writes kit/icons.js and kit/icons.css from the SF Symbols of this Mac: swift kit/icons.swift, in figures/.
// The files stay here. Apple lets people use the symbols in pictures of apps for its platforms, not hand them on.
import AppKit
let kit = "kit/", box = 20.0, point = 14.0, scale = 32.0 // a symbol is drawn at 14 in a place of 20, so a circle looks as high as a capital with some air
let filled = ["bell.fill", "book.fill", "bookmark.fill", "bubble.left.fill", "checkmark.circle.fill", "clock.fill", "desktopcomputer", "doc.text.fill", "envelope.fill", "exclamationmark.circle.fill", "exclamationmark.triangle.fill", "folder.fill", "forward.end.fill", "globe", "hand.thumbsup.circle.fill", "icloud.and.arrow.down.fill", "lock.fill", "person.2.fill", "photo.fill", "play.fill", "tablecells.fill", "trash.fill", "video.fill", "xmark.circle.fill"]
let strokes = ["arrow.up", "checkmark", "chevron.left", "chevron.right", "ellipsis", "magnifyingglass", "plus", "xmark"]

func draw(_ name: String, _ weight: NSFont.Weight, _ size: Double, crop: Bool) -> (url: String, x: Double, y: Double, w: Double, h: Double) {
  let symbol = NSImage(systemSymbolName: name, accessibilityDescription: nil)!.withSymbolConfiguration(.init(pointSize: size * scale, weight: weight))!
  let wide = Int(symbol.size.width), high = Int(symbol.size.height)
  let map = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: wide, pixelsHigh: high, bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
  NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: map)
  symbol.draw(in: NSRect(x: 0, y: 0, width: wide, height: high))
  var (l, r, t, b) = (wide, 0, high, 0)
  for y in 0..<high { for x in 0..<wide where map.colorAt(x: x, y: y)!.alphaComponent > 0.02 { l = min(l, x); r = max(r, x + 1); t = min(t, y); b = max(b, y + 1) } }
  let cut = NSBitmapImageRep(cgImage: map.cgImage!.cropping(to: CGRect(x: l, y: t, width: r - l, height: b - t))!)
  let url = "data:image/png;base64," + cut.representation(using: .png, properties: [:])!.base64EncodedString()
  // Sideways the symbol keeps the margins of its maker. Upright its middle is the middle of a capital, as beside text.
  let middle = Double(high) - symbol.alignmentRect.midY
  return (url, (Double(l) - Double(wide) / 2) / scale, (Double(t) - middle) / scale, Double(r - l) / scale, Double(b - t) / scale)
}
func n(_ x: Double) -> String { String(format: "%.3f", x) }
var lines: [String] = [], marks: [String: Double] = [:]
for (names, weight) in [(filled, NSFont.Weight.regular), (strokes, .semibold)] {
  for name in names {
    let s = draw(name, weight, point, crop: true); marks[name] = (box / 2 + s.x) / box
    lines.append(" \"\(name)\": `<mask id=\"@@\" style=\"mask-type: alpha\" maskUnits=\"userSpaceOnUse\" x=\"-10\" y=\"-10\" width=\"40\" height=\"40\"><image href=\"\(s.url)\" x=\"\(n(box / 2 + s.x))\" y=\"\(n(box / 2 + s.y))\" width=\"\(n(s.w))\" height=\"\(n(s.h))\"/></mask><rect x=\"-10\" y=\"-10\" width=\"40\" height=\"40\" mask=\"url(#@@)\"/>`")
  }
}
try! """
// SF Symbols, drawn by kit/icons.swift. Do not add this file to a repository.
const icons = {
\(lines.joined(separator: ",\n"))
}
let drawn = 0
const sf = (symbol, name) => { symbol.setAttribute('viewBox', '0 0 \(Int(box)) \(Int(box))'); symbol.style.overflow = 'visible'; symbol.innerHTML = icons[name]?.replaceAll('@@', 'sf-' + drawn++) ?? console.error(`No icon ${name}`) }

""".write(toFile: kit + "icons.js", atomically: true, encoding: .utf8)
let glyph = { (name: String) in draw(name, .semibold, 14, crop: true) }
func colored(_ name: String, _ gray: String) -> String { let s = glyph(name); return "url(\"data:image/svg+xml," + "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 \(n(s.w)) \(n(s.h))'><mask id='m' style='mask-type:alpha'><image href='\(s.url)' width='\(n(s.w))' height='\(n(s.h))'/></mask><rect width='100%' height='100%' fill='{control}' mask='url(#m)'/></svg>".addingPercentEncoding(withAllowedCharacters: .alphanumerics)!.replacingOccurrences(of: "%7Bcontrol%7D", with: "%23" + gray) + "\")" }
func both(_ gray: String) -> String { "--glyph-choose: \(colored("chevron.up.chevron.down", gray)); --glyph-clear: \(colored("xmark.circle.fill", gray))" }
try! """
/* Made by kit/icons.swift, from SF Symbols. Do not add this file to a repository. */
/* A symbol has a margin of its own. In a bar the drawing, not its button, stands where the text starts and ends. --air is that margin, as a part of the symbol. */
.top > .icon { --air: 0; --shift: calc(var(--reach) - (var(--tall) - var(--design-size-symbol)) / 2 - var(--air) * var(--design-size-symbol)) }
:not(.sheet, .sheet > form) > .top > .icon:first-child { margin-inline-start: var(--shift) }
:not(.sheet, .sheet > form) > .top > .icon:not(:first-child) { margin-inline-end: var(--shift) }
.top > .icon:has([data-icon="chevron.left"]) { --air: \(n(marks["chevron.left"]!)) }
.top > .icon:has([data-icon="xmark"]) { --air: \(n(marks["xmark"]!)) }
/* The marks that the parts draw themselves. */
:root:root { --glyph-check: url("\(glyph("checkmark").url)"); --glyph-go: url("\(glyph("chevron.right").url)"); --glyph-more: url("\(glyph("chevron.down").url)"); \(both("7f8288")) }
@media (prefers-color-scheme: dark) { :root:root:not([data-design-theme="light"]) { \(both("868a92")) } }
:root:root[data-design-theme="dark"] { \(both("868a92")) }

""".write(toFile: kit + "icons.css", atomically: true, encoding: .utf8)
print(marks)
