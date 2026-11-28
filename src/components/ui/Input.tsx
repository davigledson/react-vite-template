import type { ComponentPropsWithRef } from 'react'

import { cn } from '@/lib/cn'

const baseField =
  'mt-1 w-full rounded-md border bg-white px-3 py-2 text-sm text-zinc-900 transition-colors focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:bg-zinc-900 dark:text-zinc-50'

function fieldClassName(error?: string): string {
  return cn(
    baseField,
    error
      ? 'border-red-500 focus:ring-red-400'
      : 'border-zinc-300 focus:border-zinc-500 dark:border-zinc-700',
  )
}

type InputProps = ComponentPropsWithRef<'input'> & {
  label: string
  error?: string
}

export function Input({ label, error, id, className, ...rest }: InputProps) {
  const inputId = id ?? rest.name

  return (
    <div className={className}>
      <label htmlFor={inputId} className="text-sm font-medium">
        {label}
      </label>
      <input id={inputId} aria-invalid={!!error} className={fieldClassName(error)} {...rest} />
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  )
}
