import { useId } from 'react'

function SearchInput({ label, value, onChange, placeholder }) {
  // useId daje jedinstven id, pa je oznaka povezana s poljem i kad se komponenta upotrijebi više puta
  const id = useId()

  return (
    <div className="flex flex-col gap-1 sm:w-80">
      <label htmlFor={id} className="text-sm font-medium text-gray-700">
        {label}
      </label>
      <input
        id={id}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-hidden focus:ring-2 focus:ring-sky-500"
      />
    </div>
  )
}

export default SearchInput
