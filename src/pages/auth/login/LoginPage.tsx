import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useLogin } from '@/features/auth/useLogin'

const loginSchema = z.object({
  email: z.string().email('Informe um e-mail válido.'),
  password: z.string().min(1, 'Informe a senha.'),
})

type LoginFormData = z.infer<typeof loginSchema>

export default function LoginPage() {
  const login = useLogin()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  })

  return (
    <div className="w-full max-w-sm rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
      <h1 className="text-xl font-bold tracking-tight">Entrar</h1>
      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
        O access token fica em memória; o refresh é um cookie HttpOnly.
      </p>

      <form
        className="mt-6 space-y-4"
        onSubmit={handleSubmit(({ email, password }) => login.mutate({ email, password }))}
      >
        <Input
          label="E-mail"
          type="email"
          autoComplete="username"
          error={errors.email?.message}
          {...register('email')}
        />
        <Input
          label="Senha"
          type="password"
          autoComplete="current-password"
          error={errors.password?.message}
          {...register('password')}
        />

        {login.isError && (
          <p role="alert" className="text-sm text-red-600 dark:text-red-400">
            {login.error.message}
          </p>
        )}

        <Button type="submit" className="w-full" disabled={isSubmitting || login.isPending}>
          {login.isPending ? 'Entrando...' : 'Entrar'}
        </Button>
      </form>
    </div>
  )
}
