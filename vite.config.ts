import { fileURLToPath, URL } from 'node:url'

import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

function normalizeBasePath(value: string | undefined): string {
  if (!value || value === '/') return '/'
  return `/${value.replace(/^\/+|\/+$/g, '')}/`
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')

  if (mode === 'production' && !env.VITE_API_URL) {
    throw new Error(
      '[env] VITE_API_URL é obrigatória no build de produção. Defina a variável ou copie .env.example para .env.',
    )
  }

  return {
    base: normalizeBasePath(env.VITE_BASE_PATH),
    plugins: [react(), tailwindcss()],
    build: {
      rolldownOptions: {
        output: {
          // Separa vendors para o cache sobreviver a mudanças de app.
          advancedChunks: {
            groups: [
              {
                name: 'react',
                test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
              },
              {
                name: 'router',
                test: /node_modules[\\/]react-router[\\/]/,
              },
              {
                name: 'query',
                test: /node_modules[\\/]@tanstack[\\/]/,
              },
              {
                name: 'http',
                test: /node_modules[\\/](axios|follow-redirects)[\\/]/,
              },
              {
                name: 'validation',
                test: /node_modules[\\/](zod|@hookform)[\\/]/,
              },
            ],
          },
        },
      },
    },
    server: {
      port: 3010,
      // Mesmo host no navegador: cookie same-site e sem CORS no dev.
      // A API do backend roda em 8080 por padrão (just dev).
      proxy: {
        '/api': {
          target: 'http://127.0.0.1:8080',
          changeOrigin: false,
        },
      },
    },
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  }
})
