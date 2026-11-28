import { UsersTable } from './components/UsersTable'

export default function UsersPage() {
  return (
    <section>
      <h1 className="text-2xl font-bold tracking-tight">Usuários</h1>
      <p className="mt-1 text-sm text-zinc-500">Gerenciamento de usuários do sistema.</p>
      <UsersTable />
    </section>
  )
}
