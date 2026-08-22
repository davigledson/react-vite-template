import { Zap } from 'lucide-react'
import { Link, NavLink } from 'react-router'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `text-sm transition-colors ${
    isActive ? 'font-medium text-zinc-900' : 'text-zinc-500 hover:text-zinc-900'
  }`

export function Navbar() {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <nav className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2 text-base font-bold text-zinc-900">
            <Zap size={18} className="fill-zinc-900" />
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
            Entrar
          </NavLink>
          <NavLink to="/user" className={navLinkClass}>
            Minha conta
          </NavLink>
          <NavLink to="/admin" className={navLinkClass}>
            Admin
          </NavLink>
        </div>
      </nav>
    </header>
  )
}
