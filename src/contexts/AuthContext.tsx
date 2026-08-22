import { createContext, useCallback, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

import { clearSession, getSession, saveSession } from '@/services/auth.service'
import type { SessionUser } from '@/services/auth.service'

interface AuthContextValue {
  user: SessionUser | null
  isAuthenticated: boolean
  login: (user: SessionUser) => void
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)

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

  const value = useMemo(
    () => ({ user, isAuthenticated: user !== null, login, logout }),
    [user, login, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
