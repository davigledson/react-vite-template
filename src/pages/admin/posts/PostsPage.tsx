import { Link } from 'react-router'

import { buttonStyles } from '@/components/ui/button-styles'
import { EmptyState } from '@/components/ui/EmptyState'
import { ErrorState } from '@/components/ui/ErrorState'
import { Skeleton } from '@/components/ui/Skeleton'
import { Table } from '@/components/ui/Table'
import type { TableColumn } from '@/components/ui/Table'
import { usePosts } from '@/features/posts/usePosts'
import type { Post } from '@/features/posts/posts.service'

const columns: TableColumn<Post>[] = [
  { key: 'id', header: 'ID', className: 'w-16' },
  {
    key: 'title',
    header: 'Título',
    render: (post) => <span className="font-medium">{post.title}</span>,
  },
  {
    key: 'body',
    header: 'Conteúdo',
    render: (post) => (
      <span className="line-clamp-1 text-zinc-500 dark:text-zinc-400">{post.body}</span>
    ),
  },
  {
    key: 'actions',
    header: '',
    render: (post) => (
      <Link
        to={`/admin/posts/${post.id}/edit`}
        className="font-medium underline-offset-4 hover:underline"
      >
        Editar
      </Link>
    ),
  },
]

export default function PostsPage() {
  const { data: posts, isPending, isError, error, refetch } = usePosts()

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold tracking-tight">Posts</h1>
        <Link to="/admin/posts/new" className={buttonStyles()}>
          Novo post
        </Link>
      </div>

      {isPending && (
        <div className="mt-6 space-y-3">
          {Array.from({ length: 5 }).map((_, index) => (
            <Skeleton key={index} className="h-12" />
          ))}
        </div>
      )}

      {isError && (
        <ErrorState
          title="Não foi possível carregar os posts"
          description={error.message}
          onRetry={() => {
            void refetch()
          }}
        />
      )}

      {!isPending && !isError && posts?.length === 0 && (
        <EmptyState
          title="Nenhum post encontrado"
          description="Crie o primeiro post para começar."
        />
      )}

      {!isPending && !isError && posts && posts.length > 0 && (
        <Table data={posts} columns={columns} getRowKey={(post) => post.id} />
      )}
    </section>
  )
}
