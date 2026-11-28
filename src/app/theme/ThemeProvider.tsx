import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

import { ThemeContext } from '@/app/theme/theme-context'
import type { Theme } from '@/app/theme/theme-context'
import { appConfig } from '@/config/app'

/**
 * O script inline de index.html aplica a classe antes do primeiro paint.
 * Aqui só lemos o resultado e mantemos tudo em sincronia.
 */
function getInitialTheme(): Theme {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

function parseTheme(value: string | null): Theme | null {
  return value === 'light' || value === 'dark' ? value : null
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    try {
      localStorage.setItem(appConfig.storageKeys.theme, theme)
    } catch {
      // localStorage indisponível: o tema continua válido para a sessão atual.
    }
  }, [theme])

  // Mantém o tema sincronizado entre abas.
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== appConfig.storageKeys.theme) return

      const next = parseTheme(event.newValue)
      if (next) setTheme(next)
    }

    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }, [])

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
