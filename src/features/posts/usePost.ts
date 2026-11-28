import { useQuery } from '@tanstack/react-query'

import { getPostById } from '@/features/posts/posts.service'
import { queryKeys } from '@/lib/query-keys'

export function usePost(id: number | undefined) {
  const isValidId = typeof id === 'number' && Number.isInteger(id) && id > 0

  return useQuery({
    queryKey: queryKeys.posts.detail(id),
    queryFn: ({ signal }) => getPostById(id ?? 0, signal),
    enabled: isValidId,
  })
}
