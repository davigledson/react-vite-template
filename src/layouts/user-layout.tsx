import { LogOut } from 'lucide-react'
import { toast } from 'react-hot-toast'
import { Outlet, useNavigate } from 'react-router'

import { Sidebar } from '@/components/shared/sidebar'
import { clearSession } from '@/lib/auth'

const items = [
  { label: 'Perfil', to: '/user' },
  { label: 'Configurações', to: '/user/settings' },
]

export function UserLayout() {
  const navigate = useNavigate()

  function handleLogout() {
    clearSession()
    toast.success('Sessão encerrada')
    navigate('/')
  }

  return (
    <div className="flex min-h-svh flex-col bg-zinc-50 text-zinc-800">
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-4">
          <span className="text-sm font-bold uppercase tracking-wide text-zinc-900">
            Minha conta
          </span>
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-1.5 text-sm text-zinc-500 transition-colors hover:text-zinc-900"
          >
            <LogOut size={15} />
            Sair
          </button>
        </div>
      </header>
      <div className="mx-auto flex w-full max-w-6xl flex-1">
        <Sidebar items={items} />
        <main className="flex-1 px-6 py-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
