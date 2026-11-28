import { LogOut, Menu } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Outlet } from 'react-router'

import { Sidebar } from '@/components/layout/Sidebar'
import { ThemeToggle } from '@/components/layout/ThemeToggle'
import { Button } from '@/components/ui/Button'
import type { NavItem } from '@/config/navigation'
import { useLogout } from '@/features/auth/useLogout'

interface AppShellProps {
  title: string
  items: NavItem[]
}

export function AppShell({ title, items }: AppShellProps) {
  const handleLogout = useLogout()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false)
    menuButtonRef.current?.focus()
  }, [])

  useEffect(() => {
    if (!isMenuOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMenu()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isMenuOpen, closeMenu])

  useEffect(() => {
    if (!isMenuOpen) return
    document.querySelector<HTMLAnchorElement>('#app-sidebar a')?.focus()
  }, [isMenuOpen])

  return (
    <div className="flex min-h-svh flex-col bg-zinc-50 text-zinc-800 dark:bg-zinc-950 dark:text-zinc-100">
      <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Abrir menu"
              aria-expanded={isMenuOpen}
              aria-controls="app-sidebar"
              className="rounded-md p-1 text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50 md:hidden"
            >
              <Menu size={20} />
            </button>
            <span className="text-sm font-bold uppercase tracking-wide text-zinc-900 dark:text-zinc-50">
              {title}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button variant="ghost" size="none" onClick={handleLogout} className="text-sm">
              <LogOut size={15} />
              Sair
            </Button>
          </div>
        </div>
      </header>
      <div className="mx-auto flex w-full max-w-6xl flex-1">
        <Sidebar items={items} open={isMenuOpen} onClose={closeMenu} />
        <main className="flex-1 px-4 py-8 sm:px-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
