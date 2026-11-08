import { useEffect } from 'react'
import { Navigate, useLocation } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import Alert from '../components/Alert.jsx'
import LoginForm from '../components/LoginForm.jsx'

function LoginPage() {
  const { isAuthenticated, expired, login, loginStatus, loginError, resetLoginError } = useAuth()
  const location = useLocation()
  // adresa koju je korisnik tražio prije nego što ga je ProtectedRoute poslao na prijavu
  const from = location.state?.from?.pathname ?? '/devices'

  // pri izlasku sa zaslona stara pogreška prijave briše se iz središnjeg stanja
  useEffect(() => () => resetLoginError(), [resetLoginError])

  // nakon uspješne prijave (i ako je korisnik već prijavljen) vraća se na traženu adresu
  if (isAuthenticated) return <Navigate to={from} replace />

  return (
    <div className="mx-auto max-w-sm">
      <h1 className="mb-4 text-2xl font-semibold">Prijava</h1>
      {expired ? (
        <div className="mb-4">
          <Alert>Prijava je istekla. Prijavite se ponovno.</Alert>
        </div>
      ) : (
        location.state?.from && (
          <div className="mb-4">
            <Alert>Za tu stranicu potrebna je prijava.</Alert>
          </div>
        )
      )}
      <div className="rounded-lg border border-gray-200 bg-white p-4">
        <LoginForm
          onSubmit={login}
          submitting={loginStatus === 'pending'}
          serverError={loginError}
          onServerErrorReset={resetLoginError}
        />
      </div>
    </div>
  )
}

export default LoginPage
