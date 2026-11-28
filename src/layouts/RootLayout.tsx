import { useEffect } from 'react'
import { Outlet, useMatches } from 'react-router'

import { appConfig } from '@/config/app'

interface RouteHandle {
  title?: string
}

export function RootLayout() {
  const matches = useMatches()
  const title =
    matches
      .map((match) => (match.handle as RouteHandle | undefined)?.title)
      .filter(Boolean)
      .at(-1) ?? appConfig.name

  useEffect(() => {
    document.title = title === appConfig.name ? title : `${title} · ${appConfig.name}`
  }, [title])

  return <Outlet />
}
