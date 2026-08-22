# React + TypeScript + Vite Template

Template de frontend com React 19, TypeScript, Vite e ferramentas prontas para produção.

## Stack

- [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite 8](https://vite.dev) com HMR
- [Tailwind CSS v4](https://tailwindcss.com) via plugin nativo do Vite, com modo escuro
- [React Router v7](https://reactrouter.com) em data mode (`createBrowserRouter`) com rotas protegidas por loader
- [TanStack Query v5](https://tanstack.com/query) para estado assíncrono/servidor
- [Axios](https://axios-http.com) com instância configurada e camada de services
- [Recharts](https://recharts.org) para gráficos (demo no dashboard admin)
- [@react-pdf/renderer](https://react-pdf.org) para geração de PDFs no cliente
- [React Hook Form](https://react-hook-form.com) + [Zod](https://zod.dev) para formulários com validação por schema
- [Lucide React](https://lucide.dev) para ícones
- [React Hot Toast](https://react-hot-toast.com) para notificações
- Context API: `AuthContext` (sessão) e `ThemeContext` (tema claro/escuro)
- [ESLint](https://eslint.org) + [Prettier](https://prettier.io)

## Scripts

```bash
npm run dev           # servidor de desenvolvimento
npm run build         # type-check + build de produção
npm run lint          # ESLint
npm run format        # formata com Prettier
npm run format:check  # verifica formatação (CI)
npm run preview       # serve o build de produção
```

## Path alias

O alias `@/` aponta para `src/`:

```ts
import { api } from '@/lib/api'
```

Configurado em `vite.config.ts` e `tsconfig.app.json`.

## Variáveis de ambiente

Copie `.env.example` para `.env` e ajuste conforme necessário:

```
VITE_API_URL=https://jsonplaceholder.typicode.com
```

Variáveis precisam do prefixo `VITE_` e são tipadas em `src/vite-env.d.ts`.

## Estrutura

```
src/
├── components/   # componentes globais (Navbar, Footer) + shared/ para compartilhados
├── contexts/     # AuthContext (sessão) e ThemeContext (modo escuro)
├── layouts/      # layout por área: Public, Auth, Admin e User (PascalCase)
├── pages/
│   ├── public/   # páginas abertas do site
│   ├── auth/     # login, registro
│   ├── user/     # painel do usuário (protegido por requireAuth)
│   ├── admin/    # painel administrativo com dashboard (protegido por requireAdmin)
│   └── error/    # errorElement global
│   cada pasta de página contém seus próprios components/
├── hooks/        # hooks customizados (useAuth, useLogin, useLogout, useTheme, usePosts)
├── lib/          # infraestrutura (api.ts, query-client.ts)
├── services/     # camada de domínio/backend no padrão <nome>.service.ts (auth.service.ts, posts.service.ts)
├── main.tsx      # entrypoint (providers: Theme > Auth > QueryClient)
├── router.tsx    # definição de rotas por área
├── routes/       # guards em componente: ProtectedRoute e PublicRoute
└── index.css     # Tailwind + variante dark
```

## Autenticação e áreas

- Sessão stub em `localStorage`, gerenciada por `AuthContext` (`useAuth`)
- Guards no nível do loader em `src/services/auth.service.ts`:
  - `requireAuth`: protege `/user`
  - `requireAdmin`: protege `/admin` (exige role `admin`)
- Guards em componente em `src/routes/` (camada extra, baseada no `AuthContext`):
  - `ProtectedRoute`: exige sessão; aceita prop `role` para restringir por papel
  - `PublicRoute`: impede acesso a `/login` quando já autenticado
- Demo de login em `/login` (entrar como usuário ou admin)

## Modo escuro

Alternável pelo botão na navbar/painéis. Implementado com classe `.dark` no `<html>`
via `@custom-variant` do Tailwind v4 e persistência no localStorage (`ThemeContext`).

## Exemplo de CRUD

- O módulo `src/pages/admin/posts/` é autocontido: a tabela genérica (`Table`) e as
  primitivas de formulário (`Form`, com `Input`/`Textarea` prontas para react-hook-form)
  vivem em seu `components/`
- Fluxo completo contra a JSONPlaceholder:
  - `/admin/posts` — listagem com a tabela
  - `/admin/posts/new` — criação (react-hook-form + zod)
  - `/admin/posts/:id/edit` — edição com dados pré-carregados

## Expanding the ESLint configuration

Para aplicações em produção, habilite regras com type-aware linting:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      tseslint.configs.recommendedTypeChecked,
      // ou tseslint.configs.strictTypeChecked para mais rigor
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
])
```
