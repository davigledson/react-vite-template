import { useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router'

import { createPost } from '@/services/posts.service'
import type { PostInput } from '@/services/posts.service'

export function useCreatePost() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: PostInput) => createPost(input),
    onSuccess: (post) => {
      queryClient.invalidateQueries({ queryKey: ['posts'] })
      toast.success(`Post #${post.id} criado com sucesso!`)
      navigate('/admin/posts')
    },
    onError: () => {
      toast.error('Erro ao criar o post.')
    },
  })
}
