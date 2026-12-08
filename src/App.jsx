import { useState, useEffect, useCallback } from 'react'
import { Link, Route, Routes, useLocation, Navigate } from 'react-router-dom'
import { fetchAirports } from './services/FlightAPICalls'
import { getMe } from './services/AuthAPICalls'
import FlightBoard from './components/FlightBoard'
import Login from './pages/Login'
import Register from './pages/Register'
import Admin from './pages/Admin'
import ThemeToggle from './components/ThemeToggle'
import WeatherWidget from './components/WeatherWidget'

function App() {
  const location = useLocation()
  const [airports, setAirports] = useState([])
  const [selectedAirport, setSelectedAirport] = useState(null)
  const [user, setUser] = useState(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [tokenVersion, setTokenVersion] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [kiosk, setKiosk] = useState(false)

  function toggleKiosk() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {})
    } else {
      document.exitFullscreen().catch(() => {})
    }
    setKiosk(k => !k)
  }

  useEffect(() => {
    const onFullscreenChange = () => {
      if (!document.fullscreenElement) setKiosk(false)
    }
    document.addEventListener('fullscreenchange', onFullscreenChange)
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange)
  }, [])

  useEffect(() => {
    const token = sessionStorage.getItem('token')
    if (!token) {
      setAuthLoading(false)
      setUser(null)
      return
    }
    setAuthLoading(true)
    getMe(token)
      .then(data => setUser(data))
      .catch(() => {
        sessionStorage.removeItem('token')
        setUser(null)
      })
      .finally(() => setAuthLoading(false))
  }, [tokenVersion])

  useEffect(() => { setMenuOpen(false) }, [location.pathname])

  useEffect(() => {
    if (!user) return
    fetchAirports()
      .then(data => {
        setAirports(data)
        if (data.length > 0) setSelectedAirport(data[0])
      })
      .catch(() => {})
  }, [user])

  const [clock, setClock] = useState('')
  useEffect(() => {
    if (!kiosk) return
    const tick = () => setClock(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [kiosk])

  function handleLogout() {
    sessionStorage.removeItem('token')
    setUser(null)
    setAirports([])
    setSelectedAirport(null)
  }

  if (authLoading) return <div className="loading">Loading...</div>

  if (!user) {
    return (
      <>
        <div className="auth-theme-toggle"><ThemeToggle /></div>
        <Routes>
          <Route path="/login" element={<Login onLogin={() => setTokenVersion(v => v + 1)} />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </>
    )
  }

  return (
    <div className={`app ${kiosk ? 'kiosk' : ''}`}>
      {kiosk && (
        <div className="kiosk-bar">
          <span className="kiosk-airport">✈ {selectedAirport?.code || ''} — {selectedAirport?.name || 'Flight Tracker'}</span>
          <span className="kiosk-clock">{clock}</span>
          <button className="kiosk-exit" onClick={toggleKiosk}>Exit Kiosk</button>
        </div>
      )}
      <header className="app-header">
        <div className="header-content">
          <h1 className="logo">✈ Flight Tracker</h1>
          <button
            className={`hamburger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
          <div className={`header-controls ${menuOpen ? 'open' : ''}`}>
            <select
              className="airport-select"
              value={selectedAirport?.id || ''}
              onChange={e => {
                const ap = airports.find(a => a.id === Number(e.target.value))
                setSelectedAirport(ap)
              }}
            >
              {airports.map(ap => (
                <option key={ap.id} value={ap.id}>
                  {ap.code ? `${ap.code} — ` : ''}{ap.name}
                </option>
              ))}
            </select>
            <nav>
              <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
                Arrivals
              </Link>
              <Link to="/departures" className={location.pathname === '/departures' ? 'active' : ''}>
                Departures
              </Link>
              {user.role === 'admin' && (
                <Link to="/admin" className={location.pathname === '/admin' ? 'active' : ''}>
                  Admin
                </Link>
              )}
            </nav>
            <div className="user-info">
              <span className="user-email">{user.email}</span>
              <button className="logout-btn" onClick={handleLogout}>Logout</button>
              <ThemeToggle />
              <button className="kiosk-btn" onClick={toggleKiosk} aria-label="Toggle kiosk mode" title="Kiosk mode">
                {kiosk ? '✕' : '🖥'}
              </button>
            </div>
          </div>
        </div>
      </header>
      <main>
        {selectedAirport && (
          <WeatherWidget airportName={selectedAirport.name} />
        )}
        <Routes>
          {selectedAirport && (
            <>
              <Route path="/" element={<FlightBoard type="arrivals" airportId={selectedAirport.id} />} />
              <Route path="/departures" element={<FlightBoard type="departures" airportId={selectedAirport.id} />} />
            </>
          )}
          {user.role === 'admin' && (
            <Route path="/admin" element={<Admin />} />
          )}
          <Route path="*" element={selectedAirport ? <Navigate to="/" /> : <div className="loading">Loading airports...</div>} />
        </Routes>
      </main>
    </div>
  )
}

export default App
