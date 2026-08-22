import {
  AtSign,
  Bell,
  Brush,
  FileDown,
  FormInput,
  Globe,
  LineChart,
  ListChecks,
  Moon,
  RefreshCw,
  Route,
  ShieldCheck,
  Sparkles,
  Wind,
} from 'lucide-react'

import { ToolCard } from './ToolCard'

const tools = [
  {
    icon: Wind,
    name: 'Tailwind CSS v4',
    description: 'Classes utilitárias com plugin nativo do Vite e modo escuro.',
  },
  {
    icon: Route,
    name: 'React Router v7',
    description: 'Data mode com áreas públicas e protegidas por loader.',
  },
  {
    icon: RefreshCw,
    name: 'TanStack Query v5',
    description: 'Cache e sincronização de dados do servidor (demo abaixo).',
  },
  {
    icon: Globe,
    name: 'Axios + Services',
    description: 'Cliente HTTP com instância em lib/api.ts e serviços em services/.',
  },
  {
    icon: ShieldCheck,
    name: 'AuthContext',
    description: 'Sessão reativa com useAuth, useLogin e useLogout.',
  },
  {
    icon: Moon,
    name: 'Modo escuro',
    description: 'ThemeContext com persistência no localStorage.',
  },
  {
    icon: LineChart,
    name: 'Recharts',
    description: 'Gráficos no dashboard admin (área e barras).',
  },
  {
    icon: FileDown,
    name: '@react-pdf/renderer',
    description: 'Geração de PDFs direto no cliente.',
  },
  {
    icon: FormInput,
    name: 'React Hook Form',
    description: 'Formulários performáticos (demo em /admin/posts/new).',
  },
  {
    icon: ListChecks,
    name: 'Zod',
    description: 'Validação por schema integrada ao react-hook-form.',
  },
  {
    icon: Brush,
    name: 'Prettier',
    description: 'Formatação automática com npm run format.',
  },
  {
    icon: AtSign,
    name: 'Alias @/',
    description: 'Imports limpos apontando para src/.',
  },
  {
    icon: Sparkles,
    name: 'Lucide React',
    description: 'Ícones SVG tree-shakeable (os cards usam).',
  },
  {
    icon: Bell,
    name: 'React Hot Toast',
    description: 'Notificações globais com toast.success() / toast.error().',
  },
]

export function ToolsGrid() {
  return (
    <section>
      <h2 className="mb-4 text-lg font-semibold tracking-tight">Ferramentas incluídas</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {tools.map(({ icon, name, description }) => (
          <ToolCard key={name} icon={icon} name={name} description={description} />
        ))}
      </div>
    </section>
  )
}
