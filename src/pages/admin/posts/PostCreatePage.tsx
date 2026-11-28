import { useCreatePost } from '@/features/posts/useCreatePost'

import { PostForm } from './components/PostForm'

export default function PostCreatePage() {
  const createPost = useCreatePost()

  return (
    <section>
      <h1 className="text-xl font-bold tracking-tight">Novo post</h1>

      <PostForm submitLabel="Criar post" onSubmit={(data) => createPost.mutate(data)} />
    </section>
  )
}
