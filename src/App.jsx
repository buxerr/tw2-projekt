import { Navigate, Route, Routes } from 'react-router'
import Layout from './components/Layout.jsx'
import DeviceDetailPage from './pages/DeviceDetailPage.jsx'
import DevicesPage from './pages/DevicesPage.jsx'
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
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
