import { useEffect, useReducer } from 'react'
import { getCurrentUser, login as loginRequest } from '../services/authService.js'
import { setUnauthorizedHandler } from '../services/http.js'
import { getToken, removeToken, saveToken } from '../services/tokenStorage.js'
import { AuthContext } from './authContext.js'
import { authReducer, initialAuthState } from './authReducer.js'

// Središnje stanje prijave (Context + useReducer). Token je u localStorageu, pa prijava preživi
// osvježavanje stranice; korisnik se pri pokretanju ponovno dohvaća s poslužitelja i postoji samo ovdje.
function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, Boolean(getToken()), initialAuthState)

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

  async function login(credentials) {
    // pogreška (npr. kriva lozinka) ide dalje, do obrasca koji je prikazuje
    const { token, user } = await loginRequest(credentials)
    saveToken(token)
    dispatch({ type: 'loggedIn', user })
  }

  function logout() {
    removeToken()
    dispatch({ type: 'loggedOut' })
  }

  // isAuthenticated je izvedena vrijednost, pa se izračunava, a ne sprema u stanje
  const value = { ...state, isAuthenticated: state.status === 'authenticated', login, logout }

  return <AuthContext value={value}>{children}</AuthContext>
}

export default AuthProvider
