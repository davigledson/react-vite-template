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

export const handlers = [http.get('*/posts', () => HttpResponse.json(postsFixture))]
