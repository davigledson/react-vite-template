import type { ReactNode } from 'react'
import { Navigate, Outlet } from 'react-router'

import { useAuth } from '@/hooks/useAuth'

interface PublicRouteProps {
  children?: ReactNode
}

export function PublicRoute({ children }: PublicRouteProps) {
  const { isAuthenticated } = useAuth()

  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }

  return children ?? <Outlet />
}
