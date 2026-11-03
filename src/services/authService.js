import { http } from './http.js'

// odgovor: { token, user }
export const login = (credentials) => http.post('/login', credentials)

// prijavljeni korisnik prema tokenu; služi i za provjeru spremljenog tokena pri pokretanju
export const getCurrentUser = () => http.get('/me')
