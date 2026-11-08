import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { useDevices } from '../hooks/useDevices.js'
import { getClients } from '../services/clientsService.js'
import { findDevice } from '../logic/devices.js'
import { EMPTY_DEVICE, toFormValues } from '../logic/deviceForm.js'
import Alert from '../components/Alert.jsx'
import DeviceForm from '../components/DeviceForm.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import Loading from '../components/Loading.jsx'

// /devices/new (unos) i /devices/:id/edit (uređivanje) dijele ovaj zaslon
function DeviceFormPage() {
  const { id } = useParams()
  const isEdit = id !== undefined
  const navigate = useNavigate()
  // uređaj za uređivanje uzima se iz središnjeg stanja, a tamo se prati i tijek spremanja
  const {
    items,
    status: devicesStatus,
    error: devicesError,
    loadDevices,
    createDevice,
    updateDevice,
    mutationStatus,
    mutationError,
    resetMutation,
  } = useDevices()
  const device = isEdit ? findDevice(items, id) : null
  // klijente za padajući izbornik treba samo ovaj zaslon, pa su lokalno stanje
  const [clientsStatus, setClientsStatus] = useState('idle')
  const [clients, setClients] = useState([])
  const [clientsError, setClientsError] = useState(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let ignore = false

    async function loadClients() {
      setClientsStatus('loading')
      try {
        const data = await getClients()
        if (ignore) return
        setClients(data)
        setClientsStatus('succeeded')
      } catch (err) {
        if (ignore) return
        setClientsError(err.message)
        setClientsStatus('failed')
      }
    }

    loadClients()
    return () => {
      ignore = true
    }
  }, [attempt])

  // pri izlasku sa zaslona stara pogreška spremanja briše se iz središnjeg stanja
  useEffect(() => () => resetMutation(), [resetMutation])

  const retryClients = () => setAttempt((n) => n + 1)

  async function saveDevice(payload) {
    const outcome = isEdit ? await updateDevice(id, payload) : await createDevice(payload)
    // replace: povratak preglednikom ne vraća na već predani obrazac
    if (outcome.ok) navigate(`/devices/${outcome.data.id}`, { replace: true })
  }

  const backTo = isEdit ? `/devices/${id}` : '/devices'
  // za unos treba samo popis klijenata, a za uređivanje i popis uređaja iz središnjeg stanja
  const deviceStatus = isEdit ? devicesStatus : 'succeeded'
  const loading = [clientsStatus, deviceStatus].some((s) => s === 'idle' || s === 'loading')
  const ready = clientsStatus === 'succeeded' && deviceStatus === 'succeeded' && (!isEdit || device)

  return (
    <>
      <Link
        to={backTo}
        className="mb-4 inline-block rounded text-sm text-sky-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
      >
        ← {isEdit ? 'Natrag na uređaj' : 'Natrag na popis'}
      </Link>
      <h1 className="mb-4 text-2xl font-semibold">{isEdit ? 'Uređivanje uređaja' : 'Novi uređaj'}</h1>
      {loading && <Loading />}
      {clientsStatus === 'failed' && <ErrorMessage message={clientsError} onRetry={retryClients} />}
      {deviceStatus === 'failed' && <ErrorMessage message={devicesError} onRetry={loadDevices} />}
      {isEdit && deviceStatus === 'succeeded' && !device && <ErrorMessage message="Uređaj s tom oznakom ne postoji." />}
      {ready && clients.length === 0 && (
        <Alert>Nema evidentiranih klijenata, pa se uređaj ne može pridružiti nikome.</Alert>
      )}
      {ready && clients.length > 0 && (
        <div className="max-w-xl rounded-lg border border-gray-200 bg-white p-4">
          <DeviceForm
            initialValues={device ? toFormValues(device) : EMPTY_DEVICE}
            clients={clients}
            submitLabel={isEdit ? 'Spremi promjene' : 'Dodaj uređaj'}
            cancelTo={backTo}
            onSubmit={saveDevice}
            submitting={mutationStatus === 'pending'}
            serverError={mutationStatus === 'failed' ? mutationError : null}
            onServerErrorReset={resetMutation}
          />
        </div>
      )}
    </>
  )
}

export default DeviceFormPage
