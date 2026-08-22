import { createBrowserRouter } from 'react-router'

import { AdminLayout } from '@/layouts/AdminLayout'
import { AuthLayout } from '@/layouts/AuthLayout'
import { PublicLayout } from '@/layouts/PublicLayout'
import { UserLayout } from '@/layouts/UserLayout'
import { requireAdmin, requireAuth } from '@/services/auth.service'
import { AdminDashboardPage } from '@/pages/admin/dashboard/AdminDashboardPage'
import { PostCreatePage } from '@/pages/admin/posts/PostCreatePage'
import { PostEditPage } from '@/pages/admin/posts/PostEditPage'
import { PostsPage } from '@/pages/admin/posts/PostsPage'
import { UsersPage } from '@/pages/admin/users/UsersPage'
import { LoginPage } from '@/pages/auth/login/LoginPage'
import { ErrorPage } from '@/pages/error/ErrorPage'
import { AboutPage } from '@/pages/public/about/AboutPage'
import { HomePage } from '@/pages/public/home/HomePage'
import { ProfilePage } from '@/pages/user/profile/ProfilePage'
import { SettingsPage } from '@/pages/user/settings/SettingsPage'
import { ProtectedRoute } from '@/routes/ProtectedRoute'
import { PublicRoute } from '@/routes/PublicRoute'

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
        element: (
          <PublicRoute>
            <AuthLayout />
          </PublicRoute>
        ),
        children: [{ index: true, Component: LoginPage }],
      },
      {
        path: '/user',
        id: 'user',
        element: (
          <ProtectedRoute>
            <UserLayout />
          </ProtectedRoute>
        ),
        loader: requireAuth,
        children: [
          { index: true, Component: ProfilePage },
          { path: 'settings', Component: SettingsPage },
        ],
      },
      {
        path: '/admin',
        id: 'admin',
        element: (
          <ProtectedRoute role="admin">
            <AdminLayout />
          </ProtectedRoute>
        ),
        loader: requireAdmin,
        children: [
          { index: true, Component: AdminDashboardPage },
          { path: 'posts', Component: PostsPage },
          { path: 'posts/new', Component: PostCreatePage },
          { path: 'posts/:id/edit', Component: PostEditPage },
          { path: 'users', Component: UsersPage },
        ],
      },
    ],
  },
])
