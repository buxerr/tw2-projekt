import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import { useDevices } from '../hooks/useDevices.js'
import { getDeviceWorkOrders } from '../services/devicesService.js'
import { findDevice } from '../logic/devices.js'
import { sortByReceivedDesc } from '../logic/workOrders.js'
import Alert from '../components/Alert.jsx'
import DeviceActions from '../components/DeviceActions.jsx'
import DeviceInfo from '../components/DeviceInfo.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import Loading from '../components/Loading.jsx'
import WorkOrdersSummary from '../components/WorkOrdersSummary.jsx'
import WorkOrdersTable from '../components/WorkOrdersTable.jsx'

function DeviceDetailPage() {
  // id iz adrese /devices/:id
  const { id } = useParams()
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  // uređaj se uzima iz popisa u središnjem stanju (izvedena vrijednost), pa ne postoji i u lokalnom stanju
  const { items, status, error, loadDevices } = useDevices()
  const device = findDevice(items, id)
  // radne naloge prikazuje samo ovaj zaslon, pa su lokalno stanje: 'idle', 'loading', 'succeeded' ili 'failed'
  const [ordersStatus, setOrdersStatus] = useState('idle')
  const [workOrders, setWorkOrders] = useState([])
  const [ordersError, setOrdersError] = useState(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    // odgovor za uređaj s kojeg je korisnik već otišao se zanemaruje
    let ignore = false

    async function loadWorkOrders() {
      setOrdersStatus('loading')
      try {
        const data = await getDeviceWorkOrders(id)
        if (ignore) return
        setWorkOrders(data)
        setOrdersStatus('succeeded')
      } catch (err) {
        if (ignore) return
        setOrdersError(err.message)
        setOrdersStatus('failed')
      }
    }

    loadWorkOrders()
    return () => {
      ignore = true
    }
  }, [id, attempt])

  const retryOrders = () => setAttempt((n) => n + 1)
  // replace: povratak preglednikom ne vodi na stranicu obrisanog uređaja
  const handleDeleted = () => navigate('/devices', { replace: true })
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
      {status === 'failed' && <ErrorMessage message={error} onRetry={loadDevices} />}
      {/* nepostojeći uređaj: ponovni pokušaj ne bi ništa promijenio */}
      {status === 'succeeded' && !device && <ErrorMessage message="Uređaj s tom oznakom ne postoji." />}
      {device && (
        <>
          <h1 className="mb-3 text-2xl font-semibold">
            {device.brand} {device.model}
          </h1>
          {/* izmjene su dostupne samo prijavljenom korisniku */}
          {isAuthenticated && (
            <DeviceActions
              device={device}
              orderCount={ordersStatus === 'succeeded' ? workOrders.length : null}
              onDeleted={handleDeleted}
            />
          )}
          <DeviceInfo device={device} />
          <h2 className="mt-8 mb-3 text-xl font-semibold">Radni nalozi</h2>
          {ordersStatus === 'loading' && <Loading text="Učitavanje radnih naloga…" />}
          {ordersStatus === 'failed' && <ErrorMessage message={ordersError} onRetry={retryOrders} />}
          {ordersStatus === 'succeeded' &&
            (workOrders.length === 0 ? (
              <Alert>Uređaj nema radnih naloga.</Alert>
            ) : (
              <>
                <WorkOrdersSummary orders={workOrders} />
                <WorkOrdersTable orders={sortedOrders} />
              </>
            ))}
        </>
      )}
    </>
  )
}

export default DeviceDetailPage
