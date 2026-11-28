import { Button } from '@/components/ui/Button'

/**
 * Formulário estático de demonstração. Troque por react-hook-form + service
 * quando existir um endpoint de preferências.
 */
export function SettingsForm() {
  return (
    <form className="mt-6 max-w-md space-y-4">
      <div>
        <label htmlFor="language" className="text-sm font-medium">
          Idioma
        </label>
        <select
          id="language"
          defaultValue="pt-BR"
          className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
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
      <Button type="button">Salvar</Button>
    </form>
  )
}
