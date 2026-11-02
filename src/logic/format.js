const priceFormatter = new Intl.NumberFormat('hr-HR', { style: 'currency', currency: 'EUR' })

// '2026-03-14' -> '14. 3. 2026.'; datum se slaže iz dijelova, bez new Date(),
// da vremenska zona ne bi pomaknula dan
export function formatDate(isoDate) {
  if (!isoDate) return '—'
  const [year, month, day] = isoDate.split('-').map(Number)
  return `${day}. ${month}. ${year}.`
}

export function formatPrice(amount) {
  return priceFormatter.format(amount)
}
