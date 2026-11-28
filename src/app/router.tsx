import { createBrowserRouter } from 'react-router'

import { lazyPage } from '@/app/lazy'
import { AppShell } from '@/components/layout/AppShell'
import { PageLoader } from '@/components/ui/PageLoader'
import { adminNav, userNav } from '@/config/navigation'
import { AuthLayout } from '@/layouts/AuthLayout'
import { PublicLayout } from '@/layouts/PublicLayout'
import { RootLayout } from '@/layouts/RootLayout'
import ErrorPage from '@/pages/error/ErrorPage'
import { requireAdmin, requireAuth } from '@/routes/guards'
import { ProtectedRoute } from '@/routes/ProtectedRoute'
import { PublicRoute } from '@/routes/PublicRoute'

export const appBasename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'

export const router = createBrowserRouter(
  [
    {
      Component: RootLayout,
      HydrateFallback: PageLoader,
      errorElement: <ErrorPage />,
      children: [
        {
          path: '/',
          id: 'public',
          Component: PublicLayout,
          children: [
            {
              index: true,
              lazy: lazyPage(() => import('@/pages/public/home/HomePage')),
              handle: { title: 'Home' },
            },
            {
              path: 'about',
              lazy: lazyPage(() => import('@/pages/public/about/AboutPage')),
              handle: { title: 'About' },
            },
          ],
        },
        {
          path: '/login',
          id: 'auth',
          element: (
            <PublicRoute>
              <AuthLayout />
            </PublicRoute>
          ),
          handle: { title: 'Entrar' },
          children: [
            {
              index: true,
              lazy: lazyPage(() => import('@/pages/auth/login/LoginPage')),
            },
          ],
        },
        {
          path: '/user',
          id: 'user',
          element: (
            <ProtectedRoute>
              <AppShell title="Minha conta" items={userNav} />
            </ProtectedRoute>
          ),
          loader: requireAuth,
          handle: { title: 'Minha conta' },
          children: [
            {
              index: true,
              lazy: lazyPage(() => import('@/pages/user/profile/ProfilePage')),
              handle: { title: 'Perfil' },
            },
            {
              path: 'settings',
              lazy: lazyPage(() => import('@/pages/user/settings/SettingsPage')),
              handle: { title: 'Configurações' },
            },
          ],
        },
        {
          path: '/admin',
          id: 'admin',
          element: (
            <ProtectedRoute role="admin">
              <AppShell title="Painel admin" items={adminNav} />
            </ProtectedRoute>
          ),
          loader: requireAdmin,
          handle: { title: 'Painel admin' },
          children: [
            {
              index: true,
              lazy: lazyPage(() => import('@/pages/admin/dashboard/AdminDashboardPage')),
              handle: { title: 'Dashboard' },
            },
            {
              path: 'posts',
              lazy: lazyPage(() => import('@/pages/admin/posts/PostsPage')),
              handle: { title: 'Posts' },
            },
            {
              path: 'posts/new',
              lazy: lazyPage(() => import('@/pages/admin/posts/PostCreatePage')),
              handle: { title: 'Novo post' },
            },
            {
              path: 'posts/:id/edit',
              lazy: lazyPage(() => import('@/pages/admin/posts/PostEditPage')),
              handle: { title: 'Editar post' },
            },
            {
              path: 'users',
              lazy: lazyPage(() => import('@/pages/admin/users/UsersPage')),
              handle: { title: 'Usuários' },
            },
          ],
        },
        {
          path: '*',
          lazy: lazyPage(() => import('@/pages/error/NotFoundPage')),
          handle: { title: 'Página não encontrada' },
        },
      ],
    },
  ],
  { basename: appBasename },
)
