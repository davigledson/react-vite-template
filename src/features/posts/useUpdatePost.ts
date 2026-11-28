import { useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router'

import { updatePost } from '@/features/posts/posts.service'
import type { PostInput } from '@/features/posts/posts.service'
import { queryKeys } from '@/lib/query-keys'

interface UpdatePostVariables extends PostInput {
  id: number
}

export function useUpdatePost() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, ...input }: UpdatePostVariables) => updatePost(id, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.posts.all })
      toast.success('Post atualizado com sucesso!')
      navigate('/admin/posts')
    },
    onError: () => {
      toast.error('Erro ao atualizar o post.')
    },
  })
}
