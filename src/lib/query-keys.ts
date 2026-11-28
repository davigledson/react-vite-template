export const queryKeys = {
  posts: {
    all: ['posts'] as const,
    detail: (id: number | undefined) => ['posts', id] as const,
  },
} as const
