export interface NavItem {
  label: string
  to: string
  end?: boolean
}

export const publicNav: NavItem[] = [
  { label: 'Home', to: '/', end: true },
  { label: 'About', to: '/about' },
]

export const adminNav: NavItem[] = [
  { label: 'Dashboard', to: '/admin', end: true },
  { label: 'Posts', to: '/admin/posts' },
  { label: 'Usuários', to: '/admin/users' },
]

export const userNav: NavItem[] = [
  { label: 'Perfil', to: '/user', end: true },
  { label: 'Configurações', to: '/user/settings' },
]
