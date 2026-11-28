import { Menu, X, Zap } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router'

import { ThemeToggle } from '@/components/layout/ThemeToggle'
import { appConfig } from '@/config/app'
import { publicNav } from '@/config/navigation'
import type { NavItem } from '@/config/navigation'
import { useAuth } from '@/features/auth/useAuth'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `text-sm transition-colors ${
    isActive
      ? 'font-medium text-zinc-900 dark:text-zinc-50'
      : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50'
  }`

const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-md px-3 py-2 text-sm transition-colors ${
    isActive
      ? 'bg-zinc-100 font-medium text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50'
      : 'text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-50'
  }`

function accountLinks(role: 'admin' | 'user' | undefined): NavItem[] {
  if (!role) return [{ label: 'Entrar', to: '/login' }]
  if (role === 'admin') {
    return [
      { label: 'Admin', to: '/admin' },
      { label: 'Minha conta', to: '/user' },
    ]
  }
  return [{ label: 'Minha conta', to: '/user' }]
}

export function Navbar() {
  const { user } = useAuth()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const account = accountLinks(user?.role)
  const links = [...publicNav, ...account]

  return (
    <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <nav className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <Link
            to="/"
            className="flex items-center gap-2 text-base font-bold text-zinc-900 dark:text-zinc-50"
          >
            <Zap size={18} className="fill-zinc-900 dark:fill-zinc-50" />
            {appConfig.name}
          </Link>
          <div className="hidden items-center gap-6 md:flex">
            {publicNav.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.end} className={navLinkClass}>
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-4 md:flex">
            {account.map((link) => (
              <NavLink key={link.to} to={link.to} className={navLinkClass}>
                {link.label}
              </NavLink>
            ))}
          </div>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isMenuOpen}
            aria-controls="public-nav"
            className="rounded-md p-1 text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50 md:hidden"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      {isMenuOpen && (
        <nav
          id="public-nav"
          aria-label="Menu"
          className="border-t border-zinc-200 bg-white px-4 py-2 dark:border-zinc-800 dark:bg-zinc-950 md:hidden"
        >
          <div className="flex flex-col gap-1 pb-2 pt-1">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={() => setIsMenuOpen(false)}
                className={mobileLinkClass}
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
