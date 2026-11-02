import { formatDate, formatPrice } from '../logic/format.js'
import { workOrderStatusLabel } from '../logic/workOrders.js'

// puni nazivi klasa moraju biti u kodu da bi ih Tailwind uključio u CSS
const STATUS_CLASSES = {
  received: 'bg-gray-100 text-gray-800',
  'in-progress': 'bg-amber-100 text-amber-900',
  done: 'bg-sky-100 text-sky-900',
  'picked-up': 'bg-green-100 text-green-900',
  cancelled: 'bg-red-100 text-red-900',
}

function WorkOrdersTable({ orders }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200">
      <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
        <caption className="sr-only">Radni nalozi uređaja</caption>
        <thead className="bg-gray-50 text-gray-700">
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold">Broj naloga</th>
            <th scope="col" className="px-4 py-3 font-semibold">Usluga</th>
            <th scope="col" className="px-4 py-3 font-semibold">Opis kvara</th>
            <th scope="col" className="px-4 py-3 font-semibold">Status</th>
            <th scope="col" className="px-4 py-3 font-semibold">Zaprimljen</th>
            <th scope="col" className="px-4 py-3 font-semibold">Preuzet</th>
            <th scope="col" className="px-4 py-3 text-right font-semibold">Cijena</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 bg-white">
          {orders.map((order) => (
            <tr key={order.id}>
              <td className="px-4 py-2 font-mono whitespace-nowrap">{order.orderNumber}</td>
              <td className="px-4 py-2 whitespace-nowrap">{order.service?.name ?? '—'}</td>
              <td className="min-w-56 px-4 py-2">{order.description}</td>
              <td className="px-4 py-2 whitespace-nowrap">
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_CLASSES[order.status] ?? ''}`}>
                  {workOrderStatusLabel(order.status)}
                </span>
              </td>
              <td className="px-4 py-2 whitespace-nowrap">{formatDate(order.receivedAt)}</td>
              <td className="px-4 py-2 whitespace-nowrap">{formatDate(order.pickupAt)}</td>
              <td className="px-4 py-2 text-right whitespace-nowrap">
                {order.service ? formatPrice(order.service.price) : '—'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default WorkOrdersTable
