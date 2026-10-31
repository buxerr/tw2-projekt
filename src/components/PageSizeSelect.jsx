import { useId } from 'react'
import { PAGE_SIZES } from '../logic/pagination.js'

function PageSizeSelect({ value, onChange }) {
  const id = useId()

  return (
    <div className="flex items-center gap-2">
      <label htmlFor={id} className="text-sm text-gray-700">
        Zapisa po stranici
      </label>
      <select
        id={id}
        value={value}
        // vrijednost iz <select> uvijek je tekst, a stranicanje računa s brojem
        onChange={(event) => onChange(Number(event.target.value))}
        className="rounded-md border border-gray-300 bg-white px-2 py-1 text-sm focus:outline-hidden focus:ring-2 focus:ring-sky-500"
      >
        {PAGE_SIZES.map((size) => (
          <option key={size} value={size}>
            {size}
          </option>
        ))}
      </select>
    </div>
  )
}

export default PageSizeSelect
