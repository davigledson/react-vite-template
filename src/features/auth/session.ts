/**
 * Sessão do usuário em memória.
 *
 * O papel aqui é apenas conveniência de UI (guards de rota). A autorização
 * real é sempre do servidor; o access token fica em `token.ts` e o refresh no
 * cookie HttpOnly.
 */
export type UserRole = 'admin' | 'user'

export interface SessionUser {
  name: string
  role: UserRole
}

export function isUserRole(value: unknown): value is UserRole {
  return value === 'admin' || value === 'user'
}
