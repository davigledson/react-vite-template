import { useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router'

import { updatePost } from '@/services/posts.service'
import type { PostInput } from '@/services/posts.service'

interface UpdatePostVariables extends PostInput {
  id: number
}

export function useUpdatePost() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, ...input }: UpdatePostVariables) => updatePost(id, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] })
      toast.success('Post atualizado com sucesso!')
      navigate('/admin/posts')
    },
    onError: () => {
      toast.error('Erro ao atualizar o post.')
    },
  })
}
