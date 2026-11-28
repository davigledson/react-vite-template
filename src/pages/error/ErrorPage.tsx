import { useEffect } from 'react'
import { isRouteErrorResponse, Link, useRouteError } from 'react-router'

import { buttonStyles } from '@/components/ui/button-styles'

export default function ErrorPage() {
  const error = useRouteError()
  const title = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : 'Algo deu errado'

  useEffect(() => {
    // O errorElement engole a exceção; logar aqui evita depurar no escuro.
    console.error('Erro de rota:', error)
  }, [error])

  return (
    <section className="flex min-h-svh flex-col items-center justify-center gap-2 bg-zinc-50 px-4 text-center text-zinc-800 dark:bg-zinc-950 dark:text-zinc-100">
      <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-50">{title}</h1>
      <p className="text-zinc-500 dark:text-zinc-400">
        A página não existe ou ocorreu um erro inesperado.
      </p>
      <Link to="/" className={buttonStyles({ className: 'mt-4' })}>
        Voltar para a Home
      </Link>
    </section>
  )
}
