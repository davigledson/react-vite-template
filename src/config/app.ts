export const appConfig = {
  name: 'React Template',
  storageKeys: {
    // Manter em sincronia com o script inline de src/../index.html.
    theme: 'react-template.theme',
    // Marcador não sensível: indica que pode existir sessão no cookie HttpOnly.
    authHint: 'react-template.auth',
    // Chave da versão demo antiga; removida no boot.
    legacySession: 'react-template.session',
  },
} as const
