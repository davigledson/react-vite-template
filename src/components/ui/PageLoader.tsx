export function PageLoader() {
  return (
    <div
      role="status"
      aria-busy="true"
      className="flex min-h-svh items-center justify-center bg-zinc-50 text-sm text-zinc-500 dark:bg-zinc-950 dark:text-zinc-400"
    >
      Carregando...
    </div>
  )
}
