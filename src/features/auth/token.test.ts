import { afterEach, describe, expect, it } from 'vitest'

import { getAccessToken, setAccessToken } from '@/features/auth/token'

describe('token', () => {
  afterEach(() => {
    setAccessToken(null)
  })

  it('mantém o access token em memória', () => {
    expect(getAccessToken()).toBeNull()

    setAccessToken('token-de-teste')
    expect(getAccessToken()).toBe('token-de-teste')

    setAccessToken(null)
    expect(getAccessToken()).toBeNull()
  })
})
