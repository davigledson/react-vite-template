import { LoginRoleButton } from './components/LoginRoleButton'

export default function LoginPage() {
  return (
    <div className="w-full max-w-sm rounded-xl border border-zinc-200 bg-white p-6">
      <h1 className="text-xl font-bold tracking-tight">Entrar</h1>
      <p className="mt-1 text-sm text-zinc-500">
        Demo de autenticação: as áreas /user e /admin são protegidas por loaders.
      </p>
      <div className="mt-6 space-y-3">
        <LoginRoleButton role="user" />
        <LoginRoleButton role="admin" />
      </div>
    </div>
  )
}
