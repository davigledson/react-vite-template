import { useMutation } from '@tanstack/react-query'
import toast from 'react-hot-toast'

import { useAuth } from '@/features/auth/useAuth'

export interface LoginInput {
  email: string
  password: string
}

export function useLogin() {
  const { login } = useAuth()

  return useMutation({
    mutationFn: ({ email, password }: LoginInput) => login(email, password),
    onSuccess: (user) => {
      toast.success(user.role === 'admin' ? 'Bem-vindo, admin!' : 'Bem-vinda!')
      // O PublicRoute redireciona pelo papel assim que a sessão muda.
    },
  })
}
