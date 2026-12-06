import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext'
import { ErrorBoundary } from './components/ErrorBoundary'
import { registerSW } from 'virtual:pwa-register'

const isEmbeddedFrame = typeof window !== 'undefined' && window.self !== window.top

// Service worker diperbarui diam-diam di latar belakang tanpa memaksa window.location.reload(),
// agar ruang kelas Duta Live (/kelas) dan sesi aktif tidak pernah ter-refresh mendadak setelah deploy baru.
if (!isEmbeddedFrame) {
  registerSW({
    immediate: true,
    onNeedReload() {
      // Sengaja dikosongkan: HTML memakai NetworkFirst (/kelas bebas cache SW), sehingga versi baru
      // otomatis dipakai tanpa menendang pengguna keluar dari Pre-Join atau panggilan aktif.
    }
  })

  window.addEventListener('vite:preloadError', () => {
    const pathname = window.location?.pathname || ''
    if (pathname === '/kelas' || pathname.startsWith('/kelas/')) return
    try {
      const key = 'duta_preload_reload_at'
      const now = Date.now()
      const last = Number(sessionStorage.getItem(key) || 0)
      if (now - last > 15000) {
        sessionStorage.setItem(key, String(now))
        window.location.reload()
      }
    } catch {
      // Abaikan bila sessionStorage diblokir
    }
  })
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <App />
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </StrictMode>,
)
