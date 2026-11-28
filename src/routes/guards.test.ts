import { beforeEach, describe, expect, it } from 'vitest'

import { appConfig } from '@/config/app'
import { clearSession, saveSession } from '@/features/auth/session'
import { requireAdmin, requireAuth } from '@/routes/guards'

function captureRedirect(action: () => unknown): Response {
  try {
    action()
  } catch (error) {
    if (error instanceof Response) return error
    throw error
  }
  throw new Error('esperava um redirect')
}

describe('guards', () => {
  beforeEach(() => {
    clearSession()
  })

  it('requireAuth redireciona para /login sem sessão', () => {
    const response = captureRedirect(requireAuth)

    expect(response.status).toBe(302)
    expect(response.headers.get('Location')).toBe('/login')
  })

  it('requireAuth devolve o usuário autenticado', () => {
    saveSession({ name: 'Ana', role: 'user' })

    expect(requireAuth()).toEqual({ name: 'Ana', role: 'user' })
  })

  it('requireAdmin redireciona usuário comum para /user', () => {
    saveSession({ name: 'Ana', role: 'user' })

    expect(captureRedirect(requireAdmin).headers.get('Location')).toBe('/user')
  })

  it('requireAdmin libera admin', () => {
    saveSession({ name: 'Admin', role: 'admin' })

    expect(requireAdmin().role).toBe('admin')
  })

  it('sessão fora do formato conta como ausente', () => {
    localStorage.setItem(appConfig.storageKeys.session, '{"name":123,"role":"root"}')

    expect(captureRedirect(requireAuth).headers.get('Location')).toBe('/login')
  })
})
