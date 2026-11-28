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

## 2. Subpasta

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

## 3. Fallback de SPA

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

## 4. Preview por PR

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

## 5. Cache

- `/assets/*` tem hash no nome: `Cache-Control: public, max-age=31536000, immutable`.
- `index.html` não tem hash: `Cache-Control: no-cache` para pegar deploy novo.
- Vendors (`react`, `router`, `query`, `http`, `validation`) ficam em chunks
  próprios: uma mudança de app não invalida o cache deles.
- Não cacheie `_redirects`/`vercel.json` por muito tempo.

## 6. Checklist pós-deploy

- [ ] `/` carrega sem erro no console.
- [ ] Deep link direto (ex.: `/admin/posts`) abre o app, não 404.
- [ ] Reload em qualquer rota mantém a página.
- [ ] Em subpasta, assets vêm de `/<base>/assets/...`.
- [ ] Login demo funciona e o tema escuro persiste depois do reload.
- [ ] Uma chamada real para a API retorna 200 (aba Network).

## 7. Rollback

O deploy é só um conjunto de arquivos: mantenha o `dist/` da última versão boa
(ou o release anterior do host) e republique. Nada no front guarda estado de
banco.
