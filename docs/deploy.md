# Deploy

O build gera uma SPA estática em `dist/`. Qualquer host de arquivos serve, desde
que todo caminho desconhecido devolva `index.html`.

## 1. Antes do build

```bash
npm run check
```

Defina a API **no momento do build**:

```bash
VITE_API_URL=https://api.exemplo.com npm run build
```

`VITE_*` é embutida no bundle em tempo de build; trocar a API depois exige
rebuild. Sem `VITE_API_URL`, o build de produção falha antes de gerar `dist/`
(ver `vite.config.ts`) em vez de apontar para o JSONPlaceholder.

## 2. Docker (servidor próprio)

O repositório tem `Dockerfile` (build Node + runtime nginx sem privilégios) e a
config em `docker/nginx.conf`. A imagem serve o `dist/` em `:8080`, com fallback
de SPA, `/healthz`, cache imutável em `/assets/` e `no-cache` no `index.html`.

```bash
docker build \
  --build-arg VITE_API_URL=https://app.exemplo.com/api/v1 \
  -t ghcr.io/org/front:2026-11-28 .
```

Build args (todos embutidos no bundle):

| Arg                | Padrão    | Uso                                                   |
| ------------------ | --------- | ----------------------------------------------------- |
| `VITE_API_URL`     | —         | obrigatória no build de produção                      |
| `VITE_AUTH_URL`    | `/api/v1` | caminho relativo quando front e API dividem o domínio |
| `VITE_API_TIMEOUT` | `10000`   | timeout do axios em ms                                |
| `VITE_BASE_PATH`   | `/`       | subpasta (`/app/`)                                    |

Smoke local:

```bash
docker run --rm -p 127.0.0.1:3010:8080 ghcr.io/org/front:2026-11-28
curl -fsS http://127.0.0.1:3010/healthz
curl -sSI http://127.0.0.1:3010/admin/posts | head -5
```

### Mesmo domínio da API

Para o cookie `HttpOnly` com `SameSite=Strict`, o navegador precisa ver front e
API no mesmo origin. O desenho recomendado é um nginx no host:

```text
https://app.exemplo.com/
├── /api/*  → 127.0.0.1:8080  (API)
└── /*      → 127.0.0.1:3010  (container do front)
```

O container do front **não** proxia `/api`: o roteamento fica no nginx do host,
que assim enxerga o IP real do cliente (rate limit) e preserva `Host`/`Origin`.
O server block completo está no `deploy.md` do template de backend.

### Deploy automático

`VITE_*` é build-time: cada ambiente precisa da sua imagem. O fluxo comum é o CI
buildar e publicar (tag por commit e por ambiente) e o servidor só fazer
`pull`:

```bash
IMAGE=ghcr.io/org/front:2026-11-28
docker pull "$IMAGE"
```

Se o compose de deploy do backend estiver ao lado, o front entra pelo perfil
`front`:

```bash
docker compose --project-directory . -f docker/compose.deploy.yml \
  --profile front up -d front
```

Não builde a imagem no servidor de produção de 2 GB: `node` + `vite` usam cerca
de 1 GB de RAM e competem com o Postgres e a API.

## 3. Subpasta

Para publicar em `https://exemplo.com/app/`:

```bash
VITE_BASE_PATH=/app/ npm run build
```

- `vite.config.ts` normaliza o valor para `/app/` e usa como `base`.
- `app/router.tsx` usa `import.meta.env.BASE_URL` como `basename`, então as
  rotas internas continuam funcionando.
- O `index.html` e os assets passam a ser servidos a partir de `/app/`.
- `_redirects`/`vercel.json` continuam valendo para a raiz do domínio; se o host
  publicar só a subpasta, ajuste o caminho conforme o provedor.

## 4. Fallback de SPA

Sem fallback, abrir direto `https://exemplo.com/admin/posts` devolve 404 porque
esse arquivo não existe no servidor.

### Netlify / Cloudflare Pages

`public/_redirects` já está no repositório e vai para `dist/`:

```text
/* /index.html 200
```

### Vercel

`vercel.json` na raiz:

```json
{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
```

### nginx

```nginx
server {
  listen 80;
  root /usr/share/nginx/html;
  index index.html;

  location /assets/ {
    add_header Cache-Control "public, max-age=31536000, immutable";
  }

  location = /index.html {
    add_header Cache-Control "no-cache";
  }

  location / {
    try_files $uri $uri/ /index.html;
  }
}
```

### GitHub Pages

- Use `VITE_BASE_PATH=/<repo>/` no build.
- Copie `dist/index.html` para `dist/404.html` (fallback do Pages).
- Não há automação no CI para isso neste template.

## 5. Preview por PR

Preview por PR não é biblioteca: é recurso do host.

- **Vercel / Netlify / Cloudflare Pages**: ao conectar o repositório, cada pull
  request ganha uma URL própria. O `vercel.json` e o `public/_redirects` já
  cobrem o fallback de SPA.
- **GitHub Pages**: não tem preview por PR nativo; exige workflow que publique
  o `dist/` de cada branch em um caminho separado.
- **VPS próprio**: publicar por PR dá trabalho (nginx/Caddy + CI); normalmente
  não compensa.

Se não houver preview, use o checklist do pull request com screenshot e passos
de teste.

## 6. Cache

- `/assets/*` tem hash no nome: `Cache-Control: public, max-age=31536000, immutable`.
- `index.html` não tem hash: `Cache-Control: no-cache` para pegar deploy novo.
- Vendors (`react`, `router`, `query`, `http`, `validation`) ficam em chunks
  próprios: uma mudança de app não invalida o cache deles.
- Não cacheie `_redirects`/`vercel.json` por muito tempo.

## 7. Checklist pós-deploy

- [ ] `/` carrega sem erro no console.
- [ ] Deep link direto (ex.: `/admin/posts`) abre o app, não 404.
- [ ] Reload em qualquer rota mantém a página.
- [ ] Em subpasta, assets vêm de `/<base>/assets/...`.
- [ ] Login demo funciona e o tema escuro persiste depois do reload.
- [ ] Uma chamada real para a API retorna 200 (aba Network).
- [ ] Em Docker: `/healthz` responde `ok` e o processo roda como `nginx` (uid 101).
- [ ] Em Docker: `/assets/*` responde com `Cache-Control: immutable` e `index.html`
      com `no-cache`.
- [ ] Em Docker com API no mesmo domínio, o cookie aparece como `HttpOnly`,
      `Secure`, `SameSite=Strict` e `Path=/api/v1/auth`.

## 8. Rollback

O deploy é só um conjunto de arquivos: mantenha o `dist/` da última versão boa
(ou o release anterior do host) e republique. Nada no front guarda estado de
banco.
