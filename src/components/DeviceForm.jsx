import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { DEVICE_TYPES } from '../logic/deviceTypes.js'
import { hasErrors, toDevicePayload, validateDevice } from '../logic/deviceForm.js'
import Alert from './Alert.jsx'
import SelectField from './SelectField.jsx'
import TextField from './TextField.jsx'

const TYPE_OPTIONS = Object.entries(DEVICE_TYPES).map(([value, label]) => ({ value, label }))

// isti obrazac služi za unos i za uređivanje; razlikuju se samo početne vrijednosti i onSubmit
function DeviceForm({ initialValues, clients, submitLabel, cancelTo, onSubmit }) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  // stanje submitting osvježi se tek nakon iscrtavanja, a ref odmah,
  // pa i dva klika u istom trenutku pošalju samo jedan zahtjev
  const submittingRef = useRef(false)

  const clientOptions = clients.map((client) => ({ value: String(client.id), label: client.name }))

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    // poruka uz polje nestaje čim ga korisnik počne ispravljati
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    // zaštita od dvostruke predaje: dok zahtjev traje, gumb je onemogućen, a nova predaja se zanemaruje
    if (submittingRef.current) return

    // najprije provjera na klijentu, pa tek onda zahtjev
    const clientErrors = validateDevice(values)
    if (hasErrors(clientErrors)) {
      setErrors(clientErrors)
      setFormError('Provjerite označena polja.')
      return
    }

    setErrors({})
    setFormError(null)
    submittingRef.current = true
    setSubmitting(true)
    try {
      // nakon uspjeha roditelj preusmjerava na drugi zaslon
      await onSubmit(toDevicePayload(values))
    } catch (err) {
      // pogreške poslužitelja (npr. zauzet serijski broj) prikazuju se uz odgovarajuće polje
      setErrors(err.fields ?? {})
      setFormError(err.message)
      submittingRef.current = false
      setSubmitting(false)
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-4">
      <SelectField
        label="Klijent"
        name="clientId"
        value={values.clientId}
        onChange={handleChange}
        error={errors.clientId}
        options={clientOptions}
        placeholder="Odaberite klijenta"
      />
      <SelectField
        label="Vrsta uređaja"
        name="type"
        value={values.type}
        onChange={handleChange}
        error={errors.type}
        options={TYPE_OPTIONS}
        placeholder="Odaberite vrstu"
      />
      <TextField label="Proizvođač" name="brand" value={values.brand} onChange={handleChange} error={errors.brand} />
      <TextField label="Model" name="model" value={values.model} onChange={handleChange} error={errors.model} />
      <TextField
        label="Serijski broj"
        name="serialNumber"
        value={values.serialNumber}
        onChange={handleChange}
        error={errors.serialNumber}
        hint="8 do 14 velikih slova i znamenaka, npr. C02XK1ZJH7"
      />
      {formError && <Alert variant="danger">{formError}</Alert>}
      <div className="flex flex-wrap gap-2">
        <button
          type="submit"
          disabled={submitting}
          className="rounded-md bg-sky-700 px-4 py-2 text-sm font-medium text-white hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? 'Spremanje…' : submitLabel}
        </button>
        <Link
          to={cancelTo}
          className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
        >
          Odustani
        </Link>
      </div>
    </form>
  )
}

export default DeviceForm
