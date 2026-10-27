import { deviceTypeLabel } from '../logic/deviceTypes.js'

function DevicesTable({ devices }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200">
      <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
        <caption className="sr-only">Popis uređaja</caption>
        <thead className="bg-gray-50 text-gray-700">
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold">Vrsta</th>
            <th scope="col" className="px-4 py-3 font-semibold">Proizvođač</th>
            <th scope="col" className="px-4 py-3 font-semibold">Model</th>
            <th scope="col" className="px-4 py-3 font-semibold">Serijski broj</th>
            <th scope="col" className="px-4 py-3 font-semibold">Klijent</th>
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
