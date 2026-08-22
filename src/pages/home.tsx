import { usePosts } from '@/hooks/use-posts'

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
          <li key={post.id} className="rounded-lg border border-zinc-200 bg-white p-4">
            <h2 className="font-semibold capitalize">{post.title}</h2>
            <p className="mt-1 line-clamp-2 text-sm text-zinc-600">{post.body}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
