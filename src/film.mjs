// node film.mjs recording.mov [folder]  Turns a recording into what a still picture cannot show: for each change on the screen, when it began, how long it took, how far it was in each frame, and a strip of its frames.
// Needs Node.js 22 and ffmpeg. Record an iOS simulator with: xcrun simctl io booted recordVideo --codec h264 out.mov
import { spawnSync } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'
const [file, folder = 'film'] = process.argv.slice(2)
if (!file) { console.error('node film.mjs recording.mov [folder]'); process.exit(2) }
const run = (tool, args) => {
  const { error, status, stdout, stderr } = spawnSync(tool, ['-v', 'error', ...args], { maxBuffer: 2 ** 31 })
  if (error || status) { console.error(error?.code === 'ENOENT' ? `${tool} is missing. Install ffmpeg.` : `${tool}: ${error ?? stderr}`); process.exit(1) }
  return stdout
}
const probe = JSON.parse(run('ffprobe', ['-select_streams', 'v:0', '-show_entries', 'stream=width,height:frame=best_effort_timestamp_time', '-of', 'json', file]))
const { width: full, height: tall } = probe.streams[0], w = Math.min(320, full), h = Math.round(tall * w / full), size = w * h
const raw = run('ffmpeg', ['-i', file, '-vf', `scale=${w}:${h}:flags=area,format=gray`, '-fps_mode', 'passthrough', '-f', 'rawvideo', '-'])
const count = Math.min(Math.floor(raw.length / size), probe.frames.length), time = probe.frames.map(frame => +frame.best_effort_timestamp_time)
const frame = n => raw.subarray(n * size, (n + 1) * size)
const apart = (a, b, box) => { let sum = 0; for (let y = box?.top ?? 0; y <= (box?.bottom ?? h - 1); y++) for (let x = box?.left ?? 0; x <= (box?.right ?? w - 1); x++) { const d = Math.abs(a[y * w + x] - b[y * w + x]); if (d > 2) sum += d } return sum }
const detail = (a, box) => { let sum = 0; for (let y = box.top; y <= box.bottom; y++) for (let x = box.left + 1; x <= box.right; x++) sum += Math.abs(a[y * w + x] - a[y * w + x - 1]); return sum }

// A change is a run of frames that differ. A rest of more than 0.25 s ends it.
const changes = []
for (let n = 1; n < count; n++) {
  if (apart(frame(n), frame(n - 1)) < size / 400) continue
  const last = changes.at(-1)
  if (last && time[n] - time[last.to] <= .25) last.to = n; else changes.push({ from: n - 1, to: n })
}
mkdirSync(folder, { recursive: true })
if (!changes.length) console.log('Nothing changes in this recording.')
changes.forEach(({ from, to }, at) => {
  const box = { left: w, right: 0, top: h, bottom: 0 }
  for (let n = from + 1; n <= to; n++) { const a = frame(from), b = frame(n); for (let i = 0; i < size; i++) if (Math.abs(a[i] - b[i]) > 12) { const x = i % w, y = (i - x) / w; box.left = Math.min(box.left, x); box.right = Math.max(box.right, x); box.top = Math.min(box.top, y); box.bottom = Math.max(box.bottom, y) } }
  if (box.right < box.left) return
  const frames = Array.from({ length: to - from + 1 }, (_, i) => from + i), first = frame(from), end = frame(to), away = frames.map(n => apart(frame(n), first, box)), most = Math.max(...away), whole = apart(first, end, box), back = whole < most * .5
  const way = frames.map((n, i) => Math.round(100 * (back ? away[i] / most : 1 - apart(frame(n), end, box) / whole))), step = way.slice(1).map((v, i) => v - way[i]), took = Math.round(1000 * (time[to] - time[from + 1])), look = []
  // The first frame of a change was drawn at from + 1, so a change of one frame took no time.
  if (Math.max(...step) >= 60) look.push(`${Math.max(...step)}% of the change happens between two frames, at ${time[from + 1 + step.indexOf(Math.max(...step))].toFixed(2)} s. That is a jump. Right for a pressed color, wrong for what should travel`)
  if (!back) {
    const bare = Math.min(detail(first, box), detail(end, box)), empty = frames.find(n => detail(frame(n), box) < bare * .5), turn = step.findIndex((v, i) => v < -8 && way[i] > 10)
    if (empty !== undefined) look.push(`At ${time[empty].toFixed(2)} s the place is almost empty, between two states that are not`)
    if (turn >= 0) look.push(`At ${time[frames[turn + 1]].toFixed(2)} s it goes back from ${way[turn]}% to ${way[turn + 1]}%. It flickers, or something else moves against it`)
  }
  // It rests where the way stays the same for more than 0.1 s, whether the recording repeats the frame or leaves it out.
  for (let i = 1, start = 1; i < frames.length; i++) {
    if (Math.abs(way[i] - way[start]) > 1) start = i
    const until = time[frames[i + 1] ?? frames[i]]
    if (!back && way[i] > 5 && way[i] < 95 && until - time[frames[start]] > .1 && Math.abs((way[i + 1] ?? way[i]) - way[i]) > 1) { look.push(`It stands still at ${way[i]}% for ${Math.round(1000 * (until - time[frames[start]]))} ms. Two movements run one after the other`); break }
  }
  if (took > 500 && !back) look.push(`It takes ${took} ms`)
  // The strip has the first and the last frame and up to ten between, cut to the place that changed.
  const picks = [...new Set(Array.from({ length: Math.min(12, frames.length) }, (_, i, l = Math.min(12, frames.length)) => frames[Math.round(i * (frames.length - 1) / Math.max(1, l - 1))]))], k = full / w, pad = 12
  const x = Math.max(0, Math.floor((box.left - pad) * k)), y = Math.max(0, Math.floor((box.top - pad) * k)), cw = Math.min(full - x, Math.ceil((box.right - box.left + 2 * pad) * k)), ch = Math.min(tall - y, Math.ceil((box.bottom - box.top + 2 * pad) * k)), columns = cw > ch * 1.6 ? 3 : 6, strip = join(folder, `change-${at + 1}.png`)
  run('ffmpeg', ['-y', '-i', file, '-vf', `select='${picks.map(n => `eq(n,${n})`).join('+')}',crop=${cw}:${ch}:${x}:${y},scale=${Math.round(1800 / columns)}:-2,tile=${Math.min(columns, picks.length)}x${Math.ceil(picks.length / columns)}:padding=8:color=0x808080`, '-frames:v', '1', '-fps_mode', 'passthrough', '-update', '1', strip])
  console.log(`\n${at + 1}. ${time[from + 1].toFixed(2)} s, ${took} ms, ${frames.length - 1} frames${back ? ', comes back to where it began' : ''}  ${strip}`)
  console.log(`   ${back ? 'Away from the start' : 'Way'}: ${frames.slice(1).map((n, i) => `${Math.round(1000 * (time[n] - time[from + 1]))} ms ${way[i + 1]}%`).join(', ')}`)
  console.log(`   In the strip: ${picks.map(n => `${Math.round(1000 * (time[n] - time[from + 1]))} ms`).join(', ')}`)
  for (const line of look) console.log(`   Look: ${line}.`)
})
console.log('\nNow look at each strip. Numbers find a jump. Only eyes see whether it looks like one thing that moves.')
