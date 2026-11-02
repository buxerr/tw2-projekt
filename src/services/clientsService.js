import { http } from './http.js'

// klijenti za padajući izbornik u obrascu; poslužitelj ih sortira po imenu (hrvatska abeceda)
export const getClients = () => http.get('/clients?_sort=name')
