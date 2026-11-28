#!/usr/bin/env node
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')

const AREAS = ['admin', 'user', 'public']
const QUERY_KEYS_MARKER = '// modules: novas chaves entram aqui'
const FIXTURES_MARKER = '// modules: fixtures'
const HANDLERS_MARKER = '// modules: handlers'
const ZONES_MARKER = '// modules: novas zonas entram aqui'

function fail(message) {
  console.error(`module: ${message}`)
  process.exit(1)
}

function toPascal(value) {
  return value
    .split('-')
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join('')
}

function toSingular(value) {
  if (value.endsWith('ies')) return `${value.slice(0, -3)}y`
  if (/(ses|xes|zes|ches|shes)$/.test(value)) return value.slice(0, -2)
  if (value.endsWith('s') && !value.endsWith('ss')) return value.slice(0, -1)
  return value
}

function parseArgs(argv) {
  let dryRun = false
  let singular
  const positional = []

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index]
    if (arg === '--dry-run') {
      dryRun = true
    } else if (arg === '--singular') {
      index += 1
      singular = argv[index]
    } else if (arg.startsWith('--')) {
      fail(`opção desconhecida: ${arg}`)
    } else {
      positional.push(arg)
    }
  }

  return { dryRun, singular, positional }
}

const { dryRun, singular: singularFlag, positional } = parseArgs(process.argv.slice(2))
const [plural, area = 'admin'] = positional

if (!plural) {
  fail('informe o nome no plural. Ex.: npm run module comments [admin|user|public]')
}
if (!/^[a-z][a-z0-9-]*$/.test(plural)) {
  fail(`nome inválido: "${plural}". Use kebab-case, ex.: order-items`)
}
if (!AREAS.includes(area)) {
  fail(`área inválida: "${area}". Use ${AREAS.join(', ')}`)
}

const singular = singularFlag ?? toSingular(plural)
if (!/^[a-z][a-z0-9-]*$/.test(singular)) {
  fail(`singular inválido: "${singular}". Use --singular <slug>`)
}

const Singular = toPascal(singular)
const Plural = toPascal(plural)
const title = Plural

const featureDir = resolve(root, 'src/features', plural)
const pageDir = resolve(root, 'src/pages', area, plural)
const pageFile = resolve(pageDir, `${Plural}Page.tsx`)
const basePath =
  area === 'admin' ? `/admin/${plural}` : area === 'user' ? `/user/${plural}` : `/${plural}`

if (existsSync(featureDir) || existsSync(pageFile)) {
  fail(`a feature "${plural}" já existe (${featureDir} ou ${pageFile})`)
}

const files = new Map()

files.set(
  `src/features/${plural}/${plural}.service.ts`,
  `import { api } from '@/lib/api'

export interface ${Singular} {
  id: number
  // TODO: adicione os campos do recurso.
}

export async function get${Plural}(signal?: AbortSignal): Promise<${Singular}[]> {
  const { data } = await api.get<${Singular}[]>('/${plural}', { signal })
  return data
}

export async function get${Singular}ById(
  id: number,
  signal?: AbortSignal,
): Promise<${Singular}> {
  const { data } = await api.get<${Singular}>(\`/${plural}/\${id}\`, { signal })
  return data
}

// TODO: defina ${Singular}Input e crie create/update${Singular} quando o contrato existir.
`,
)

files.set(
  `src/features/${plural}/use${Plural}.ts`,
  `import { useQuery } from '@tanstack/react-query'

import { get${Plural} } from '@/features/${plural}/${plural}.service'
import { queryKeys } from '@/lib/query-keys'

export function use${Plural}() {
  return useQuery({
    queryKey: queryKeys.${plural}.all,
    queryFn: ({ signal }) => get${Plural}(signal),
  })
}
`,
)

files.set(
  `src/features/${plural}/use${Singular}.ts`,
  `import { useQuery } from '@tanstack/react-query'

import { get${Singular}ById } from '@/features/${plural}/${plural}.service'
import { queryKeys } from '@/lib/query-keys'

export function use${Singular}(id: number | undefined) {
  const isValidId = typeof id === 'number' && Number.isInteger(id) && id > 0

  return useQuery({
    queryKey: queryKeys.${plural}.detail(id),
    queryFn: ({ signal }) => get${Singular}ById(id ?? 0, signal),
    enabled: isValidId,
  })
}
`,
)

files.set(
  `src/pages/${area}/${plural}/${Plural}Page.tsx`,
  `import { EmptyState } from '@/components/ui/EmptyState'
import { ErrorState } from '@/components/ui/ErrorState'
import { Skeleton } from '@/components/ui/Skeleton'
import { Table } from '@/components/ui/Table'
import type { TableColumn } from '@/components/ui/Table'
import type { ${Singular} } from '@/features/${plural}/${plural}.service'
import { use${Plural} } from '@/features/${plural}/use${Plural}'

const columns: TableColumn<${Singular}>[] = [
  { key: 'id', header: 'ID', className: 'w-16' },
  // TODO: adicione as colunas do recurso.
]

export default function ${Plural}Page() {
  const { data, isPending, isError, error, refetch } = use${Plural}()

  return (
    <section>
      <h1 className="text-xl font-bold tracking-tight">${title}</h1>

      {isPending && (
        <div className="mt-6 space-y-3">
          {Array.from({ length: 5 }).map((_, index) => (
            <Skeleton key={index} className="h-12" />
          ))}
        </div>
      )}

      {isError && (
        <ErrorState
          title="Não foi possível carregar ${plural}"
          description={error.message}
          onRetry={() => {
            void refetch()
          }}
        />
      )}

      {!isPending && !isError && data?.length === 0 && (
        <EmptyState title="Nenhum registro encontrado" />
      )}

      {!isPending && !isError && data && data.length > 0 && (
        <Table data={data} columns={columns} getRowKey={(row) => row.id} />
      )}
    </section>
  )
}
`,
)

