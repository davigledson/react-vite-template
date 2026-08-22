export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-zinc-200 bg-white">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4 text-sm text-zinc-500">
        <p>© {year} React Template</p>
        <a
          href="https://vite.dev"
          target="_blank"
          rel="noreferrer"
          className="transition-colors hover:text-zinc-900"
        >
          Vite
        </a>
      </div>
    </footer>
  )
}
