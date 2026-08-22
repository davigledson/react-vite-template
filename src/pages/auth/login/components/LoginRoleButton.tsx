import { useLogin } from '@/hooks/useLogin'

interface LoginRoleButtonProps {
  role: 'admin' | 'user'
}

export function LoginRoleButton({ role }: LoginRoleButtonProps) {
  const handleLogin = useLogin()

  const styles =
    role === 'admin'
      ? 'bg-zinc-900 text-white hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200'
      : 'border border-zinc-300 bg-white hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:bg-zinc-800'

  return (
    <button
      type="button"
      onClick={() => handleLogin({ name: role === 'admin' ? 'Admin Demo' : 'Usuária Demo', role })}
      className={`flex w-full items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors ${styles}`}
    >
      {role === 'admin' ? 'Entrar como admin → /admin' : 'Entrar como usuário → /user'}
    </button>
  )
}
