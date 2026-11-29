import React, { Suspense, lazy, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import App from './App'
import './index.css'

const Work = lazy(() => import('./pages/Work'))

function RouteContent() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1))
      if (target) requestAnimationFrame(() => target.scrollIntoView())
    } else {
      window.scrollTo(0, 0)
    }
  }, [location.pathname, location.hash])

  return (
    <Suspense fallback={<div className="route-loading" role="status">Loading projects…</div>}>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/work" element={<Work />} />
        <Route path="*" element={<App />} />
      </Routes>
    </Suspense>
  )
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <RouteContent />
    </BrowserRouter>
  </React.StrictMode>,
)
