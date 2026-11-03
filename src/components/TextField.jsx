import { useId } from 'react'

// tekstno polje obrasca (i za e-poštu ili lozinku, preko type) s oznakom, neobaveznom uputom i porukom o pogrešci
function TextField({ label, name, value, onChange, error, hint, type = 'text', autoComplete }) {
  const id = useId()
  const hintId = `${id}-hint`
  const errorId = `${id}-error`
  // čitač zaslona uz polje pročita i uputu i pogrešku
  const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(' ')

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-medium text-gray-700">
        {label}
      </label>
      {hint && (
        <p id={hintId} className="text-xs text-gray-500">
          {hint}
        </p>
      )}
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        value={value}
        onChange={onChange}
        required
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy || undefined}
        className={`rounded-md border px-3 py-2 text-sm focus:outline-hidden focus:ring-2 focus:ring-sky-500 ${error ? 'border-red-500' : 'border-gray-300'}`}
      />
      {error && (
        <p id={errorId} className="text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  )
}

export default TextField
