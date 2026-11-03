import { validate } from './validation.js'

// isti oblik adrese e-pošte koji provjerava poslužitelj
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const EMPTY_LOGIN = { email: '', password: '' }

const RULES = {
  email: (value) => {
    const text = value.trim()
    if (text === '') return 'Unesite adresu e-pošte.'
    if (!EMAIL_PATTERN.test(text)) return 'Unesite ispravnu adresu e-pošte.'
    return null
  },
  // lozinka se ne skraćuje, jer razmak može biti njezin dio
  password: (value) => (value === '' ? 'Unesite lozinku.' : null),
}

export const validateLogin = (values) => validate(values, RULES)

export function toCredentials(values) {
  return { email: values.email.trim(), password: values.password }
}
