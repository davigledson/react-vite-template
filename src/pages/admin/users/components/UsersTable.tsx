/**
 * Dados estáticos de demonstração. Quando existir um endpoint de usuários,
 * troque por um hook em features/users usando TanStack Query.
 */
const users = [
  { id: 1, name: 'Ana Souza', email: 'ana@exemplo.com', role: 'user' },
  { id: 2, name: 'Bruno Lima', email: 'bruno@exemplo.com', role: 'user' },
  { id: 3, name: 'Carla Dias', email: 'carla@exemplo.com', role: 'admin' },
]

export function UsersTable() {
  return (
    <div className="mt-6 overflow-x-auto rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
      <table className="w-full min-w-[480px] text-left text-sm">
        <thead className="border-b border-zinc-200 bg-zinc-50 text-xs uppercase tracking-wide text-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-500">
          <tr>
            <th className="px-4 py-3 font-medium">Nome</th>
            <th className="px-4 py-3 font-medium">E-mail</th>
            <th className="px-4 py-3 font-medium">Papel</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr
              key={user.id}
              className="border-b border-zinc-100 last:border-0 dark:border-zinc-800"
            >
              <td className="px-4 py-3 font-medium">{user.name}</td>
              <td className="px-4 py-3 text-zinc-500 dark:text-zinc-400">{user.email}</td>
              <td className="px-4 py-3 capitalize">{user.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
