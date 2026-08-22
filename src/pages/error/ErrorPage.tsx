import { isRouteErrorResponse, Link, useRouteError } from 'react-router'

export function ErrorPage() {
  const error = useRouteError()
  const title = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : 'Algo deu errado'

  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center gap-2 text-center">
      <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-50">{title}</h1>
      <p className="text-zinc-500 dark:text-zinc-400">
        A página não existe ou ocorreu um erro inesperado.
      </p>
      <Link
        to="/"
        className="mt-4 rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700"
      >
        Voltar para a Home
      </Link>
    </section>
  )
}
