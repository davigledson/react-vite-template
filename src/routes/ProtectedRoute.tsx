import type { ReactNode } from 'react'
import { Navigate, Outlet } from 'react-router'

import type { UserRole } from '@/features/auth/session'
import { useAuth } from '@/features/auth/useAuth'

interface ProtectedRouteProps {
  role?: UserRole
  children?: ReactNode
}

export function ProtectedRoute({ role, children }: ProtectedRouteProps) {
  const { isAuthenticated, user } = useAuth()

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />
  }

  if (role && user.role !== role) {
    return <Navigate to="/user" replace />
  }

  return children ?? <Outlet />
}
