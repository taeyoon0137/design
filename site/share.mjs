// Draws the pictures that stand beside a shared link, og.png and og.ko.png, with Chrome on a Mac, for the font of the system.
//   npm run build && node share.mjs
// The words are the title of the first page, and the look comes from tokens.css. share.json remembers the words, and build.mjs --strict stops when the title has changed since.
import { spawn } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const here = import.meta.dirname, read = name => readFileSync(join(here, name), 'utf8'), wait = ms => new Promise(done => setTimeout(done, ms))
const place = mkdtempSync(join(tmpdir(), 'share-'))
const chrome = spawn(process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--use-mock-keychain', '--no-first-run', `--user-data-dir=${place}`, '--remote-debugging-port=0', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] })
try {
  const at = await new Promise(found => chrome.stderr.on('data', text => { const address = /127\.0\.0\.1:\d+/.exec(text); if (address) found(address[0]) }))
  const socket = new WebSocket((await (await fetch(`http://${at}/json`)).json()).find(one => one.type === 'page').webSocketDebuggerUrl)
  await new Promise(done => { socket.onopen = done })
  let id = 0
  const waiting = new Map()
  socket.onmessage = event => { const answer = JSON.parse(event.data); waiting.get(answer.id)?.(answer.result); waiting.delete(answer.id) }
  const send = (method, params = {}) => new Promise(done => { waiting.set(++id, done); socket.send(JSON.stringify({ id, method, params })) })
  await send('Page.enable'); await send('DOM.enable'); await send('CSS.enable')
  await send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false })
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'light' }] })
  const { frameTree } = await send('Page.getFrameTree'), words = {}
  for (const [lang, page, file] of [['en', 'out/index.html', 'og.png'], ['ko', 'out/ko/index.html', 'og.ko.png']]) {
    const title = /<h1>([^<]+)<\/h1>/.exec(read(page))[1]
    words[lang] = title
    await send('Page.setDocumentContent', { frameId: frameTree.frame.id, html: `<!doctype html><html lang="${lang}"><meta charset="utf-8"><style>${read('../dist/tokens.css')}
      body { box-sizing: border-box; display: flex; flex-direction: column; justify-content: space-between; width: 1200px; height: 630px; margin: 0; padding: 88px; background: var(--design-canvas); color: var(--design-text); font-family: var(--design-font-family); font-weight: var(--design-font-weight-strong); -webkit-font-smoothing: antialiased }
      p, h1 { margin: 0; text-box: trim-both cap alphabetic }
      p { font-size: 34px } i { color: var(--design-control); font-style: normal; font-feature-settings: "case" }
      h1 { max-width: 980px; font-size: 72px; font-weight: inherit; line-height: 1.24; text-wrap: balance; word-break: keep-all }
    </style><p>taeyoon0137<i>/</i>design</p><h1>${title}</h1>` })
    await wait(300)
    // The wrong font is easy to miss, so the letters are asked for theirs.
    const { root } = await send('DOM.getDocument')
    for (const part of ['p', 'h1']) {
      const { nodeId } = await send('DOM.querySelector', { nodeId: root.nodeId, selector: part }), { fonts } = await send('CSS.getPlatformFontsForNode', { nodeId })
      const wrong = fonts.map(font => font.familyName).filter(name => !name.includes('SF') && !(lang === 'ko' && part === 'h1' && name === 'Apple SD Gothic Neo'))
      if (wrong.length) throw Error(`${file}: ${part} is drawn with ${wrong.join(', ')}. Draw it on a Mac, with the font of the system`)
    }
    writeFileSync(join(here, file), Buffer.from((await send('Page.captureScreenshot', { format: 'png' })).data, 'base64'))
    console.log(file, title)
  }
  writeFileSync(join(here, 'share.json'), `${JSON.stringify(words, null, 2)}\n`)
} finally {
  chrome.kill()
  await wait(400)
  rmSync(place, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
}
process.exit()
