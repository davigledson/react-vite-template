import type { SessionUser } from '@/services/auth.service'

interface ProfileInfoProps {
  user: SessionUser
}

export function ProfileInfo({ user }: ProfileInfoProps) {
  return (
    <dl className="mt-6 max-w-md rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
      <div>
        <dt className="text-xs uppercase tracking-wide text-zinc-400 dark:text-zinc-500">Nome</dt>
        <dd className="mt-0.5 font-medium">{user.name}</dd>
      </div>
      <div className="mt-4">
        <dt className="text-xs uppercase tracking-wide text-zinc-400 dark:text-zinc-500">Papel</dt>
        <dd className="mt-0.5 font-medium capitalize">{user.role}</dd>
      </div>
    </dl>
  )
}
