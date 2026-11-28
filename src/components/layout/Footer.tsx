import { appConfig } from '@/config/app'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4 text-sm text-zinc-500 dark:text-zinc-400">
        <p>
          © {year} {appConfig.name}
        </p>
        <a
          href="https://vite.dev"
          target="_blank"
          rel="noreferrer"
          className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-50"
        >
          Vite
        </a>
      </div>
    </footer>
  )
}
