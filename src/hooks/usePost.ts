import { useQuery } from '@tanstack/react-query'

import { getPostById } from '@/services/posts.service'

export function usePost(id: number | undefined) {
  return useQuery({
    queryKey: ['posts', id],
    queryFn: () => getPostById(id as number),
    enabled: id !== undefined,
  })
}
