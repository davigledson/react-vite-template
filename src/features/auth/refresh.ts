import { refreshSessionToken } from '@/features/auth/auth.service'
import type { SessionUser } from '@/features/auth/session'

let inFlight: Promise<SessionUser> | null = null

/**
 * Serializa o refresh entre abas quando a Web Locks API existe.
 *
 * Sem isso, duas abas consumiriam o mesmo refresh token em paralelo: a segunda
 * seria tratada como reuso e o backend revogaria a família.
 */
function withRefreshLock<T>(task: () => Promise<T>): Promise<T> {
  if (typeof navigator !== 'undefined' && 'locks' in navigator) {
    return navigator.locks.request('auth:refresh', task)
  }

  return task()
}

export function refreshSession(): Promise<SessionUser> {
  if (!inFlight) {
    inFlight = withRefreshLock(refreshSessionToken).finally(() => {
      inFlight = null
    })
  }

  return inFlight
}
