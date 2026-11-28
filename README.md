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
- [Zod](https://zod.dev) para validação de formulários e das variáveis de ambiente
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
npm run test:coverage # Vitest com cobertura
npm run check         # typecheck + lint + formatação + testes
npm run check:full    # check + build
npm run preview       # serve o build de produção
```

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
```

- Variáveis precisam do prefixo `VITE_` e são tipadas em `src/vite-env.d.ts`.
- `src/lib/env.ts` valida tudo com Zod no boot. Sem `VITE_API_URL` em
  desenvolvimento, cai no fallback do JSONPlaceholder com aviso no console; em
  produção o app falha na inicialização em vez de apontar para o lugar errado.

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
│   │                     # EmptyState, ErrorState, Skeleton, button-styles
│   └── layout/           # AppShell, Navbar, Footer, Sidebar, ThemeToggle
├── config/               # app.ts (nome, storageKeys) e navigation.ts (nav)
├── features/             # domínio, agrupado por feature
│   ├── auth/             # session, AuthProvider, useAuth/useLogin/useLogout
│   └── posts/            # posts.service.ts + hooks
├── layouts/              # RootLayout, PublicLayout e AuthLayout
├── lib/                  # api.ts, env.ts, query-client.ts, query-keys.ts,
│                         # format.ts e cn.ts
├── pages/                # composição; cada pasta tem seus componentes locais
│   ├── admin/            # dashboard, posts, users
│   ├── auth/             # login
│   ├── error/            # ErrorPage (errorElement) e NotFoundPage (rota *)
│   ├── public/           # home e about
│   └── user/             # profile e settings
└── routes/               # guards.ts, ProtectedRoute e PublicRoute
```

### Regra de dependência

| De                                    | Pode importar                                        | Não pode                                   |
| ------------------------------------- | ---------------------------------------------------- | ------------------------------------------ |
| `pages/**`                            | `features/*`, `components/*`, `lib/*`, `config/*`    | —                                          |
| `features/<x>`                        | `features/<x>`, `lib/*`, `components/ui`, `config/*` | `pages/**`, `features/<y>`                 |
| `components/ui` e `components/layout` | `lib/*`, `config/*`                                  | `features/**`, `pages/**`                  |
| `lib/**`                              | `lib/**`, `config/*`                                 | `features/**`, `pages/**`, `components/**` |

`pages/` é a camada de composição: uma página pode importar hooks e services de
várias features. Se duas features precisam da mesma coisa, ela sobe para `lib/`
(infra) ou para a feature dona do conceito. A única exceção consciente é
`components/layout` importar `features/auth`, porque o chrome do app mostra a
sessão.

## Como adicionar uma feature

1. Crie `src/features/<nome>/<nome>.service.ts` com as chamadas de API.
2. Crie os hooks do TanStack Query em `src/features/<nome>/` usando
   `queryKeys` de `src/lib/query-keys.ts` (adicione a chave lá).
3. Crie a página em `src/pages/<area>/<nome>/` e os componentes específicos em
   `pages/<area>/<nome>/components/`.
4. Registre a rota em `src/app/router.tsx` com `lazyPage(...)` e
   `handle: { title: '...' }`.
5. Se precisar de item de menu, adicione em `src/config/navigation.ts`.
6. Se a rota for protegida, use `loader: requireAuth`/`requireAdmin` e o
   `<ProtectedRoute>` com o papel exigido.

## Autenticação

- A sessão é um stub em `localStorage` gerenciado por `AuthProvider`
  (`src/features/auth/`), sincronizado entre abas.
- Guards de loader em `src/routes/guards.ts`: `requireAuth` protege `/user` e
  `requireAdmin` protege `/admin`.
- Guards de componente em `src/routes/`: `ProtectedRoute` (aceita `role`) e
  `PublicRoute` (impede `/login` com sessão ativa).
- Demo de login em `/login` (entrar como usuário ou admin).
- Para plugar uma API real, use `setAuthTokenGetter` de `src/lib/api.ts` e troque
  o conteúdo de `session.ts`. Guards de cliente são conveniência de UI; a
  autorização de verdade é sempre no servidor.

## Camada de API

- `src/lib/api.ts` cria a instância do Axios com `baseURL` e timeout validados.
- Erros são normalizados em `ApiError` (`status`, `problem`, `fields`), incluindo
  o formato `application/problem+json` quando a API usar RFC 9457.
- Queries passam o `AbortSignal` do TanStack Query para cancelar requisições
  obsoletas.
- `queryKeys` centraliza as chaves de cache em `src/lib/query-keys.ts`.

## Testes

- Stack: [Vitest](https://vitest.dev) + jsdom + [Testing Library](https://testing-library.com)
  - [MSW](https://mswjs.io).
- Configuração em `vitest.config.ts`; setup em `src/test/setup.ts`.
- MSW roda com `onUnhandledFrame: 'error'`: teste que chamar uma URL não mockada
  falha em vez de bater na rede. Handlers padrão em `src/test/msw/handlers.ts` e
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

O CI (`.github/workflows/ci.yml`) roda `typecheck`, `lint`, `format:check`,
`test` e `build` em push para `main` e em pull request. Localmente, o comando
equivalente é `npm run check` (ou `npm run check:full` para incluir o build).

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
