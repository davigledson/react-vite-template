import { api } from '@/lib/api'

export interface Post {
  id: number
  title: string
  body: string
}

export async function getPosts(): Promise<Post[]> {
  const { data } = await api.get<Post[]>('/posts')
  return data.slice(0, 10)
}

export async function getPostById(id: number): Promise<Post> {
  const { data } = await api.get<Post>(`/posts/${id}`)
  return data
}
