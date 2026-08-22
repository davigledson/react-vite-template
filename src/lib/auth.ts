import { redirect } from 'react-router'

export type UserRole = 'admin' | 'user'

export interface SessionUser {
  name: string
  role: UserRole
}

const STORAGE_KEY = 'template.session'

export function getSession(): SessionUser | null {
  const raw = localStorage.getItem(STORAGE_KEY)
  return raw ? (JSON.parse(raw) as SessionUser) : null
}

export function saveSession(user: SessionUser): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
}

export function clearSession(): void {
  localStorage.removeItem(STORAGE_KEY)
}

export async function requireAuth(): Promise<SessionUser> {
  const user = getSession()
  if (!user) throw redirect('/login')
  return user
}

export async function requireAdmin(): Promise<SessionUser> {
  const user = await requireAuth()
  if (user.role !== 'admin') throw redirect('/user')
  return user
}
