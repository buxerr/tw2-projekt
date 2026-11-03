import { createContext } from 'react'

// vrijednost postavlja AuthProvider, a komponente je čitaju kroz hook useAuth
export const AuthContext = createContext(null)
