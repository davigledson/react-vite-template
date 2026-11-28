import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'

import PostsPage from '@/pages/admin/posts/PostsPage'
import { postsFixture } from '@/test/msw/handlers'
import { server } from '@/test/msw/server'
import { renderWithProviders } from '@/test/render'

describe('PostsPage', () => {
  it('renderiza a tabela com os posts', async () => {
    renderWithProviders(<PostsPage />)

    expect(await screen.findByText('Post 1')).toBeInTheDocument()
    expect(screen.getAllByRole('row')).toHaveLength(postsFixture.length + 1)
  })

  it('mostra o estado vazio', async () => {
    server.use(http.get('*/posts', () => HttpResponse.json([])))

    renderWithProviders(<PostsPage />)

    expect(await screen.findByText('Nenhum post encontrado')).toBeInTheDocument()
  })

  it('mostra o erro e refaz a busca ao tentar novamente', async () => {
    let calls = 0
    server.use(
      http.get('*/posts', () => {
        calls += 1
        if (calls === 1) {
          return HttpResponse.json({ title: 'Falha', detail: 'Erro interno' }, { status: 500 })
        }
        return HttpResponse.json(postsFixture)
      }),
    )

    renderWithProviders(<PostsPage />)

    expect(await screen.findByText('Não foi possível carregar os posts')).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Tentar novamente' }))

    expect(await screen.findByText('Post 1')).toBeInTheDocument()
    expect(calls).toBe(2)
  })
})
