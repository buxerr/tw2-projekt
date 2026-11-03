import { startTransition } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import Loading from './Loading.jsx'

const FOCUS_CLASSES = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600'

// NavLink sam javlja je li njegova ruta aktivna, pa se aktivna stavka izbornika može istaknuti
const navLinkClasses = ({ isActive }) =>
  `rounded-md px-3 py-2 text-sm font-medium ${FOCUS_CLASSES} ${
    isActive ? 'bg-sky-100 text-sky-900' : 'text-gray-700 hover:bg-gray-100'
  }`

function Layout() {
  const { status, user, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()

  // React Router mijenja adresu unutar startTransition, pa se i odjava stavlja u isti prijelaz i obje se
  // promjene iscrtaju zajedno. Inače bi ProtectedRoute na zaštićenoj stranici prvi vidio odjavu i poslao korisnika na prijavu.
  const handleLogout = () => {
    startTransition(() => {
      logout()
      navigate('/devices')
    })
  }

  return (
    <>
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3">
          <Link to="/devices" className={`rounded-md text-lg font-semibold ${FOCUS_CLASSES}`}>
            Servisna radionica
          </Link>
          <div className="flex items-center gap-2">
            <nav aria-label="Glavna navigacija">
              <NavLink to="/devices" className={navLinkClasses}>
                Uređaji
              </NavLink>
            </nav>
            {isAuthenticated && (
              <>
                <span className="hidden text-sm text-gray-600 sm:inline">{user.name}</span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className={`rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 ${FOCUS_CLASSES}`}
                >
                  Odjava
                </button>
              </>
            )}
            {status === 'guest' && (
              <NavLink to="/login" className={navLinkClasses}>
                Prijava
              </NavLink>
            )}
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6">
        {/* dok se spremljeni token provjerava, ne zna se smije li se otvoriti zaštićena ruta */}
        {status === 'checking' ? <Loading text="Provjera prijave…" /> : <Outlet />}
      </main>
    </>
  )
}

export default Layout
