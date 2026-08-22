import { Zap } from 'lucide-react'
import { Link, NavLink } from 'react-router'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `text-sm transition-colors ${
    isActive ? 'font-medium text-zinc-900' : 'text-zinc-500 hover:text-zinc-900'
  }`

export function Navbar() {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <nav className="mx-auto flex h-14 max-w-3xl items-center gap-6 px-4">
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
      </nav>
    </header>
  )
}
