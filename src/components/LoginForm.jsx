import { useForm } from '../hooks/useForm.js'
import { EMPTY_LOGIN, toCredentials, validateLogin } from '../logic/loginForm.js'
import Alert from './Alert.jsx'
import TextField from './TextField.jsx'

function LoginForm({ onSubmit }) {
  const { values, errors, formError, submitting, handleChange, handleSubmit } = useForm({
    initialValues: EMPTY_LOGIN,
    validate: validateLogin,
    onSubmit: (formValues) => onSubmit(toCredentials(formValues)),
  })

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-4">
      <TextField
        label="Adresa e-pošte"
        name="email"
        type="email"
        autoComplete="username"
        value={values.email}
        onChange={handleChange}
        error={errors.email}
      />
      <TextField
        label="Lozinka"
        name="password"
        type="password"
        autoComplete="current-password"
        value={values.password}
        onChange={handleChange}
        error={errors.password}
      />
      {formError && <Alert variant="danger">{formError}</Alert>}
      <button
        type="submit"
        disabled={submitting}
        className="rounded-md bg-sky-700 px-4 py-2 text-sm font-medium text-white hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? 'Prijava…' : 'Prijavi se'}
      </button>
    </form>
  )
}

export default LoginForm
