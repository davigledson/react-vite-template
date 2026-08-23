import { Link } from 'react-router'

import { Table } from './components/Table'
import type { TableColumn } from './components/Table'
import { usePosts } from '@/hooks/usePosts'
import type { Post } from '@/services/posts.service'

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

export function PostsPage() {
  const { data: posts, isLoading } = usePosts()

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold tracking-tight">Posts</h1>
        <Link
          to="/admin/posts/new"
          className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-300"
        >
          Novo post
        </Link>
      </div>

      {isLoading ? (
        <p className="mt-6 text-sm text-zinc-500 dark:text-zinc-400">Carregando...</p>
      ) : (
        <Table data={posts ?? []} columns={columns} getRowKey={(post) => post.id} />
      )}
    </section>
  )
}
