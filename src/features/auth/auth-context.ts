import { createContext } from 'react'

import type { SessionUser } from '@/features/auth/session'

export interface AuthContextValue {
  user: SessionUser | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<SessionUser>
  logout: () => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | null>(null)
