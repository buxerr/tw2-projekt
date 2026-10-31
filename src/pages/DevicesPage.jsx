import { useEffect, useState } from 'react'
import { getDevices } from '../services/devicesService.js'
import { filterByType, searchDevices, sortDevices } from '../logic/devices.js'
import { PAGE_SIZES, paginate } from '../logic/pagination.js'
import { toggleSort } from '../logic/sorting.js'
import Alert from '../components/Alert.jsx'
import DevicesTable from '../components/DevicesTable.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import Loading from '../components/Loading.jsx'
import PageSizeSelect from '../components/PageSizeSelect.jsx'
import Pagination from '../components/Pagination.jsx'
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
  const [sort, setSort] = useState({ key: 'brand', direction: 'asc' })
  const [page, setPage] = useState(1)
  const [perPage, setPerPage] = useState(PAGE_SIZES[0])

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

  // svaka promjena koja mijenja sadržaj popisa vraća ga na prvu stranicu
  const changeSearch = (value) => {
    setSearch(value)
    setPage(1)
  }
  const changeType = (value) => {
    setType(value)
    setPage(1)
  }
  const changeSort = (key) => {
    setSort((current) => toggleSort(current, key))
    setPage(1)
  }
  const changePerPage = (value) => {
    setPerPage(value)
    setPage(1)
  }

  const isEmpty = status === 'success' && devices.length === 0
  // izvedene vrijednosti: izračunavaju se pri svakom iscrtavanju, ne pohranjuju se u stanje
  const filteredDevices = filterByType(searchDevices(devices, search), type)
  const pagination = paginate(sortDevices(filteredDevices, sort), page, perPage)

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
              onChange={changeSearch}
              placeholder="Proizvođač, model, serijski broj ili klijent"
            />
            <TypeFilter value={type} onChange={changeType} />
          </div>
          <p className="mb-2 text-sm text-gray-600">
            Pronađeno {filteredDevices.length} od {devices.length} uređaja
          </p>
          {filteredDevices.length === 0 ? (
            <Alert>Nijedan uređaj ne odgovara pretrazi i odabranoj vrsti.</Alert>
          ) : (
            <>
              <DevicesTable devices={pagination.items} sort={sort} onSort={changeSort} />
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <PageSizeSelect value={perPage} onChange={changePerPage} />
                <Pagination
                  page={pagination.page}
                  totalPages={pagination.totalPages}
                  onPageChange={setPage}
                />
              </div>
            </>
          )}
        </>
      )}
    </main>
  )
}

export default DevicesPage
