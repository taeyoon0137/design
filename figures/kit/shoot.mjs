#!/usr/bin/env node
// Takes the pictures of the guide in light and dark, with Chrome and nothing else, and writes them to guide/figures/.
//   node figures/kit/shoot.mjs arrange           what changed in figures/arrange/
//   node figures/kit/shoot.mjs arrange layout-grid  only this one, again
//   node figures/kit/shoot.mjs arrange --all        all of them, again
//   node figures/kit/shoot.mjs arrange --ko         the same in Korean, to guide/ko/figures/, with the words in arrange/ko.json
//   node figures/kit/shoot.mjs arrange --ko --left  only names the words that have no Korean yet
//   node figures/kit/shoot.mjs arrange --serve      leaves the figures open for a browser
//   --out FOLDER writes to another folder, to compare
import { spawn, spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { createServer } from 'node:http'
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { extname, join, resolve } from 'node:path'
import { small } from './png.mjs'

const kit = import.meta.dirname, root = resolve(kit, '..'), args = process.argv.slice(2), take = name => { const at = args.indexOf(name); return at < 0 ? undefined : args.splice(at, 2)[1] }, flag = name => { const at = args.indexOf(name); return at >= 0 && !!args.splice(at, 1) }
const to = take('--out'), all = flag('--all'), serve = flag('--serve'), ko = flag('--ko'), left = flag('--left'), [folder, only] = args
const read = file => readFileSync(file, 'utf8'), wait = ms => new Promise(done => setTimeout(done, ms))

// ---------- Styles and icons ----------

const dist = resolve(root, '../dist')
if (!folder || !existsSync(join(root, folder))) throw Error('Name a folder of figures/, such as arrange')
if (!existsSync(join(dist, 'controls.css'))) throw Error('Run python3 scripts/build.py first. The figures use the web files in dist/')
mkdirSync(join(kit, 'styles'), { recursive: true })
// Several folders can be taken at the same time, so a shared file is written only when it changes.
const put = (file, text) => { if (!existsSync(file) || read(file) !== text) writeFileSync(file, text) }
for (const name of ['tokens.css', 'controls.css', 'moves.js']) put(join(kit, 'styles', name), read(join(dist, name)))
// The symbols are drawn from the Mac and never committed.
for (const [script, file] of [['kit/icons.swift', 'kit/icons.js'], ['find/symbols.swift', 'find/symbols.js']]) if (!existsSync(join(root, file)) && spawnSync('swift', [script], { cwd: root, stdio: 'inherit' }).status) throw Error(`${script} needs a Mac with Xcode`)
// A phone in a figure has the values for a finger also when somebody opens the page with a mouse. Reduced motion becomes a file of its own, so a figure can show both.
const finger = text => text.replaceAll('(hover: hover) and (pointer: fine)', 'not all')
for (const name of ["tokens", "controls"]) put(join(kit, 'styles', `${name}.touch.css`), finger(read(join(kit, 'styles', `${name}.css`))))
const calm = { tokens: [], controls: [] }
for (const name in calm) {
  const text = read(join(kit, 'styles', `${name}.css`))
  for (let at = -1; (at = text.indexOf('@media (prefers-reduced-motion: reduce)', at + 1)) >= 0;) {
    const open = text.indexOf('{', at)
    let end = open + 1
    for (let deep = 1; deep; end++) deep += { '{': 1, '}': -1 }[text[end]] ?? 0
    calm[name].push(text.slice(open + 1, end - 1))
  }
}
put(join(kit, 'styles/calm.css'), `@layer controls, person;\n${calm.tokens.join('\n')}\n@layer person {${calm.controls.join('\n')}}\n`)

// ---------- Korean ----------

// folder/ko.json is { "words in the page": "the Korean"  }, with the spaces of a text as one. "name.html": { … } inside it holds what only that page says in another way.
// Words in a page, in the attributes people see or hear, and whole strings in a script are replaced before the page is sent.
const json = file => existsSync(file) ? JSON.parse(read(file)) : {}
const both = ko ? { ...json(join(kit, 'ko.json')), ...json(join(root, folder, 'ko.json')) } : {}, missing = new Set()
const korean = (text, name) => {
  const words = { ...both, ...both[name] }, has = key => typeof words[key] === 'string'
  const say = part => { const key = part.replace(/\s+/g, ' ').trim(); if (!key) return part; if (has(key)) return part.match(/^\s*/)[0] + words[key] + part.match(/\s*$/)[0]; if (/[A-Za-z]{2}/.test(key.replace(/&\w+;/g, ''))) missing.add(`${name}: ${key}`); return part }
  return text.replace(/<html\b[^>]*>/, tag => /\blang=/.test(tag) ? tag.replace(/\blang="[^"]*"/, 'lang="ko"') : tag.replace('<html', '<html lang="ko"')).split(/(<!--[\s\S]*?-->|<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>|<[^>]+>)/).map(part => {
    if (part.startsWith('<script')) return part.replace(/(['"`])((?:\\.|(?!\1)[^\\\n])+)\1/g, (all, mark, inner) => has(inner) ? mark + words[inner] + mark : all)
    if (part.startsWith('<!--') || part.startsWith('<style')) return part
    if (part.startsWith('<')) return part.replace(/(\s(?:placeholder|value|data-word|data-text)=")([^"]*)(")/g, (all, before, inner, after) => before + (has(inner) ? words[inner] : inner) + after)
    return say(part)
  }).join('')
}

// ---------- What has to be taken ----------

const dir = join(root, folder), out = to ? resolve(to) : resolve(root, ko ? '../guide/ko/figures' : '../guide/figures'), lines = join(root, 'lines'), list = to ? join(out, `${folder}.json`) : join(lines, `${folder}${ko ? '.ko' : ''}.json`)
for (const place of [out, lines]) mkdirSync(place, { recursive: true })
const made = existsSync(list) ? JSON.parse(read(list)) : {}
const shared = ['figure.css', 'figure.js', 'screen.js', 'icons.js', 'icons.css', 'styles/tokens.css', 'styles/controls.css', 'styles/moves.js'].map(name => read(join(kit, name))).join()
const figures = readdirSync(dir).filter(name => name.endsWith('.html') && !name.endsWith('.screen.html')).map(name => name.slice(0, -5))
const print = id => {
  const page = read(join(dir, `${id}.html`)), screens = [...new Set([...page.matchAll(/<iframe[^>]* src="([^"?]+)/g)].map(found => found[1]))]
  const own = readdirSync(dir).filter(name => /\.(css|js)$/.test(name)).map(name => read(join(dir, name))), pictures = [...page.matchAll(/<img[^>]* src="([^"]+)/g)].map(found => join(dir, found[1])).filter(existsSync).map(file => readFileSync(file, 'base64'))
  return createHash('sha256').update([shared, JSON.stringify(both), page, ...screens.map(name => read(join(dir, name))), ...own, ...pictures].join()).digest('hex').slice(0, 16)
}
const due = figures.filter(id => only ? id === only : all || made[id] !== print(id))
if (only && !due.length) throw Error(`There is no ${folder}/${only}.html`)

