import type { Post } from '@/features/posts/posts.service'

interface PostCardProps {
  post: Post
}

export function PostCard({ post }: PostCardProps) {
  return (
    <li className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
      <h2 className="font-semibold capitalize">{post.title}</h2>
      <p className="mt-1 line-clamp-2 text-sm text-zinc-600 dark:text-zinc-300">{post.body}</p>
    </li>
  )
}
