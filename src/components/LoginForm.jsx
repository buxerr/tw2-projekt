import { useForm } from '../hooks/useForm.js'
import { EMPTY_LOGIN, toCredentials, validateLogin } from '../logic/loginForm.js'
import Alert from './Alert.jsx'
import TextField from './TextField.jsx'

// submitting i serverError dolaze iz središnjeg stanja prijave
function LoginForm({ onSubmit, submitting, serverError, onServerErrorReset }) {
  const { values, handleChange, handleSubmit, fieldError, formError } = useForm({
    initialValues: EMPTY_LOGIN,
    validate: validateLogin,
    onSubmit: (formValues) => onSubmit(toCredentials(formValues)),
    serverError,
    onServerErrorReset,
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
        error={fieldError('email')}
      />
      <TextField
        label="Lozinka"
        name="password"
        type="password"
        autoComplete="current-password"
        value={values.password}
        onChange={handleChange}
        error={fieldError('password')}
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
