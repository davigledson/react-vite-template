import { Link, Outlet } from 'react-router'

export function AuthLayout() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-zinc-50 px-4 text-zinc-800">
      <Outlet />
      <Link to="/" className="text-sm text-zinc-500 transition-colors hover:text-zinc-900">
        Voltar para o site
      </Link>
    </div>
  )
}
