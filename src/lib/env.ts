const DEV_API_URL_FALLBACK = 'https://jsonplaceholder.typicode.com'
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

export const env = {
  apiUrl: readApiUrl(),
  apiTimeout: readApiTimeout(),
} as const
