#!/usr/bin/env node
/**
 * Bean Green pre-release gate.
 * Run with: npm run release:check [-- --name your-package-name]
 * Checks packaging metadata, bilingual locale + one-line detail docs, the
 * official 640x360 text-free feature image rules, then runs the test suite.
 */
import { existsSync, readFileSync, statSync, readdirSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const args = process.argv.slice(2)
const argValue = (flag, fallback) => {
  const i = args.indexOf(flag)
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback
}
const publicName = argValue('--name', process.env.BGP_PACKAGE_NAME || 'better-green')
const errors = []
const warnings = []
const ok = []
const fail = (m) => errors.push(m)
const pass = (m) => ok.push(m)
const read = (rel) => readFileSync(path.join(root, rel), 'utf8')

// 1. Required files
for (const rel of ['package.json', 'index.js', 'client.js', 'cordis.patch.yml', 'icon.svg', 'README.md', 'LICENSE', 'docs/DETAIL.md', 'docs/DETAIL.zh.md', 'docs/feature.svg', 'docs/preview.svg', 'locale/zh.json', 'locale/en.json']) {
  if (!existsSync(path.join(root, rel))) fail(`missing required file: ${rel}`)
}
pass('required files present')

// 2. Package metadata
const pkg = JSON.parse(read('package.json'))
if (!/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(pkg.version || '')) fail('package.json version is not valid semver')
if (pkg.license !== 'MIT' || !read('LICENSE').includes('MIT')) fail('MIT license missing or not declared')
if (!pkg.engines?.dsh) fail('package.json must declare engines.dsh (running DSH 0.4.0-rc.2)')
if (pkg.dsh?.bundle?.patch !== './cordis.patch.yml') fail('dsh.bundle.patch must be ./cordis.patch.yml')
if (!pkg.exports?.['./locale/*.json']) fail('exports must expose ./locale/*.json')
if (!pkg.exports?.['./icon']) fail('exports must expose ./icon')
const files = pkg.files || []
for (const need of ['client.js', 'index.js', 'cordis.patch.yml', 'locales-placeholder']) {
  if (need === 'locales-placeholder') { if (!files.includes('locale')) fail('package.json files must include locale'); continue }
  if (!files.includes(need)) fail(`package.json files must include ${need}`)
}
if (!files.includes('docs')) fail('package.json files must include docs')
if (pkg.private === true) warnings.push('local package.json is private (kept safe for the linked desktop profile); release:pack rewrites the tarball to public name ' + publicName)
if (!/^(?:@[a-z0-9][a-z0-9._-]*\/)?[a-z0-9][a-z0-9._-]*$/.test(publicName) || publicName.startsWith('@local/')) fail(`invalid public package name: ${publicName}`)
pass(`package metadata valid (v${pkg.version}, release name "${publicName}")`)

// 3. Locale + detail docs
for (const lang of ['zh', 'en']) {
  let loc
  try { loc = JSON.parse(read(`locale/${lang}.json`)) } catch (e) { fail(`locale/${lang}.json is not valid JSON`); continue }
  const meta = loc.meta || {}
  if (!meta.title || meta.title.length < 2) fail(`locale/${lang}.json meta.title missing`)
  if (!meta.description || meta.description.length < 80) fail(`locale/${lang}.json meta.description too short`)
  if (meta.description.length > 2000) warnings.push(`locale/${lang}.json description is long (${meta.description.length} chars) and may be truncated in the market UI`)
  if (/[<>]|https?:\/\//.test(meta.description || '')) fail(`locale/${lang}.json description must be plain text without markup or links`)
  if (!['docs/DETAIL.md', 'docs/DETAIL.zh.md'].includes(meta.detail)) fail(`locale/${lang}.json meta.detail must point at docs/DETAIL(.zh).md`)
  else pass(`locale/${lang}.json meta valid (${meta.description.length} chars)`)
  const detailFile = meta.detail
  const lines = read(detailFile).split('\n').filter((l) => l.trim() !== '')
  if (lines.length !== 1) fail(`${detailFile} must contain EXACTLY one image line (found ${lines.length} non-empty lines)`)
  const m = /^!\[[^\]]+\]\(([^)]+)\)$/.exec((lines[0] || '').trim())
  if (!m) fail(`${detailFile} must be a single markdown image line`)
  else {
    const imgRel = path.normalize(path.join(path.dirname(detailFile), m[1]))
    if (!existsSync(path.join(root, imgRel))) fail(`${detailFile} references missing image ${m[1]}`)
    else if (statSync(path.join(root, imgRel)).size > 1024 * 1024) fail(`${imgRel} is larger than 1 MiB`)
    else pass(`${detailFile}: one image line -> ${imgRel}`)
  }
}
// 4. Feature image constraints (official plugin-details.md)
const svgPath = 'docs/feature.svg'
if (existsSync(path.join(root, svgPath))) {
  const svg = read(svgPath)
  if (!/<svg[^>]*\bwidth="640"[^>]*\bheight="360"[^>]*\bviewBox="0 0 640 360"/.test(svg)) fail(`${svgPath} must be width=640 height=360 viewBox="0 0 640 360"`)
  for (const bad of ['<text', '<image', '<script', '<foreignObject', 'font-family', 'http://', 'https://']) {
    if (bad === 'http://' && svg.includes('http://www.w3.org/2000/svg')) {
      const stripped = svg.replaceAll('http://www.w3.org/2000/svg', '')
      if (/http:\/\//.test(stripped)) fail(`${svgPath} must not contain remote references`)
      continue
    }
    if (svg.includes(bad)) fail(`${svgPath} must not contain ${bad}`)
  }
  if (/xlink:href|href=/.test(svg)) fail(`${svgPath} must not contain href references`)
  pass(`${svgPath}: 640x360 self-contained, text-free SVG (${(statSync(path.join(root, svgPath)).size / 1024).toFixed(1)} KiB)`)
}

// 5. Syntax + tests
for (const js of ['client.js', 'index.js']) {
  const r = spawnSync(process.execPath, ['--check', js], { cwd: root, encoding: 'utf8' })
  if (r.status !== 0) fail(`${js} syntax error: ${r.stderr}`)
}
const tests = readdirSync(path.join(root, 'tests')).filter((f) => f.endsWith('.test.mjs')).map((f) => path.join('tests', f))
const t = spawnSync(process.execPath, ['--test', ...tests], { cwd: root, encoding: 'utf8' })
if (t.status !== 0) fail(`test suite failed:\n${t.stdout || ''}\n${t.stderr || ''}`)
else {
  const passLine = /# pass (\d+)/.exec(t.stdout || '')
  pass(`test suite passed${passLine ? ` (${passLine[1]} tests)` : ''}`)
}

// Report
console.log('\nBean Green release check')
console.log('─────────────────────────')
for (const line of ok) console.log('  ✓ ' + line)
for (const line of warnings) console.log('  ! ' + line)
for (const line of errors) console.log('  ✗ ' + line)
if (errors.length) {
  console.error(`\nRelease check FAILED with ${errors.length} error(s).`)
  process.exit(1)
}
console.log('\nReady to pack: npm run release:pack   (defaults: ' + publicName + ' / y-Adrian/better-green)')
console.log('Then publish:   npm publish ./dist/<tarball>.tgz --access public')
