import type { ComponentType } from 'react'

/**
 * Adapta um módulo com `export default Page` para o `lazy` do React Router,
 * que espera `{ Component }`.
 */
export function lazyPage<T extends { default: ComponentType }>(load: () => Promise<T>) {
  return async () => ({ Component: (await load()).default })
}
