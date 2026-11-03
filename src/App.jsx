import { Navigate, Route, Routes } from 'react-router'
import Layout from './components/Layout.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import DeviceDetailPage from './pages/DeviceDetailPage.jsx'
import DeviceFormPage from './pages/DeviceFormPage.jsx'
import DevicesPage from './pages/DevicesPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

function App() {
  return (
    <Routes>
      {/* zajednički raspored za sve zaslone; podređena ruta iscrtava se na mjestu <Outlet /> */}
      <Route element={<Layout />}>
        <Route index element={<Navigate to="/devices" replace />} />
        {/* ugniježđene rute: /devices je popis, a /devices/:id detalj (parametrizirana ruta) */}
        <Route path="devices">
          <Route index element={<DevicesPage />} />
          <Route path=":id" element={<DeviceDetailPage />} />
          {/* unos i izmjene samo za prijavljenog korisnika; statični segment "new" ima prednost pred :id */}
          <Route element={<ProtectedRoute />}>
            <Route path="new" element={<DeviceFormPage />} />
            <Route path=":id/edit" element={<DeviceFormPage />} />
          </Route>
        </Route>
        <Route path="login" element={<LoginPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
