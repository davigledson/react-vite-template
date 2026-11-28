import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

import { PageLoader } from '@/components/ui/PageLoader'
import { AuthContext } from '@/features/auth/auth-context'
import { setSessionHint, removeLegacySession } from '@/features/auth/auth-hint'
import { loginWithPassword, logoutSession } from '@/features/auth/auth.service'
import { broadcastAuth, subscribeAuth } from '@/features/auth/broadcast'
import type { SessionUser } from '@/features/auth/session'
import {
  ensureSession,
  refreshCurrentSession,
  resetSession,
  setCurrentUser,
} from '@/features/auth/session-store'
import { configureAuth } from '@/lib/api'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const login = useCallback(async (email: string, password: string) => {
    const next = await loginWithPassword(email, password)
    setCurrentUser(next)
    setSessionHint(true)
    setUser(next)
    broadcastAuth('login')
    return next
  }, [])

  const logout = useCallback(async () => {
    try {
      await logoutSession()
    } catch {
      // Rede fora: encerra a sessão local mesmo assim; o cookie expira sozinho.
    }

    resetSession()
    setUser(null)
    broadcastAuth('logout')
  }, [])

  useEffect(() => {
    removeLegacySession()

    configureAuth({
      refresh: async () => {
        const next = await refreshCurrentSession()
        setUser(next)
      },
      expired: () => {
        resetSession()
        setUser(null)
        broadcastAuth('logout')
      },
    })

    let active = true
    ensureSession()
      .then((next) => {
        if (active && next) setUser(next)
      })
      .finally(() => {
        if (active) setIsLoading(false)
      })

    return () => {
      active = false
      configureAuth(null)
    }
  }, [])

  // Outra aba fez login/logout: reflete sem guardar token no storage.
  useEffect(
    () =>
      subscribeAuth((event) => {
        if (event === 'logout') {
          resetSession()
          setUser(null)
          return
        }

        refreshCurrentSession()
          .then(setUser)
          .catch(() => {
            resetSession()
            setUser(null)
          })
      }),
    [],
  )

  const value = useMemo(
    () => ({ user, isAuthenticated: user !== null, isLoading, login, logout }),
    [user, isLoading, login, logout],
  )

  if (isLoading) return <PageLoader />

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
