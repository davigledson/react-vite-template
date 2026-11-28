import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Route, Routes } from 'react-router'
import { describe, expect, it } from 'vitest'

import { appConfig } from '@/config/app'
import LoginPage from '@/pages/auth/login/LoginPage'
import { PublicRoute } from '@/routes/PublicRoute'
import { renderWithProviders } from '@/test/render'

function renderLogin() {
  return renderWithProviders(
    <Routes>
      <Route
        path="/login"
        element={
          <PublicRoute>
            <LoginPage />
          </PublicRoute>
        }
      />
      <Route path="/admin" element={<p>painel-admin</p>} />
      <Route path="/user" element={<p>painel-usuario</p>} />
    </Routes>,
    { route: '/login' },
  )
}

describe('LoginPage', () => {
  it('admin é redirecionado para /admin', async () => {
    renderLogin()

    await userEvent.click(screen.getByRole('button', { name: /Entrar como admin/ }))

    expect(await screen.findByText('painel-admin')).toBeInTheDocument()
    expect(JSON.parse(localStorage.getItem(appConfig.storageKeys.session) ?? 'null')).toEqual({
      name: 'Admin Demo',
      role: 'admin',
    })
  })

  it('usuário é redirecionado para /user', async () => {
    renderLogin()

    await userEvent.click(screen.getByRole('button', { name: /Entrar como usuário/ }))

    expect(await screen.findByText('painel-usuario')).toBeInTheDocument()
    expect(JSON.parse(localStorage.getItem(appConfig.storageKeys.session) ?? 'null')).toEqual({
      name: 'Usuária Demo',
      role: 'user',
    })
  })
})
