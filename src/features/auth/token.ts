import { setAuthTokenGetter } from '@/lib/api'

/**
 * Access token em memória.
 *
 * Nunca use localStorage/sessionStorage: o refresh é cookie HttpOnly e o
 * access token só precisa sobreviver enquanto a aba estiver aberta. Um reload
 * recupera a sessão chamando /auth/refresh.
 */
let accessToken: string | null = null

setAuthTokenGetter(() => accessToken)

export function getAccessToken(): string | null {
  return accessToken
}

export function setAccessToken(token: string | null): void {
  accessToken = token
}
