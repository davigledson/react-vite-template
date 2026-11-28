import type { ReactNode } from 'react'

export interface TableColumn<T> {
  key: string
  header: ReactNode
  className?: string
  render?: (row: T) => ReactNode
}

interface TableProps<T> {
  data: T[]
  columns: TableColumn<T>[]
  getRowKey: (row: T) => string | number
  emptyMessage?: string
}

export function Table<T>({
  data,
  columns,
  getRowKey,
  emptyMessage = 'Nenhum registro encontrado.',
}: TableProps<T>) {
  return (
    <div className="mt-6 overflow-x-auto rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="border-b border-zinc-200 bg-zinc-50 text-xs uppercase tracking-wide text-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-500">
          <tr>
            {columns.map((column) => (
              <th key={column.key} scope="col" className={column.className}>
                <span className="block px-4 py-3 font-medium">{column.header}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="px-4 py-8 text-center text-zinc-500 dark:text-zinc-400"
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((row) => (
              <tr
                key={getRowKey(row)}
                className="border-b border-zinc-100 last:border-0 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-800/50"
              >
                {columns.map((column) => (
                  <td key={column.key} className={`px-4 py-3 ${column.className ?? ''}`}>
                    {column.render ? column.render(row) : defaultCell(row, column.key)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

function defaultCell<T>(row: T, key: string): ReactNode {
  const value = (row as Record<string, unknown>)[key]
  return value == null || value === '' ? '-' : String(value)
}
