// Vrijednosti i provjera obrasca za uređaj. Pravila prate pravila poslužitelja (README backenda),
// pa se većina pogrešaka otkrije prije slanja; poslužitelj i dalje provjerava jedinstvenost serijskog broja.

export const SERIAL_NUMBER_PATTERN = /^[A-Z0-9]{8,14}$/

// polja obrasca drže tekst, pa je i clientId tekst dok se ne pošalje
export const EMPTY_DEVICE = { clientId: '', type: '', brand: '', model: '', serialNumber: '' }

export function toFormValues(device) {
  const { clientId, type, brand, model, serialNumber } = device
  return { clientId: String(clientId), type, brand, model, serialNumber }
}

export function toDevicePayload(values) {
  return {
    clientId: Number(values.clientId),
    type: values.type,
    brand: values.brand.trim(),
    model: values.model.trim(),
    serialNumber: values.serialNumber.trim(),
  }
}

function lengthMessage(value, { min, max, required, invalidLength }) {
  const text = value.trim()
  if (text === '') return required
  if (text.length < min || text.length > max) return invalidLength
  return null
}

// svako pravilo vraća poruku ili null
const RULES = {
  clientId: (value) => (value === '' ? 'Odaberite klijenta.' : null),
  type: (value) => (value === '' ? 'Odaberite vrstu uređaja.' : null),
  brand: (value) =>
    lengthMessage(value, {
      min: 2,
      max: 40,
      required: 'Unesite proizvođača.',
      invalidLength: 'Proizvođač mora imati od 2 do 40 znakova.',
    }),
  model: (value) =>
    lengthMessage(value, {
      min: 1,
      max: 60,
      required: 'Unesite model.',
      invalidLength: 'Model može imati najviše 60 znakova.',
    }),
  serialNumber: (value) => {
    const text = value.trim()
    if (text === '') return 'Unesite serijski broj.'
    if (!SERIAL_NUMBER_PATTERN.test(text)) return 'Serijski broj sadrži 8 do 14 velikih slova i znamenaka.'
    return null
  },
}

// vraća objekt { polje: poruka } samo za neispravna polja; prazan objekt znači da je obrazac ispravan
export function validateDevice(values) {
  return Object.entries(RULES).reduce((errors, [field, check]) => {
    const message = check(values[field])
    return message ? { ...errors, [field]: message } : errors
  }, {})
}

export function hasErrors(errors) {
  return Object.keys(errors).length > 0
}
