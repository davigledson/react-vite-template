import { EmptyState } from '@/components/ui/EmptyState'
import { Skeleton } from '@/components/ui/Skeleton'
import { usePosts } from '@/features/posts/usePosts'

import { PostCard } from './components/PostCard'
import { ToolsGrid } from './components/ToolsGrid'

export default function HomePage() {
  const { data: posts, isPending, isError, error, refetch } = usePosts()

  return (
    <div className="space-y-10">
      <section>
        <h1 className="mb-1 text-3xl font-bold tracking-tight">Home</h1>
        <p className="max-w-prose text-zinc-600 dark:text-zinc-300">
          Template de frontend com React 19, TypeScript e Vite. Abaixo estão as ferramentas
          incluídas e um exemplo ao vivo consumindo uma API.
        </p>
      </section>

      <ToolsGrid />

      <section>
        <h2 className="mb-4 text-lg font-semibold tracking-tight">
          Demo: TanStack Query + Axios + Services
        </h2>

        {isPending && (
          <div aria-busy="true" className="space-y-3">
            {Array.from({ length: 5 }).map((_, index) => (
              <Skeleton key={index} className="h-20" />
            ))}
          </div>
        )}

        {isError && (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300"
          >
            <p>Erro ao carregar os posts: {error.message}</p>
            <button
              type="button"
              onClick={() => {
                void refetch()
              }}
              className="mt-2 font-medium underline underline-offset-4"
            >
              Tentar novamente
            </button>
          </div>
        )}

        {!isPending && !isError && posts?.length === 0 && (
          <EmptyState title="Nenhum post disponível" />
        )}

        <ul className="space-y-3">
          {posts?.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </ul>
      </section>
    </div>
  )
}
