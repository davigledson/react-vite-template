# React + TypeScript + Vite Template

Template de frontend com React 19, TypeScript, Vite e ferramentas prontas para
produção. A estrutura é organizada por camadas com dono claro: `features/` para
domínio, `components/ui` para primitivas, `components/layout` para o chrome do
app, `pages/` para composição e `lib/` para infraestrutura.

## Stack

- [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org) em modo `strict`
- [Vite 8](https://vite.dev) com HMR e rotas lazy
- [Tailwind CSS v4](https://tailwindcss.com) via plugin nativo do Vite, com modo escuro
- [React Router v7](https://reactrouter.com) em data mode (`createBrowserRouter`) com rotas protegidas por loader
- [TanStack Query v5](https://tanstack.com/query) para estado assíncrono/servidor
- [Axios](https://axios-http.com) com instância configurada, erro tipado e token plugável
- [Zod](https://zod.dev) para validação de formulários
- [React Hook Form](https://react-hook-form.com) para formulários
- [Recharts](https://recharts.org) para gráficos (demo no dashboard admin)
- [Lucide React](https://lucide.dev) para ícones
- [React Hot Toast](https://react-hot-toast.com) para notificações
- [ESLint](https://eslint.org) + [Prettier](https://prettier.io)

## Scripts

```bash
npm run dev           # servidor de desenvolvimento
npm run build         # type-check + build de produção
npm run typecheck     # só o type-check (tsc -b)
npm run lint          # ESLint
npm run lint:fix      # ESLint com --fix
npm run format        # formata com Prettier
npm run format:check  # verifica formatação (CI)
npm run test          # Vitest (uma execução)
npm run test:watch    # Vitest em watch
npm run test:related  # só testes afetados pelos arquivos informados
npm run test:loop     # test:related com saída mínima (uso com agente)
npm run test:coverage # Vitest com cobertura
npm run check         # typecheck + lint + formatação + testes
npm run check:full    # check + build
npm run module <nome> [area] # esqueleto de feature/página
npm run rename <nome> # renomeia o projeto a partir do template
npm run preview       # serve o build de produção
```

## Primeiros 30 minutos

```bash
npm ci
cp .env.example .env
npm run dev        # http://localhost:3010
```

1. **Onde as coisas ficam**: `features/` (domínio), `components/ui` (primitivas),
   `components/layout` (chrome), `pages/` (composição), `lib/` (infra). A tabela
   de dependência oficial está no [`AGENTS.md`](./AGENTS.md).
2. **Conferir a base**: `npm run check` (typecheck, lint, formatação, 20 testes).
3. **Criar uma feature**: `npm run module comments admin` e siga o que o script
   imprime (rota e item de menu).
4. **Desenvolver sem backend**: `VITE_ENABLE_MOCKS=true npm run dev` (ver
   “Mocks em desenvolvimento”).
5. **Decisões**: `docs/decisions.md` explica por que página é default export,
   por que Tailwind puro, por que o access token fica em memória, entre outras.
6. **Antes do PR**: `npm run check` de novo e valide a tela no navegador.

## Path alias

O alias `@/` aponta para `src/`:

```ts
import { api } from '@/lib/api'
import { usePosts } from '@/features/posts/usePosts'
import { Button } from '@/components/ui/Button'
```

Configurado em `vite.config.ts` e `tsconfig.app.json`.

## Variáveis de ambiente

Copie `.env.example` para `.env`:

```
VITE_API_URL=https://jsonplaceholder.typicode.com
VITE_API_TIMEOUT=10000
VITE_AUTH_URL=/api/v1
# VITE_BASE_PATH=/app/   # deploy em subpasta
```

- Variáveis precisam do prefixo `VITE_` e são tipadas em `src/vite-env.d.ts`.
- `src/lib/env.ts` valida as variáveis no boot sem dependência extra: Zod fica
  só nos formulários, fora do bundle inicial. Sem `VITE_API_URL` em
  desenvolvimento, cai no fallback do JSONPlaceholder com aviso no console; em
  produção o build falha antes de gerar `dist/` em vez de apontar para o lugar
  errado.
- `VITE_AUTH_URL` é a base da API de autenticação. O padrão relativo
  `/api/v1` usa o proxy do Vite (`/api` → `127.0.0.1:8080`) e, em produção,
  exige front e API no mesmo host. Para API em outro site, use a URL absoluta
  e configure CORS/SameSite no backend.
- `VITE_BASE_PATH` é lida no build e usada como `base` do Vite e `basename` do
  Router. Veja `docs/deploy.md`.

## Estrutura

```text
src/
├── main.tsx              # entrypoint: AppProviders + RouterProvider
├── app/                  # bootstrap da aplicação
│   ├── providers.tsx     # Theme > Auth > QueryClient > Toaster
│   ├── router.tsx        # rotas em data mode, com lazy e handle.title
│   ├── lazy.ts           # adapta "export default Page" para o lazy do Router
│   └── theme/            # ThemeProvider + useTheme
├── components/
│   ├── ui/               # primitivas: Button, Input, Textarea, Table,
│   │                     # EmptyState, ErrorState, Skeleton, PageLoader, button-styles
│   └── layout/           # AppShell, Navbar, Footer, Sidebar, ThemeToggle
├── config/               # app.ts (nome, storageKeys) e navigation.ts (nav)
├── features/             # domínio, agrupado por feature
│   ├── auth/             # session, AuthProvider, useAuth/useLogin/useLogout
│   └── posts/            # posts.service.ts + hooks
├── layouts/              # RootLayout, PublicLayout e AuthLayout
├── lib/                  # api.ts, env.ts, query-client.ts, query-keys.ts,
│                         # format.ts e cn.ts
├── mocks/                # handlers, server (testes) e worker (dev)
├── pages/                # composição; cada pasta tem seus componentes locais
│   ├── admin/            # dashboard, posts, users
│   ├── auth/             # login
│   ├── error/            # ErrorPage (errorElement) e NotFoundPage (rota *)
│   ├── public/           # home e about
│   └── user/             # profile e settings
├── routes/               # guards.ts, ProtectedRoute e PublicRoute
└── test/                 # setup do Vitest e renderWithProviders
```

### Regra de dependência

A regra normativa (quem pode importar quem) está no [`AGENTS.md`](./AGENTS.md).
Em resumo: `pages/` é a camada de composição e pode usar várias features;
`features/<x>` não importa outra feature nem `pages`; `components/ui` não importa
domínio. Se duas features precisam da mesma coisa, ela sobe para `lib/` (infra)
ou para a feature dona do conceito. A única exceção consciente é
`components/layout` importar `features/auth`, porque o chrome do app mostra a
sessão.

## Como adicionar uma feature

O caminho curto é o scaffold:

```bash
npm run module comments          # área admin (padrão)
npm run module comments public   # admin | user | public
```

Ele cria service, hooks de leitura, página com loading/erro/vazio, teste com
MSW, chave em `query-keys`, fixture/handler em `src/mocks` e a zona do ESLint.
Depois é só ajustar os TODOs, colar a rota impressa em `src/app/router.tsx` e,
se quiser, o item em `src/config/navigation.ts`.

O passo a passo manual (quando precisar fugir do padrão):

1. Crie `src/features/<nome>/<nome>.service.ts` com as chamadas de API.
2. Crie os hooks do TanStack Query em `src/features/<nome>/` usando
   `queryKeys` de `src/lib/query-keys.ts` (adicione a chave lá).
3. Adicione a zona da nova feature em `eslint.config.js` (a regra de dependência
   é executada pelo ESLint).
4. Crie a página em `src/pages/<area>/<nome>/` e os componentes específicos em
   `pages/<area>/<nome>/components/`.
5. Registre a rota em `src/app/router.tsx` com `lazyPage(...)` e
   `handle: { title: '...' }`.
6. Se precisar de item de menu, adicione em `src/config/navigation.ts`.
7. Se a rota for protegida, use `loader: requireAuth`/`requireAdmin` e o
   `<ProtectedRoute>` com o papel exigido.

## Autenticação

- Login real em `/login` (e-mail + senha) contra `VITE_AUTH_URL`.
- O **access token fica em memória** (`features/auth/token.ts`), nunca em
  `localStorage`.
- O **refresh token é cookie `HttpOnly`** emitido pelo backend; o front não lê
  nem guarda o valor. `authApi` usa `withCredentials: true`.
- No boot e no reload, o `AuthProvider` chama `/auth/refresh` para recuperar a
  sessão. Um 401 em rota autenticada dispara um refresh e repete a requisição.
- O refresh é serializado entre abas com a Web Locks API; login/logout são
  propagados por `BroadcastChannel` sem transportar token.
- Guards de loader em `src/routes/guards.ts`: `requireAuth` e `requireAdmin`
  são assíncronos e tentam recuperar a sessão pelo cookie antes do redirect.
- Guards de componente em `src/routes/`: `ProtectedRoute` (aceita `role`) e
  `PublicRoute` (impede `/login` com sessão ativa).
- Guards de cliente são conveniência de UI; a autorização de verdade é sempre
  no servidor.

## Camada de API

- `src/lib/api.ts` cria `api` (domínio, Bearer) e `authApi` (autenticação, com
  `withCredentials` para o cookie), com `baseURL` e timeout validados.
- Erros são normalizados em `ApiError` (`status`, `problem`, `fields`), incluindo
  o formato `application/problem+json` quando a API usar RFC 9457.
- `configureAuth` liga o retry de 401 ao refresh; `setAuthTokenGetter` mantém o
  header `Authorization` sem acoplar `lib` à feature de auth.
- Queries passam o `AbortSignal` do TanStack Query para cancelar requisições
  obsoletas.
- `queryKeys` centraliza as chaves de cache em `src/lib/query-keys.ts`.

## Testes

- Stack: [Vitest](https://vitest.dev) + jsdom + [Testing Library](https://testing-library.com)
  - [MSW](https://mswjs.io).
- Configuração em `vitest.config.ts`; setup em `src/test/setup.ts`.
- MSW roda com `onUnhandledFrame: 'error'`: teste que chamar uma URL não mockada
  falha em vez de bater na rede. Handlers padrão em `src/mocks/handlers.ts` e
  `server.use(...)` para sobrescrever por teste.
- `src/test/render.tsx` expõe `renderWithProviders` (QueryClient novo +
  MemoryRouter) para testar páginas.
- Exemplos incluídos:
  - `src/routes/guards.test.ts` — redirects de `requireAuth`/`requireAdmin`
  - `src/features/auth/session.test.ts` — storage corrompido e indisponível
  - `src/features/posts/usePosts.test.tsx` — sucesso e erro normalizado em `ApiError`
  - `src/pages/admin/posts/PostsPage.test.tsx` — tabela, vazio e erro com retry
- Regra: fluxo novo ganha teste; página nova copia o modelo de
  `PostsPage.test.tsx`.
- No loop de desenvolvimento, rode só o relacionado com saída mínima:
  `npm run test:loop -- src/features/posts/usePost.ts` (ou `test:related` sem
  reporter). A suíte completa fica para antes de finalizar e para o CI.

O CI (`.github/workflows/ci.yml`) roda `typecheck`, `lint`, `format:check`,
`test` e `build` em push para `main` e em pull request. Localmente, o comando
equivalente é `npm run check` (ou `npm run check:full` para incluir o build).

## Mocks em desenvolvimento

O mesmo MSW dos testes pode interceptar no navegador para desenvolver sem
backend:

```bash
VITE_ENABLE_MOCKS=true npm run dev
```

- Handlers e fixtures ficam em `src/mocks/handlers.ts` (fonte única para dev e
  teste).
- Em dev, request não mockada segue para a API real (`onUnhandledFrame:
'bypass'`); nos testes ela falha (`error`), para pegar mock esquecido.
- O gate é `import.meta.env.DEV`: MSW não entra no bundle e o worker não é
  registrado em produção (ele pode aparecer em `dist/` como arquivo estático,
  sem ser baixado).
- `public/mockServiceWorker.js` é gerado por `npx msw init public --save`; regenere
  após atualizar o MSW.
- Se o worker “grudar” depois de mudar handlers, faça hard reload.

## Modo escuro

Alternável pelo botão na navbar/painéis. A classe `.dark` é aplicada no `<html>`
por um script inline em `index.html` **antes** do primeiro paint (sem flash) e
mantida pelo `ThemeProvider`, com persistência em `localStorage`. A chave fica em
`src/config/app.ts` e precisa estar igual no script inline.

## Exemplo de CRUD

- O módulo `src/pages/admin/posts/` é autocontido: `PostForm` é da página; a
  tabela e os campos de formulário são primitivas em `src/components/ui/`.
- Fluxo completo contra a JSONPlaceholder:
  - `/admin/posts` — listagem com loading, erro com retry e estado vazio
  - `/admin/posts/new` — criação (react-hook-form + zod)
  - `/admin/posts/:id/edit` — edição com dados pré-carregados e validação de id
- `UsersPage` e `SettingsForm` são demos estáticas e estão comentadas como tal.

## Acessibilidade

- Drawer de menu fecha com `Escape`, devolve o foco ao botão e expõe
  `aria-expanded`/`aria-controls`.
- `ThemeToggle` usa `aria-pressed`.
- Formulários têm `label` associado e `aria-invalid` nos campos com erro.

## Renomear o template

Para começar um projeto novo a partir do template:

```bash
npm run rename "Meu App"            # aplica
npm run rename "Meu App" -- --dry-run  # só mostra o que mudaria
```

O script deriva o slug (`meu-app`) e atualiza `package.json`,
`package-lock.json`, o `<title>` e a chave de tema em `index.html`,
`appConfig.name`/`storageKeys` em `src/config/app.ts` e o título de
`README.md`/`AGENTS.md`. Ele não mexe em git, `.env` nem favicon.

## Deploy

Build estático em `dist/` com fallback de SPA (`public/_redirects` e
`vercel.json`), ou imagem Docker com nginx sem privilégios (`Dockerfile` e
`docker/nginx.conf`, servindo em `:8080`). Subpasta via `VITE_BASE_PATH`. Passo
a passo, proxy same-origin, cache e checklist em
[`docs/deploy.md`](./docs/deploy.md).

## Licença

[MIT](./LICENSE).
