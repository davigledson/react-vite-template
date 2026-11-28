import { useRouteLoaderData } from 'react-router'

import { ProfileInfo } from './components/ProfileInfo'
import { requireAuth } from '@/routes/guards'

export default function ProfilePage() {
  const user = useRouteLoaderData<typeof requireAuth>('user')
  if (!user) return null

  return (
    <section>
      <h1 className="text-2xl font-bold tracking-tight">Perfil</h1>
      <p className="mt-1 text-sm text-zinc-500">
        Dados vindos do loader da rota via useRouteLoaderData.
      </p>
      <ProfileInfo user={user} />
    </section>
  )
}
