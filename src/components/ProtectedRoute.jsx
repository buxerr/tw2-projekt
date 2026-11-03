import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'

// Omotava rute za unos i izmjene. Neprijavljenog korisnika šalje na prijavu i pamti adresu
// koju je tražio, da ga prijava može vratiti na nju. Provjera spremljenog tokena tada je već
// gotova, jer Layout ne iscrtava rute dok ona traje.
function ProtectedRoute() {
  const { isAuthenticated } = useAuth()
  const location = useLocation()

  if (!isAuthenticated) return <Navigate to="/login" replace state={{ from: location }} />
  return <Outlet />
}

export default ProtectedRoute
