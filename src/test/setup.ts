import '@testing-library/jest-dom/vitest'

import { cleanup } from '@testing-library/react'
import { afterAll, afterEach, beforeAll } from 'vitest'

import { resetSession } from '@/features/auth/session-store'
import { server } from '@/mocks/server'

beforeAll(() => {
  server.listen({ onUnhandledFrame: 'error' })
})

afterEach(() => {
  cleanup()
  server.resetHandlers()
  resetSession()

  try {
    localStorage.clear()
  } catch {
    // Alguns testes simulam localStorage indisponível.
  }
})

afterAll(() => {
  server.close()
})
