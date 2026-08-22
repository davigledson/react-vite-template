import type { LucideIcon } from 'lucide-react'

interface ToolCardProps {
  icon: LucideIcon
  name: string
  description: string
}

export function ToolCard({ icon: Icon, name, description }: ToolCardProps) {
  return (
    <div className="flex gap-3 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-zinc-100 dark:bg-zinc-800">
        <Icon size={18} className="text-zinc-700 dark:text-zinc-300" />
      </div>
      <div>
        <h3 className="text-sm font-semibold">{name}</h3>
        <p className="mt-0.5 text-sm text-zinc-500 dark:text-zinc-400">{description}</p>
      </div>
    </div>
  )
}
