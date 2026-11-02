import { Link, NavLink, Outlet } from 'react-router'

const FOCUS_CLASSES = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600'

// NavLink sam javlja je li njegova ruta aktivna, pa se aktivna stavka izbornika može istaknuti
const navLinkClasses = ({ isActive }) =>
  `rounded-md px-3 py-2 text-sm font-medium ${FOCUS_CLASSES} ${
    isActive ? 'bg-sky-100 text-sky-900' : 'text-gray-700 hover:bg-gray-100'
  }`

function Layout() {
  return (
    <>
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <Link to="/devices" className={`rounded-md text-lg font-semibold ${FOCUS_CLASSES}`}>
            Servisna radionica
          </Link>
          <nav aria-label="Glavna navigacija">
            <NavLink to="/devices" className={navLinkClasses}>
              Uređaji
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6">
        <Outlet />
      </main>
    </>
  )
}

export default Layout
