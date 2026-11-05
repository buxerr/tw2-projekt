import { deviceTypeLabel } from '../logic/deviceTypes.js'

function DeviceInfo({ device }) {
  const { type, serialNumber, client } = device

  return (
    <dl className="grid gap-x-6 gap-y-4 rounded-lg border border-gray-200 bg-white p-4 sm:grid-cols-2">
      <div>
        <dt className="text-sm text-gray-600">Vrsta</dt>
        <dd>{deviceTypeLabel(type)}</dd>
      </div>
      <div>
        <dt className="text-sm text-gray-600">Serijski broj</dt>
        <dd className="font-mono">{serialNumber}</dd>
      </div>
      <div>
        <dt className="text-sm text-gray-600">Klijent</dt>
        <dd>{client?.name ?? '—'}</dd>
      </div>
      <div>
        <dt className="text-sm text-gray-600">Kontakt</dt>
        <dd>
          {client ? (
            <>
              <a
                href={`mailto:${client.email}`}
                className="rounded text-sky-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
              >
                {client.email}
              </a>
              <br />
              {client.phone}
            </>
          ) : (
            '—'
          )}
        </dd>
      </div>
    </dl>
  )
}

export default DeviceInfo
