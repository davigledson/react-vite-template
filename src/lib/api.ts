import axios from 'axios'

import { env } from '@/lib/env'

export interface ProblemDetails {
  type?: string
  title?: string
  status?: number
  detail?: string
  instance?: string
  errors?: Record<string, string[]>
}

interface ApiErrorOptions {
  status?: number
  problem?: ProblemDetails
}

export class ApiError extends Error {
  readonly status?: number
  readonly problem?: ProblemDetails

  constructor(message: string, options: ApiErrorOptions = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = options.status
    this.problem = options.problem
  }

  get fields(): Record<string, string[]> {
    return this.problem?.errors ?? {}
  }
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError
}

type TokenGetter = () => string | null | undefined

let getAuthToken: TokenGetter = () => null

/**
 * Registra como o token de acesso é obtido. Assim o template fica agnóstico
 * de JWT, cookie ou provider de identidade.
 */
export function setAuthTokenGetter(getter: TokenGetter): void {
  getAuthToken = getter
}

function toProblemDetails(data: unknown): ProblemDetails | undefined {
  if (!data || typeof data !== 'object') return undefined

  const candidate = data as ProblemDetails
  if (typeof candidate.title !== 'string' && typeof candidate.detail !== 'string') {
    return undefined
  }
  return candidate
}

function toApiError(error: unknown): ApiError {
  if (isApiError(error)) return error

  if (axios.isAxiosError(error)) {
    const problem = toProblemDetails(error.response?.data)
    const message = problem?.detail ?? problem?.title ?? error.message
    return new ApiError(message, { status: error.response?.status, problem })
  }

  if (error instanceof Error) return new ApiError(error.message)

  return new ApiError('Falha inesperada na requisição')
}

export const api = axios.create({
  baseURL: env.apiUrl,
  timeout: env.apiTimeout,
})

api.interceptors.request.use((config) => {
  const token = getAuthToken()
  if (token) config.headers.set('Authorization', `Bearer ${token}`)
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error: unknown) => Promise.reject(toApiError(error)),
)
