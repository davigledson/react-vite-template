import { OrdersChart } from './components/OrdersChart'
import { RevenueChart } from './components/RevenueChart'
import { StatCard } from './components/StatCard'

const stats = [
  { label: 'Usuários', value: '1.204' },
  { label: 'Pedidos hoje', value: '38' },
  { label: 'Receita do mês', value: 'R$ 12.430' },
]

export default function AdminDashboardPage() {
  return (
    <section>
      <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
        Visão geral do painel administrativo com Recharts.
      </p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-3">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </ul>
      <div className="mt-6 grid gap-3 lg:grid-cols-2">
        <RevenueChart />
        <OrdersChart />
      </div>
    </section>
  )
}
