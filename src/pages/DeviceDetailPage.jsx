import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import { useDevices } from '../hooks/useDevices.js'
import { getDevice, getDeviceWorkOrders } from '../services/devicesService.js'
import { sortByReceivedDesc } from '../logic/workOrders.js'
import Alert from '../components/Alert.jsx'
import ConfirmPanel from '../components/ConfirmPanel.jsx'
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
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  // brisanje ide kroz središnje stanje, koje nakon njega poništava keš popisa
  const { deleteDevice } = useDevices()
  const [confirmingDelete, setConfirmingDelete] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState(null)
  const deleteButtonRef = useRef(null)
  // kao u obrascu: ref se postavlja odmah, pa dvostruki klik ne šalje dva zahtjeva
  const deletingRef = useRef(false)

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

  const startDelete = () => {
    setDeleteError(null)
    setConfirmingDelete(true)
  }
  const cancelDelete = () => {
    setConfirmingDelete(false)
    // fokus se vraća na gumb koji je otvorio potvrdu, da se korisnik tipkovnice ne izgubi
    deleteButtonRef.current?.focus()
  }

  async function confirmDelete() {
    // zaštita od dvostrukog brisanja
    if (deletingRef.current) return
    deletingRef.current = true
    setDeleting(true)
    setDeleteError(null)
    try {
      await deleteDevice(id)
      // replace: povratak preglednikom ne vodi na stranicu obrisanog uređaja
      navigate('/devices', { replace: true })
    } catch (err) {
      setDeleteError(err.message)
      deletingRef.current = false
      setDeleting(false)
    }
  }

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
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-2xl font-semibold">
              {device.brand} {device.model}
            </h1>
            {/* izmjene su dostupne samo prijavljenom korisniku */}
            {isAuthenticated && (
              <div className="flex gap-2">
                <Link
                  to={`/devices/${id}/edit`}
                  className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                >
                  Uredi
                </Link>
                <button
                  ref={deleteButtonRef}
                  type="button"
                  onClick={startDelete}
                  className="rounded-md border border-red-300 px-4 py-2 text-sm font-medium text-red-800 hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                >
                  Obriši
                </button>
              </div>
            )}
          </div>
          {isAuthenticated && confirmingDelete && (
            <div className="mb-4">
              <ConfirmPanel
                confirmLabel="Obriši uređaj"
                busy={deleting}
                error={deleteError}
                onConfirm={confirmDelete}
                onCancel={cancelDelete}
              >
                <p className="font-medium">
                  Obrisati uređaj {device.brand} {device.model}?
                </p>
                {workOrders.length > 0 && (
                  <p className="mt-1 text-sm">
                    Zajedno s uređajem trajno se brišu i njegovi radni nalozi ({workOrders.length}).
                  </p>
                )}
              </ConfirmPanel>
            </div>
          )}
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
