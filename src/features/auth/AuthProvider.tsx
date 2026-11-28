import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

import { appConfig } from '@/config/app'
import { AuthContext } from '@/features/auth/auth-context'
import { clearSession, getSession, saveSession } from '@/features/auth/session'
import type { SessionUser } from '@/features/auth/session'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(() => getSession())

  const login = useCallback((next: SessionUser) => {
    saveSession(next)
    setUser(next)
  }, [])

  const logout = useCallback(() => {
    clearSession()
    setUser(null)
  }, [])

  // Mantém a sessão sincronizada entre abas.
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== appConfig.storageKeys.session) return
      setUser(getSession())
    }

    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const value = useMemo(
    () => ({ user, isAuthenticated: user !== null, login, logout }),
    [user, login, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
