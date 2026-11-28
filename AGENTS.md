# AGENTS.md — contrato do react-vite-template

Vale para pessoas e agentes. É curto e verificável; o "porquê" está no README.

## Contexto

- React 19 + TypeScript `strict`, Vite 8, React Router 7 (data mode),
  TanStack Query 5, Tailwind v4, Zod.
- SPA sem SSR que consome uma API HTTP externa. Erros no formato Problem
  Details (RFC 9457).
- Escopo: template reutilizável — área pública, login real, área do usuário e
  admin com CRUD de exemplo.
- Deploy estático (fallback de SPA e subpasta) e imagem Docker com nginx em
  `docs/deploy.md`.

## Antes de começar

1. Leia `README.md` (estrutura, scripts e como adicionar uma feature).
2. Rode `npm run check` para confirmar que a base está verde.
3. Não deixe o dev server em foreground no chat; redirecione o log e leia só as
   últimas linhas.
4. Ao terminar, pare o processo que você iniciou.

## Comandos

| Comando                                                    | O que faz                               |
| ---------------------------------------------------------- | --------------------------------------- |
| `npm run dev`                                              | Vite em `http://localhost:3010`         |
| `npm run build`                                            | type-check + build de produção          |
| `npm run typecheck`                                        | `tsc -b`                                |
| `npm run lint` / `lint:fix`                                | ESLint                                  |
| `npm run format` / `format:check`                          | Prettier                                |
| `npm test` / `test:watch` / `test:coverage`                | Vitest                                  |
| `npm run test:loop -- <arquivo>`                           | testes relacionados, saída mínima       |
| `npm run check`                                            | typecheck + lint + formatação + testes  |
| `npm run check:full`                                       | check + build                           |
| `docker build --build-arg VITE_API_URL=... -t app-front .` | imagem de produção (nginx `:8080`)      |
| `npm run module <nome> [area]`                             | esqueleto de feature e página           |
| `npm run rename "<nome>"`                                  | renomeia o projeto (use `-- --dry-run`) |

## Mapa

```text
src/
├── app/            bootstrap: providers, router, lazy, tema
├── components/
│   ├── ui/         primitivas sem domínio (Button, Input, Table...)
│   └── layout/     chrome do app (AppShell, Navbar, Sidebar...)
├── config/         constantes puras (app, navegação)
├── features/       domínio: service + hooks + tipos
├── layouts/        RootLayout, PublicLayout, AuthLayout
├── lib/            api, env, query-client, query-keys, format, cn
├── mocks/          handlers, server (testes) e worker (dev)
├── pages/          composição; componentes locais em pages/<area>/<pagina>/components
├── routes/         guards, ProtectedRoute, PublicRoute
└── test/           setup do Vitest e renderWithProviders
```

## Regra de dependência

| De                  | Pode importar                                        | Não pode                                   |
| ------------------- | ---------------------------------------------------- | ------------------------------------------ |
| `pages/**`          | `features/*`, `components/*`, `lib/*`, `config/*`    | —                                          |
| `features/<x>`      | `features/<x>`, `lib/*`, `components/ui`, `config/*` | `pages/**`, `features/<y>`                 |
| `components/ui`     | `lib/*`, `config/*`                                  | `features/**`, `pages/**`                  |
| `components/layout` | `lib/*`, `config/*`, `features/auth`                 | demais `features/**`, `pages/**`           |
| `lib/**`            | `lib/**`, `config/*`                                 | `features/**`, `pages/**`, `components/**` |
| `app/**`            | qualquer coisa (bootstrap)                           | —                                          |

Se duas features precisam da mesma coisa, ela sobe para `lib/` (infra) ou para a
feature dona do conceito.

## Regras que não se negociam

1. `strict` fica ligado; sem `any` novo (use `unknown` e narrow).
2. `features/<x>` não importa `pages` nem outra feature; o ESLint barra via
   `import-x/no-restricted-paths` (ao criar uma feature, adicione a zona dela em
   `eslint.config.js`).
3. Página é `export default` (o `lazyPage` depende disso); componente tem export
   nomeado.
4. Arquivos: componente `PascalCase.tsx`, hook `useX.ts`, service
   `<nome>.service.ts`, helper `kebab-case.ts`, teste `<arquivo>.test.tsx`.
5. HTTP só via `src/lib/api.ts` e um service de `features/`; `axios`/`fetch` em
   página ou componente é proibido.
6. Erro de API é `ApiError`; não leia `AxiosError` fora do interceptor.
7. Query key só via `lib/query-keys.ts`; mutação invalida
   `queryKeys.<feature>.all`.
8. `queryFn` recebe `{ signal }` e repassa ao service.
9. Primitiva de UI vive em `components/ui`; nunca dentro de `pages/`.
10. Chave de `localStorage` só em `config/app.ts`; a chave do tema também está no
    script inline do `index.html` e as duas cópias mudam juntas.
11. `VITE_*` é público: nunca segredo, token ou PII em variável do front.
12. Rota nova entra em `app/router.tsx` com `lazyPage` e `handle: { title }`;
    protegida exige `loader` + `<ProtectedRoute role>`.
13. Tailwind puro: sem `clsx`, `cva` ou shadcn. Variante por objeto em
    `components/ui`, junção condicional com `cn()`, override por `className`.
