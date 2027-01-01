#!/usr/bin/env node
/**
 * Build a publishable tarball without touching the locally linked package.
 *   npm run release:pack [--name better-green] [--repo y-Adrian/better-green]
 *                           [--author "Name <email>"] [--out dist]
 * The staged copy is written to <out>/.stage, packed with npm pack, and the
 * tarball + release-manifest.json are left in <out>. Nothing is published.
 */
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync, statSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { tmpdir } from 'node:os'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const args = process.argv.slice(2)
const argValue = (flag, fallback) => {
  const i = args.indexOf(flag)
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback
}
const name = argValue('--name', process.env.BGP_PACKAGE_NAME || 'better-green')
const repo = argValue('--repo', process.env.BGP_REPOSITORY || 'y-Adrian/better-green')
const author = argValue('--author', process.env.BGP_AUTHOR || 'Adrian <zhaoxu7263@163.com>')
const outDir = path.resolve(root, argValue('--out', 'dist'))

const fail = (msg) => { console.error('release:pack: ' + msg); process.exit(1) }
if (!/^(?:@[a-z0-9][a-z0-9._-]*\/)?[a-z0-9][a-z0-9._-]*$/.test(name) || name.startsWith('@local/')) fail(`invalid public package name: ${name}`)
if (repo && !/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repo)) fail(`--repo must look like owner/repo, got "${repo}"`)

// Preflight gate (also runs the tests)
const check = spawnSync(process.execPath, [path.join(root, 'scripts/release-check.mjs'), '--name', name], { cwd: root, stdio: 'inherit' })
if (check.status !== 0) fail('release check failed; tarball not built')

const stageRoot = path.join(outDir, '.stage')
const stage = path.join(stageRoot, 'package')
rmSync(stageRoot, { recursive: true, force: true })
mkdirSync(stage, { recursive: true })

const pkg = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8'))
for (const rel of ['index.js', 'client.js', 'cordis.patch.yml', 'icon.svg', 'README.md', 'LICENSE']) {
  cpSync(path.join(root, rel), path.join(stage, rel))
}
for (const dir of ['locale', 'docs']) cpSync(path.join(root, dir), path.join(stage, dir), { recursive: true })

// The module registry keys every client bundle by its package name. The local
// development copy is linked as @local/bean-green-theme, so its bundle id must
// be rewritten to the public name or DSH rejects the loaded script with
// `loaded without registering "<name>" via __ModuleLoader__.load`.
const clientSource = readFileSync(path.join(stage, 'client.js'), 'utf8')
const clientId = /^(\s*id:\s*)'@local\/bean-green-theme',/m
if (!clientId.test(clientSource)) fail('client.js does not declare the expected @local module id')
const stagedClient = clientSource.replace(clientId, `$1'${name}',`)
if (stagedClient.includes("id: '@local/")) fail('client.js still declares a @local module id after rewrite')
writeFileSync(path.join(stage, 'client.js'), stagedClient)

// Rewrite the staged manifest for public distribution
pkg.name = name
delete pkg.private
delete pkg.scripts
delete pkg.devDependencies
pkg.files = pkg.files.filter((f) => f !== 'tests' && f !== 'scripts')
pkg.publishConfig = { access: 'public' }
pkg.author = author
if (repo) {
  pkg.repository = { type: 'git', url: `git+https://github.com/${repo}.git` }
  pkg.homepage = `https://github.com/${repo}#readme`
  pkg.bugs = { url: `https://github.com/${repo}/issues` }
} else {
  console.warn('release:pack: warning: no --repo given; npm/GitHub metadata is incomplete for the market listing')
}
writeFileSync(path.join(stage, 'package.json'), JSON.stringify(pkg, null, 2) + '\n')
const patch = readFileSync(path.join(stage, 'cordis.patch.yml'), 'utf8').replaceAll("'@local/bean-green-theme'", `'${name}'`)
if (patch.includes('@local/')) fail('cordis.patch.yml still references @local after rewrite')
writeFileSync(path.join(stage, 'cordis.patch.yml'), patch)

mkdirSync(outDir, { recursive: true })
const cache = path.join(tmpdir(), 'bgp-npm-cache')
const r = spawnSync('npm', ['pack', '--json', '--pack-destination', outDir], {
  cwd: stage,
  encoding: 'utf8',
  env: { ...process.env, npm_config_cache: cache },
})
if (r.status !== 0) fail('npm pack failed:\n' + (r.stderr || r.stdout || ''))
let packed
try { packed = JSON.parse(r.stdout)[0] } catch { fail('could not parse npm pack output') }
const tarPath = path.join(outDir, packed.filename)
if (!existsSync(tarPath)) fail('npm pack did not produce ' + packed.filename)
const sha256 = createHash('sha256').update(readFileSync(tarPath)).digest('hex')
const manifest = {
  name, version: pkg.version, tarball: packed.filename, size: statSync(tarPath).size,
  unpackedSize: packed.unpackedSize, entryCount: packed.entryCount, shasum: packed.shasum, sha256,
  builtAt: new Date().toISOString(),
  files: (packed.files || []).map((f) => f.path),
  next: [`npm publish ./${path.relative(root, tarPath)} --access public`, `npm view ${name} version`],
}
writeFileSync(path.join(outDir, 'release-manifest.json'), JSON.stringify(manifest, null, 2) + '\n')
console.log(`\nPacked ${name}@${pkg.version}`)
console.log(`  tarball : ${path.relative(root, tarPath)} (${(manifest.size / 1024).toFixed(1)} KiB, ${manifest.entryCount} files)`)
console.log(`  sha256  : ${sha256}`)
console.log(`  files   : ${manifest.files.join(', ')}`)
console.log('\nNot published. Next steps:')
console.log(`  npm login   # if not already authenticated (2FA may be required)`)
console.log(`  npm publish ./${path.relative(root, tarPath)} --access public`)
console.log(`  npm view ${name} version`)
console.log('Then tag the repo and submit a PR to awesome-dsh-plugin — see RELEASE.md.')
