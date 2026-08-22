import { useRouteLoaderData } from 'react-router'

import { requireAuth } from '@/lib/auth'

export function ProfilePage() {
  const user = useRouteLoaderData<typeof requireAuth>('user')
  if (!user) return null

  return (
    <section>
      <h1 className="text-2xl font-bold tracking-tight">Perfil</h1>
      <p className="mt-1 text-sm text-zinc-500">
        Dados vindos do loader da rota via useRouteLoaderData.
      </p>
      <dl className="mt-6 max-w-md rounded-lg border border-zinc-200 bg-white p-6">
        <div>
          <dt className="text-xs uppercase tracking-wide text-zinc-400">Nome</dt>
          <dd className="mt-0.5 font-medium">{user.name}</dd>
        </div>
        <div className="mt-4">
          <dt className="text-xs uppercase tracking-wide text-zinc-400">Papel</dt>
          <dd className="mt-0.5 font-medium capitalize">{user.role}</dd>
        </div>
      </dl>
    </section>
  )
}
