import { useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router'

import { createPost } from '@/features/posts/posts.service'
import type { PostInput } from '@/features/posts/posts.service'
import { queryKeys } from '@/lib/query-keys'

export function useCreatePost() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: PostInput) => createPost(input),
    onSuccess: (post) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.posts.all })
      toast.success(`Post #${post.id} criado com sucesso!`)
      navigate('/admin/posts')
    },
    onError: () => {
      toast.error('Erro ao criar o post.')
    },
  })
}
