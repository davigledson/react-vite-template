#!/usr/bin/env node
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')

const FALLBACK_SLUG = 'react-vite-template'
const FALLBACK_DISPLAY = 'React Template'
const FALLBACK_PREFIX = 'react-template'

const argv = process.argv.slice(2)
const dryRun = argv.includes('--dry-run')
const parts = argv.filter((arg) => !arg.startsWith('--'))
const displayName = parts.join(' ').trim()

function fail(message) {
  console.error(`rename: ${message}`)
  process.exit(1)
}

function toSlug(value) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function unescapeString(value) {
  return value.replace(/\\(['\\])/g, '$1')
}

function escapeString(value) {
  return value.replace(/\\/g, '\\\\').replace(/'/g, "\\'")
}

function escapeHtml(value) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function readJson(file) {
  return JSON.parse(readFileSync(resolve(root, file), 'utf8'))
}

function matchOr(source, pattern, fallback) {
  const match = source.match(pattern)
  return match ? unescapeString(match[1]) : fallback
}

if (!displayName) {
  fail('informe o nome do projeto. Ex.: npm run rename "Meu App"')
}

const slug = toSlug(displayName)
if (!/^[a-z][a-z0-9-]*$/.test(slug)) {
  fail(`nome inválido: "${displayName}" gera o slug "${slug}"`)
}

const pkg = readJson('package.json')
const currentSlug = typeof pkg.name === 'string' && pkg.name ? pkg.name : FALLBACK_SLUG

const appConfigSource = readFileSync(resolve(root, 'src/config/app.ts'), 'utf8')
const currentDisplay = matchOr(appConfigSource, /name:\s*'((?:[^'\\]|\\.)*)'/, FALLBACK_DISPLAY)
const currentPrefix = matchOr(appConfigSource, /theme:\s*'([^']+)\.theme'/, FALLBACK_PREFIX)

if (slug === currentSlug) {
  fail('o projeto já usa esse nome')
}

const changes = []

function writeJson(file, data) {
  const content = `${JSON.stringify(data, null, 2)}\n`
  if (!dryRun) writeFileSync(resolve(root, file), content)
  changes.push(file)
}

pkg.name = slug
writeJson('package.json', pkg)

const lock = readJson('package-lock.json')
lock.name = slug
if (lock.packages && lock.packages['']) {
  lock.packages[''].name = slug
}
writeJson('package-lock.json', lock)

function replaceInFile(file, replacements) {
  const path = resolve(root, file)
  let content = readFileSync(path, 'utf8')
  let changed = false

  for (const [from, to] of replacements) {
    if (!content.includes(from)) {
      console.warn(`rename: aviso: "${from}" não encontrado em ${file}`)
      continue
    }
    content = content.split(from).join(to)
    changed = true
  }

  if (changed) {
    if (!dryRun) writeFileSync(path, content)
    changes.push(file)
  }
}

replaceInFile('index.html', [
  [`<title>${escapeHtml(currentDisplay)}</title>`, `<title>${escapeHtml(displayName)}</title>`],
  [`'${currentPrefix}.theme'`, `'${slug}.theme'`],
])

replaceInFile('src/config/app.ts', [
  [`name: '${escapeString(currentDisplay)}'`, `name: '${escapeString(displayName)}'`],
  [`'${currentPrefix}.theme'`, `'${slug}.theme'`],
  [`'${currentPrefix}.session'`, `'${slug}.session'`],
])

function replaceFirstHeading(file, heading) {
  const path = resolve(root, file)
  const lines = readFileSync(path, 'utf8').split('\n')
  const index = lines.findIndex((line) => line.startsWith('# '))

  if (index === -1) {
    console.warn(`rename: aviso: título não encontrado em ${file}`)
    return
  }

  lines[index] = heading
  if (!dryRun) writeFileSync(path, lines.join('\n'))
  changes.push(file)
}

replaceFirstHeading('README.md', `# ${displayName}`)
replaceFirstHeading('AGENTS.md', `# AGENTS.md — contrato do ${slug}`)

try {
  const status = execFileSync('git', ['status', '--porcelain'], {
    cwd: root,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'ignore'],
  })
  if (status.trim()) {
    console.warn('rename: aviso: há mudanças não commitadas; revise o resultado com git diff.')
  }
} catch {
  // Fora de um repositório git: segue sem o aviso.
}

console.log(`rename: ${currentDisplay} (${currentSlug}) -> ${displayName} (${slug})`)
for (const file of [...new Set(changes)]) {
  console.log(`  ${file}`)
}

if (dryRun) {
  console.log('rename: --dry-run, nada foi gravado')
} else {
  console.log('rename: concluído. Rode npm run check antes de commitar.')
}
