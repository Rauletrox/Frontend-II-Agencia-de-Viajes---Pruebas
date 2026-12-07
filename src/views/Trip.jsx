import { useEffect } from 'react'
import { Link, useLoaderData, useRouteLoaderData } from 'react-router-dom'
import { Activities } from '../components/Activities'
import { Availability } from '../components/Availability'
import { FlightOption } from '../components/FlightOption'
import { formatDate, money } from '../formatters'
import { Missing } from './Missing'

export function Trip() {
  const { destinationId, options } = useLoaderData()
  const destination = useRouteLoaderData('catalog').find(({ id }) => id === destinationId)

  useEffect(() => { document.title = `${destination?.city ?? 'Destino'} | Rumbo` }, [destination])

  if (!destination || !options) return <Missing />
  const { flights, hotels } = options

  return (
    <div className="wrap trip">
      <Link className="back" to="/">Volver a destinos</Link>
      <section className="trip-intro">
        <div>
          <p className="country">{destination.country}</p>
          <h1>{destination.city}</h1>
          <p>{destination.description}</p>
          <Activities items={destination.activities} />
        </div>
        <img src={destination.image} alt="" width="800" height="460" />
      </section>
      <p className="mock-note">Precios en pesos chilenos (CLP). Fechas y disponibilidad simuladas.</p>
      <div className="trip-grid">
        <section aria-labelledby="flights">
          <h2 id="flights">Vuelos</h2>
          {!flights.length && <p>No hay vuelos para este destino.</p>}
          {flights.map((flight) => <FlightOption key={flight.id} flight={flight} />)}
        </section>
        <section aria-labelledby="hotels">
          <h2 id="hotels">Hoteles</h2>
          {!hotels.length && <p>No hay hoteles para este destino.</p>}
          {hotels.map((hotel) => (
            <article className="option" key={hotel.id}>
              <div className="option-heading"><h3>{hotel.name}</h3><Availability count={hotel.rooms} labels={['habitación', 'habitaciones']} /></div>
              <dl><div><dt>Entrada</dt><dd>{formatDate(hotel.checkIn)}</dd></div><div><dt>Salida</dt><dd>{formatDate(hotel.checkOut)}</dd></div></dl>
              <p className="price"><strong>{money.format(hotel.nightlyPrice)}</strong> por noche</p>
            </article>
          ))}
        </section>
      </div>
    </div>
  )
}
