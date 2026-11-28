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

// modules: fixtures
export const handlers = [
  http.get('*/posts', () => HttpResponse.json(postsFixture)),
  http.get('*/posts/:id', ({ params }) => {
    const post = postsFixture.find((item) => item.id === Number(params.id))

    return post
      ? HttpResponse.json(post)
      : HttpResponse.json({ title: 'Post não encontrado' }, { status: 404 })
  }),
  // modules: handlers
]
