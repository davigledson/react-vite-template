import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { renderHook, waitFor } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import type { ReactNode } from 'react'
import { describe, expect, it } from 'vitest'

import { usePosts } from '@/features/posts/usePosts'
import { isApiError } from '@/lib/api'
import { postsFixture } from '@/test/msw/handlers'
import { server } from '@/test/msw/server'

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false, gcTime: 0 },
    },
  })

  return function Wrapper({ children }: { children: ReactNode }) {
    return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  }
}

describe('usePosts', () => {
  it('carrega os posts', async () => {
    const { result } = renderHook(() => usePosts(), { wrapper: createWrapper() })

    expect(result.current.isPending).toBe(true)

    await waitFor(() => expect(result.current.isSuccess).toBe(true))

    expect(result.current.data).toHaveLength(postsFixture.length)
    expect(result.current.data?.[0]?.title).toBe('Post 1')
  })

  it('normaliza erro da API em ApiError', async () => {
    server.use(
      http.get('*/posts', () =>
        HttpResponse.json({ title: 'Falha', detail: 'Serviço indisponível' }, { status: 503 }),
      ),
    )

    const { result } = renderHook(() => usePosts(), { wrapper: createWrapper() })

    await waitFor(() => expect(result.current.isError).toBe(true))

    expect(isApiError(result.current.error)).toBe(true)
    if (isApiError(result.current.error)) {
      expect(result.current.error.status).toBe(503)
      expect(result.current.error.message).toBe('Serviço indisponível')
    }
  })
})
