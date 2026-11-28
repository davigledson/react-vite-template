/**
 * Canal entre abas para login/logout. Não transporte token: o cookie HttpOnly
 * é compartilhado pelo navegador e cada aba busca o próprio access token.
 */
export type AuthEvent = 'login' | 'logout'

const CHANNEL_NAME = 'react-template-auth'

const channel = typeof BroadcastChannel === 'undefined' ? null : new BroadcastChannel(CHANNEL_NAME)

export function broadcastAuth(event: AuthEvent): void {
  channel?.postMessage({ type: event })
}

export function subscribeAuth(listener: (event: AuthEvent) => void): () => void {
  if (!channel) return () => {}

  const handler = (message: MessageEvent<{ type?: AuthEvent }>) => {
    if (message.data?.type === 'login' || message.data?.type === 'logout') {
      listener(message.data.type)
    }
  }

  channel.addEventListener('message', handler)
  return () => channel.removeEventListener('message', handler)
}
