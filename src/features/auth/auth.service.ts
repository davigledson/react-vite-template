import { isUserRole } from '@/features/auth/session'
import type { SessionUser } from '@/features/auth/session'
import { setAccessToken } from '@/features/auth/token'
import { authApi } from '@/lib/api'

interface TokenResponse {
  accessToken: string
  tokenType: string
  expiresIn: number
}

interface MeResponse {
  id: string
  name: string
  email: string
  role: string
}

async function fetchMe(): Promise<SessionUser> {
  const { data } = await authApi.get<MeResponse>('/auth/me')

  if (!isUserRole(data.role)) {
    throw new Error('papel de usuário inválido na resposta da API')
  }

  return { name: data.name, role: data.role }
}

export async function loginWithPassword(email: string, password: string): Promise<SessionUser> {
  const { data } = await authApi.post<TokenResponse>('/auth/login', { email, password })
  setAccessToken(data.accessToken)
  return fetchMe()
}

export async function refreshSessionToken(): Promise<SessionUser> {
  const { data } = await authApi.post<TokenResponse>('/auth/refresh')
  setAccessToken(data.accessToken)
  return fetchMe()
}

export async function logoutSession(): Promise<void> {
  try {
    await authApi.post('/auth/logout')
  } finally {
    setAccessToken(null)
  }
}