files.set(
  `src/pages/${area}/${plural}/${Plural}Page.test.tsx`,
  `import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'

import { ${plural}Fixture } from '@/mocks/handlers'
import { server } from '@/mocks/server'
import ${Plural}Page from '@/pages/${area}/${plural}/${Plural}Page'
import { renderWithProviders } from '@/test/render'

describe('${Plural}Page', () => {
  it('renderiza a tabela', async () => {
    renderWithProviders(<${Plural}Page />)

    expect(await screen.findByRole('table')).toBeInTheDocument()
    expect(screen.getAllByRole('row')).toHaveLength(${plural}Fixture.length + 1)
  })

  it('mostra o estado vazio', async () => {
    server.use(http.get('*/${plural}', () => HttpResponse.json([])))

    renderWithProviders(<${Plural}Page />)

    expect(await screen.findByText('Nenhum registro encontrado')).toBeInTheDocument()
  })

  it('mostra o erro e refaz a busca ao tentar novamente', async () => {
    let calls = 0
    server.use(
      http.get('*/${plural}', () => {
        calls += 1
        if (calls === 1) {
          return HttpResponse.json({ title: 'Falha', detail: 'Erro interno' }, { status: 500 })
        }
        return HttpResponse.json(${plural}Fixture)
      }),
    )

    renderWithProviders(<${Plural}Page />)

    expect(await screen.findByText(/Não foi possível carregar/)).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Tentar novamente' }))

    expect(await screen.findByRole('table')).toBeInTheDocument()
    expect(calls).toBe(2)
  })
})
`,
)

const insertions = [
  {
    file: 'src/lib/query-keys.ts',
    marker: QUERY_KEYS_MARKER,
    snippet: `  ${plural}: {
    all: ['${plural}'] as const,
    detail: (id: number | undefined) => ['${plural}', id] as const,
  },
`,
  },
  {
    file: 'src/mocks/handlers.ts',
    marker: FIXTURES_MARKER,
    snippet: `export interface ${Singular}Fixture {
  id: number
}

export const ${plural}Fixture: ${Singular}Fixture[] = [{ id: 1 }, { id: 2 }]

`,
  },
  {
    file: 'src/mocks/handlers.ts',
    marker: HANDLERS_MARKER,
    snippet: `  http.get('*/${plural}', () => HttpResponse.json(${plural}Fixture)),
`,
  },
  {
    file: 'eslint.config.js',
    marker: ZONES_MARKER,
    snippet: `            {
              target: './src/features/${plural}',
              from: './src/features',
              except: ['./${plural}'],
              message: 'features/${plural} não importa outra feature.',
            },
`,
  },
]

function assertMarker(file, marker) {
  const path = resolve(root, file)
  const source = readFileSync(path, 'utf8')
  if (!source.includes(marker)) {
    fail(`marcador "${marker}" não encontrado em ${file}`)
  }
  return source
}

for (const insertion of insertions) {
  assertMarker(insertion.file, insertion.marker)
}

const routeSnippet = `{ path: '${plural}', lazy: lazyPage(() => import('@/pages/${area}/${plural}/${Plural}Page')), handle: { title: '${title}' } },`
const navSnippet = `{ label: '${title}', to: '${basePath}' }`

if (dryRun) {
  console.log(`module: ${plural} (${area}) --dry-run, nada foi gravado`)
  for (const file of files.keys()) console.log(`  criar ${file}`)
  for (const insertion of insertions) console.log(`  editar ${insertion.file}`)
  console.log(`\nRota em src/app/router.tsx:\n  ${routeSnippet}`)
  console.log(`\nNav em src/config/navigation.ts:\n  ${navSnippet}`)
  process.exit(0)
}

mkdirSync(featureDir, { recursive: true })
mkdirSync(pageDir, { recursive: true })

for (const [file, content] of files) {
  writeFileSync(resolve(root, file), content)
}

for (const insertion of insertions) {
  const path = resolve(root, insertion.file)
  const source = readFileSync(path, 'utf8')
  const next = source.replace(insertion.marker, `${insertion.snippet}${insertion.marker}`)
  writeFileSync(path, next)
}

const touched = [...files.keys(), ...insertions.map((insertion) => insertion.file)]

try {
  execFileSync(resolve(root, 'node_modules/.bin/prettier'), ['--write', ...touched], {
    cwd: root,
    stdio: ['ignore', 'ignore', 'inherit'],
  })
} catch {
  console.warn('module: prettier não rodou; formate os arquivos manualmente')
}

console.log(`module: feature "${plural}" (${area}) criada`)
for (const file of files.keys()) console.log(`  ${file}`)
console.log(`  ${[...new Set(insertions.map((insertion) => insertion.file))].join(', ')}`)
console.log(`\nPróximos passos:`)
console.log(`1. Adicione a rota em src/app/router.tsx (área ${area}):`)
console.log(`   ${routeSnippet}`)
console.log(`2. Opcional, adicione ao menu em src/config/navigation.ts:`)
console.log(`   ${navSnippet}`)
console.log('3. Ajuste os TODOs do service e as colunas da página.')
console.log('4. Rode npm run check.')
