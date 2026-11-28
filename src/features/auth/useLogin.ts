import toast from 'react-hot-toast'
import { useNavigate } from 'react-router'

import { useAuth } from '@/features/auth/useAuth'
import type { SessionUser } from '@/features/auth/session'

export function useLogin() {
  const { login } = useAuth()
  const navigate = useNavigate()

  return (user: SessionUser) => {
    login(user)
    toast.success(user.role === 'admin' ? 'Bem-vindo, admin!' : 'Bem-vinda!')
    navigate(user.role === 'admin' ? '/admin' : '/user')
  }
}