if (left) {
  for (const id of figures.filter(id => !only || id === only)) for (const name of [`${id}.html`, ...[...read(join(dir, `${id}.html`)).matchAll(/<iframe[^>]* src="([^"?]+)/g)].map(found => found[1])]) korean(read(join(dir, name)), name)
  console.log([...missing].join('\n') || 'Every word has its Korean.'); process.exit()
}

// ---------- Server and Chrome ----------

const kinds = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json' }
const server = createServer((request, answer) => {
  const file = join(root, decodeURIComponent(new URL(request.url, 'http://x').pathname))
  if (!file.startsWith(root) || !existsSync(file) || !statSync(file).isFile()) return answer.writeHead(404).end()
  answer.writeHead(200, { 'content-type': `${kinds[extname(file)] ?? 'application/octet-stream'}; charset=utf-8`, 'cache-control': 'no-store' }).end(ko && extname(file) === '.html' ? korean(read(file), file.split('/').pop()) : readFileSync(file))
})
await new Promise(done => server.listen(0, '127.0.0.1', done))
const address = `http://127.0.0.1:${server.address().port}/${folder}/`
if (serve) { console.log(figures.map(id => `${address}${id}.html`).join('\n')); await new Promise(() => {}) }
if (!due.length) { console.log('Every picture is up to date.'); process.exit() }

