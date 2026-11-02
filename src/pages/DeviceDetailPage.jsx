import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { getDevice, getDeviceWorkOrders } from '../services/devicesService.js'
import { sortByReceivedDesc } from '../logic/workOrders.js'
import Alert from '../components/Alert.jsx'
import DeviceInfo from '../components/DeviceInfo.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import Loading from '../components/Loading.jsx'
import WorkOrdersSummary from '../components/WorkOrdersSummary.jsx'
import WorkOrdersTable from '../components/WorkOrdersTable.jsx'

function DeviceDetailPage() {
  // id iz adrese /devices/:id
  const { id } = useParams()
  const [status, setStatus] = useState('idle')
  const [device, setDevice] = useState(null)
  const [workOrders, setWorkOrders] = useState([])
  const [error, setError] = useState(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let ignore = false

    async function loadDevice() {
      setStatus('loading')
      try {
        // uređaj i njegovi nalozi dohvaćaju se istodobno
        const [deviceData, ordersData] = await Promise.all([getDevice(id), getDeviceWorkOrders(id)])
        if (ignore) return
        setDevice(deviceData)
        setWorkOrders(ordersData)
        setStatus('success')
      } catch (err) {
        if (ignore) return
        setError(err)
        setStatus('error')
      }
    }

    loadDevice()
    return () => {
      ignore = true
    }
  }, [id, attempt])

  const retry = () => setAttempt((n) => n + 1)
  const sortedOrders = sortByReceivedDesc(workOrders)

  return (
    <>
      <Link
        to="/devices"
        className="mb-4 inline-block rounded text-sm text-sky-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
      >
        ← Natrag na popis
      </Link>
      {status === 'idle' && <p className="text-gray-500">Podaci o uređaju još nisu učitani.</p>}
      {status === 'loading' && <Loading />}
      {status === 'error' &&
        (error.status === 404 ? (
          // nepostojeći uređaj: ponovni pokušaj ne bi ništa promijenio
          <ErrorMessage message="Uređaj s tom oznakom ne postoji." />
        ) : (
          <ErrorMessage message={error.message} onRetry={retry} />
        ))}
      {status === 'success' && (
        <>
          <h1 className="mb-4 text-2xl font-semibold">
            {device.brand} {device.model}
          </h1>
          <DeviceInfo device={device} />
          <h2 className="mt-8 mb-3 text-xl font-semibold">Radni nalozi</h2>
          {workOrders.length === 0 ? (
            <Alert>Uređaj nema radnih naloga.</Alert>
          ) : (
            <>
              <WorkOrdersSummary orders={workOrders} />
              <WorkOrdersTable orders={sortedOrders} />
            </>
          )}
        </>
      )}
    </>
  )
}

export default DeviceDetailPage
