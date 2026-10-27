// Nazivi vrsta uređaja za prikaz. Ključevi su vrijednosti polja type koje vraća poslužitelj.
export const DEVICE_TYPES = {
  laptop: 'Laptop',
  phone: 'Mobitel',
  tablet: 'Tablet',
  desktop: 'Stolno računalo',
  console: 'Igraća konzola',
}

export function deviceTypeLabel(type) {
  return DEVICE_TYPES[type] ?? type
}
