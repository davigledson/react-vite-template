export function SettingsPage() {
  return (
    <section>
      <h1 className="text-2xl font-bold tracking-tight">Configurações</h1>
      <p className="mt-1 text-sm text-zinc-500">Preferências da conta.</p>
      <form className="mt-6 max-w-md space-y-4">
        <div>
          <label htmlFor="language" className="text-sm font-medium">
            Idioma
          </label>
          <select
            id="language"
            defaultValue="pt-BR"
            className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm"
          >
            <option value="pt-BR">Português (Brasil)</option>
            <option value="en">English</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <input id="notifications" type="checkbox" defaultChecked className="size-4" />
          <label htmlFor="notifications" className="text-sm">
            Receber notificações por e-mail
          </label>
        </div>
        <button
          type="button"
          className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
        >
          Salvar
        </button>
      </form>
    </section>
  )
}
