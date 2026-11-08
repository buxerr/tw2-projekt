// Čiste funkcije nad popisom uređaja. Nijedna ne mijenja popis koji primi, nego vraća novi.
import { deviceTypeLabel } from './deviceTypes.js'

// za svaki stupac tablice: vrijednost po kojoj se sortira (vrsta po prikazanom nazivu, klijent po imenu)
const SORT_VALUES = {
  type: (device) => deviceTypeLabel(device.type),
  brand: (device) => device.brand,
  model: (device) => device.model,
  serialNumber: (device) => device.serialNumber,
  client: (device) => device.client?.name ?? '',
}

export function searchDevices(devices, term) {
  const needle = term.trim().toLowerCase()
  if (!needle) return devices
  return devices.filter((device) =>
    [device.brand, device.model, device.serialNumber, device.client?.name].some((value) =>
      (value ?? '').toLowerCase().includes(needle),
    ),
  )
}

export function filterByType(devices, type) {
  return type ? devices.filter((device) => device.type === type) : devices
}

// id iz adrese je tekst, a u podacima broj; vraća undefined ako uređaja nema
export function findDevice(devices, id) {
  return devices.find((device) => String(device.id) === String(id))
}

// toSorted vraća sortiranu kopiju; sort bi promijenio ulazni popis
export function sortDevices(devices, { key, direction }) {
  const value = SORT_VALUES[key]
  if (!value) return devices
  const factor = direction === 'desc' ? -1 : 1
  return devices.toSorted((a, b) => value(a).localeCompare(value(b), 'hr') * factor)
}
