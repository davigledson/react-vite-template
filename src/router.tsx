import { createBrowserRouter } from 'react-router'

import { RootLayout } from '@/components/root-layout'
import { AboutPage } from '@/pages/about/AboutPage'
import { ErrorPage } from '@/pages/error/ErrorPage'
import { HomePage } from '@/pages/home/HomePage'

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
