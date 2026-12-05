// The translated docs and wiki pages: all there, nothing extra, made from the current English text,
// language bars complete, headings and code blocks like the English, and bold or italic markers
// that render. Run: node --test test/translations.test.ts
//
// Each translation starts with `<!-- translation: <name> <checksum> -->`. The checksum covers the English
// text it was made from, without its language bar and with version numbers read as X.Y.Z, so a release
// does not need new translations, but any other change to an English doc or wiki page does.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('../', import.meta.url))
const LANGS: [string, string][] = [
  ['zh-Hans', '简体中文'], ['hi', 'हिन्दी'], ['es', 'Español'], ['ar', 'العربية'], ['fr', 'Français'],
  ['bn', 'বাংলা'], ['pt', 'Português'], ['ru', 'Русский'], ['id', 'Bahasa Indonesia'], ['ur', 'اردو'],
  ['de', 'Deutsch'], ['ja', '日本語'], ['it', 'Italiano'], ['pl', 'Polski'], ['nl', 'Nederlands'],
]
const CODES = LANGS.map(([c]) => c)
const DOCS = ['README.md', 'CONTRIBUTING.md', 'SECURITY.md', 'ACCESSIBILITY.md', 'CODE_OF_CONDUCT.md']
const PAGES = ['Home', 'Installation', 'Setup', 'Commands', 'What-the-bar-shows', 'The-cost-figure', 'Traffic-light',
  'Privacy-and-security', 'Troubleshooting', 'FAQ', 'Translations']
const SPECIAL = ['_Sidebar', '_Footer']

const read = (p: string) => readFileSync(join(ROOT, p), 'utf8').replace(/\r\n/g, '\n')
const sorted = (a: string[]) => [...a].sort()

function checksum(text: string) {
  const t = text.replace(/<!-- languages -->[\s\S]*?<!-- \/languages -->\n?/g, '').replace(/\p{Nd}+\.\p{Nd}+\.\p{Nd}+/gu, 'X.Y.Z')
  return createHash('sha256').update(t, 'utf8').digest('hex').slice(0, 16)
}

function bar(items: [string, string, boolean][]) {
  return '<!-- languages -->\n' + items.map(([label, target, current]) => current ? `**${label}**` : `[${label}](${target})`).join(' · ') + '\n<!-- /languages -->'
}
const docBar = (doc: string, code: string | null) => code === null
  ? bar([['English', '', true], ...LANGS.map(([c, n]): [string, string, boolean] => [n, `translations/${c}/${doc}`, false])])
  : bar([['English', `../../${doc}`, false], ...LANGS.map(([c, n]): [string, string, boolean] => [n, `../${c}/${doc}`, c === code])])
const pageBar = (page: string, code: string | null) => code === null
  ? bar([['English', '', true], ...LANGS.map(([c, n]): [string, string, boolean] => [n, `${page}-${c}`, false])])
  : bar([['English', page, false], ...LANGS.map(([c, n]): [string, string, boolean] => [n, `${page}-${c}`, c === code])])

function languageBar(text: string) {
  return /<!-- languages -->[\s\S]*?<!-- \/languages -->/.exec(text)?.[0]
}

