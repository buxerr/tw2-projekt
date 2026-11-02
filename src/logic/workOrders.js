// Čiste funkcije nad radnim nalozima jednog uređaja.

export const WORK_ORDER_STATUSES = {
  received: 'Zaprimljen',
  'in-progress': 'U izradi',
  done: 'Gotov',
  'picked-up': 'Preuzet',
  cancelled: 'Otkazan',
}

export function workOrderStatusLabel(status) {
  return WORK_ORDER_STATUSES[status] ?? status
}

// najnoviji nalog prvi; datumi u obliku GGGG-MM-DD mogu se uspoređivati kao tekst
export function sortByReceivedDesc(orders) {
  return orders.toSorted((a, b) => b.receivedAt.localeCompare(a.receivedAt))
}

// zbroj cijena usluga svih naloga osim otkazanih
export function totalPrice(orders) {
  return orders
    .filter((order) => order.status !== 'cancelled')
    .reduce((sum, order) => sum + (order.service?.price ?? 0), 0)
}

// grupiranje po statusu, npr. { done: 2, cancelled: 1 }; svaki korak vraća novi objekt
export function countByStatus(orders) {
  return orders.reduce(
    (counts, order) => ({ ...counts, [order.status]: (counts[order.status] ?? 0) + 1 }),
    {},
  )
}
