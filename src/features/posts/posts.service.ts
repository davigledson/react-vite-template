import { api } from '@/lib/api'

export interface Post {
  id: number
  title: string
  body: string
}

export interface PostInput {
  title: string
  body: string
}

export async function getPosts(signal?: AbortSignal): Promise<Post[]> {
  const { data } = await api.get<Post[]>('/posts', { params: { _limit: 10 }, signal })
  return data
}

export async function getPostById(id: number, signal?: AbortSignal): Promise<Post> {
  const { data } = await api.get<Post>(`/posts/${id}`, { signal })
  return data
}

export async function createPost(input: PostInput): Promise<Post> {
  const { data } = await api.post<Post>('/posts', input)
  return data
}

export async function updatePost(id: number, input: PostInput): Promise<Post> {
  const { data } = await api.put<Post>(`/posts/${id}`, input)
  return data
}
