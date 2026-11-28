import { useQuery } from '@tanstack/react-query'

import { getPosts } from '@/features/posts/posts.service'
import { queryKeys } from '@/lib/query-keys'

export function usePosts() {
  return useQuery({
    queryKey: queryKeys.posts.all,
    queryFn: ({ signal }) => getPosts(signal),
  })
}
