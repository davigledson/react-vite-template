import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const data = [
  { category: 'Eletrônicos', orders: 120 },
  { category: 'Casa', orders: 85 },
  { category: 'Moda', orders: 64 },
  { category: 'Esportes', orders: 47 },
  { category: 'Livros', orders: 33 },
]

export function OrdersChart() {
  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
      <h2 className="text-sm font-semibold">Pedidos por categoria</h2>
      <p className="text-xs text-zinc-400 dark:text-zinc-500">Mês atual</p>
      <div className="mt-4 h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#a1a1aa"
              strokeOpacity={0.25}
            />
            <XAxis
              dataKey="category"
              tickLine={false}
              axisLine={false}
              fontSize={11}
              stroke="#a1a1aa"
            />
            <YAxis tickLine={false} axisLine={false} fontSize={11} width={40} stroke="#a1a1aa" />
            <Tooltip cursor={{ fill: '#a1a1aa', fillOpacity: 0.08 }} />
            <Bar dataKey="orders" fill="#7c3aed" radius={[4, 4, 0, 0]} maxBarSize={48} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
