# Decisões

ADRs curtos das escolhas que alguém pode querer mudar. Cada um registra o
contexto, a decisão e a consequência.

## ADR 001 — Página é `export default`

- **Contexto**: as rotas usam `lazy` do React Router, que espera um componente
  nomeado no módulo lazy.
- **Decisão**: páginas em `pages/` usam `export default`; o helper `lazyPage`
  mapeia o default para `Component`. Componentes comuns continuam com export
  nomeado.
- **Consequência**: importar página exige `import Page from ...`; não há export
  nomeado duplicado.

## ADR 002 — Tailwind puro, sem `clsx`/`cva`

- **Contexto**: template deve ter poucas dependências e ser fácil de entender.
- **Decisão**: classes condicionais via `cn()` (`src/lib/cn.ts`), variantes por
  objeto (`button-styles.ts`) e override por `className`.
- **Consequência**: sem `tailwind-merge`, classes conflitantes não são
  resolvidas. Para mudar padding/fonte, crie uma variante/size em vez de
  sobrescrever por `className`.

## ADR 003 — Sessão demo em `localStorage`

> Substituído pelo ADR 008: o access token agora fica em memória e o refresh é
> cookie `HttpOnly`.

- **Contexto**: o template precisa de áreas protegidas sem definir um provedor
  de identidade.
- **Decisão**: `features/auth/session.ts` guarda um `SessionUser` mínimo;
  guards de loader e de componente protegem as rotas.
- **Consequência**: guards são conveniência de UI; autorização real é no
  servidor. Para API real, troque `session.ts` e registre
  `setAuthTokenGetter` em `lib/api.ts`.

## ADR 004 — Env validado sem Zod

- **Contexto**: Zod no `lib/env` arrastava a biblioteca para o primeiro load,
  porque a home importa `lib/api` → `lib/env`.
- **Decisão**: validar `VITE_API_URL` e `VITE_API_TIMEOUT` manualmente; o build
  de produção falha sem a URL. Zod fica nos formulários (chunk lazy).
- **Consequência**: validação de env é explícita e sem dependência; novas
  variáveis exigem código em `env.ts`, não um schema.

## ADR 005 — MSW nos testes e em dev

- **Contexto**: desenvolver depende do backend e os testes precisam de rede
  determinística.
- **Decisão**: uma fonte de handlers em `src/mocks`; `setupServer` nos testes e
  `setupWorker` no navegador, atrás de `VITE_ENABLE_MOCKS` e `import.meta.env.DEV`.
- **Consequência**: teste falha em request não mockada (`error`); dev segue para
  a API real (`bypass`). O worker não entra no bundle de produção.

## ADR 006 — Vendors em chunks separados

- **Contexto**: um único entry grande fazia toda mudança de app invalidar o
  cache de React, Router, Query e axios.
- **Decisão**: `advancedChunks` do Rolldown separa `react`, `router`, `query`,
  `http` e `validation`.
- **Consequência**: mais requisições no primeiro load, mas cache estável entre
  deploys. Não importe biblioteca pesada no caminho inicial sem medir.

## ADR 007 — Scaffold e rename sem dependência

- **Contexto**: gerar feature e renomear o projeto são tarefas repetitivas.
- **Decisão**: scripts Node puros (`scripts/module.mjs`, `scripts/rename.mjs`),
  usando marcadores `// modules:` para inserções idempotentes.
- **Consequência**: zero dependência; o scaffold não edita o router (imprime o
  snippet) e o rename não reescreve histórico do git.

## ADR 008 — Access em memória e refresh em cookie `HttpOnly`

- **Contexto**: o backend emite o access token no corpo e o refresh em cookie
  `HttpOnly`. Guardar qualquer um dos dois em `localStorage` expõe a credencial
  a XSS e sobrevive ao fechamento da aba.
- **Decisão**: `features/auth/token.ts` guarda o access token apenas em memória.
  `authApi` usa `withCredentials: true`; o refresh é um cookie que o JavaScript
  não lê. No boot e em 401, `AuthProvider`/interceptor chamam `/auth/refresh`,
  com single-flight e Web Locks entre abas. Login/logout cruzam abas por
  `BroadcastChannel`, sem transportar token.
- **Consequência**: reload recupera a sessão pelo cookie; o servidor precisa
  emitir cookie same-site (`SameSite=Strict`) e CORS com credenciais. Front e
  API em sites diferentes exigem `SameSite=None; Secure` + CSRF. O access token
  some no reload e é reemitido pelo refresh.
