import type { ReactNode } from 'react'
import { Navigate, Outlet } from 'react-router'

import { useAuth } from '@/hooks/useAuth'
import type { UserRole } from '@/services/auth.service'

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
