import { redirect } from 'react-router'

import type { SessionUser } from '@/features/auth/session'
import { ensureSession } from '@/features/auth/session-store'

/**
 * Guard de rota do lado do cliente. Não substitui a autorização no servidor:
 * a API valida token e permissões em toda requisição.
 *
 * Se não houver usuário em memória, tenta recuperar a sessão pelo cookie
 * HttpOnly antes de mandar para o login.
 */
export async function requireAuth(): Promise<SessionUser> {
  const user = await ensureSession(true)
  if (!user) throw redirect('/login')
  return user
}

export async function requireAdmin(): Promise<SessionUser> {
  const user = await requireAuth()
  if (user.role !== 'admin') throw redirect('/user')
  return user
}
