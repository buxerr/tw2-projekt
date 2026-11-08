// Stanje prijave. status prati provjeru prijave:
// 'checking' (provjera spremljenog tokena u tijeku), 'authenticated' (uspjeh) ili 'guest' (nije prijavljen).
// expired je true kad je prijava istekla, da zaslon za prijavu to može reći korisniku.
// loginStatus prati zahtjev za prijavu: 'idle', 'pending' (u tijeku), 'succeeded' (uspjeh) ili 'failed' (neuspjeh),
// a loginError je { message, fields }.

export function initialAuthState(hasToken) {
  return {
    status: hasToken ? 'checking' : 'guest',
    user: null,
    expired: false,
    loginStatus: 'idle',
    loginError: null,
  }
}

export function authReducer(state, action) {
  switch (action.type) {
    case 'loginStarted':
      return { ...state, loginStatus: 'pending', loginError: null }
    case 'loggedIn':
      return {
        ...state,
        status: 'authenticated',
        user: action.user,
        expired: false,
        loginStatus: 'succeeded',
        loginError: null,
      }
    case 'loginFailed':
      return { ...state, loginStatus: 'failed', loginError: action.error }
    case 'loginReset':
      return { ...state, loginStatus: 'idle', loginError: null }
    case 'loggedOut':
      return { ...state, status: 'guest', user: null }
    case 'expired':
      return { ...state, status: 'guest', user: null, expired: true }
    default:
      throw new Error(`Nepoznata radnja: ${action.type}`)
  }
}
