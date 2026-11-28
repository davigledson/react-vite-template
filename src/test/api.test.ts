import { http, HttpResponse } from 'msw'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { ApiError, api, configureAuth, setAuthTokenGetter } from '@/lib/api'
import { server } from '@/mocks/server'

afterEach(() => {
  configureAuth(null)
  setAuthTokenGetter(() => null)
})

describe('api', () => {
  it('renova a sessão no 401 e repete a requisição uma vez', async () => {
    let calls = 0
    server.use(
      http.get('*/protegido', ({ request }) => {
        calls += 1

        if (calls === 1) {
          return HttpResponse.json({ title: 'expirado' }, { status: 401 })
        }

        return HttpResponse.json({
          ok: request.headers.get('authorization') === 'Bearer token-novo',
        })
      }),
    )

    setAuthTokenGetter(() => 'token-antigo')
    const refresh = vi.fn(async () => {
      setAuthTokenGetter(() => 'token-novo')
    })
    configureAuth({ refresh })

    const { data } = await api.get<{ ok: boolean }>('/protegido')

    expect(refresh).toHaveBeenCalledOnce()
    expect(calls).toBe(2)
    expect(data.ok).toBe(true)
  })

  it('avisa a sessão expirada quando o refresh falha', async () => {
    server.use(
      http.get('*/protegido', () => HttpResponse.json({ title: 'expirado' }, { status: 401 })),
    )

    setAuthTokenGetter(() => 'token-antigo')
    const expired = vi.fn()
    configureAuth({
      refresh: async () => {
        throw new Error('refresh falhou')
      },
      expired,
    })

    await expect(api.get('/protegido')).rejects.toBeInstanceOf(ApiError)
    expect(expired).toHaveBeenCalledOnce()
  })
})
