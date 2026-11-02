import { useId } from 'react'

// potvrda nepovratne radnje; children je pitanje koje se postavlja korisniku
function ConfirmPanel({ confirmLabel, busy, error, onConfirm, onCancel, children }) {
  const id = useId()

  return (
    <div role="alertdialog" aria-labelledby={id} className="rounded-lg border border-red-200 bg-red-50 p-4">
      <div id={id} className="mb-3 text-red-900">
        {children}
      </div>
      {error && (
        <p role="alert" className="mb-3 text-sm font-medium text-red-800">
          {error}
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={onConfirm}
          disabled={busy}
          className="rounded-md bg-red-700 px-4 py-2 text-sm font-medium text-white hover:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {busy ? 'Pričekajte…' : confirmLabel}
        </button>
        {/* fokus odmah ide na sigurniji izbor, pa Enter ne briše slučajno */}
        <button
          type="button"
          onClick={onCancel}
          disabled={busy}
          autoFocus
          className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 disabled:opacity-60"
        >
          Odustani
        </button>
      </div>
    </div>
  )
}

export default ConfirmPanel
