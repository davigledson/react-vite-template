import { SettingsForm } from './components/SettingsForm'

export default function SettingsPage() {
  return (
    <section>
      <h1 className="text-2xl font-bold tracking-tight">Configurações</h1>
      <p className="mt-1 text-sm text-zinc-500">Preferências da conta.</p>
      <SettingsForm />
    </section>
  )
}
