import { beforeEach, describe, expect, it } from 'vitest'

import { resetSession, setCurrentUser } from '@/features/auth/session-store'
import { requireAdmin, requireAuth } from '@/routes/guards'

async function captureRedirect(action: () => Promise<unknown>): Promise<Response> {
  try {
    await action()
  } catch (error) {
    if (error instanceof Response) return error
    throw error
  }
  throw new Error('esperava um redirect')
}

describe('guards', () => {
  beforeEach(() => {
    resetSession()
  })

  it('requireAuth redireciona para /login sem sessão', async () => {
    const response = await captureRedirect(requireAuth)

    expect(response.status).toBe(302)
    expect(response.headers.get('Location')).toBe('/login')
  })

  it('requireAuth devolve o usuário autenticado', async () => {
    setCurrentUser({ name: 'Ana', role: 'user' })

    await expect(requireAuth()).resolves.toEqual({ name: 'Ana', role: 'user' })
  })

  it('requireAdmin redireciona usuário comum para /user', async () => {
    setCurrentUser({ name: 'Ana', role: 'user' })

    const response = await captureRedirect(requireAdmin)
    expect(response.headers.get('Location')).toBe('/user')
  })

  it('requireAdmin libera admin', async () => {
    setCurrentUser({ name: 'Admin', role: 'admin' })

    await expect(requireAdmin()).resolves.toMatchObject({ role: 'admin' })
  })
})
