import axios from 'axios'
import type { AxiosInstance, InternalAxiosRequestConfig } from 'axios'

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
 * Registra como o token de acesso é obtido. O token fica em memória; o refresh
 * viaja em cookie HttpOnly e não passa por aqui.
 */
export function setAuthTokenGetter(getter: TokenGetter): void {
  getAuthToken = getter
}

interface AuthHandlers {
  /** Tenta renovar a sessão pelo cookie e atualiza o token em memória. */
  refresh: () => Promise<void>
  /** Chamado quando o refresh falha e a sessão local deixou de valer. */
  expired?: () => void
}

let authHandlers: AuthHandlers | null = null

/**
 * Liga o retry automático de 401 ao fluxo de refresh. O `AuthProvider` chama
 * isto no bootstrap; sem handler, o 401 sobe normalizado como `ApiError`.
 */
export function configureAuth(handlers: AuthHandlers | null): void {
  authHandlers = handlers
}

type RetriableConfig = InternalAxiosRequestConfig & { _retry?: boolean }

const AUTH_ENDPOINTS = ['/auth/login', '/auth/refresh', '/auth/logout']

function isAuthEndpoint(url: string | undefined): boolean {
  return AUTH_ENDPOINTS.some((endpoint) => url?.endsWith(endpoint))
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

function attachInterceptors(instance: AxiosInstance): void {
  instance.interceptors.request.use((config) => {
    const token = getAuthToken()
    if (token) config.headers.set('Authorization', `Bearer ${token}`)
    return config
  })

  instance.interceptors.response.use(
    (response) => response,
    async (error: unknown) => {
      if (!axios.isAxiosError(error)) {
        return Promise.reject(toApiError(error))
      }

      const config = error.config as RetriableConfig | undefined
      const handlers = authHandlers

      if (
        error.response?.status !== 401 ||
        config === undefined ||
        config._retry === true ||
        isAuthEndpoint(config.url) ||
        handlers === null
      ) {
        return Promise.reject(toApiError(error))
      }

      config._retry = true

      try {
        await handlers.refresh()
        return await instance.request(config)
      } catch (refreshError) {
        handlers.expired?.()
        return Promise.reject(toApiError(refreshError))
      }
    },
  )
}

/** API de domínio (posts, etc.). O access token vai no header, sem cookie. */
export const api = axios.create({
  baseURL: env.apiUrl,
  timeout: env.apiTimeout,
})

/** API de autenticação; o refresh vive em cookie HttpOnly. */
export const authApi = axios.create({
  baseURL: env.authUrl,
  timeout: env.apiTimeout,
  withCredentials: true,
})

attachInterceptors(api)
attachInterceptors(authApi)
