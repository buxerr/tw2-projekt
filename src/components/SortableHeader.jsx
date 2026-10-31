function SortableHeader({ label, sortKey, sort, onSort }) {
  const active = sort.key === sortKey
  // aria-sort čitaču zaslona govori po kojem je stupcu tablica sortirana i u kojem smjeru
  const ariaSort = active ? (sort.direction === 'asc' ? 'ascending' : 'descending') : 'none'

  return (
    <th scope="col" aria-sort={ariaSort} className="px-4 py-3 font-semibold">
      <button
        type="button"
        onClick={() => onSort(sortKey)}
        className="inline-flex items-center gap-1 rounded hover:text-gray-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
      >
        {label}
        <span aria-hidden="true" className={active ? 'text-gray-900' : 'text-gray-300'}>
          {active && sort.direction === 'desc' ? '▼' : '▲'}
        </span>
      </button>
    </th>
  )
}

export default SortableHeader
