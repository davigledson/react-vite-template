import toast from 'react-hot-toast'
import { useNavigate } from 'react-router'

import { useAuth } from '@/features/auth/useAuth'

export function useLogout() {
  const { logout } = useAuth()
  const navigate = useNavigate()

  return () => {
    logout()
    toast.success('Sessão encerrada')
    navigate('/')
  }
}
