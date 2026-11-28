import toast from 'react-hot-toast'

import type { SessionUser } from '@/features/auth/session'
import { useAuth } from '@/features/auth/useAuth'

export function useLogin() {
  const { login } = useAuth()

  return (user: SessionUser) => {
    login(user)
    toast.success(user.role === 'admin' ? 'Bem-vindo, admin!' : 'Bem-vinda!')
    // O PublicRoute redireciona pelo papel assim que a sessão muda.
  }
}
