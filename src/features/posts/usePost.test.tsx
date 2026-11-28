import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { renderHook, waitFor } from '@testing-library/react'
import type { ReactNode } from 'react'
import { describe, expect, it } from 'vitest'

import { usePost } from '@/features/posts/usePost'
import { postFixture } from '@/test/msw/handlers'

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

describe('usePost', () => {
  it('não busca sem id', () => {
    const { result } = renderHook(() => usePost(undefined), { wrapper: createWrapper() })

    expect(result.current.isPending).toBe(true)
    expect(result.current.fetchStatus).toBe('idle')
  })

  it.each([Number.NaN, 0, -1])('não busca com id inválido (%s)', (id) => {
    const { result } = renderHook(() => usePost(id), { wrapper: createWrapper() })

    expect(result.current.fetchStatus).toBe('idle')
    expect(result.current.data).toBeUndefined()
  })

  it('carrega o post pelo id', async () => {
    const { result } = renderHook(() => usePost(postFixture.id), { wrapper: createWrapper() })

    await waitFor(() => expect(result.current.isSuccess).toBe(true))

    expect(result.current.data?.title).toBe(postFixture.title)
  })
})
