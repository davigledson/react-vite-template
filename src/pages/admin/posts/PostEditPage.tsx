import { useParams } from 'react-router'

import { usePost } from '@/hooks/usePost'
import { useUpdatePost } from '@/hooks/useUpdatePost'

import { PostForm } from './components/PostForm'

export function PostEditPage() {
  const { id } = useParams()
  const postId = id ? Number(id) : undefined
  const { data: post, isLoading } = usePost(postId)
  const updatePost = useUpdatePost()

  return (
    <section>
      <h1 className="text-xl font-bold tracking-tight">Editar post</h1>

      {isLoading || !post ? (
        <p className="mt-6 text-sm text-zinc-500 dark:text-zinc-400">Carregando...</p>
      ) : (
        <PostForm
          defaultValues={{ title: post.title, body: post.body }}
          submitLabel="Salvar alterações"
          onSubmit={(data) => updatePost.mutate({ id: post.id, ...data })}
        />
      )}
    </section>
  )
}
