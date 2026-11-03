import { useContext } from 'react'
import { AuthContext } from '../store/authContext.js'

// stanje prijave i radnje login/logout; upotrebljava se u rasporedu, zaštićenoj ruti, prijavi i na stranicama uređaja
export function useAuth() {
  const auth = useContext(AuthContext)
  if (!auth) throw new Error('useAuth se može upotrijebiti samo unutar AuthProvidera.')
  return auth
}
