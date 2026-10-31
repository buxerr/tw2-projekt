import { deviceTypeLabel } from '../logic/deviceTypes.js'
import SortableHeader from './SortableHeader.jsx'

// ključevi stupaca odgovaraju ključevima po kojima sortDevices zna sortirati
const COLUMNS = [
  { key: 'type', label: 'Vrsta' },
  { key: 'brand', label: 'Proizvođač' },
  { key: 'model', label: 'Model' },
  { key: 'serialNumber', label: 'Serijski broj' },
  { key: 'client', label: 'Klijent' },
]

function DevicesTable({ devices, sort, onSort }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200">
      <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
        <caption className="sr-only">Popis uređaja</caption>
        <thead className="bg-gray-50 text-gray-700">
          <tr>
            {COLUMNS.map((column) => (
              <SortableHeader
                key={column.key}
                label={column.label}
                sortKey={column.key}
                sort={sort}
                onSort={onSort}
              />
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 bg-white">
          {devices.map((device) => (
            <tr key={device.id} className="hover:bg-gray-50">
              <td className="px-4 py-2 whitespace-nowrap">{deviceTypeLabel(device.type)}</td>
              <td className="px-4 py-2 whitespace-nowrap">{device.brand}</td>
              <td className="px-4 py-2 whitespace-nowrap">{device.model}</td>
              <td className="px-4 py-2 font-mono whitespace-nowrap">{device.serialNumber}</td>
              <td className="px-4 py-2 whitespace-nowrap">{device.client?.name ?? '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default DevicesTable