// Headings (level only) and fenced code blocks.
function blocks(text: string) {
  const heads: number[] = [], codes: string[] = []
  let fence = false, buf: string[] = []
  for (const line of text.split('\n')) {
    if (line.trimStart().startsWith('```')) {
      if (fence) { codes.push(buf.join('\n')); buf = [] }
      fence = !fence
      continue
    }
    if (fence) { buf.push(line); continue }
    const m = /^(#{1,6}) /.exec(line)
    if (m) heads.push(m[1].length)
  }
  return { heads, codes }
}

// Lines where a * or ** run can neither open nor close under CommonMark's flanking rules, so it would show
// as a literal star: for example bold glued to punctuation and CJK letters.
const punct = (ch: string) => /[!-/:-@[-`{-~]/.test(ch) || /[\p{P}\p{S}]/u.test(ch)
function emphasisProblems(text: string) {
  const bad: string[] = []
  let fence = false
  text.split('\n').forEach((line, i) => {
    if (line.trimStart().startsWith('```')) { fence = !fence; return }
    if (fence) return
    const l = line.replace(/`[^`]*`/g, '`x`').replace(/^(\s*)[*-] /, '$1  ')
    const stack: string[] = []
    let ok = true
    for (const m of l.matchAll(/\*+/g)) {
      const run = m[0], start = m.index!, end = start + run.length
      const before = start > 0 ? l[start - 1] : ' ', after = end < l.length ? l[end] : ' '
      const wsB = /\s/.test(before), wsA = /\s/.test(after)
      const left = !wsA && (!punct(after) || wsB || punct(before))
      const right = !wsB && (!punct(before) || wsA || punct(after))
      if (right && stack.includes(run)) {
        while (stack.length && stack[stack.length - 1] !== run) stack.pop()
        stack.pop()
      } else if (left) stack.push(run)
      else ok = false
    }
    if (stack.length || !ok) bad.push(`line ${i + 1}: ${line}`)
  })
  return bad
}

function checkTranslation(path: string, name: string, en: string) {
  const text = read(path)
  const first = /^<!-- translation: (\S+) ([0-9a-f]{16}) -->\n/.exec(text)
  assert.ok(first, `${path}: the first line must be <!-- translation: ${name} <checksum> -->`)
  assert.equal(first[1], name, `${path}: the first line names ${first[1]}`)
  assert.equal(first[2], checksum(en), `${path}: the English ${name} changed since this translation was made; update the translation and its checksum`)
  const a = blocks(en), b = blocks(text)
  assert.deepEqual(b.heads, a.heads, `${path}: headings differ from the English (levels ${b.heads.join(',')} vs ${a.heads.join(',')})`)
  assert.deepEqual(b.codes, a.codes, `${path}: code blocks differ from the English`)
  assert.deepEqual(emphasisProblems(text), [], `${path}: bold or italic markers that would show as stars`)
  return text
}

function checkRelativeLinks(path: string, text: string) {
  for (const m of text.matchAll(/(?<!!)\[[^\]]*\]\(([^)\s]+)\)|src="([^"]+)"/g)) {
    const target = (m[1] ?? m[2]).split('#')[0]
    if (!target || /^[a-z]+:/i.test(target)) continue
    const p = normalize(join(dirname(path), target))
    assert.ok(existsSync(join(ROOT, p)), `${path}: link to ${m[1] ?? m[2]}, which does not exist`)
  }
}

const isDir = (p: string) => statSync(join(ROOT, p)).isDirectory()

// translations/: one folder per language, each with exactly the translated docs.
assert.deepEqual(sorted(readdirSync(join(ROOT, 'translations'))), sorted(CODES), 'translations/ must hold one folder per language, nothing else')
for (const code of CODES) {
  assert.deepEqual(sorted(readdirSync(join(ROOT, 'translations', code))), sorted(DOCS), `translations/${code}/ must hold exactly ${DOCS.join(', ')}`)
}

// wiki/: the English pages and one folder per language, each with exactly the translated pages.
const wikiTop = readdirSync(join(ROOT, 'wiki'))
assert.deepEqual(sorted(wikiTop.filter(n => !isDir(`wiki/${n}`))), sorted([...PAGES, ...SPECIAL].map(p => `${p}.md`)), 'wiki/ must hold exactly the English pages')
assert.deepEqual(sorted(wikiTop.filter(n => isDir(`wiki/${n}`))), sorted(CODES), 'wiki/ must hold one folder per language, nothing else')
for (const code of CODES) {
  const want = [...PAGES.map(p => `${p}-${code}.md`), ...SPECIAL.map(p => `${p}.md`)]
  assert.deepEqual(sorted(readdirSync(join(ROOT, 'wiki', code))), sorted(want), `wiki/${code}/ must hold exactly the translated pages`)
}

// English: a complete language bar in every doc and wiki page, and in the sidebar.
for (const doc of DOCS) assert.equal(languageBar(read(doc)), docBar(doc, null), `${doc}: language bar`)
for (const page of PAGES) assert.equal(languageBar(read(`wiki/${page}.md`)), pageBar(page, null), `wiki/${page}.md: language bar`)
assert.equal(languageBar(read('wiki/_Sidebar.md')), pageBar('Home', null), 'wiki/_Sidebar.md: language bar')

// Every wiki page name a link can point to.
const wikiNames = new Set([...PAGES, ...CODES.flatMap(c => PAGES.map(p => `${p}-${c}`))])

let files = 0
for (const code of CODES) {
  for (const doc of DOCS) {
    const path = `translations/${code}/${doc}`
    const text = checkTranslation(path, doc, read(doc))
    assert.equal(languageBar(text), docBar(doc, code), `${path}: language bar`)
    assert.ok(text.includes('> [!NOTE]'), `${path}: the note that the page was translated with AI is missing`)
    checkRelativeLinks(path, text)
    files++
  }
  for (const page of [...PAGES, ...SPECIAL]) {
    const path = PAGES.includes(page) ? `wiki/${code}/${page}-${code}.md` : `wiki/${code}/${page}.md`
    const text = checkTranslation(path, page, read(`wiki/${page}.md`))
    if (PAGES.includes(page)) {
      assert.equal(languageBar(text), pageBar(page, code), `${path}: language bar`)
      assert.ok(text.includes('> [!NOTE]'), `${path}: the note that the page was translated with AI is missing`)
    }
    if (page === '_Sidebar') assert.equal(languageBar(text), pageBar('Home', code), `${path}: language bar`)
    for (const m of text.matchAll(/\[\[[^\]|]*\|([^\]]+)\]\]/g)) {
      assert.ok(wikiNames.has(m[1]), `${path}: wiki link to ${m[1]}, which is no page`)
      if (m[1] !== 'Home') assert.ok(m[1].endsWith(`-${code}`), `${path}: wiki link to ${m[1]} leaves the language`)
    }
    for (const m of text.matchAll(/(?<!!)\[[^\]]*\]\(([A-Za-z_-]+)(#[^)]*)?\)/g)) {
      assert.ok(wikiNames.has(m[1]), `${path}: link to ${m[1]}, which is no wiki page`)
    }
    files++
  }
}
console.log(`${files} translations in ${CODES.length} languages match the current English text.`)
