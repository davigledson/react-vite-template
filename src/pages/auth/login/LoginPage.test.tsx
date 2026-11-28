import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { Route, Routes } from 'react-router'
import { describe, expect, it } from 'vitest'

import { server } from '@/mocks/server'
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

function mockSession(role: 'admin' | 'user') {
  server.use(
    http.post('*/api/v1/auth/login', () =>
      HttpResponse.json({
        accessToken: 'access-de-teste',
        tokenType: 'Bearer',
        expiresIn: 900,
      }),
    ),
    http.get('*/api/v1/auth/me', () =>
      HttpResponse.json({
        id: 'usuario-de-teste',
        name: role === 'admin' ? 'Admin Teste' : 'Usuária Teste',
        email: 'teste@example.com',
        role,
      }),
    ),
  )
}

async function submit(email: string, password: string) {
  await userEvent.type(await screen.findByLabelText('E-mail'), email)
  await userEvent.type(screen.getByLabelText('Senha'), password)
  await userEvent.click(screen.getByRole('button', { name: 'Entrar' }))
}

describe('LoginPage', () => {
  it('admin é redirecionado para /admin', async () => {
    mockSession('admin')
    renderLogin()

    await submit('admin@example.com', 'SenhaSegura#1')

    expect(await screen.findByText('painel-admin')).toBeInTheDocument()
  })

  it('usuário é redirecionado para /user', async () => {
    mockSession('user')
    renderLogin()

    await submit('user@example.com', 'SenhaSegura#1')

    expect(await screen.findByText('painel-usuario')).toBeInTheDocument()
  })

  it('mostra o erro da API sem sair do login', async () => {
    server.use(
      http.post('*/api/v1/auth/login', () =>
        HttpResponse.json(
          { title: 'Não autenticado', detail: 'credenciais inválidas' },
          { status: 401 },
        ),
      ),
    )
    renderLogin()

    await submit('errado@example.com', 'senha-errada')

    expect(await screen.findByRole('alert')).toHaveTextContent('credenciais inválidas')
    expect(screen.queryByText('painel-admin')).not.toBeInTheDocument()
  })
})
