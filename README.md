# React + TypeScript + Vite Template

Template de frontend com React 19, TypeScript, Vite e ferramentas prontas para produção.

## Stack

- [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite 8](https://vite.dev) com HMR
- [Tailwind CSS v4](https://tailwindcss.com) via plugin nativo do Vite
- [React Router v7](https://reactrouter.com) em data mode (`createBrowserRouter`)
- [TanStack Query v5](https://tanstack.com/query) para estado assíncrono/servidor
- [Axios](https://axios-http.com) com instância configurada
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
├── components/   # componentes globais (navbar, footer) + shared/ para compartilhados
├── layouts/      # layout por área: public, auth, admin e user
├── pages/
│   ├── public/   # páginas abertas do site
│   ├── auth/     # login, registro
│   ├── user/     # painel do usuário (protegido por requireAuth)
│   ├── admin/    # painel administrativo (protegido por requireAdmin)
│   └── error/    # errorElement global
├── hooks/        # hooks customizados (ex.: usePosts)
├── lib/          # infraestrutura (api.ts, query-client.ts, auth.ts)
├── services/     # camada de acesso ao backend (ex.: posts-service.ts)
├── main.tsx      # entrypoint (providers)
├── router.tsx    # definição de rotas
└── index.css     # Tailwind
```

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
