import { Button } from '@/components/ui/Button'
import { useLogin } from '@/features/auth/useLogin'

interface LoginRoleButtonProps {
  role: 'admin' | 'user'
}

export function LoginRoleButton({ role }: LoginRoleButtonProps) {
  const handleLogin = useLogin()

  return (
    <Button
      variant={role === 'admin' ? 'primary' : 'secondary'}
      className="w-full"
      onClick={() => handleLogin({ name: role === 'admin' ? 'Admin Demo' : 'Usuária Demo', role })}
    >
      {role === 'admin' ? 'Entrar como admin → /admin' : 'Entrar como usuário → /user'}
    </Button>
  )
}
