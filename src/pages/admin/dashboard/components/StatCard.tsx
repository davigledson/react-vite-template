interface StatCardProps {
  label: string
  value: string
}

export function StatCard({ label, value }: StatCardProps) {
  return (
    <li className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
      <p className="text-xs uppercase tracking-wide text-zinc-400 dark:text-zinc-500">{label}</p>
      <p className="mt-1 text-2xl font-bold">{value}</p>
    </li>
  )
}
