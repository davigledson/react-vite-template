import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import { formatCurrencyBRL } from '@/lib/format'

const data = [
  { month: 'Jan', revenue: 4200 },
  { month: 'Fev', revenue: 3800 },
  { month: 'Mar', revenue: 5100 },
  { month: 'Abr', revenue: 4900 },
  { month: 'Mai', revenue: 6200 },
  { month: 'Jun', revenue: 5800 },
  { month: 'Jul', revenue: 7100 },
  { month: 'Ago', revenue: 6800 },
  { month: 'Set', revenue: 7500 },
  { month: 'Out', revenue: 8200 },
  { month: 'Nov', revenue: 9100 },
  { month: 'Dez', revenue: 10400 },
]

export function RevenueChart() {
  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
      <h2 className="text-sm font-semibold">Receita</h2>
      <p className="text-xs text-zinc-400 dark:text-zinc-500">Últimos 12 meses</p>
      <div className="mt-4 h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#a1a1aa"
              strokeOpacity={0.25}
            />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              fontSize={11}
              stroke="#a1a1aa"
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              fontSize={11}
              width={48}
              stroke="#a1a1aa"
              tickFormatter={(value) => `${Number(value) / 1000}k`}
            />
            <Tooltip
              formatter={(value) => [formatCurrencyBRL(Number(value)), 'Receita']}
              cursor={{ stroke: '#a1a1aa', strokeOpacity: 0.3 }}
            />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#7c3aed"
              strokeWidth={2}
              fill="url(#revenueFill)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
