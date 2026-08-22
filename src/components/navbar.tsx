import { Zap } from 'lucide-react'
import { Link, NavLink } from 'react-router'

import { useAuth } from '@/hooks/useAuth'
import { ThemeToggle } from '@/components/shared/ThemeToggle'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `text-sm transition-colors ${
    isActive
      ? 'font-medium text-zinc-900 dark:text-zinc-50'
      : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50'
  }`

export function Navbar() {
  const { user } = useAuth()

  return (
    <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <nav className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <Link
            to="/"
            className="flex items-center gap-2 text-base font-bold text-zinc-900 dark:text-zinc-50"
          >
            <Zap size={18} className="fill-zinc-900 dark:fill-zinc-50" />
            React Template
          </Link>
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>
        </div>
        <div className="flex items-center gap-4">
          <NavLink to="/login" className={navLinkClass}>
            {user ? user.name : 'Entrar'}
          </NavLink>
          <NavLink to="/user" className={navLinkClass}>
            Minha conta
          </NavLink>
          <NavLink to="/admin" className={navLinkClass}>
            Admin
          </NavLink>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  )
}
