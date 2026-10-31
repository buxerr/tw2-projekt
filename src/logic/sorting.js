// Klik na isti stupac mijenja smjer, a klik na drugi stupac sortira po njemu uzlazno.
export function toggleSort(sort, key) {
  if (sort.key !== key) return { key, direction: 'asc' }
  return { key, direction: sort.direction === 'asc' ? 'desc' : 'asc' }
}
