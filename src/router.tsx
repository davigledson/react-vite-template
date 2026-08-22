import { createBrowserRouter } from 'react-router'

import { AdminLayout } from '@/layouts/admin-layout'
import { AuthLayout } from '@/layouts/auth-layout'
import { PublicLayout } from '@/layouts/public-layout'
import { UserLayout } from '@/layouts/user-layout'
import { requireAdmin, requireAuth } from '@/lib/auth'
import { ErrorPage } from '@/pages/error/ErrorPage'
import { AdminDashboardPage } from '@/pages/admin/dashboard/AdminDashboardPage'
import { UsersPage } from '@/pages/admin/users/UsersPage'
import { LoginPage } from '@/pages/auth/login/LoginPage'
import { AboutPage } from '@/pages/public/about/AboutPage'
import { HomePage } from '@/pages/public/home/HomePage'
import { ProfilePage } from '@/pages/user/profile/ProfilePage'
import { SettingsPage } from '@/pages/user/settings/SettingsPage'

export const router = createBrowserRouter([
  {
    errorElement: <ErrorPage />,
    children: [
      {
        path: '/',
        id: 'public',
        Component: PublicLayout,
        children: [
          { index: true, Component: HomePage },
          { path: 'about', Component: AboutPage },
        ],
      },
      {
        path: '/login',
        id: 'auth',
        Component: AuthLayout,
        children: [{ index: true, Component: LoginPage }],
      },
      {
        path: '/user',
        id: 'user',
        Component: UserLayout,
        loader: requireAuth,
        children: [
          { index: true, Component: ProfilePage },
          { path: 'settings', Component: SettingsPage },
        ],
      },
      {
        path: '/admin',
        id: 'admin',
        Component: AdminLayout,
        loader: requireAdmin,
        children: [
          { index: true, Component: AdminDashboardPage },
          { path: 'users', Component: UsersPage },
        ],
      },
    ],
  },
])
