import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import { useDevices } from '../hooks/useDevices.js'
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
  // popis i stanje dohvata ('idle', 'loading', 'succeeded' ili 'failed') su u središnjem stanju;
  // prazan rezultat nije zaseban status, nego uspjeh s praznim popisom
  const { items: devices, status, error, loadDevices } = useDevices()
  // pretraga, filtar, sortiranje i stranica tiču se samo ovog zaslona, pa su lokalno stanje
  const [search, setSearch] = useState('')
  const [type, setType] = useState('')
  const [sort, setSort] = useState({ key: 'brand', direction: 'asc' })
  const [page, setPage] = useState(1)
  const [perPage, setPerPage] = useState(PAGE_SIZES[0])
  const { isAuthenticated } = useAuth()

  // keš: popis se dohvaća samo kad ga u središnjem stanju nema (prvi prikaz ili nakon izmjene),
  // a povratak na popis s detalja ne šalje novi zahtjev
  useEffect(() => {
    if (status === 'idle') loadDevices()
  }, [status, loadDevices])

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

  const isEmpty = status === 'succeeded' && devices.length === 0
  // izvedene vrijednosti: izračunavaju se pri svakom iscrtavanju, ne pohranjuju se u stanje
  const filteredDevices = filterByType(searchDevices(devices, search), type)
  const pagination = paginate(sortDevices(filteredDevices, sort), page, perPage)

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold">Uređaji</h1>
        {/* unos je dostupan samo prijavljenom korisniku */}
        {isAuthenticated && (
          <Link
            to="/devices/new"
            className="rounded-md bg-sky-700 px-4 py-2 text-sm font-medium text-white hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
          >
            Novi uređaj
          </Link>
        )}
      </div>
      {status === 'idle' && <p className="text-gray-500">Popis još nije učitan.</p>}
      {status === 'loading' && <Loading />}
      {status === 'failed' && <ErrorMessage message={error} onRetry={loadDevices} />}
      {isEmpty && <Alert>Nema evidentiranih uređaja.</Alert>}
      {status === 'succeeded' && !isEmpty && (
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
    </>
  )
}

export default DevicesPage
