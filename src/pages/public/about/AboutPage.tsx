import { TechStack } from './components/TechStack'

export default function AboutPage() {
  return (
    <section>
      <h1 className="mb-1 text-2xl font-bold tracking-tight">About</h1>
      <p className="max-w-prose text-zinc-600">
        Template de frontend com páginas autocontidas: cada pasta em pages/ contém sua página e os
        próprios componentes.
      </p>
      <TechStack />
    </section>
  )
}
