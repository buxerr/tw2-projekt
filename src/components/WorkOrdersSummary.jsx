import { formatPrice } from '../logic/format.js'
import { countByStatus, totalPrice, workOrderStatusLabel } from '../logic/workOrders.js'

function WorkOrdersSummary({ orders }) {
  const byStatus = Object.entries(countByStatus(orders))
    .map(([status, count]) => `${workOrderStatusLabel(status)}: ${count}`)
    .join(', ')

  return (
    <dl className="mb-4 grid gap-3 sm:grid-cols-3">
      <div className="rounded-lg border border-gray-200 bg-white p-3">
        <dt className="text-sm text-gray-600">Broj naloga</dt>
        <dd className="text-xl font-semibold">{orders.length}</dd>
      </div>
      <div className="rounded-lg border border-gray-200 bg-white p-3">
        <dt className="text-sm text-gray-600">Ukupan iznos (bez otkazanih)</dt>
        <dd className="text-xl font-semibold">{formatPrice(totalPrice(orders))}</dd>
      </div>
      <div className="rounded-lg border border-gray-200 bg-white p-3">
        <dt className="text-sm text-gray-600">Po statusu</dt>
        <dd className="text-sm">{byStatus}</dd>
      </div>
    </dl>
  )
}

export default WorkOrdersSummary
