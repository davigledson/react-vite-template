import { Menu, LogOut } from 'lucide-react'
import { useState } from 'react'
import { Outlet } from 'react-router'

import { Sidebar } from '@/components/shared/Sidebar'
import { ThemeToggle } from '@/components/shared/ThemeToggle'
import { useLogout } from '@/hooks/useLogout'

const items = [
  { label: 'Dashboard', to: '/admin' },
  { label: 'Posts', to: '/admin/posts' },
  { label: 'Usuários', to: '/admin/users' },
]

export function AdminLayout() {
  const handleLogout = useLogout()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="flex min-h-svh flex-col bg-zinc-50 text-zinc-800 dark:bg-zinc-950 dark:text-zinc-100">
      <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Abrir menu"
              className="rounded-md p-1 text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50 md:hidden"
            >
              <Menu size={20} />
            </button>
            <span className="text-sm font-bold uppercase tracking-wide text-zinc-900 dark:text-zinc-50">
              Painel admin
            </span>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-1.5 text-sm text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
            >
              <LogOut size={15} />
              Sair
            </button>
          </div>
        </div>
      </header>
      <div className="mx-auto flex w-full max-w-6xl flex-1">
        <Sidebar items={items} open={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
        <main className="flex-1 px-4 py-8 sm:px-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
