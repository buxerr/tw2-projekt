import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { useDevices } from '../hooks/useDevices.js'
import ConfirmPanel from './ConfirmPanel.jsx'

// Radnje nad uređajem za prijavljenog korisnika: uređivanje i brisanje uz potvrdu.
// Tijek brisanja (u tijeku, neuspjeh) i pogreška su u središnjem stanju, a ovdje je samo je li potvrda otvorena.
function DeviceActions({ device, orderCount, onDeleted }) {
  const { deleteDevice, mutationStatus, mutationError, resetMutation } = useDevices()
  const [confirming, setConfirming] = useState(false)
  const deleteButtonRef = useRef(null)

  // pri izlasku sa zaslona stara pogreška izmjene briše se iz središnjeg stanja
  useEffect(() => () => resetMutation(), [resetMutation])

  const startDelete = () => {
    resetMutation()
    setConfirming(true)
  }
  const cancelDelete = () => {
    resetMutation()
    setConfirming(false)
    // fokus se vraća na gumb koji je otvorio potvrdu, da se korisnik tipkovnice ne izgubi
    deleteButtonRef.current?.focus()
  }

  async function confirmDelete() {
    const outcome = await deleteDevice(device.id)
    if (outcome.ok) onDeleted()
  }

  return (
    <div className="mb-4">
      <div className="flex gap-2">
        <Link
          to={`/devices/${device.id}/edit`}
          className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
        >
          Uredi
        </Link>
        <button
          ref={deleteButtonRef}
          type="button"
          onClick={startDelete}
          className="rounded-md border border-red-300 px-4 py-2 text-sm font-medium text-red-800 hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
        >
          Obriši
        </button>
      </div>
      {confirming && (
        <div className="mt-3">
          <ConfirmPanel
            confirmLabel="Obriši uređaj"
            busy={mutationStatus === 'pending'}
            error={mutationStatus === 'failed' ? mutationError.message : null}
            onConfirm={confirmDelete}
            onCancel={cancelDelete}
          >
            <p className="font-medium">
              Obrisati uređaj {device.brand} {device.model}?
            </p>
            {orderCount > 0 && (
              <p className="mt-1 text-sm">
                Zajedno s uređajem trajno se brišu i njegovi radni nalozi ({orderCount}).
              </p>
            )}
          </ConfirmPanel>
        </div>
      )}
    </div>
  )
}

export default DeviceActions