14. Nenhuma cor fixa sem variante `dark`; confira contraste do texto secundário.
15. Fluxo novo ganha teste; página nova copia o modelo de
    `PostsPage.test.tsx`.

## Dados

- Leitura com `useQuery` + `queryKeys`; escrita com `useMutation` + invalidação.
- Sem `useEffect` para buscar dados.
- Erros de escrita mostram toast; erro de leitura vira `ErrorState` com retry.
- Não duplique estado do servidor em `useState`.

## Rotas e autenticação

- Guards de loader (`requireAuth`, `requireAdmin`) e de componente
  (`ProtectedRoute`, `PublicRoute`) são conveniência de UI; autorização real é
  sempre no servidor.
- Access token fica em memória (`features/auth/token.ts`); refresh é cookie
  `HttpOnly` e nunca é lido pelo JavaScript.
- `authApi` usa `withCredentials`; 401 dispara refresh e repete uma vez. O
  refresh é serializado entre abas com Web Locks e login/logout via
  `BroadcastChannel`.
- `PublicRoute` redireciona por papel; não navegue duas vezes no hook de login.

## Mocks

- Handlers e fixtures ficam em `src/mocks`; a mesma fonte serve teste (`server`)
  e dev (`worker`).
- Dev: `VITE_ENABLE_MOCKS=true npm run dev`. O gate é `import.meta.env.DEV`; MSW
  não entra no bundle de produção.
- Em dev, request não mockada segue para a API real (`bypass`); nos testes falha
  (`error`), para pegar mock esquecido.
- `features`, `lib`, `components` e `routes` não importam `src/mocks` (o ESLint
  barra); só `app`, `main` e testes.
- `public/mockServiceWorker.js` é gerado; regenere com `npx msw init public --save`
  após atualizar o MSW.

## Testes

- Vitest + jsdom + Testing Library + MSW, com `onUnhandledFrame: 'error'`.
- Um arquivo por comportamento, colado ao código, com no máximo ~80 linhas.
  Reutilize `src/test` (`renderWithProviders`) e `src/mocks` (handlers); sem mock
  por módulo se o MSW resolve.
- Cobrir guards, sessão, hooks (sucesso/erro) e páginas (loading/vazio/erro).
- Não testar detalhe do TanStack Query, estilo/Tailwind ou snapshot inteiro.
- No loop, rode `npm run test:loop -- <arquivo>` (só os relacionados, saída
  mínima); a suíte completa é para antes de finalizar e para o CI.
- Não leia a suíte inteira: abra o teste da área e, se falhar, leia só o que
  falhou.
- Sem snapshot e sem `test:coverage` no chat.
- Mudança puramente visual: valide no navegador, não crie teste.
- Proibido `sleep`/timeout fixo; use `findBy*` e `waitFor`.

## Git

- Conventional Commits em português, imperativo e minúsculo:
  `feat(posts): adiciona filtro por título`.
- Um assunto por commit; escopo é a feature ou a camada.
- Não commitar `.env`, `dist/` ou `coverage/`.

## Definition of Done

- [ ] Rota registrada com `lazyPage` + `handle.title`
- [ ] Loading, erro (com retry) e vazio tratados
- [ ] Dados via service + `queryKeys`, com `signal`
- [ ] Sem `any` nem cast para calar o compilador
- [ ] `label`/`aria-*` nos controles novos
- [ ] Teste do fluxo e `npm run check` verde
- [ ] UI testada no navegador em aba nova

## Antipadrões

`useEffect` para buscar dados; `fetch`/`axios` na página; query key solta;
primitiva copiada de uma página; import de feature irmã; storage key espalhada;
segredo em `VITE_*`; duplicar layout em vez de usar `AppShell`; teste batendo na
rede.

## Pare e pergunte

Dependência nova; mudança no formato de erro da API; mudança em auth, permissões
ou sessão; quebra de rota pública; mudança em CI ou deploy; troca de storage key;
remoção de arquivo grande.

## Armadilhas conhecidas

- `lazyPage` exige `export default`; página com export nomeado não carrega.
- MSW 3 usa `onUnhandledFrame` (não `onUnhandledRequest`).
- `vitest.config.ts` importa `./vite.config.ts` com extensão.
- `import.meta.env` é substituído em build; não existe leitura de env em runtime.
- Build de produção exige `VITE_API_URL`; sem ela o Vite falha antes do `dist/`.
- jsdom não tem `matchMedia`; mocke só se o teste tocar no tema.
- StrictMode roda efeitos duas vezes em dev; não "conserte" isso com `ref`.
- `recharts` está no chunk lazy do dashboard; não importe gráfico em página
  pública.
- Ao renomear, a chave de tema muda em `config/app.ts` **e** no inline do
  `index.html`; use `npm run rename` em vez de editar à mão.
- Não importe Zod em módulo do caminho inicial (ex.: `lib/env`): ele entra no
  primeiro load. Validação de env é manual; Zod fica nos formulários (lazy).
- Os marcadores `// modules:` em `query-keys.ts`, `handlers.ts` e
  `eslint.config.js` são usados pelo `npm run module`; não remova.
- `public/mockServiceWorker.js` precisa ser regerado após atualizar o MSW.
- Script de scaffold não altera o router: cole a rota impressa manualmente.
