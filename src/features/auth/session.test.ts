import { afterEach, beforeEach, describe, expect, it } from 'vitest'

import { appConfig } from '@/config/app'
import { clearSession, getSession, saveSession } from '@/features/auth/session'

const SESSION_KEY = appConfig.storageKeys.session

describe('session', () => {
  let localStorageDescriptor: PropertyDescriptor | undefined

  beforeEach(() => {
    localStorageDescriptor = Object.getOwnPropertyDescriptor(window, 'localStorage')
    localStorage.clear()
  })

  afterEach(() => {
    if (localStorageDescriptor) {
      Object.defineProperty(window, 'localStorage', localStorageDescriptor)
    }
  })

  it('salva, lê e limpa a sessão', () => {
    saveSession({ name: 'Ana', role: 'user' })

    expect(getSession()).toEqual({ name: 'Ana', role: 'user' })

    clearSession()

    expect(getSession()).toBeNull()
  })

  it('ignora JSON inválido', () => {
    localStorage.setItem(SESSION_KEY, '{')

    expect(getSession()).toBeNull()
  })

  it('ignora payload fora do formato esperado', () => {
    localStorage.setItem(SESSION_KEY, JSON.stringify({ name: 'Ana', role: 'root' }))

    expect(getSession()).toBeNull()
  })

  it('não quebra quando o localStorage está indisponível', () => {
    Object.defineProperty(window, 'localStorage', {
      configurable: true,
      get() {
        throw new Error('localStorage bloqueado')
      },
    })

    expect(getSession()).toBeNull()
    expect(() => saveSession({ name: 'Ana', role: 'user' })).not.toThrow()
    expect(() => clearSession()).not.toThrow()
  })
})
