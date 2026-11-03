import { Link } from 'react-router'
import { useForm } from '../hooks/useForm.js'
import { DEVICE_TYPES } from '../logic/deviceTypes.js'
import { toDevicePayload, validateDevice } from '../logic/deviceForm.js'
import Alert from './Alert.jsx'
import SelectField from './SelectField.jsx'
import TextField from './TextField.jsx'

const TYPE_OPTIONS = Object.entries(DEVICE_TYPES).map(([value, label]) => ({ value, label }))

// isti obrazac služi za unos i za uređivanje; razlikuju se samo početne vrijednosti i onSubmit
function DeviceForm({ initialValues, clients, submitLabel, cancelTo, onSubmit }) {
  const { values, errors, formError, submitting, handleChange, handleSubmit } = useForm({
    initialValues,
    validate: validateDevice,
    // obrazac radi s tekstom, a poslužitelj dobiva broj klijenta i skraćene vrijednosti
    onSubmit: (formValues) => onSubmit(toDevicePayload(formValues)),
  })

  const clientOptions = clients.map((client) => ({ value: String(client.id), label: client.name }))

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
