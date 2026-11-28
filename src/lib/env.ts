import { z } from 'zod'

const DEV_API_URL_FALLBACK = 'https://jsonplaceholder.typicode.com'

const rawApiUrl =
  import.meta.env.VITE_API_URL ?? (import.meta.env.DEV ? DEV_API_URL_FALLBACK : undefined)

if (import.meta.env.DEV && !import.meta.env.VITE_API_URL) {
  console.warn(
    `[env] VITE_API_URL não definida; usando o fallback de desenvolvimento (${DEV_API_URL_FALLBACK}).`,
  )
}

const envSchema = z.object({
  VITE_API_URL: z.url({ error: 'VITE_API_URL deve ser uma URL válida' }),
  VITE_API_TIMEOUT: z.coerce.number().int().positive().default(10_000),
})

const parsed = envSchema.safeParse({
  VITE_API_URL: rawApiUrl,
  VITE_API_TIMEOUT: import.meta.env.VITE_API_TIMEOUT,
})

if (!parsed.success) {
  const details = parsed.error.issues
    .map((issue) => `- ${issue.path.join('.') || '(raiz)'}: ${issue.message}`)
    .join('\n')
  throw new Error(`[env] Configuração inválida:\n${details}`)
}

export const env = {
  apiUrl: parsed.data.VITE_API_URL,
  apiTimeout: parsed.data.VITE_API_TIMEOUT,
} as const
