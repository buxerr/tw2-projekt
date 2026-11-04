import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { useDevices } from '../hooks/useDevices.js'
import { getClients } from '../services/clientsService.js'
import { getDevice } from '../services/devicesService.js'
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
  // spremanje ide kroz središnje stanje, koje nakon njega poništava keš popisa
  const { createDevice, updateDevice } = useDevices()
  const [status, setStatus] = useState('idle')
  const [clients, setClients] = useState([])
  const [device, setDevice] = useState(null)
  const [error, setError] = useState(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let ignore = false

    async function loadFormData() {
      setStatus('loading')
      try {
        // za unos trebaju samo klijenti, a za uređivanje i postojeći uređaj
        const [clientsData, deviceData] = await Promise.all([getClients(), id ? getDevice(id) : null])
        if (ignore) return
        setClients(clientsData)
        setDevice(deviceData)
        setStatus('success')
      } catch (err) {
        if (ignore) return
        setError(err)
        setStatus('error')
      }
    }

    loadFormData()
    return () => {
      ignore = true
    }
  }, [id, attempt])

  const retry = () => setAttempt((n) => n + 1)

  async function saveDevice(payload) {
    const saved = isEdit ? await updateDevice(id, payload) : await createDevice(payload)
    // replace: povratak preglednikom ne vraća na već predani obrazac
    navigate(`/devices/${saved.id}`, { replace: true })
  }

  const backTo = isEdit ? `/devices/${id}` : '/devices'

  return (
    <>
      <Link
        to={backTo}
        className="mb-4 inline-block rounded text-sm text-sky-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
      >
        ← {isEdit ? 'Natrag na uređaj' : 'Natrag na popis'}
      </Link>
      <h1 className="mb-4 text-2xl font-semibold">{isEdit ? 'Uređivanje uređaja' : 'Novi uređaj'}</h1>
      {status === 'idle' && <p className="text-gray-500">Podaci za obrazac još nisu učitani.</p>}
      {status === 'loading' && <Loading />}
      {status === 'error' &&
        (error.status === 404 ? (
          <ErrorMessage message="Uređaj s tom oznakom ne postoji." />
        ) : (
          <ErrorMessage message={error.message} onRetry={retry} />
        ))}
      {status === 'success' && clients.length === 0 && (
        <Alert>Nema evidentiranih klijenata, pa se uređaj ne može pridružiti nikome.</Alert>
      )}
      {status === 'success' && clients.length > 0 && (
        <div className="max-w-xl rounded-lg border border-gray-200 bg-white p-4">
          <DeviceForm
            initialValues={device ? toFormValues(device) : EMPTY_DEVICE}
            clients={clients}
            submitLabel={isEdit ? 'Spremi promjene' : 'Dodaj uređaj'}
            cancelTo={backTo}
            onSubmit={saveDevice}
          />
        </div>
      )}
    </>
  )
}

export default DeviceFormPage
