import { hasSessionHint, setSessionHint } from '@/features/auth/auth-hint'
import { refreshSession } from '@/features/auth/refresh'
import type { SessionUser } from '@/features/auth/session'
import { setAccessToken } from '@/features/auth/token'

let currentUser: SessionUser | null = null

export function getCurrentUser(): SessionUser | null {
  return currentUser
}

export function setCurrentUser(user: SessionUser | null): void {
  currentUser = user
}

export function resetSession(): void {
  currentUser = null
  setAccessToken(null)
  setSessionHint(false)
}

/** Atualiza a sessão no servidor e mantém o cache em memória em sincronia. */
export async function refreshCurrentSession(): Promise<SessionUser> {
  try {
    const user = await refreshSession()
    currentUser = user
    setSessionHint(true)
    return user
  } catch (error) {
    resetSession()
    throw error
  }
}

/**
 * Devolve o usuário em memória ou tenta recuperar a sessão pelo cookie.
 *
 * `force` é usado pelos guards: mesmo sem o marcador local, vale tentar o
 * cookie (ex.: storage limpo, sessão ainda válida).
 */
export async function ensureSession(force = false): Promise<SessionUser | null> {
  if (currentUser) return currentUser
  if (!force && !hasSessionHint()) return null

  try {
    return await refreshCurrentSession()
  } catch {
    return null
  }
}
