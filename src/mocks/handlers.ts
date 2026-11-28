import { http, HttpResponse } from 'msw'

export interface PostFixture {
  id: number
  title: string
  body: string
}

export const postsFixture: PostFixture[] = Array.from({ length: 10 }, (_, index) => ({
  id: index + 1,
  title: `Post ${index + 1}`,
  body: `Conteúdo do post ${index + 1}`,
}))

export const postFixture = postsFixture[0] as PostFixture

// Auth de demonstração quando VITE_ENABLE_MOCKS=true. O refresh real é cookie
// HttpOnly; aqui ele sempre devolve 401, então um reload volta para o login.
let mockRole: 'admin' | 'user' = 'user'

export const handlers = [
  http.post('*/api/v1/auth/login', async ({ request }) => {
    const body = (await request.json()) as { email?: string; password?: string }
    if (!body.email || !body.password) {
      return HttpResponse.json({ title: 'Dados inválidos' }, { status: 422 })
    }

    mockRole = body.email.toLowerCase().startsWith('admin') ? 'admin' : 'user'
    return HttpResponse.json({
      accessToken: 'mock-access-token',
      tokenType: 'Bearer',
      expiresIn: 900,
    })
  }),
  http.get('*/api/v1/auth/me', () =>
    HttpResponse.json({
      id: 'mock-user',
      name: mockRole === 'admin' ? 'Admin Mock' : 'Usuário Mock',
      email: 'mock@example.com',
      role: mockRole,
    }),
  ),
  http.post('*/api/v1/auth/refresh', () =>
    HttpResponse.json(
      { title: 'Não autenticado', detail: 'refresh token inválido ou expirado' },
      { status: 401 },
    ),
  ),
  http.post('*/api/v1/auth/logout', () => {
    mockRole = 'user'
    return new HttpResponse(null, { status: 204 })
  }),
  http.get('*/posts', () => HttpResponse.json(postsFixture)),
  http.get('*/posts/:id', ({ params }) => {
    const post = postsFixture.find((item) => item.id === Number(params.id))

    return post
      ? HttpResponse.json(post)
      : HttpResponse.json({ title: 'Post não encontrado' }, { status: 404 })
  }),
  // modules: handlers
]
