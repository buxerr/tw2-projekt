import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.jsx'
import AuthProvider from './store/AuthProvider.jsx'
import DevicesProvider from './store/DevicesProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <DevicesProvider>
          <App />
        </DevicesProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
