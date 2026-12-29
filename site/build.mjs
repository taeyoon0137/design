// Makes the website from DESIGN.md, guide/, preview/ and dist/, in English and, under /ko, in Korean. It copies no text: change the documents and build again.
//
//   node build.mjs            writes out/
//   node build.mjs --strict   also fails when a link leads nowhere, for a check before publishing
//
// Only what the documents cannot say stands here: the groups on the first page, the examples to try, and the words of the site itself. Their Korean is in ko.json.

import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, posix } from 'node:path'
import { fileURLToPath } from 'node:url'
import { Lexer, Marked } from 'marked'
import { translate } from '../figures/kit/korean.mjs'
import { createHighlighter } from 'shiki'
import { qrcode } from 'qrcode-generator'

// The words of code, colored by what they are, in the groups of Xcode. site.css has the colors. The last scope of a word is the most exact one.
const grammar = await createHighlighter({ themes: ['github-light-default'], langs: ['css', 'html', 'md', 'sh', 'swift'] })
const kinds = [
  [/^(comment|punctuation\.definition\.comment)/, 'note'],
  [/^(string|punctuation\.definition\.string|markup\.inline\.raw)/, 'text'],
  [/^(constant\.numeric|keyword\.other\.unit)/, 'num'],
  [/^(entity\.name\.tag|storage|constant\.language|variable\.language|markup\.heading|keyword\.(?!operator))/, 'word'],
  [/^(entity\.other\.attribute-name\.(class|id|pseudo)|entity\.name\.type|support\.type(?!\.property-name)|support\.class|entity\.other\.inherited)/, 'type'],
  [/^(entity\.other\.attribute-name|support\.type\.property-name|constant\.other\.option)/, 'attr'],
  [/^(entity\.name\.(function|command)|support\.function|variable\.(css|argument\.css))/, 'call'],
]
const kind = scopes => { for (const { scopeName } of scopes.toReversed()) { if (/^(meta\.embedded|meta\.template|punctuation\.definition\.template-expression)/.test(scopeName)) return; const found = kinds.find(([names]) => names.test(scopeName)); if (found) return found[1] } }
// The white edge of four squares lets a camera find the code. The code on paper opens the page at the heading above the example. site.css draws it on the card of the notice.
const qr = text => {
  const code = qrcode(0, 'M')
  code.addData(text)
  code.make()
  const n = code.getModuleCount(), dots = []
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (code.isDark(y, x)) dots.push(`M${x} ${y}h1v1h-1z`)
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 ${n + 8} ${n + 8}"><rect x="-4" y="-4" width="${n + 8}" height="${n + 8}" rx="4" fill="#fff"/><path shape-rendering="crispEdges" d="${dots.join('')}"/></svg>`).replaceAll("'", '%27')}`
}
const onPaper = (html, url) => {
  let above = ''
  return html.replace(/<h[1-6][^>]*? id="([^"]+)"|PAPER_ADDRESS"/g, (all, id) => {
    if (id) { above = '#' + id; return all }
    return `${url.replace('https://', '')}" style="--qr: url('${qr(url + above)}')"`
  })
}
const colored = (text, lang) => grammar.codeToTokensBase(text, { lang, theme: 'github-light-default', includeExplanation: 'scopeName', tokenizeTimeLimit: 0 }).map(line => {
  const words = []
  for (const { content, scopes } of line.flatMap(token => token.explanation ?? [])) {
    const is = content.trim() ? kind(scopes) : words.at(-1)?.is
    if (words.at(-1)?.is === is && words.length) words.at(-1).content += content; else words.push({ is, content })
  }
  return words.map(({ is, content }) => { const html = content.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); return is ? `<i class="is-${is}">${html}</i>` : html }).join('')
}).join('\n')

const here = dirname(fileURLToPath(import.meta.url)), root = join(here, '..'), out = join(here, 'out')
const site = 'https://design.taeyoon.xyz', repo = 'https://github.com/taeyoon0137/design'
const notes = [], note = text => notes.push(text)
const load = (...path) => readFileSync(join(root, ...path), 'utf8')

const stamp = text => createHash('sha256').update(text).digest('hex').slice(0, 10)
const favicon = `<link rel="icon" href="/icon.svg?v=${stamp(load('site/icon.svg'))}" sizes="any" type="image/svg+xml">`

// dist/ is not in the repository, so a fresh checkout makes it first.
if (!['tokens.css', 'controls.css', 'moves.js', 'tokens.json'].every(name => existsSync(join(root, 'dist', name)))) execFileSync('python3', [join(root, 'scripts/build.py')], { stdio: 'inherit' })

const links = [] // [page, address], to check at the end
const pages = new Map() // address: its ids
const out_ = {} // file: its text

mkdirSync(out, { recursive: true })
for (const name of readdirSync(out)) rmSync(join(out, name), { recursive: true })
const said = JSON.parse(readFileSync(join(here, 'ko.json'), 'utf8')), words_ = JSON.parse(load('docs/ko/words.json'))

// Run the same screens that make the printed figures. The site uses its own
// symbols and styles. Keep scripts in files so the pages need no inline script.
const screens = {
  move: ['film-strip', 'deleted-row', 'same-or-different', 'transition-surface', 'press-signs', 'curve-and-spring'],
  start: ['onboarding-doing'],
  arrange: ['layout-top-bar', 'layout-pane-edge', 'layout-no-cut'],
  'case-about': ['case-about-scene', 'text-in-focus'],
  'case-scan': ['case-scan-scene', 'case-scan-scene-computer'],
}
const paths = { xmark: 'm6 6 12 12M18 6 6 18', 'arrow.up': 'M12 20V4m-7 7 7-7 7 7', checkmark: 'm5 12.5 4.5 4.5L19 7', plus: 'M12 5v14M5 12h14', 'chevron.left': 'm14.5 5-7 7 7 7', magnifyingglass: 'M10.5 4a6.5 6.5 0 1 1 0 13a6.5 6.5 0 0 1 0-13M15.3 15.3 20 20', 'forward.end.fill': 'M6 6.2v11.6c0 .9 1 1.4 1.7.9L16 13v5h2V6h-2v5L7.7 5.3C7 4.8 6 5.3 6 6.2z', 'checkmark.circle.fill': 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm-1.2 12.6-3.4-3.4 1.3-1.3 2.1 2.1 4.5-4.7 1.3 1.3z' }
const kit = 'play/kit/'
out_[kit + 'screen.js'] = load('figures/kit/screen.js')
for (const name of ['tokens', 'controls']) {
  const css = load('dist', name + '.css')
  out_[kit + name + '.touch.css'] = css.replaceAll('(hover: hover) and (pointer: fine)', 'not all')
}
const common = JSON.parse(load('figures/kit/ko.json'))
for (const [folder, names] of Object.entries(screens)) {
  const words = { ...common, ...JSON.parse(load('figures', folder, 'ko.json')) }
  for (const name of names) {
    const file = name + '.screen.html', source = load('figures', folder, file)
    for (const language of ['', 'ko/']) {
      const dir = language + 'play/' + folder + '/', js = name + '.screen.js'
      const html = language ? translate(source, file, words, new Set()) : source
      out_[dir + file] = html.replace('src="../kit/screen.js"', 'data-web src="/play/kit/screen.js"')
        .replace(/data-icon="([^"]+)"[^>]*><\/svg>/g, (_, key) => key.endsWith('.fill') ? `aria-hidden="true" viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" stroke="none" d="${paths[key]}"/></svg>` : `aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[key]}"/></svg>`)
        .replace(/<script>([\s\S]*?)<\/script>/, (_, code) => {
          out_[dir + js] = name === 'deleted-row' ? code + '\nwindow.room = room\n' : code
          return `<script src="${js}"></script>`
        })
    }
  }
}

/* ---------- Pictures that are moments of one change ---------- */

// Each way is [its name, which begins with avoid or prefer, what it does, the picture of every moment]. '' stands for a moment without a picture, and prefer/1 for the second frame of a picture that holds three, 50 ms apart.
const sequences = {
  'system-tab-bar': ['avoid', 'prefer'].map(way => [way, '', ['rest', 'press', 'drag', 'hold', 'release', 'end'].map(moment => `${moment}-${way}`)]),
  'film-strip': [['prefer', 'it slides'], ['avoid-jumps', 'it jumps'], ['avoid-empty', 'it goes through nothing']].map(([way, what]) => [way, what, ['start', ...[0, 1, 2].map(n => `${way}/${n}`), 'end']]),
  'deleted-row': [['avoid', '', ['start', 'avoid-50ms', '', '', 'end']], ['prefer', '', ['start', 'prefer-50ms', 'prefer-100ms', 'prefer-200ms', 'end']]],
  'same-or-different': ['avoid', 'prefer'].map(way => [way, '', ['start', `${way}-80ms`, 'end']]),
  'transition-surface': ['avoid', 'prefer'].map(way => [way, '', ['start', `${way}-80ms`, 'end']]),
  'onboarding-from-icon': [['avoid', '', ['press', 'white', 'logo', 'welcome']], ['prefer', '', ['press', 'launch', 'coming', 'choice']]],
  'conversation-field': [['', '', ['empty', 'one', 'five', 'answer']]],
  'search-moments': [['', '', ['before', 'lem', 'lemo', 'nothing']]],
  'desktop-quick-search': [['', '', ['before', 'letters', 'nothing']]],
  'case-about-scene': [['', '', ['start', 'title-leaves', 'text-arrives', 'at-rest', 'way-back']]],
  'case-scan-scene': [['', '', ['launch', 'apart', 'request', 'camera', 'found', 'columns', 'number', 'news', 'connected', 'note']]],
}

