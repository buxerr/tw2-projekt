import { useId } from 'react'
import { DEVICE_TYPES } from '../logic/deviceTypes.js'

function TypeFilter({ value, onChange }) {
  const id = useId()

  return (
    <div className="flex flex-col gap-1 sm:w-56">
      <label htmlFor={id} className="text-sm font-medium text-gray-700">
        Vrsta uređaja
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-hidden focus:ring-2 focus:ring-sky-500"
      >
        <option value="">Sve vrste</option>
        {Object.entries(DEVICE_TYPES).map(([type, label]) => (
          <option key={type} value={type}>
            {label}
          </option>
        ))}
      </select>
    </div>
  )
}

export default TypeFilter
