import { NavLink, Link, Outlet } from 'react-router'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `text-sm transition-colors ${
    isActive ? 'font-medium text-zinc-900' : 'text-zinc-500 hover:text-zinc-900'
  }`

export function RootLayout() {
  return (
    <div className="min-h-svh bg-zinc-50 text-zinc-800">
      <header className="border-b border-zinc-200 bg-white">
        <nav className="mx-auto flex h-14 max-w-3xl items-center gap-6 px-4">
          <Link to="/" className="text-base font-bold text-zinc-900">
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
      <main className="mx-auto max-w-3xl px-4 py-10">
        <Outlet />
      </main>
    </div>
  )
}
