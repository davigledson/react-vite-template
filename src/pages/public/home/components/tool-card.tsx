import type { LucideIcon } from 'lucide-react'

interface ToolCardProps {
  icon: LucideIcon
  name: string
  description: string
}

export function ToolCard({ icon: Icon, name, description }: ToolCardProps) {
  return (
    <div className="flex gap-3 rounded-lg border border-zinc-200 bg-white p-4">
      <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-zinc-100">
        <Icon size={18} className="text-zinc-700" />
      </div>
      <div>
        <h3 className="text-sm font-semibold">{name}</h3>
        <p className="mt-0.5 text-sm text-zinc-500">{description}</p>
      </div>
    </div>
  )
}
