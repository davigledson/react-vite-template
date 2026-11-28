interface EmptyStateProps {
  title?: string
  description?: string
}

export function EmptyState({ title = 'Nenhum registro encontrado', description }: EmptyStateProps) {
  return (
    <div className="mt-6 rounded-lg border border-dashed border-zinc-300 bg-white p-8 text-center dark:border-zinc-700 dark:bg-zinc-900">
      <p className="font-medium text-zinc-900 dark:text-zinc-50">{title}</p>
      {description && (
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{description}</p>
      )}
    </div>
  )
}
