import { usePosts } from '@/hooks/use-posts'

import { PostCard } from './components/post-card'

export function HomePage() {
  const { data: posts, isPending, isError, error } = usePosts()

  if (isPending) {
    return (
      <div aria-busy="true" className="space-y-3">
        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className="h-20 animate-pulse rounded-lg bg-zinc-200" />
        ))}
      </div>
    )
  }

  if (isError) {
    return (
      <p
        role="alert"
        className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
      >
        Erro ao carregar os posts: {error.message}
      </p>
    )
  }

  return (
    <section>
      <h1 className="mb-1 text-2xl font-bold tracking-tight">Posts</h1>
      <p className="mb-6 text-sm text-zinc-500">
        Buscados com TanStack Query + Axios (jsonplaceholder.typicode.com)
      </p>
      <ul className="space-y-3">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </ul>
    </section>
  )
}
