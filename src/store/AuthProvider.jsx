import { useCallback, useEffect, useReducer, useRef } from 'react'
import { getCurrentUser, login as loginRequest } from '../services/authService.js'
import { setUnauthorizedHandler } from '../services/http.js'
import { getToken, removeToken, saveToken } from '../services/tokenStorage.js'
import { AuthContext } from './authContext.js'
import { authReducer, initialAuthState } from './authReducer.js'

// Središnje stanje prijave (Context + useReducer). Token je u localStorageu, pa prijava preživi
// osvježavanje stranice; korisnik se pri pokretanju ponovno dohvaća s poslužitelja i postoji samo ovdje.
function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, Boolean(getToken()), initialAuthState)
  // zaštita od dvostruke predaje prijave: ref se postavlja odmah, a stanje tek nakon iscrtavanja
  const loginPending = useRef(false)

  // istek prijave obrađuje se samo ovdje: http.js javlja svaki 401 na zahtjev poslan s tokenom
  useEffect(() => {
    setUnauthorizedHandler(() => {
      removeToken()
      dispatch({ type: 'expired' })
    })
    return () => setUnauthorizedHandler(null)
  }, [])

  // spremljeni token provjerava se na poslužitelju; dok provjera traje, status je 'checking'
  useEffect(() => {
    if (!getToken()) return
    let ignore = false

    async function restoreSession() {
      try {
        const user = await getCurrentUser()
        if (!ignore) dispatch({ type: 'loggedIn', user })
      } catch {
        // neispravan token već je obrađen kao istek; inače (npr. poslužitelj nedostupan) korisnik ostaje neprijavljen
        if (!ignore) dispatch({ type: 'loggedOut' })
      }
    }

    restoreSession()
    return () => {
      ignore = true
    }
  }, [])

  // tijek prijave (u tijeku, uspjeh, neuspjeh) prati se u stanju; pogreška (npr. kriva lozinka) ostaje u stanju
  async function login(credentials) {
    if (loginPending.current) return
    loginPending.current = true
    dispatch({ type: 'loginStarted' })
    try {
      const { token, user } = await loginRequest(credentials)
      saveToken(token)
      dispatch({ type: 'loggedIn', user })
    } catch (err) {
      dispatch({ type: 'loginFailed', error: { message: err.message, fields: err.fields } })
    } finally {
      loginPending.current = false
    }
  }

  function logout() {
    removeToken()
    dispatch({ type: 'loggedOut' })
  }

  // stara pogreška prijave briše se kad korisnik ispravlja unos ili napusti zaslon
  const resetLoginError = useCallback(() => dispatch({ type: 'loginReset' }), [])

  // isAuthenticated je izvedena vrijednost, pa se izračunava, a ne sprema u stanje
  const value = { ...state, isAuthenticated: state.status === 'authenticated', login, logout, resetLoginError }

  return <AuthContext value={value}>{children}</AuthContext>
}

export default AuthProvider