// A picture in print has to stop in the middle of a movement. Here the movement plays, so a step leads only to a moment at which the screen really rests. One list for all ways, or one for each.
const rests = {
  'system-tab-bar': [0, 5], 'film-strip': [0, 4], 'deleted-row': [0, 4], 'same-or-different': [0, 2], 'transition-surface': [0, 2], 'case-about-scene': [0, 3], 'case-scan-scene': [0, 2, 3, 6, 8, 9],
  'onboarding-from-icon': { avoid: [0, 1, 2, 3], prefer: [0, 1, 3] },
}
// What is said about a movement as a whole, or by its number about one state. Any other state keeps the words below its picture.
const sceneCaptions = {
  'system-tab-bar': {
    'avoid': "Nothing answers the finger. The gray shape slides across the bar only after the finger has let go.",
    'prefer': "The mark lifts off the bar at the first touch and follows the finger, so people see what they get before they let go.",
  },
  'film-strip': {
    'prefer': "The episode comes in over the list. People can follow where it comes from and where the list goes.",
    'avoid-jumps': "The episode is there at once. Nothing shows how the list became the episode.",
    'avoid-empty': "The list has left before the episode comes, so nothing leads from one to the other.",
  },
  'deleted-row': {
    'avoid': "The row is gone at once and the others stand in new places. To find out what is missing, people have to compare two lists.",
    'prefer': "The row goes out of focus and its place closes while the rows below move up. People see which one leaves and that the others are the same rows.",
  },
  'same-or-different': {
    'avoid': "The mark fades out on one word and in on the other, so for a moment two weeks seem to be chosen.",
    'prefer': "It is still the same mark, so it travels. The week is another week, so its dates are replaced through a blur.",
  },
  'transition-surface': {
    'avoid': "The whole panel fades in over the list and the button. Their words show through each other, and nothing says that the panel came from the button.",
    'prefer': "The button itself grows and only its content is replaced, so people see that the panel is what the button became.",
  },
  'onboarding-from-icon': { 'prefer': {
    2: "**The first choice.** The book gets smaller and moves above the title without ever leaving sight, and people can already choose what they are reading.",
  } },
  'case-about-scene': { '': {
    0: "**The first page.** One line stands alone. On the way back the text goes as a whole, in 0.3 s, and the line comes back into focus at once.",
    1: "**About.** The title goes out of focus, and the text comes in word by word. Everything around it stays.",
  } },
  'case-scan-scene': { '': {
    1: "**The first page.** The symbol comes apart. Four parts become the corners of a frame and the fifth grows into the button. People press **Turn on camera**.",
    3: "**The code becomes the number.** The corners close in on the code, and its columns turn into six digits. The computer shows the same digits, so people keep the phone where it is.",
    4: "**The computer asks.** The number rises and turns into **You are connected**. The person at the computer presses **Yes, connect**.",
  } },
}

/* ---------- One edition ---------- */

