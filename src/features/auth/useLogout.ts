import { useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router'

import { useAuth } from '@/features/auth/useAuth'

export function useLogout() {
  const { logout } = useAuth()
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  return async () => {
    await logout()
    queryClient.clear()
    toast.success('Sessão encerrada')
    navigate('/')
  }
}
