// A PNG with at most 256 colors. The 64 most frequent colors stay exactly as they are, so fills and lines keep the values of the tokens. The rest, on the edges of letters and in what is blurred, are divided into groups of alike ones, and each group becomes its middle.
import { deflateSync, inflateSync, crc32 } from 'node:zlib'

export const small = file => {
  const width = file.readUInt32BE(16), height = file.readUInt32BE(20), size = file[25] === 6 ? 4 : 3, data = [], span = width * size
  for (let at = 8; at < file.length;) { const long = file.readUInt32BE(at); if (file.toString('latin1', at + 4, at + 8) === 'IDAT') data.push(file.subarray(at + 8, at + 8 + long)); at += long + 12 }
  const raw = inflateSync(Buffer.concat(data)), flat = Buffer.alloc(span * height)
  for (let y = 0; y < height; y++) {
    const kind = raw[y * (span + 1)]
    for (let x = 0; x < span; x++) {
      const at = y * span + x, left = x < size ? 0 : flat[at - size], up = y ? flat[at - span] : 0, corner = y && x >= size ? flat[at - span - size] : 0
      let guess = 0
      if (kind === 1) guess = left
      else if (kind === 2) guess = up
      else if (kind === 3) guess = left + up >> 1
      else if (kind === 4) { const p = left + up - corner, a = Math.abs(p - left), b = Math.abs(p - up), c = Math.abs(p - corner); guess = a <= b && a <= c ? left : b <= c ? up : corner }
      flat[at] = raw[y * (span + 1) + 1 + x] + guess
    }
  }
  const color = at => (flat[at] << 24 | flat[at + 1] << 16 | flat[at + 2] << 8 | (size === 4 ? flat[at + 3] : 255)) >>> 0, many = new Map()
  for (let at = 0; at < flat.length; at += size) { const one = color(at); many.set(one, (many.get(one) ?? 0) + 1) }
  const often = [...many].sort((a, b) => b[1] - a[1]), split = one => [one >>> 24, one >>> 16 & 255, one >>> 8 & 255, one & 255]
  const range = group => [0, 1, 2, 3].map(part => { let low = 255, high = 0; for (const [one] of group.all) { const value = split(one)[part]; low = Math.min(low, value); high = Math.max(high, value) } return high - low })
  const measure = all => { const group = { all }; group.ranges = range(group); group.widest = Math.max(...group.ranges); return group }
  const groups = often.length > 64 ? [measure(often.slice(64))] : []
  while (groups.length < 192) {
    const at = groups.reduce((best, group, index) => group.widest > (groups[best]?.widest ?? 0) ? index : best, -1)
    if (at < 0) break
    const [{ all, ranges, widest }] = groups.splice(at, 1), part = ranges.indexOf(widest)
    all.sort((a, b) => split(a[0])[part] - split(b[0])[part])
    groups.push(measure(all.slice(0, all.length >> 1)), measure(all.slice(all.length >> 1)))
  }
  const middle = ({ all }) => { const sum = [0, 0, 0, 0]; let count = 0; for (const [one, times] of all) { split(one).forEach((value, part) => { sum[part] += value * times }); count += times } const [r, g, b, a] = sum.map(value => Math.round(value / count)); return (r << 24 | g << 16 | b << 8 | a) >>> 0 }
  const kept = [...new Set([...often.slice(0, 64).map(([one]) => one), ...groups.map(middle)])], parts = kept.map(one => [one >>> 24, one >>> 16 & 255, one >>> 8 & 255, one & 255]), place = new Map(kept.map((one, index) => [one, index]))
  for (const one of many.keys()) if (!place.has(one)) {
    let best = 0, least = Infinity
    parts.forEach(([r, g, b, a], index) => { const far = (r - (one >>> 24)) ** 2 + (g - (one >>> 16 & 255)) ** 2 + (b - (one >>> 8 & 255)) ** 2 + 3 * (a - (one & 255)) ** 2; if (far < least) [best, least] = [index, far] })
    place.set(one, best)
  }
  const lines = Buffer.alloc((width + 1) * height)
  for (let y = 0, at = 0; y < height; y++) for (let x = 0; x < width; x++, at += size) lines[y * (width + 1) + 1 + x] = place.get(color(at))
  const chunk = (name, body) => { const whole = Buffer.concat([Buffer.alloc(4), Buffer.from(name, 'latin1'), body, Buffer.alloc(4)]); whole.writeUInt32BE(body.length); whole.writeUInt32BE(crc32(whole.subarray(4, -4)), whole.length - 4); return whole }
  const head = Buffer.from(file.subarray(16, 29)); head[8] = 8; head[9] = 3
  return Buffer.concat([file.subarray(0, 8), chunk('IHDR', head), chunk('PLTE', Buffer.from(parts.flatMap(([r, g, b]) => [r, g, b]))), chunk('tRNS', Buffer.from(parts.map(part => part[3]))), chunk('IDAT', deflateSync(lines, { level: 9 })), chunk('IEND', Buffer.alloc(0))])
}
