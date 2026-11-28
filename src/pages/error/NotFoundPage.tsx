import { Link } from 'react-router'

import { buttonStyles } from '@/components/ui/button-styles'

export default function NotFoundPage() {
  return (
    <section className="flex min-h-svh flex-col items-center justify-center gap-2 bg-zinc-50 px-4 text-center text-zinc-800 dark:bg-zinc-950 dark:text-zinc-100">
      <p className="text-sm font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
        404
      </p>
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">Página não encontrada</h1>
      <p className="text-zinc-500 dark:text-zinc-400">
        O endereço acessado não existe ou foi movido.
      </p>
      <Link to="/" className={buttonStyles({ className: 'mt-4' })}>
        Voltar para a Home
      </Link>
    </section>
  )
}
