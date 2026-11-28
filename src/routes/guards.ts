import { redirect } from 'react-router'

import { getSession } from '@/features/auth/session'
import type { SessionUser } from '@/features/auth/session'

/**
 * Guard de rota do lado do cliente. Não substitui a autorização no servidor:
 * a API deve validar o token e as permissões em toda requisição.
 */
export function requireAuth(): SessionUser {
  const user = getSession()
  if (!user) throw redirect('/login')
  return user
}

export function requireAdmin(): SessionUser {
  const user = requireAuth()
  if (user.role !== 'admin') throw redirect('/user')
  return user
}
