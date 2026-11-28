import { Link, useParams } from 'react-router'

import { buttonStyles } from '@/components/ui/button-styles'
import { EmptyState } from '@/components/ui/EmptyState'
import { ErrorState } from '@/components/ui/ErrorState'
import { Skeleton } from '@/components/ui/Skeleton'
import { usePost } from '@/features/posts/usePost'
import { useUpdatePost } from '@/features/posts/useUpdatePost'

import { PostForm } from './components/PostForm'

export default function PostEditPage() {
  const { id } = useParams()
  const postId = id ? Number(id) : undefined
  const isValidId = postId !== undefined && Number.isInteger(postId) && postId > 0

  const { data: post, isPending, isError, error, refetch } = usePost(isValidId ? postId : undefined)
  const updatePost = useUpdatePost()

  return (
    <section>
      <h1 className="text-xl font-bold tracking-tight">Editar post</h1>

      {!isValidId && (
        <>
          <EmptyState
            title="Post não encontrado"
            description="O identificador informado é inválido."
          />
          <Link to="/admin/posts" className={buttonStyles({ variant: 'secondary' })}>
            Voltar para a lista
          </Link>
        </>
      )}

      {isValidId && isPending && (
        <div className="mt-6 space-y-3">
          <Skeleton className="h-16" />
          <Skeleton className="h-32" />
        </div>
      )}

      {isValidId && isError && (
        <ErrorState
          title="Não foi possível carregar o post"
          description={error.message}
          onRetry={() => {
            void refetch()
          }}
        />
      )}

      {isValidId && !isPending && !isError && !post && (
        <EmptyState title="Post não encontrado" description="Esse post não existe mais." />
      )}

      {isValidId && post && (
        <PostForm
          defaultValues={{ title: post.title, body: post.body }}
          submitLabel="Salvar alterações"
          onSubmit={(data) => updatePost.mutate({ id: post.id, ...data })}
        />
      )}
    </section>
  )
}
