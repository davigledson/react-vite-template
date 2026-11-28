const DEV_API_URL_FALLBACK = 'https://jsonplaceholder.typicode.com'
const DEFAULT_AUTH_URL = '/api/v1'
const DEFAULT_API_TIMEOUT_MS = 10_000

function fail(message: string): never {
  throw new Error(`[env] ${message}`)
}

function readApiUrl(): string {
  const value = import.meta.env.VITE_API_URL

  if (!value) {
    if (!import.meta.env.DEV) {
      fail(
        'VITE_API_URL é obrigatória em produção. Copie .env.example para .env ou defina a variável no build.',
      )
    }

    console.warn(
      `[env] VITE_API_URL não definida; usando o fallback de desenvolvimento (${DEV_API_URL_FALLBACK}).`,
    )
    return DEV_API_URL_FALLBACK
  }

  try {
    new URL(value)
  } catch {
    fail(`VITE_API_URL deve ser uma URL válida (recebido: "${value}").`)
  }

  return value
}

function readApiTimeout(): number {
  const raw = import.meta.env.VITE_API_TIMEOUT
  if (!raw) return DEFAULT_API_TIMEOUT_MS

  const value = Number(raw)
  if (!Number.isInteger(value) || value <= 0) {
    fail(`VITE_API_TIMEOUT deve ser um inteiro positivo (recebido: "${raw}").`)
  }

  return value
}

/**
 * Base da API de autenticação. O padrão é relativo para funcionar com o proxy
 * de desenvolvimento e com front/API no mesmo host (cookie same-site).
 */
function readAuthUrl(): string {
  const raw = import.meta.env.VITE_AUTH_URL?.trim()
  const value = (raw || DEFAULT_AUTH_URL).replace(/\/+$/, '')

  if (value.startsWith('/')) return value

  try {
    new URL(value)
  } catch {
    fail(`VITE_AUTH_URL deve ser uma URL absoluta ou um caminho iniciado por "/".`)
  }

  return value
}

export const env = {
  apiUrl: readApiUrl(),
  apiTimeout: readApiTimeout(),
  authUrl: readAuthUrl(),
} as const
