import { appConfig } from '@/config/app'

export type UserRole = 'admin' | 'user'

export interface SessionUser {
  name: string
  role: UserRole
}

function getStorage(): Storage | null {
  try {
    return window.localStorage
  } catch {
    return null
  }
}

function isUserRole(value: unknown): value is UserRole {
  return value === 'admin' || value === 'user'
}

export function getSession(): SessionUser | null {
  const storage = getStorage()
  if (!storage) return null

  const raw = storage.getItem(appConfig.storageKeys.session)
  if (!raw) return null

  try {
    const parsed = JSON.parse(raw) as Partial<SessionUser>
    if (typeof parsed.name !== 'string' || !isUserRole(parsed.role)) return null
    return { name: parsed.name, role: parsed.role }
  } catch {
    return null
  }
}

export function saveSession(user: SessionUser): void {
  getStorage()?.setItem(appConfig.storageKeys.session, JSON.stringify(user))
}

export function clearSession(): void {
  getStorage()?.removeItem(appConfig.storageKeys.session)
}
