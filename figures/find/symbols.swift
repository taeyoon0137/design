// Writes find/symbols.js and talk/symbols.js, the symbols only these two need: swift find/symbols.swift, in figures/.
// The files stay here. Apple lets people use the symbols in pictures of apps for its platforms, not hand them on.
import AppKit
let kit = "kit/", box = 20.0, point = 14.0, scale = 32.0 // a symbol is drawn at 14 in a place of 20, so a circle looks as high as a capital with some air
let filled = ["bookmark.fill", "book.fill", "clock.fill", "folder.fill", "heart.fill", "paperplane.fill", "stop.fill", "birthday.cake.fill", "fork.knife", "square.and.arrow.up", "square.and.pencil", "sidebar.left"]
let strokes = ["doc.on.doc", "arrow.clockwise"]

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
let file = """
// SF Symbols, drawn by find/symbols.swift, that only this folder needs. Do not add this file to a repository.
Object.assign(icons, {
\(lines.joined(separator: ",\n"))
})
"""
for folder in ["find", "talk"] { try! file.write(toFile: folder + "/symbols.js", atomically: true, encoding: .utf8) }