// first is the English edition. The Korean one has the same sections and rules in the same order, and takes their addresses from it, so a link leads to the same place in both.
const edition = (ko, first) => {
  const base_ = ko ? '/ko' : '', front = ko ? '/ko' : '/'
  const t = (text, ...parts) => { let words = text; if (ko && !(words = said[text])) { note(`site/ko.json has no Korean for “${text}”`); words = text } return words.replace(/\{(\d)\}/g, (_, n) => parts[n]) }
  const mine = file => ko ? file.replace(/^DESIGN\.md$/, 'DESIGN.ko.md').replace(/^docs\//, 'docs/ko/').replace(/^guide\/(?!figures)/, 'guide/ko/') : file
  const wide_ = text => ko ? text.length + (text.match(/[\uac00-\ud7a3]/g)?.length ?? 0) * .7 : text.length // a Korean letter is almost as wide as two Latin ones

  /* ---------- The chapters ---------- */

  // The order in which people work, as in DESIGN.md. A chapter that is missing here still appears, at the end.
  const groups = [
    ['For your project', ['start-here', 'agents', 'tokens', 'web-files']],
    ['Plan', ['planning', 'devices', 'structure']],
    ['Arrange', ['layout', 'arrangements', 'hierarchy']],
    ['Style', ['typography', 'color', 'shape-and-depth', 'icons']],
    ['Build', ['controls', 'writing', 'motion']],
    ['Whole screens', ['onboarding', 'conversation', 'search', 'desktop']],
    ['Check', ['accessibility', 'aesthetics']],
    ['Cases', []],
  ]

  const escape = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
  const plain = html => html.replace(/<a class="here"[^>]*>.*?<\/a>/g, '').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&ensp;|&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim()
  const slug = text => text.toLowerCase().trim().replace(/[^\p{L}\p{M}\p{N}\p{Pc}\s-]/gu, '').replace(/\s/g, '-') // as GitHub does
  // In Korean, a name in code keeps the ending that follows it on its line.
  const held = html => html.replace(/(<code class="one">[^<]{1,24}<\/code>)([가-힣]+)/g, '<span class="held">$1$2</span>')
  const spoken = html => ko ? held(html) : html.split(/(<[^>]*>)/).map((part, n) => n % 2 ? part : part.replace(/[\u3131-\u318e\uac00-\ud7a3]+(?:[\s,.·~]+[\u3131-\u318e\uac00-\ud7a3]+)*/g, '<span lang="ko">$&</span>')).join('') // a screen reader changes its voice for Korean

  const chapters = [
    { file: 'DESIGN.md', id: 'start-here' },
    { file: 'docs/agents.md', id: 'agents' },
    ...readdirSync(join(root, 'guide')).filter(name => name.endsWith('.md')).map(name => ({ file: `guide/${name}`, id: name.slice(0, -3) })),
    ...readdirSync(join(root, 'guide/cases')).filter(name => name.endsWith('.md')).map(name => ({ file: `guide/cases/${name}`, id: `cases/${name.slice(0, -3)}` })),
  ].map(({ file, id }) => ({ file: mine(file), id }))
  for (const chapter of chapters) {
    chapter.url = `${base_}/${chapter.id}`
    chapter.source = load(chapter.file).replace(/^---\n[\s\S]*?\n---\n/, '').replace(/^<!-- Generated[^>]*-->\n/, '')
    chapter.title = chapter.id === 'start-here' ? t('Start here') : chapter.source.match(/^# (.+)$/m)[1].replace(/^Case: |^사례: | in full$| 자세히 보기$/g, '').replace(/^./, first => first.toUpperCase())
  }
  const tokensPage = { id: 'tokens', url: `${base_}/tokens`, title: t('Tokens') }
  const known = new Map([...chapters, tokensPage].map(page => [page.id, page]))
  const placed = new Set(groups.flatMap(([, ids]) => ids))
  for (const id of placed) if (!known.has(id)) note(`${id} is in a group of the first page, but there is no such chapter`)
  const listed = groups.map(([name, ids]) => [t(name), ids.map(id => known.get(id)).filter(Boolean)])
  listed.at(-1)[1].push(...chapters.filter(chapter => chapter.id.startsWith('cases/')))
  const rest = chapters.filter(chapter => !placed.has(chapter.id) && !chapter.id.startsWith('cases/'))
  if (rest.length) { listed.push([t('More'), rest]); note(`Not in a group yet, so at the end: ${rest.map(chapter => chapter.id).join(', ')}`) }
  const order = listed.flatMap(([, pages]) => pages)
  // The names that GitHub gives to the titles of a file, in their order
  const names_ = source => { const all = new Set(); for (const [, title] of source.replace(/^```.*?^```$/gms, '').matchAll(/^#+ (.+)$/gm)) { const name = slug(title.replace(/\[(.*?)\]\(.*?\)/g, '$1').replace(/[`*]/g, '')); let id = name; for (let n = 1; all.has(id); n++) id = `${name}-${n}`; all.add(id) } return [...all] }
  if (ko) for (const chapter of chapters) { const [mine, theirs] = [chapter, first.known.get(chapter.id)].map(({ source }) => names_(source)); if (mine.length !== theirs.length) note(`${chapter.file} has other sections than the English file`); chapter.english = new Map(mine.map((name, n) => [name, theirs[n]])) }

  /* ---------- Tokens ---------- */

  const tokens = JSON.parse(load('dist/tokens.json')), base = tokens.base
  const about = token => { const text = token.$description ?? ''; if (ko && text && !words_[text]) note(`docs/ko/words.json has no Korean for “${text}”`); return (ko && words_[text] || text).replace(/`/g, '') }
  const size = token => { const { value, unit } = token.$value; return `${value} ${unit}` }
  const tint = token => { const { hex, alpha } = token.$value; return alpha === undefined ? hex : `${hex}${ko ? '' : ' at'} ${+(alpha * 100).toFixed(1)}%` }
  const tokenNames = new Set(['measure', 'font-family'].concat(['space', 'gap', 'inset', 'size', 'radius', 'blur', 'motion', 'scale', 'type'].flatMap(group => Object.keys(base[group]).map(name => `${group}-${name}`)), Object.keys(base.font.weight).map(name => `font-weight-${name}`), ['shadow-floating', 'shadow-grip']))

  /* ---------- Markdown ---------- */

  const symbol = name => `<svg class="symbol" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><use href="#${name}"/></svg>`
  const sprite = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="s-search" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/></symbol>
  <symbol id="s-close" viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></symbol>
  <symbol id="s-more" viewBox="0 0 24 24"><path d="M5.5 12h.01M12 12h.01M18.5 12h.01" stroke-width="2.5"/></symbol>
  <symbol id="s-back" viewBox="0 0 24 24"><path d="m14.8 5-7 7 7 7"/></symbol>
  <symbol id="s-check" viewBox="0 0 24 24"><path d="m5 12.6 4.6 4.6L19 7.3"/></symbol>
  <symbol id="s-out" viewBox="0 0 12 12"><path d="M3.2 8.8 8.8 3.2M4.2 3.2h4.6v4.6"/></symbol>
  <symbol id="s-play" viewBox="0 0 24 24"><path fill="currentColor" stroke="none" d="M7 6.2v11.6c0 1 1.1 1.6 1.9 1.1l9.2-5.8c.8-.5.8-1.7 0-2.2L8.9 5.1C8.1 4.6 7 5.2 7 6.2z"/></symbol>
  <symbol id="s-pause" viewBox="0 0 24 24"><g fill="currentColor" stroke="none"><rect x="6.5" y="5.5" width="4" height="13" rx="1"/><rect x="13.5" y="5.5" width="4" height="13" rx="1"/></g></symbol>
  <symbol id="s-again" viewBox="0 0 24 24"><path stroke-width="2" d="M18.5 12a6.5 6.5 0 1 1-2.2-4.9"/><path fill="currentColor" d="M18.6 4.6v5h-5z"/></symbol>
  <symbol id="s-copy" viewBox="0 0 24 24"><rect x="8.5" y="8.5" width="11.5" height="12" rx="3"/><path d="M15.5 8.5v-2a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h1.5"/></symbol>
  </svg>`
  const copyButton = (text, name) => `<button class="icon scripted" type="button" aria-label="${escape(t('Copy {0}', name))}" data-copy="${escape(text)}"><span class="swap">${symbol('s-copy')}${symbol('s-check')}</span></button>`

  const found = [] // what the search knows: [kind, name, page, address, text]
  const [CHAPTER, SECTION, RULE, TOKEN, TEXT] = [0, 1, 2, 3, 4]

  const png = path => { const data = readFileSync(join(root, path)); return [data.readUInt32BE(16), data.readUInt32BE(20)] }
  const hasPreview = name => existsSync(join(root, 'preview', name))

  const sampleUrl = name => name === 'index.html' ? `${base_}/preview` : `/preview/${name.replace(/\.html$/, '')}`

  // Where a link of a document leads on the site. What the site does not have stays on GitHub.
  const lead = (href, file) => {
    const own = href.match(/^https:\/\/github\.com\/taeyoon0137\/design\/(?:blob|tree)\/main\/([^#]*)(#.*)?$/)
    if (/^[a-z]+:/.test(href) && !own) return href
    const [path, hash = ''] = own ? [own[1], own[2]] : href.startsWith('#') ? [file, href] : [posix.join(posix.dirname(file), href.split('#')[0]), href.includes('#') ? `#${href.split('#')[1]}` : '']
    const page = chapters.find(chapter => chapter.file === path.replace(/\/$/, ''))
    if (page) { const id = decodeURIComponent(hash.slice(1)); return (href.startsWith('#') ? '' : page.url) + (hash && page.english ? `#${page.english.get(id) ?? id}` : hash) }
    if (/^preview\/?$/.test(path)) return `${base_}/preview`
    if (path.startsWith('preview/') && hasPreview(path.slice(8))) return sampleUrl(path.slice(8)) + hash
    if (/^(guide\/(?:ko\/)?figures|skills)\//.test(path) && existsSync(join(root, path))) return `/${path}${hash}`
    return `${repo}/blob/main/${path}${hash}`
  }

  const render = page => {
    const { file, url } = page, ids = new Set(), sections = [], twin = first?.known.get(page.id), headings = [], ruled = {}
    let section = null, rules = 0
    const unique = id => { let name = id; for (let n = 1; ids.has(name); n++) name = `${id}-${n}`; ids.add(name); return name }
    const anchor = (id, name, rule) => `<a class="here scripted" href="#${id}" ${rule ? 'tabindex="-1" aria-hidden="true"' : `aria-label="${escape(t('Copy link to {0}', name))}"`}><span aria-hidden="true">#</span></a>` // a chapter has over a hundred rules, so only the sections take part in Tab
    const say = (kind, name, address, text) => found.push([kind, name, page.id, address, text])
    const at = () => url + (section ? `#${section.id}` : '')

    // A paragraph or an item that begins with a strong sentence is a rule and has an address of its own.
    const rule = (tokens, html) => {
      const text = plain(html), first_ = tokens?.[0]
      if (first_?.type !== 'strong' || !section) { if (text) say(TEXT, section?.name ?? page.title, at(), text); return [html, ''] }
      const name = plain(marked.parseInline(first_.raw)).replace(/[.,:]$/, ''), same = ruled[section.id] ??= [], id = unique(twin?.ruled[section.id]?.[same.length] ?? `${section.id}--${slug(name)}`), whole = ko ? name.length > 8 : name.split(' ').length > 2
      same.push(id)
      rules++
      say(whole ? RULE : TEXT, whole ? name : section.name, `${url}#${id}`, text)
      return [`${html}${anchor(id, name, true)}`, ` id="${id}" class="rule"`]
    }

    // People come to see a change move. Every way of it has a frame of its own with its name, its screen, what moves it and what is said about it, and the frames lie in a row like other pictures. Without scripts the pictures stay in their row.
    const steps = (raw, shots, words) => {
      const [name, ways] = Object.entries(sequences).find(([name]) => raw.includes(`figures/${name}-`)) ?? []
      if (!name) return null
      const files = [...raw.matchAll(/<img src="[^"]*\/([^"\/]+)\.png"/g)].map(([, file]) => file.slice(name.length + 1)), reached = new Set(), html = text => t(text).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      const all = ways.map(([way, what, moments]) => {
        const places = moments.map(moment => {
          if (!moment) return -1
          const n = files.indexOf(moment.split('/')[0])
          if (n < 0) throw new Error(`${page.title}: ${name} has no picture ${moment}. See sequences in build.mjs`)
          reached.add(n)
          return n
        })
        const own = [...new Set(places.filter(n => n >= 0))], states = rests[name]?.[way] ?? (Array.isArray(rests[name]) ? rests[name] : moments.map((_, n) => n)), told = sceneCaptions[name]?.[way], good = way.startsWith('prefer')
        const says = typeof told === 'string' ? [[states.map((_, n) => n).join(' '), html(told)]] : states.map((rest, n) => [n, told?.[n] ? html(told[n]) : words[places[rest]]])
        return `<div class="stage-of" data-sequence="${name}" data-way="${way}" data-frames="${places.map(n => n < 0 ? '-' : own.indexOf(n)).join(' ')}" data-rests="${states.join(' ')}">`
          + (way && `<p class="which scripted ${good ? 'good' : 'bad'}"><svg viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="7"/><path d="${good ? 'M4.4 7.3 6.2 9.2 9.6 4.9' : 'M4.7 4.7 9.3 9.3M9.3 4.7 4.7 9.3'}"/></svg><span><b>${t(good ? 'Prefer' : 'Avoid')}</b>${what && ` ${t(what)}`}</span></p>`)
          + own.map(n => `<figure>${shots[n][1]}<figcaption>${words[n]}</figcaption></figure>`).join('')
          + `<div class="deck scripted" data-design-on="surface"><div class="acts"><button type="button" class="icon" data-play-change data-name="${t('Play')}" data-pause="${t('Pause')}" data-again="${t('Play again')}" aria-label="${t('Play')}" title="${t('Play')}" disabled><span class="swap">${symbol('s-play')}${symbol('s-pause')}</span></button><button type="button" class="icon speed" data-name="${t('Speed')}" aria-label="${t('Speed')} 1.0×" title="${t('Speed')}"><span class="swap"><span>1.0×</span><span>0.5×</span></span></button><span class="calm">${t('Reduced motion is on.')}</span><span class="walk"><button type="button" class="icon" aria-label="${t('Previous step')}" title="${t('Previous step')}" disabled>${symbol('s-back')}</button><span class="place">1/${states.length}</span><button type="button" class="icon" aria-label="${t('Next step')}" title="${t('Next step')}">${symbol('s-back')}</button></span></div></div>`
          + `<div class="says scripted">${says.map(([at, text], n) => `<p data-at="${at}"${n ? '' : ' class="now"'}>${text}</p>`).join('')}</div></div>`
      })
      if (reached.size < files.length) note(`${name} has pictures that no step shows: ${files.filter((_, n) => !reached.has(n)).join(', ')}`)
      return all
    }

    // Paper cannot play an example or answer a press, so its place says where to try it.
    const picture = (raw, after) => {
      const live = [...raw.matchAll(/figures\/([\w-]+)\.png/g)].some(([, name]) => Object.values(screens).flat().some(one => name === one || name.startsWith(one + '-')))
      const html = drawn(raw, after)
      return live || html.includes('class="deck') ? html.replace('<figure ', `<figure data-paper="${t('This example moves. Scan the code to play it on the web.')}&#10;PAPER_ADDRESS" `) : html
    }

    const drawn = (raw, after) => {
      const shots = raw.match(/<picture>[\s\S]*?<\/picture>/g).map(shot => {
        const path = source => posix.join(posix.dirname(file), source), box = source => png(path(source)), width = +shot.match(/width="(\d+)"/)[1]
        const fixed = shot.replace(/srcset="([^"]+)"/g, (_, source) => { const [w, h] = box(source); return `srcset="/${path(source)}" width="${w}" height="${h}"` })
          .replace(/<img src="([^"]+)" width="\d+"/, (_, source) => { const [w, h] = box(source); return `<img src="/${path(source)}" width="${width}" height="${Math.round(h * width / w)}" loading="lazy" decoding="async"` })
        return [width, fixed.replace(/>\s+</g, '><')]
      })
      const wide = shots.some(([width]) => width > 500), words = [].concat(after), own = words.length > 1, stepped = own && steps(raw, shots, words)
      const slides = shots.map(([, shot], n) => own ? `<figure>${shot}<figcaption>${words[n]}</figcaption></figure>` : shot).join('')
      if (shots.length === 1) return `<figure class="shots${wide ? ' wide' : ''}">${slides}${words[0] ? `<figcaption>${words[0]}</figcaption>` : ''}</figure>`
      if (stepped?.length === 1) return `<figure class="shots row steps many${wide ? ' wide' : ''}">${stepped[0].replace(' class="stage-of"', ` tabindex="0" role="group" aria-label="${t('Pictures')}: ${shots.length}"`)}</figure>`
      return `<figure class="shots row${wide ? ' wide' : ''}${stepped ? ' plays' : ''}${(stepped ? stepped.length : shots.length) > 2 ? ' many' : ''}"><div tabindex="0" role="group" aria-label="${t('Pictures')}: ${stepped ? stepped.length : shots.length}">${stepped ? stepped.map(one => `<section class="shots steps">${one.replace(' class="stage-of"', '')}</section>`).join('') : slides}</div><p class="turn"><button type="button" class="icon" aria-label="${t('Previous picture')}" disabled>${symbol('s-back')}</button><span></span><button type="button" class="icon" aria-label="${t('Next picture')}">${symbol('s-back')}</button></p>${own || !words[0] ? '' : `<figcaption>${words[0]}</figcaption>`}</figure>`
    }

    const marked = new Marked({ gfm: true })
    marked.use({ renderer: {
      heading({ tokens, depth }) {
        const html = this.parser.parseInline(tokens), name = plain(html), id = unique(twin?.headings[headings.length] ?? slug(name))
        headings.push(id)
        if (depth === 1) return ''
        section = { id, name, depth }
        sections.push(section)
        say(SECTION, name, `${url}#${id}`, '')
        return `<h${depth} id="${id}" aria-labelledby="${id}--name"><span id="${id}--name">${html}</span>${anchor(id, name)}</h${depth}>` // its name is the title without the link
      },
      paragraph({ tokens }) { const [html, mark] = rule(tokens, this.parser.parseInline(tokens)); return `<p${mark}>${html}</p>` },
      listitem(item) {
        const [first, ...others] = item.tokens
        if (first?.type !== 'text' || !first.tokens) return `<li>${this.parser.parse(item.tokens)}</li>`
        const [html, mark] = rule(first.tokens, this.parser.parseInline(first.tokens))
        return `<li${mark}>${html}${others.map(token => token.type === 'text' ? `<p>${this.parser.parseInline(token.tokens)}</p>` : this.parser.parse([token])).join('')}</li>`
      },
      link({ href, tokens }) { const to = lead(href, file); links.push([url, to]); return `<a href="${escape(to)}">${this.parser.parseInline(tokens)}</a>` },
      codespan({ text }) {
        const code = `<code${/\s/.test(text) ? '' : ' class="one"'}>${/\s/.test(text) || text.length < 16 ? escape(text) : text.split(/(?<=\w)(?=[.])|(?<=[(])/).map(escape).join('<wbr>')}</code>`, sample = text.match(/^(?:preview\/)?([a-z]+\.html)$/)
        return sample && hasPreview(sample[1]) ? `<a href="${sampleUrl(sample[1])}">${code}</a>` : code
      },
      code({ text, lang }) {
        const html = lang === 'text' ? escape(text) : colored(text, lang)
        if (lang === 'text') say(TEXT, section?.name ?? page.title, at(), text.replace(/\s+/g, ' '))
        const lines = lang === 'text' ? html.split('\n').map(line => { const name = line.match(/^[^\s:]+:\s+/); return name ? `<span style="--name:${name[0].length}ch">${line}\n</span>` : `<span>${line}\n</span>` }).join('') : html // a long line goes on below its text, not below its name
        const name = { css: 'CSS', html: 'HTML', md: 'Markdown', sh: 'Shell', swift: 'Swift', text: t('Text') }[lang]
        if (!name) throw new Error(`${page.title}: name the language of the code in build.mjs, not ${lang || 'none'}`)
        return `<div class="code${lang === 'text' ? ' words' : ''}"><div class="lang"><span>${name}</span><button class="icon scripted" type="button" aria-label="${t('Copy')}" data-copy><span class="swap">${symbol('s-copy')}${symbol('s-check')}</span></button></div><pre tabindex="0"><code>${lines}</code></pre></div>`
      },
      table({ header, rows }) {
        const cell = tokens => {
          const html = this.parser.parseInline(tokens).replace(/\((?=<code)/g, '<wbr>('), text = plain(html)
          if (/^(#[0-9a-f]{6}|rgb\([^)]*\))$/.test(text)) return `<span class="hue"><i style="--hue:${text}"></i>${html}</span>`
          const part = text.match(/^(#[0-9a-f]{6}) ([\d.]+)%$/)
          return part ? `<span class="hue"><i style="--hue:${part[1]}${Math.round(part[2] * 2.55).toString(16).padStart(2, '0')}"></i>${html.replace('</code>', '</code></span>')}` : html
        }
        const heads = header.map(({ tokens }) => cell(tokens)), body = rows.map(row => row.map(({ tokens }) => cell(tokens)))
        const words = row => row.map(plain), longest = Math.max(...[heads, ...body].flatMap(row => words(row).map(wide_)))
        for (const row of body) say(TEXT, section?.name ?? page.title, at(), words(row).filter(Boolean).join(' – '))
        const first = html => { const name = plain(html); return html === `<code class="one">${name}</code>` && tokenNames.has(name) ? `<a href="${base_}/tokens#${name}">${html}</a>` : html }
        const short = heads.length > 2 && longest <= 24
        const prose = heads.map((_, n) => body.some(row => wide_(plain(row[n])) > 40))
        // Every column gets the room its words need. If that is more than there is, the short ones keep theirs and the long ones share the rest by the length of their texts.
        const all = [heads, ...body].map(words), needs = heads.map((_, n) => 20 + 7 * Math.max(...all.map(row => wide_(row[n]))))
        const fits = needs.reduce((a, b) => a + b) <= 800 // nearly or wholly: the browser, which knows the real widths, does it better
        let left = 688, long = heads.map((_, n) => n)
        for (let short_; (short_ = long.filter(n => needs[n] <= left / long.length)).length && short_.length < long.length;) { for (const n of short_) left -= needs[n]; long = long.filter(n => !short_.includes(n)) }
        const weight = n => Math.sqrt(all.slice(1).reduce((sum, row) => sum + wide_(row[n]), 0)), sum = long.reduce((sum, n) => sum + weight(n), 0)
        // A long column has room for its longest word before the rest is shared.
        const floor = n => Math.min(.85 * left / long.length, 20 + 8.6 * Math.max(...all.map(row => Math.max(...row[n].split(/\s+/).map(wide_))))), rest = left - long.reduce((sum, n) => sum + floor(n), 0)
        const shares = needs.map((need, n) => long.includes(n) ? floor(n) + rest * weight(n) / sum : need), total = shares.reduce((a, b) => a + b)
        const field = (html, n) => n ? `<td${prose[n] ? ' class="prose"' : ''}>${html}</td>` : `<th scope="row">${first(html)}</th>`
        const table = `<table class="${short ? 'compare steps' : 'words'}" role="table"><thead role="rowgroup"><tr role="row">${heads.map((html, n) => `<th scope="col" role="columnheader"${short || fits ? '' : ` style="--share:${(100 * shares[n] / total).toFixed(1)}%"`}>${html}</th>`).join('')}</tr></thead><tbody role="rowgroup">${
          body.map(row => `<tr role="row">${row.map(field).join('')}</tr>`).join('')}</tbody></table>`
        return short ? `<div class="scroll" tabindex="0" role="group" aria-label="${escape(plain(heads.join(', ')))}">${table}</div>` : `<div class="cells c${Math.min(heads.length, 5)}" role="group" aria-label="${escape(plain(heads.join(', ')))}">${table}</div>`
      },
    } })

    // The strong sentences need the renderer above, so the document is taken block by block.
    const lexed = new Lexer(marked.defaults).lex(page.source), parts = []
    let lead_ = '', open = null
    const parse = token => marked.parser(Object.assign([token], { links: lexed.links }))
    const close = () => { if (section && open) for (const make of demos[`${page.id}#${open}`] ?? []) { parts.push(make()); used.add(`${page.id}#${open}`) } open = null }
    let row = false
    for (let n = 0; n < lexed.length; n++) {
      const token = lexed[n]
      if (token.type === 'html' && / row -->/.test(token.raw)) row = token.raw.startsWith('<!-- a')
      if (token.type === 'space' || token.type === 'html' && token.raw.trim().startsWith('<!--')) continue
      if (token.type === 'heading') { close(); const html = parse(token); if (html) { parts.push(html); open = section.id } continue }
      if (token.type === 'paragraph' && !lead_ && !section) { lead_ = marked.parser(Object.assign([token], { links: lexed.links })); continue }
      if (token.type === 'html' && token.raw.includes('<picture>')) {
        const solid = m => lexed.findIndex((next, k) => k > m && next.type !== 'space'), drawn = m => lexed[m]?.raw.startsWith('<picture>'), told = []
        const speak = m => { const text = marked.Parser.parseInline(lexed[m].tokens, marked.defaults); say(TEXT, section?.name ?? page.title, at(), plain(text)); return text }
        let raw = token.raw
        while (drawn(solid(n))) { n = solid(n); raw += lexed[n].raw }
        if (lexed[solid(n)]?.type === 'paragraph') { n = solid(n); told.push(speak(n)) }
        // Between two marks each picture has words of its own.
        if (row) while (drawn(solid(n))) { n = solid(n); raw += lexed[n].raw; n = solid(n); told.push(speak(n)) }
        const words = told
        parts.push(picture(raw, words))
        continue
      }
      parts.push(parse(token))
    }
    close()
    found.unshift([CHAPTER, page.title, page.id, url, ''])
    pages.set(url, ids)
    if (twin && twin.rules !== rules) note(`${file} has ${rules} rules and the English file ${twin.rules}`)
    Object.assign(page, { sections, headings, ruled, lead: lead_, body: spoken(parts.join('\n')), rules, figure: name => { // one pair with its words, for the first page
      const part = parts.find(part => part.startsWith('<figure') && part.includes(name))
      return part && [part, parts.slice(0, parts.indexOf(part)).reverse().find(part => part.startsWith('<h2'))?.match(/id="([^"]+)"/)[1]]
    } })
  }

  /* ---------- What people can try ---------- */

  const used = new Set()
  const stage = (html, label = t('Try it')) => `<div class="stage scripted" data-paper="${t('This example answers when you use it. Scan the code to try it on the web.')}&#10;PAPER_ADDRESS" role="group" aria-label="${label}"><p>${label}</p><div>${html}</div></div>`
  const player = (name, what, now) => `<div class="row player" id="${now ? `motion-${name}` : `play-${name}`}"><span>${now ? 'motion-' : ''}${name}<small>${escape(what)}</small></span>${now ? copyButton(`--design-motion-${name}`, `motion-${name}`) : ''}<button class="small scripted" type="button" data-play aria-label="${t('Play {0}', name)}">${t('Play')}</button><i class="way" aria-hidden="true"><i style="--play:var(--design-motion-${name})"${name === 'fade' ? ' class="fades"' : ''}></i></i></div>`
  const motionUse = name => about(base.motion[name]) || load(mine('DESIGN.md')).match(new RegExp(`^\\| \`motion-${name}\` \\|[^|]*\\| (.*?) \\|$`, 'm'))?.[1] || ''
  const calm = '<p class="remark calm" role="note">' + t('Reduced motion is on.') + '</p>'
  const demos = {
    'motion#answer-the-press': [() => stage(`<div class="press"><button class="icon" type="button" aria-label="${t('Copy, an example')}">${symbol('s-copy')}</button><button type="button">${t('Remind me')}</button><button class="main" type="button">${t('Order a cake')}</button></div>${calm}`, t('Press and hold'))],
    'motion#specifications': [() => stage(`<div class="list">${Object.keys(base.motion).map(name => player(name, motionUse(name))).join('')}</div>${calm}`, t('Play each one'))],
    'motion#let-a-text-come-into-focus': [() => stage(`<div class="focus"><div class="layers"><section class="line"><p>${t('One line a day')}</p></section><section class="told" inert><p><b>${t('Write one line about today.')}</b> ${t('It takes a minute, and there is only room for what mattered.')}</p><p><b>${t('Read last year beside it.')}</b> ${t('The line you wrote on the same day comes back each morning.')}</p><p><b>${t('Keep it to yourself.')}</b> ${t('Nothing leaves the phone unless you send it.')}</p></section></div><button type="button" aria-expanded="false" data-focus><span class="swap"><span>${t('About')}</span><span>${t('Close')}</span></span></button></div>${calm}`)],
    'controls#choosing': [() => stage(`<div class="pick"><div class="segmented" role="radiogroup" aria-label="${t('View')}">${['Day', 'Week', 'Month'].map((name, n) => `<label><input type="radio" name="view"${n ? '' : ' checked'}>${t(name)}</label>`).join('')}</div><div class="choices" role="group" aria-label="${t('Size')}">${['Mini', 'Small', 'Large'].map((name, n) => `<button type="button" aria-pressed="${n === 1}">${t(name)}</button>`).join('')}</div></div>`)],
    ...ko ? {} : { 'start-here#samples': [() => '<p class="remark">The words in the samples are Korean.</p>'] },
    'start-here#tokens': [() => `<div class="panel"><a href="${base_}/tokens"><span>${t('Tokens')}<small>${t('Each one with its look, its use and its value')}</small></span></a></div>`],
  }

  /* ---------- The tokens page ---------- */

  const tokenBody = () => {
    const { cursor, reading } = tokens, ids = new Set(), sections = []
    const both = (pick, sets = ['', '-neutral']) => sets.map(set => `<span class="set${set || '-blue'}">${pick(set)}</span>`).join('')
    const row = ({ name, use, value, look = '', copy = `--design-${name}` }) => {
      ids.add(name)
      found.push([TOKEN, name, 'tokens', `${base_}/tokens#${name}`, plain(use)])
      return `<div class="row token" id="${name}">${look ? `<span class="look" aria-hidden="true">${look}</span>` : ''}<span>${name}<small>${escape(use)}</small><small class="value">${value}</small></span>${copyButton(copy, copy)}</div>`
    }
    const section = (title, html) => { const id = slug(title), name = t(title); ids.add(id); sections.push({ id, name, depth: 2 }); found.push([SECTION, name, 'tokens', `${base_}/tokens#${id}`, '']); return `<h2 id="${id}">${name}</h2>${html}` }
    const list = rows => `<div class="list">${rows.join('')}</div>`
    const other = (group, name) => [cursor[group]?.[name] && t('{0} with a mouse', size(cursor[group][name])), reading[group]?.[name] && t('{0} for reading', size(reading[group][name]))].filter(Boolean).map(text => `, ${text}`).join('')
    const measured = (group, look, names = Object.keys(base[group])) => names.map(name => row({ name: `${group}-${name}`, use: about(base[group][name]), value: size(base[group][name]) + other(group, name), look: look(`${base[group][name].$value.value}px`) }))
    const bar = length => `<i class="bar-of" style="width:${length}"></i>`

    const colors = Object.keys(tokens.light).filter(name => tokens.light[name].$type === 'color')
    const color = (key, component = false) => {
      const name = component ? `component-${key}` : key
      const get = theme => component ? tokens[theme].component?.[key] : tokens[theme][key]
      return row({
        name, use: component ? get('light').$description : about(get('light')),
        value: both(set => {
          const light = get('light' + set), dark = get('dark' + set)
          const high = get('light' + set + '-more'), night = get('dark' + set + '-more')
          return t('{0} in light, {1} in dark', tint(light), tint(dark)) + (high || night ? t('. With more contrast {0} and {1}', tint(high ?? light), tint(night ?? dark)) : '')
        }),
        look: ['light', 'dark'].map(theme => `<i class="cell" data-design-theme="${theme}" style="--hue:var(--design-${name})"></i>`).join(''),
      })
    }
    const steps = Object.keys(tokens.light.gray).sort()
    const ramp = steps.map(step => `<i data-level="${step}" style="--hue:var(--design-gray-${step})"></i>`).join('')
    const grays = `<div class="grays"><i class="ramp">${ramp}</i><input class="scripted" type="range" min="1" max="${steps.length}" value="${steps.indexOf('050') + 1}" aria-label="${t('Step of the gray palette')}"></div>
  <div class="list scripted"><div class="row token" id="gray-step"><span class="look" aria-hidden="true"><i class="cell"></i></span><span><output>gray-050</output><small></small></span>${copyButton('--design-gray-050', t('the name of this step'))}</div></div>
  <p class="remark">${t('Take a role first.')} <a href="${base_}/color#the-steps">${t('All steps with their values')}</a></p>`
    for (const to of ['/color#the-steps', '/start-here#on-each-platform', '/color#two-palettes-of-gray']) links.push([`${base_}/tokens`, base_ + to])
    for (const step of steps) { found.push([TOKEN, `gray-${step}`, 'tokens', `${base_}/tokens#gray`, '']) }

    const type = name => {
      const { fontSize, fontWeight, lineHeight } = base.type[name].$value, small = cursor.type[name]?.$value.fontSize
      return row({ name: `type-${name}`, use: about(base.type[name]), value: `${fontSize.value} px${small ? `, ${t('{0} with a mouse', `${small.value} px`)}` : ''}. ${t('Weight {0}, line height {1}', fontWeight, lineHeight)}`, look: `<b style="font:var(--design-type-${name})">Aa</b>` })
    }
    const shadow = name => row({ name: `shadow-${name}`, use: about(tokens.light.shadow[name]), value: both(set => ['light', 'dark'].map(theme => { const { color, offsetY, blur } = tokens[theme + set].shadow[name].$value; return t(`{0} down, blur {1}, {2} in ${theme}`, size({ $value: offsetY }), size({ $value: blur }), tint({ $value: color })) }).join('. ')), look: `<i class="lifted ${name}" style="box-shadow:var(--design-shadow-${name})"></i>` })
    const html = [
      section('Color', list(colors.map(name => color(name)))),
      section('Component colors', list(Object.keys(tokens.light.component).map(name => color(name, true)))),
      section('Gray', grays),
      section('Typography', list([...Object.keys(base.type).map(type),
        row({ name: 'font-family', use: about(base.font.family), value: escape(base.font.family.$value.join(', ')), look: '<b style="font-weight:inherit">Aa</b>' }),
        ...Object.keys(base.font.weight).map(name => row({ name: `font-weight-${name}`, use: about(base.font.weight[name]) || t('Everything else'), value: String(base.font.weight[name].$value), look: `<b style="font-weight:var(--design-font-weight-${name})">Aa</b>` })),
        row({ name: 'measure', use: about(base.measure), value: `${base.measure.$value} em`, look: '<i class="lines"><i></i><i></i><i></i></i>' })])),
      section('Space', list([...measured('space', bar).map(html => html.replace('<small></small>', '')), ...measured('gap', bar), ...measured('inset', bar)])),
      section('Size', list(measured('size', bar))),
      section('Corners', list(measured('radius', length => `<i class="corner" style="border-start-start-radius:${length}"></i>`))),
      section('Shadow and blur', list([...['floating', 'grip'].map(shadow), ...measured('blur', length => `<b class="soft" style="filter:blur(${length})">Aa</b>`)])),
      section('Motion', `<div class="list">${Object.keys(base.motion).map(name => { ids.add(`motion-${name}`); found.push([TOKEN, `motion-${name}`, 'tokens', `${base_}/tokens#motion-${name}`, motionUse(name)]); const { response, damping, $value } = base.motion[name]; return player(name, `${motionUse(name)}. ${response ? t('Response {0} s, damping {1}', response.$value.value / 1000, damping.$value) : t('{0} s', $value.duration.value / 1000) + `, ${name === 'leave' ? 'ease-in' : 'ease-out'}`}`, true) }).join('')}${
        Object.keys(base.scale).map(name => row({ name: `scale-${name}`, use: about(base.scale[name]), value: `${Math.round(base.scale[name].$value * 100)}%` })).join('')}</div>${calm}`),
    ].join('\n')
    pages.set(tokensPage.url, ids)
    found.unshift([CHAPTER, tokensPage.title, 'tokens', tokensPage.url, ''])
    Object.assign(tokensPage, { sections, description: t('Every color, gray, text, distance, corner, shadow and movement of the guide, with its look, its use and its value.'), lead: `<p>${t('Choose by what a thing does, never by the value. The copied name is for the web.')} <a href="${base_}/start-here#on-each-platform">${t('Other platforms')}</a></p>`, head: `<fieldset class="segmented scripted" id="grays"><legend class="unseen">${t('Palette of gray on this page')}</legend><label><input type="radio" name="gray" value="blue" checked>${t('Faintly blue')}</label><label><input type="radio" name="gray" value="neutral">${t('Neutral')}</label></fieldset>`, body: html })
  }

  /* ---------- The pages ---------- */

  const files = { '/dist/tokens.css': load('dist/tokens.css'), '/dist/controls.css': load('dist/controls.css'), '/dist/moves.js': load('dist/moves.js'), '/site.css': readFileSync(join(here, 'site.css'), 'utf8'), '/scenes.css': readFileSync(join(here, 'scenes.css'), 'utf8'), '/scenes.js': readFileSync(join(here, 'scenes.js'), 'utf8'), '/site.js': readFileSync(join(here, 'site.js'), 'utf8') }
  const asset = path => `${path}?v=${stamp(files[path])}`

  const field = `<div class="find scripted" role="search"><label class="search">${symbol('s-search')}<input type="search" aria-label="${t('Search the guide')}" placeholder="${t('Search')}" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search"></label><p class="unseen" role="status"></p></div>`
  const results = '<div class="results" hidden></div>'
  const names = (page, minor) => listed.map(([name, pages]) => {
    const rows = pages.map(entry => `<a href="${entry.url}"${entry === page ? ' aria-current="true"' : ''}><span>${escape(entry.title)}</span></a>${entry === page ? '<div class="list outline">' + page.sections.filter(({ depth }) => depth === 2).map(({ id, name }) => `<a class="part" href="#${id}"><span>${escape(name)}</span></a>`).join('') + '</div>' : ''}`).join('')
    return minor ? `<section><h2>${name}</h2><div class="list">${rows}</div></section>` : `<div class="set-of" role="group" aria-label="${name}"><p aria-hidden="true">${name}</p><div class="list">${rows}</div></div>`
  }).join('')

  const other = url => ko ? url.replace(/^\/ko/, '') || '/' : `/ko${url === '/' ? '' : url}` // the same page in the other language
  const change = url => `<a href="${other(url)}" hreflang="${ko ? 'en' : 'ko'}" lang="${ko ? 'en' : 'ko'}" data-language>${ko ? 'English' : '한국어'}</a>`
  const shell = ({ title, description, url, body, raw, type = 'website', index = true, wait }) => spoken(`<!doctype html>
  <html lang="${ko ? 'ko' : 'en'}">
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${escape(title)}</title>
  <meta name="description" content="${escape(description)}">
  <meta name="color-scheme" content="light dark">
  <meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#000000" media="(prefers-color-scheme: dark)">
  ${index ? `<link rel="canonical" href="${site}${url}">
  <link rel="alternate" hreflang="en" href="${site}${ko ? other(url) : url}">
  <link rel="alternate" hreflang="ko" href="${site}${ko ? url : other(url)}">
  <link rel="alternate" hreflang="x-default" href="${site}${ko ? other(url) : url}">
  <meta property="og:locale" content="${ko ? 'ko_KR' : 'en_US'}">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(description)}">
  <meta property="og:type" content="${type}">
  <meta property="og:url" content="${site}${url}">
  <meta property="og:site_name" content="Design">
  <meta property="og:image" content="${site}/${ko ? 'og.ko.png' : 'og.png'}?v=${stamp(readFileSync(join(here, ko ? 'og.ko.png' : 'og.png')))}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="taeyoon0137/design. ${t('Clean, restrained personal design guidelines tailored to each platform')}">
  <meta name="twitter:card" content="summary_large_image">` : '<meta name="robots" content="noindex">'}
  <link rel="icon" href="/favicon.ico" sizes="32x32" media="(prefers-color-scheme: light)">
  ${favicon}
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  ${raw ? `<link rel="alternate" type="text/markdown" href="${raw}" title="Markdown">\n` : ''}<style>@media (prefers-reduced-motion: no-preference) { @view-transition { navigation: auto } }</style>
  <link rel="stylesheet" href="${asset('/dist/tokens.css')}">
  <link rel="stylesheet" href="${asset('/dist/controls.css')}">
  <link rel="stylesheet" href="${asset('/site.css')}">
  <link rel="stylesheet" href="${asset('/scenes.css')}">${wait ? `
  <link rel="expect" href="#${wait}" blocking="render">` : ''}
  <script src="${asset('/dist/moves.js')}"></script><script src="${asset('/scenes.js')}"></script>
  <body data-index="${base_}/search.json?v=INDEX" data-text="${base_}/search-text.json?v=TEXT">
  ${body}
  </html>
  `)
  const scripts = `<script src="${asset('/site.js')}"></script>`
  const skip = '<a class="skip" href="#reading">' + t('Skip to the text') + '</a>'
  const sheet = (id, title, inside) => `<dialog class="sheet" id="${id}" closedby="any" aria-labelledby="${id}-title"><div class="top"><h2 id="${id}-title" tabindex="-1" autofocus>${title}</h2><button class="icon" type="button" aria-label="${t('Close')}" commandfor="${id}" command="close">${symbol('s-close')}</button></div>${inside}</dialog>`

  // The year stands in LICENSE only.
  const github = kind => `<a${kind} href="${repo}">GitHub<svg class="symbol out" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><use href="#s-out"/></svg></a>`
  const rights = url => `<div class="rights"><p>Copyrights ${load('LICENSE').match(/Copyright \(c\) (\d+)/)[1]} Taeyoon Lee. <a href="${repo}/blob/main/LICENSE">MIT License</a>.</p><span>${change(url)}${github('')}</span></div>`
  const foot = url => `<footer class="foot">${rights(url)}</footer>`

  const book = (page, article, sections) => `<main class="split book">
  <nav class="chapters" aria-label="${t('Chapters')}"><div class="head">${field}</div>${results}<div class="names">${names(page)}</div></nav>
  ${article}
  </main>
  ${sheet('sections', t('Sections'), `<nav class="list" aria-label="${t('Sections')}">${sections}</nav>`)}
  ${sheet('finder', t('Search'), `${field}${results}<div class="names"></div>`)}`

  const chapterPage = page => {
    const next = order[order.indexOf(page) + 1], parts = page.sections.filter(({ depth }) => depth === 2)
    const sections = parts.map(({ id, name }) => `<a href="#${id}"><span>${escape(name)}</span></a>`).join('')
    const navTitle = ko ? first.known.get(page.id).title : page.title
    const article = onPaper(`<article class="read" id="reading" tabindex="-1">
  <div class="top"><a class="icon" href="${front}" aria-label="${t('Back')}">${symbol('s-back')}</a><b><button type="button" commandfor="sections" command="show-modal" lang="en" aria-label="${escape(navTitle)}, sections"><span>${escape(navTitle)}</span><span class="more"></span></button></b><button class="icon scripted" type="button" aria-label="${t('Search the guide')}" data-search>${symbol('s-search')}</button></div>
  <header id="beginning"><h1><span class="titled">${escape(page.title)}</span></h1>${page.lead}${page.head ?? ''}${parts.length ? `<div class="panel jump"><button type="button" commandfor="sections" command="show-modal"><span>${t('Sections')}</span></button></div>` : ''}</header>
  ${page.body}
  <footer>${next ? `<nav class="panel" aria-label="${t('Next chapter')}"><a href="${next.url}" rel="next"><span><small>${t('Next chapter')}</small> <span class="titled">${escape(next.title)}</span></span></a></nav>` : ''}${page.file ? `<p><a href="/${page.file}">${t('This page as Markdown')}</a></p>` : `<p><a href="/dist/tokens.json">${t('All tokens as JSON')}</a></p>`}</footer>
  </article>`, site + page.url)
    const title = `Design – ${page.title}`, raw = page.file && `/${page.file}`
    // A chapter link can keep the site bar, search and the chapter list in place.
    out_[`${page.url.slice(1)}.json`] = JSON.stringify({ title, description: page.description, raw, other: other(page.url), article: spoken(article), sections: spoken(sections) })
    return shell({
      title, description: page.description, url: page.url, raw, type: 'article', wait: 'beginning', // the names, their script and the title are there before the first picture, so they can travel to their places
      body: `${skip}${sprite}
  ${bar}
  ${scripts}
  ${book(page, article, sections)}${foot(page.url)}`,
    })
  }

  /* ---------- Write everything ---------- */

  for (const chapter of chapters) render(chapter)
  const design = chapters[0], sentence = html => plain(html).match(/^.+?[.](?=\s|$)/)?.[0] ?? plain(html)
  const summary = sentence(design.lead)
  for (const chapter of chapters) chapter.description = chapter === design ? summary : plain(chapter.lead)
  tokenBody()
  tokensPage.body = spoken(tokensPage.body)

  // About is written in docs/design.md, as <!-- about: … --> with one paragraph after another. Until it is there, sentences of DESIGN.md that make sense alone take its place.
  const written = load(ko ? 'docs/ko/design.md' : 'docs/design.md').match(/<!-- about:([\s\S]*?)-->/)?.[1].trim().split(/\n{2,}/), paragraphs = design.source.split(/\n{2,}/)
  const from = start => paragraphs.find(text => text.startsWith(start)) ?? (note(`About misses the paragraph that begins with “${start}”`), '')
  const sentences = (text, count) => plain(new Marked().parseInline(text)).match(/.+?[.](?=\s|$)/g)?.slice(0, count).join('') ?? ''
  const told = (written ?? [`${summary} ${sentences(from('Its screens '))}`, sentences(from('A **choice**'), 2), sentences(from('**Where a rule comes from.**'), 2)]).filter(Boolean)
    .map(text => { const words = plain(new Marked().parseInline(text)), lead = sentence(words); return `<p><b>${escape(lead)}</b>${escape(words.slice(lead.length))}</p>` }).join('')
  if (!written) note(`${ko ? 'docs/ko' : 'docs'}/design.md has no <!-- about: … --> yet`)

  // The files as they are now, at the top of the chapter about them. What each is for stands in DESIGN.md. A release can be older, so it says so.
  const version = load('VERSION').trim(), changes = existsSync(join(root, '.changeset')) ? readdirSync(join(root, '.changeset')).filter(name => name.endsWith('.md') && name !== 'README.md') : []
  const handed = ['tokens.css', 'controls.css', 'moves.js', 'tokens.json', 'check.mjs', 'film.mjs', 'guide.zip'].filter(name => existsSync(join(root, 'dist', name)))
  {
    const page = known.get('web-files'), uses = Object.fromEntries([...design.source.matchAll(/`([\w.]+)` ?\(((?:\[[^\]]*\]\([^)]*\)|[^()])+)\)/g)].map(([, name, use]) => [name, plain(new Marked().parseInline(use)).replace(/^./, first => first.toUpperCase())]))
    Object.assign(uses, { 'tokens.json': t('All tokens, for any platform'), 'guide.zip': t('DESIGN.md and every chapter with its pictures, in both languages') })
    const weight = name => { const size = statSync(join(root, 'dist', name)).size; return size > 1e6 ? `${Math.round(size / 1e6)} MB` : `${Math.ceil(size / 1e3)} KB` }
    if (page) {
      if (pages.get(page.url).has('download')) note('web-files has a section Download of its own')
      pages.get(page.url).add('download')
      page.sections.unshift({ id: 'download', name: t('Download'), depth: 2 })
      found.push([SECTION, t('Download'), page.id, `${page.url}#download`, ''])
      page.body = `<h2 id="download">${t('Download')}</h2><div class="list">${handed.map(name => `<a href="/dist/${name}" download><span>${name}${uses[name] ? `<small>${escape(uses[name])}</small>` : ''}</span><span>${weight(name)}</span></a>`).join('')}</div>${changes.length ? `<p class="remark">${t('Newer than {0} on GitHub.', `<a href="${repo}/releases">${t('version {0}', version)}</a>`)}</p>` : ''}${page.body}`
    }
  }
  const ways = kind => `<a data-guides href="${base_}/start-here">Guides</a><a${kind} href="${base_}/preview">Samples</a><a${kind} href="${base_}/agents">Agents</a>${github(kind)}`
  const bar = `<header class="site" lang="en"><a class="name" href="${front}"><span><span class="owner">taeyoon0137<i>/</i></span>design</span></a><nav aria-label="Site"><a class="scripted" data-about href="#about" aria-expanded="false" aria-controls="told" aria-label="About"><span class="swap"><span>About</span><span>Close</span></span></a>${ways(' class="wide"')}<button class="icon others" type="button" aria-label="More" popovertarget="others">${symbol('s-more')}</button></nav><div popover id="others">${ways('')}</div></header>
  <section class="told" id="told" aria-label="${t('About')}" tabindex="-1" inert>${told}</section>`
  const chooser = `<div class="results" hidden></div><div class="names minor" id="names">${names(null, true)}</div>`

  const folder = ko ? 'ko/' : ''
  const home = `<main class="home" id="reading" tabindex="-1">
  <div class="layers">
  <div class="layer">
  <header><h1>${t('Clean, restrained personal design guidelines tailored to each platform')}</h1>${field}</header>
  ${chooser}
  </div>
  </div>
  </main>`
  const landing = { title: t('Design – Guide for personal and open-source projects'), description: summary, url: front, raw: `/${design.file}` }
  out_[`${folder}home.json`] = JSON.stringify({ ...landing, other: other(front), home: spoken(home) })
  out_[`${folder}book.json`] = JSON.stringify({ book: spoken(book(null, '', '')) })

  const pagesOut = {
    'index.html': shell({
      ...landing, wait: 'names',
      body: `${skip}${sprite}
  ${bar}
  ${scripts}
  ${home}${foot(front)}` }),
    '404.html': shell({
      title: t('Design – Page not found'), description: t('Check the address, or find the page here.'), url: `${base_}/404`, index: false,
      body: `${skip}${sprite}
  ${bar}
  ${scripts}
  <main class="home" id="reading" tabindex="-1"><header><div class="detail"><h1>${t('Page not found')}</h1><p>${t('Check the address, or find the page here.')}</p></div></header>${field}${chooser}</main>${foot(front)}` }),
  }
  // The samples get the head of the site. Their own words stay Korean.
  const samples = { 'expenses.html': 'Expenses', 'booking.html': 'Booking', 'conversation.html': 'Conversation', 'settings.html': 'Settings', 'motion.html': 'Curve and spring' }
  const shown = [...new Set([...load('preview/index.html').matchAll(/<a href="([\w-]+\.html)"/g)].map(([, name]) => name))]
  pagesOut['preview/index.html'] = shell({
    title: t('Design – Samples'), description: t('Finished web pages that run, with real text and all their states.'), url: `${base_}/preview`,
    body: `${skip}${sprite}
  ${bar}
  ${scripts}
  <main class="home samples" id="reading" tabindex="-1"><header><div class="detail"><h1>${t('Samples')}</h1><p>${t('They run, and their words are Korean.')} <a href="${base_}/start-here#samples">${t('Where to start')}</a></p></div></header>
  <div class="shelf">${shown.map(name => { const title = samples[name] ? t(samples[name]) : name.replace(/\.html$/, '').replace(/^./, first => first.toUpperCase()); return `<section><h2><a href="${sampleUrl(name)}">${title}</a></h2><iframe src="${sampleUrl(name)}" title="${t('{0}, a sample', title)}" loading="lazy" tabindex="-1"></iframe></section>` }).join('')}</div></main>${foot(`${base_}/preview`)}`,
  })
  for (const page of order) pagesOut[`${page.id}.html`] = chapterPage(page)
  pages.set(front, new Set(['about', 'reading']))

  const kinds = order.map(page => [page.id, page.title])
  // The names come first, because they are a small file and answer most searches. The text follows.
  const entry = ([kind, name, page, address, text]) => [kind, name, kinds.findIndex(([id]) => id === page), address.split('#')[1] ?? '', kind === TOKEN && text !== name ? text : '']
  const named = found.filter(([kind]) => kind !== TEXT)
  const index = JSON.stringify({ pages: kinds, found: named.map(entry) })
  const inside = JSON.stringify({ texts: named.map(([kind, name, , , text]) => kind === RULE && text !== name ? text : 0), found: found.filter(([kind]) => kind === TEXT).map(one => [...entry(one).slice(0, 4), one[4] === one[1] ? '' : one[4]]) })
  out_[`${folder}search.json`] = index
  out_[`${folder}search-text.json`] = inside
  for (const [name, html] of Object.entries(pagesOut)) out_[folder + name] = html.replace('INDEX', stamp(index)).replace('TEXT', stamp(inside))
  for (const key of Object.keys(demos)) if (!used.has(key)) note(`The example at ${key} has lost its section, so it is left out${ko ? ' in Korean' : ''}`)
  return { known, chapters, listed, order, summary, handed, files, index, inside }
}

/* ---------- Write everything ---------- */

const english = edition(false), korean = edition(true, english), { files, handed } = english
for (const [name, text] of Object.entries(out_)) { mkdirSync(dirname(join(out, name)), { recursive: true }); writeFileSync(join(out, name), text) }
for (const [path, text] of Object.entries(files)) { mkdirSync(dirname(join(out, path)), { recursive: true }); writeFileSync(join(out, path), text) }
for (const name of handed) if (!files[`/dist/${name}`]) cpSync(join(root, 'dist', name), join(out, 'dist', name))
for (const name of ['og.png', 'og.ko.png', 'icon.svg', 'apple-touch-icon.png', 'favicon.ico']) cpSync(join(here, name), join(out, name))


// The Markdown files as they are, with the pictures and the samples beside them, so every relative link in them works.
cpSync(join(root, 'guide'), join(out, 'guide'), { recursive: true, filter: path => !/\/\.[^/]+$/.test(path) })
cpSync(join(root, 'DESIGN.md'), join(out, 'DESIGN.md'))
cpSync(join(root, 'DESIGN.ko.md'), join(out, 'DESIGN.ko.md'))
for (const name of ['docs/agents.md', 'docs/ko/agents.md']) cpSync(join(root, name), join(out, name))
cpSync(join(root, 'skills'), join(out, 'skills'), { recursive: true, filter: path => !/\/\.[^/]+$/.test(path) })
// The gallery in each language already has the site navigation. Only copy the samples.
for (const name of readdirSync(join(root, 'preview'))) {
  if (name === 'index.html' || !/\.(js|html)$/.test(name)) continue
  const source = load(`preview/${name}`)
  writeFileSync(join(out, 'preview', name), name.endsWith('.html') ? source.replaceAll('href="index.html"', 'href="/preview"').replace('<meta charset="utf-8">', '<meta charset="utf-8">' + favicon) : source)
}
const list = ({ listed }) => listed.map(([name, pages]) => `## ${name}\n\n${pages.map(page => `- [${page.title}](${site}${page.file ? `/${page.file}` : '/dist/tokens.json'}): ${page.description}`).join('\n')}`).join('\n\n')
writeFileSync(join(out, 'llms.txt'), `# Design\n\n> ${english.summary}\n\nEvery page is Markdown, too. Start with DESIGN.md: it says which chapter to read for a task. The same in Korean: ${site}/ko/llms.txt\n\n${list(english)}\n`)
writeFileSync(join(out, 'ko/llms.txt'), `# Design\n\n> ${korean.summary}\n\n모든 페이지를 Markdown으로도 볼 수 있습니다. DESIGN.ko.md부터 읽으세요. 작업마다 읽을 장이 적혀 있습니다. English: ${site}/llms.txt\n\n${list(korean)}\n`)
const addresses = ['/', ...english.order.map(page => page.url)].map(url => [url, `/ko${url === '/' ? '' : url}`])
writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${addresses.flatMap(both => both.map(url => `<url><loc>${site}${url}</loc>${['en', 'ko'].map((language, n) => `<xhtml:link rel="alternate" hreflang="${language}" href="${site}${both[n]}"/>`).join('')}</url>`)).join('\n')}\n</urlset>\n`)
writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`)
const { git, installCommand, buildCommand, outputDirectory, framework, ...serving } = JSON.parse(readFileSync(join(here, 'vercel.json'), 'utf8'))
writeFileSync(join(out, 'vercel.json'), JSON.stringify(serving, null, 2)) // so out/ can also be published by itself

/* ---------- Check ---------- */

const broken = []
for (const [from, to] of links) {
  if (/^[a-z]+:/.test(to)) continue
  const [path, hash] = (to.startsWith('#') ? from + to : to).split('#'), ids = pages.get(path)
  if (ids ? hash && !ids.has(hash) : !existsSync(join(out, path)) && !existsSync(join(out, `${path}.html`))) broken.push(`${from}: ${to}`)
}
for (const [name, html] of Object.entries(out_)) {
  if (!name.endsWith('.html')) continue
  if (readFileSync(join(out, name), 'utf8') !== html) broken.push(`${name}: overwritten after generation`)
  for (const [, to] of html.matchAll(/(?:href|src|srcset)="(\/[^"#?]*)/g)) if (!pages.has(to) && to !== '/' && !existsSync(join(out, to, to.endsWith('/') ? 'index.html' : '')) && !existsSync(join(out, `${to}.html`)) && !existsSync(join(out, to, 'index.html'))) broken.push(`${name}: ${to}`)
  const ids = [...html.matchAll(/ id="([^"]+)"/g)].map(([, id]) => id), twice = ids.filter((id, n) => ids.indexOf(id) !== n)
  if (twice.length) broken.push(`${name}: the id ${twice[0]} is there twice`)
}
for (const [language, { order, chapters, index, inside }] of [['English', english], ['Korean', korean]]) console.log(`${language}: ${order.length} pages, ${chapters.reduce((sum, { rules }) => sum + rules, 0)} rules with an address, search ${Math.round(index.length / 1024)} KB and ${Math.round(inside.length / 1024)} KB of text`)
console.log(`${links.length} links`)
for (const text of notes) console.log(`Note: ${text}`)
for (const text of new Set(broken)) console.log(`Broken: ${text}`)
// The pictures beside a shared link show the title of the first page.
const shown = JSON.parse(readFileSync(join(here, 'share.json'), 'utf8')), stale = [['en', 'index.html'], ['ko', 'ko/index.html']].filter(([lang, page]) => !readFileSync(join(out, page), 'utf8').includes(`<h1>${shown[lang]}</h1>`))
if (stale.length) console.error('The title of the first page has changed. Draw og.png and og.ko.png again with node share.mjs')
if ((broken.length || stale.length) && process.argv.includes('--strict')) process.exit(1)
