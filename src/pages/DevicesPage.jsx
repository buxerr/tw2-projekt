import { useEffect, useState } from 'react'
import { getDevices } from '../services/devicesService.js'
import { filterByType, searchDevices } from '../logic/devices.js'
import Alert from '../components/Alert.jsx'
import DevicesTable from '../components/DevicesTable.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import Loading from '../components/Loading.jsx'
import SearchInput from '../components/SearchInput.jsx'
import TypeFilter from '../components/TypeFilter.jsx'

function DevicesPage() {
  // 'idle' (dohvat još nije pokrenut), 'loading', 'success' ili 'error';
  // prazan rezultat nije zaseban status, nego uspjeh s praznim popisom
  const [status, setStatus] = useState('idle')
  const [devices, setDevices] = useState([])
  const [error, setError] = useState(null)
  // svako povećanje ponovno pokreće dohvat (gumb "Pokušaj ponovno")
  const [attempt, setAttempt] = useState(0)
  const [search, setSearch] = useState('')
  const [type, setType] = useState('')

  useEffect(() => {
    // odgovor na zastarjeli zahtjev (komponenta uklonjena ili pokrenut novi dohvat) se zanemaruje
    let ignore = false

    async function loadDevices() {
      setStatus('loading')
      try {
        const data = await getDevices()
        if (ignore) return
        setDevices(data)
        setStatus('success')
      } catch (err) {
        if (ignore) return
        setError(err.message)
        setStatus('error')
      }
    }

    loadDevices()
    return () => {
      ignore = true
    }
  }, [attempt])

  const retry = () => setAttempt((n) => n + 1)
  const isEmpty = status === 'success' && devices.length === 0
  // izvedena vrijednost: izračunava se pri svakom iscrtavanju, ne pohranjuje se u stanje
  const visibleDevices = filterByType(searchDevices(devices, search), type)

  return (
    <main className="mx-auto max-w-6xl px-4 py-6">
      <h1 className="mb-4 text-2xl font-semibold">Uređaji</h1>
      {status === 'idle' && <p className="text-gray-500">Popis još nije učitan.</p>}
      {status === 'loading' && <Loading />}
      {status === 'error' && <ErrorMessage message={error} onRetry={retry} />}
      {isEmpty && <Alert>Nema evidentiranih uređaja.</Alert>}
      {status === 'success' && !isEmpty && (
        <>
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end">
            <SearchInput
              label="Pretraga"
              value={search}
              onChange={setSearch}
              placeholder="Proizvođač, model, serijski broj ili klijent"
            />
            <TypeFilter value={type} onChange={setType} />
          </div>
          <p className="mb-2 text-sm text-gray-600">
            Prikazano {visibleDevices.length} od {devices.length} uređaja
          </p>
          {visibleDevices.length === 0 ? (
            <Alert>Nijedan uređaj ne odgovara pretrazi i odabranoj vrsti.</Alert>
          ) : (
            <DevicesTable devices={visibleDevices} />
          )}
        </>
      )}
    </main>
  )
}

export default DevicesPage
