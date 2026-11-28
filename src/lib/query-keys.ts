export const queryKeys = {
  posts: {
    all: ['posts'] as const,
    detail: (id: number | undefined) => ['posts', id] as const,
  },
  // modules: novas chaves entram aqui
} as const