const profile = join(root, `prof-shoot-${process.pid}`)
const chrome = spawn(process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--use-mock-keychain', '--no-first-run', '--no-default-browser-check', '--hide-scrollbars', '--force-color-profile=srgb', `--lang=${ko ? 'ko-KR' : 'en-US'}`, `--user-data-dir=${profile}`, '--remote-debugging-port=0', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] })
const done = async code => { const gone = new Promise(end => chrome.once('exit', end)); chrome.kill(); await Promise.race([gone, wait(5000)]); spawnSync('pkill', ['-f', profile]); /* its helpers can outlive it */ await wait(300); rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); process.exit(code) }
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => done(1))
try {
  const base = await new Promise(found => chrome.stderr.on('data', text => { const at = /127\.0\.0\.1:\d+/.exec(text); if (at) found(at[0]) }))
  const page = (await (await fetch(`http://${base}/json`)).json()).find(target => target.type === 'page'), socket = new WebSocket(page.webSocketDebuggerUrl)
  await new Promise(open => { socket.onopen = open })
  let id = 0
  const open = new Map(), trouble = []
  socket.onmessage = event => {
    const { id, method, params, result, error } = JSON.parse(event.data)
    if (method === 'Runtime.exceptionThrown') trouble.push(params.exceptionDetails.exception?.description ?? params.exceptionDetails.text)
    if (method === 'Runtime.consoleAPICalled' && params.type === 'error') trouble.push(params.args.map(part => part.value).join(' '))
    if (id) { const [yes, no] = open.get(id); open.delete(id); error ? no(Error(error.message)) : yes(result) }
  }
  const send = (method, params = {}) => new Promise((yes, no) => { open.set(++id, [yes, no]); socket.send(JSON.stringify({ id, method, params })) })
  const ask = async expression => { const { result, exceptionDetails } = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }); if (exceptionDetails) throw Error(exceptionDetails.exception?.description ?? exceptionDetails.text); return result.value }
  for (const part of ['Page', 'Runtime', 'DOM', 'CSS']) await send(`${part}.enable`)
  await send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } })

  // The states a pointer or the keyboard would bring, in every screen of the page.
  const force = async () => {
    const { root: top } = await send('DOM.getDocument', { depth: -1, pierce: true }), pages = []
    const walk = node => { if (node.contentDocument) pages.push(node.contentDocument); for (const child of [...node.children ?? [], ...node.contentDocument ? [node.contentDocument] : []]) walk(child) }
    walk(top)
    for (const { nodeId } of pages) for (const [state, classes] of Object.entries({ hover: ['hover'], active: ['hover', 'active'], focus: ['focus', 'focus-visible'] }))
      for (const part of (await send('DOM.querySelectorAll', { nodeId, selector: `[data-state="${state}"]` })).nodeIds) await send('CSS.forcePseudoState', { nodeId: part, forcedPseudoClasses: classes })
    if (pages.length) await wait(800) // longer than the longest movement
    // What turns without end stands still at one moment, or the same figure would become another file each time.
    await ask(`for (const page of [document, ...[...document.querySelectorAll('iframe')].map(screen => screen.contentDocument)]) for (const move of page.getAnimations({ subtree: true })) if (move.effect.getComputedTiming().iterations === Infinity) { move.pause(); move.currentTime = 100 }`)
  }

  for (const figure of due) {
    const said = new Set(), files = []
    for (const theme of ['light', 'dark']) for (const touch of [true, false]) {
      await send('Emulation.setDeviceMetricsOverride', { width: 1000, height: 3000, deviceScaleFactor: 2, mobile: touch })
      await send('Emulation.setTouchEmulationEnabled', { enabled: touch, maxTouchPoints: 5 })
      await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: theme }] })
      await send('Page.navigate', { url: `${address}${figure}.html` })
      for (let tries = 0; tries < 100 && await ask('location.href + document.readyState').catch(() => '') !== `${address}${figure}.htmlcomplete`; tries++) await wait(50)
      await ask('window.ready')
      await send('Emulation.setDeviceMetricsOverride', { width: 1000, height: await ask('document.documentElement.scrollHeight'), deviceScaleFactor: 2, mobile: touch }) // the whole page is in sight
      const shots = await ask(`Promise.resolve(window.ready).then(() => shots.filter(shot => !!shot.querySelector('iframe[src*="touch"]') === ${touch}).map(shot => { const { left: x, top: y, width, height } = shot.getBoundingClientRect(); return { name: shot.dataset.name, x, y, width, height } }))`)
      if (!shots.length) continue
      await force()
      if (theme === 'light') {
        const says = await ask('report()')
        for (const line of says) if (shots.some(shot => line.startsWith(`${shot.name}: `))) said.add(line)
      }
      for (const { name, ...clip } of shots) {
        const file = join(out, `${name}${theme === 'dark' ? '-dark' : ''}.png`)
        writeFileSync(file, small(Buffer.from((await send('Page.captureScreenshot', { clip: { ...clip, scale: 1 }, captureBeyondViewport: false })).data, 'base64')))
        const kb = Math.round(statSync(file).size / 1024)
        files.push(`${name}${theme === 'dark' ? '-dark' : ''} ${kb} KB`)
        if (kb > (clip.width > 500 ? 250 : 100)) said.add(`${name}: ${kb} KB is heavy`)
      }
    }
    // The lines for the chapter, with the alternative text and the caption
    if (!ko) writeFileSync(join(lines, `${figure}.md`), await ask(`(() => {
      const quote = text => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;'), at = name => '../figures/' + name
      const source = (media, name) => '  <source media="' + media + '" srcset="' + at(name) + '.png">\\n'
      // Two in a .pair stand side by side where there is room. The space between them is text, because GitHub takes styles away.
      return shots.filter(shot => !shot.dataset.narrowOf).map((shot, nr, all) => {
        const { name, alt } = shot.dataset, small = shots.find(other => other.dataset.narrowOf === name)?.dataset.name
        return '<picture>\\n' + (small ? source('(max-width: 600px) and (prefers-color-scheme: dark)', small + '-dark') + source('(max-width: 600px)', small) : '') + source('(prefers-color-scheme: dark)', name + '-dark') + '  <img src="' + at(name) + '.png" width="' + (shot.matches('.wide') ? 860 : 420) + '" alt="' + quote(alt) + '">\\n</picture>' + (all[nr + 1] ? shot.parentElement.matches('.pair') && shot.parentElement === all[nr + 1].parentElement ? '&ensp;\\n' : '\\n\\n' : '\\n')
      }).join('') + '\\n' + document.querySelector('.caption').textContent.trim() + '\\n'
    })()`))
    made[figure] = print(figure)
    writeFileSync(list, JSON.stringify(made, null, 2) + '\n')
    console.log(`${figure}\n  ${files.join(', ')}${[...said].map(line => `\n  ${line}`).join('')}`)
  }
  if (trouble.length) console.log(`Errors on the pages:\n  ${[...new Set(trouble)].join('\n  ')}`)
  await done(trouble.length ? 1 : 0)
} catch (error) { console.error(error); await done(1) }
