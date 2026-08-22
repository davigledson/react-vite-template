const stats = [
  { label: 'Usuários', value: '1.204' },
  { label: 'Pedidos hoje', value: '38' },
  { label: 'Receita do mês', value: 'R$ 12.430' },
]

export function AdminDashboardPage() {
  return (
    <section>
      <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
      <p className="mt-1 text-sm text-zinc-500">Visão geral do painel administrativo.</p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-3">
        {stats.map((stat) => (
          <li key={stat.label} className="rounded-lg border border-zinc-200 bg-white p-4">
            <p className="text-xs uppercase tracking-wide text-zinc-400">{stat.label}</p>
            <p className="mt-1 text-2xl font-bold">{stat.value}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
