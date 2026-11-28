import { setupWorker } from 'msw/browser'

import { handlers } from '@/mocks/handlers'

/**
 * Usado apenas em desenvolvimento, atrás de VITE_ENABLE_MOCKS.
 * O import dinâmico em main.tsx é removido do bundle de produção.
 */
export const worker = setupWorker(...handlers)
