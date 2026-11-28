import { createContext } from 'react'

import type { SessionUser } from '@/features/auth/session'

export interface AuthContextValue {
  user: SessionUser | null
  isAuthenticated: boolean
  login: (user: SessionUser) => void
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)
