import { useState } from 'react'
import { Link, Outlet, ScrollRestoration, useNavigation } from 'react-router-dom'
import { BookingsContext } from '../bookingsContext'

export function Layout() {
  const { state } = useNavigation()
  const bookings = useState({})

  return (
    <>
      <header className="site-header">
        <div className="wrap header-content">
          <Link className="brand" to="/">rumbo<span>.</span></Link>
          <nav aria-label="Navegación principal"><Link to="/">Destinos</Link></nav>
        </div>
      </header>
      <main aria-busy={state === 'loading'}>
        {state === 'loading' && <p className="loading" role="status">Cargando viaje…</p>}
        <BookingsContext.Provider value={bookings}><Outlet /></BookingsContext.Provider>
      </main>
      <footer><div className="wrap footer-content"><Link className="brand" to="/">rumbo<span>.</span></Link><span>Agencia de viajes · Proyecto académico</span></div></footer>
      <ScrollRestoration />
    </>
  )
}
