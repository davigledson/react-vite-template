import { LogIn, ShieldCheck } from 'lucide-react'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router'

import { saveSession } from '@/lib/auth'

export function LoginPage() {
  const navigate = useNavigate()

  function handleLogin(role: 'admin' | 'user') {
    saveSession({ name: role === 'admin' ? 'Admin Demo' : 'Usuária Demo', role })
    toast.success(role === 'admin' ? 'Bem-vindo, admin!' : 'Bem-vinda!')
    navigate(role === 'admin' ? '/admin' : '/user')
  }

  return (
    <div className="w-full max-w-sm rounded-xl border border-zinc-200 bg-white p-6">
      <h1 className="text-xl font-bold tracking-tight">Entrar</h1>
      <p className="mt-1 text-sm text-zinc-500">
        Demo de autenticação: as áreas /user e /admin são protegidas por loaders.
      </p>
      <div className="mt-6 space-y-3">
        <button
          type="button"
          onClick={() => handleLogin('user')}
          className="flex w-full items-center justify-center gap-2 rounded-md border border-zinc-300 bg-white px-4 py-2 text-sm font-medium transition-colors hover:bg-zinc-50"
        >
          <LogIn size={16} />
          Entrar como usuário → /user
        </button>
        <button
          type="button"
          onClick={() => handleLogin('admin')}
          className="flex w-full items-center justify-center gap-2 rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
        >
          <ShieldCheck size={16} />
          Entrar como admin → /admin
        </button>
      </div>
    </div>
  )
}
