import type { ReactNode } from 'react'
import { Navigate, Outlet } from 'react-router'

import { useAuth } from '@/features/auth/useAuth'

interface PublicRouteProps {
  children?: ReactNode
}

export function PublicRoute({ children }: PublicRouteProps) {
  const { isAuthenticated, user } = useAuth()

  if (isAuthenticated) {
    return <Navigate to={user?.role === 'admin' ? '/admin' : '/user'} replace />
  }

  return children ?? <Outlet />
}
