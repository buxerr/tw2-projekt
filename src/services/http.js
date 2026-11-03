import { getToken } from './tokenStorage.js'

const BASE_URL = import.meta.env.VITE_API_URL

const MESSAGES = {
  network: 'Poslužitelj nije dostupan. Provjerite je li pokrenut i pokušajte ponovno.',
  server: 'Na poslužitelju je došlo do pogreške. Pokušajte ponovno kasnije.',
  unknown: 'Došlo je do neočekivane pogreške.',
}

// AuthProvider ovdje prijavljuje funkciju koja obrađuje istek prijave
let unauthorizedHandler = null

export function setUnauthorizedHandler(handler) {
  unauthorizedHandler = handler
}

// status 0 znači da odgovor nije ni stigao (poslužitelj nedostupan)
export class ApiError extends Error {
  constructor(message, { status = 0, fields = null } = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.fields = fields
  }
}

async function request(path, { method = 'GET', body } = {}) {
  const token = getToken()
  const headers = {
    ...(body !== undefined && { 'Content-Type': 'application/json' }),
    ...(token && { Authorization: `Bearer ${token}` }),
  }

  let response
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch (error) {
    console.error(`${method} ${path}: poslužitelj nije dostupan`, error)
    throw new ApiError(MESSAGES.network)
  }

  // DELETE vraća 204 bez tijela
  if (response.status === 204) return null

  const data = await response.json().catch(() => null)

  if (!response.ok) {
    console.error(`${method} ${path}: status ${response.status}`, data)
    // 401 uz poslani token znači da je prijava istekla ili token nije valjan; to se za sve
    // zahtjeve obrađuje na jednom mjestu. Bez tokena 401 je obična pogreška (npr. kriva lozinka).
    if (response.status === 401 && token) unauthorizedHandler?.()
    // poruke za 4xx (npr. 401, 404, 409) poslužitelj već piše razumljivo, a za 5xx ne prikazujemo njegov tekst
    const message = response.status >= 500 ? MESSAGES.server : (data?.message ?? MESSAGES.unknown)
    throw new ApiError(message, { status: response.status, fields: data?.fields ?? null })
  }

  return data
}

export const http = {
  get: (path) => request(path),
  post: (path, body) => request(path, { method: 'POST', body }),
  put: (path, body) => request(path, { method: 'PUT', body }),
  delete: (path) => request(path, { method: 'DELETE' }),
}
