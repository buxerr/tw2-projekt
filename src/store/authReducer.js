// Stanje prijave. status prati provjeru prijave:
// 'checking' (provjera spremljenog tokena u tijeku), 'authenticated' (uspjeh) ili 'guest' (nije prijavljen).
// expired je true kad je prijava istekla, da zaslon za prijavu to može reći korisniku.

export function initialAuthState(hasToken) {
  return { status: hasToken ? 'checking' : 'guest', user: null, expired: false }
}

export function authReducer(state, action) {
  switch (action.type) {
    case 'loggedIn':
      return { status: 'authenticated', user: action.user, expired: false }
    case 'loggedOut':
      return { ...state, status: 'guest', user: null }
    case 'expired':
      return { status: 'guest', user: null, expired: true }
    default:
      throw new Error(`Nepoznata radnja: ${action.type}`)
  }
}
