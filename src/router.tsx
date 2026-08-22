import { createBrowserRouter } from 'react-router'

import { RootLayout } from '@/components/root-layout'
import { AboutPage } from '@/pages/about'
import { ErrorPage } from '@/pages/error-page'
import { HomePage } from '@/pages/home'

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    errorElement: <ErrorPage />,
    children: [
      { index: true, Component: HomePage },
      { path: 'about', Component: AboutPage },
    ],
  },
])
