import { appConfig } from '@/config/app'

function getStorage(): Storage | null {
  try {
    return window.localStorage
  } catch {
    return null
  }
}

/**
 * Marcador não sensível de "pode existir refresh no cookie".
 *
 * O cookie é HttpOnly e o JavaScript não consegue lê-lo. Sem o marcador, um
 * usuário deslogado faria um /auth/refresh 401 em todo boot; com ele, o refresh
 * só é tentado quando há indício de sessão. O valor não é token nem PII.
 */
export function hasSessionHint(): boolean {
  return getStorage()?.getItem(appConfig.storageKeys.authHint) === '1'
}

export function setSessionHint(active: boolean): void {
  const storage = getStorage()
  if (!storage) return

  if (active) {
    storage.setItem(appConfig.storageKeys.authHint, '1')
  } else {
    storage.removeItem(appConfig.storageKeys.authHint)
  }
}

/** Remove a chave da demo antiga; ela guardava papel/nome, não token. */
export function removeLegacySession(): void {
  getStorage()?.removeItem(appConfig.storageKeys.legacySession)
}
