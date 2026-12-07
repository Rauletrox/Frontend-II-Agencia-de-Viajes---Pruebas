import { useEffect, useState } from 'react'
import { Link, useRouteLoaderData } from 'react-router-dom'
import { Activities } from '../components/Activities'

export function Destinations() {
  const destinations = useRouteLoaderData('catalog')
  const [search, setSearch] = useState('')
  const normalize = (value) => value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
  const filtered = destinations.filter(({ city, country }) => normalize(`${city} ${country}`).includes(normalize(search.trim())))

  useEffect(() => { document.title = 'Rumbo | Destinos' }, [])

  return (
    <>
      <section className="hero">
        <div className="wrap hero-content">
          <h1>Tu próximo viaje<br />empieza aquí.</h1>
          <p>Explora destinos y encuentra los vuelos y hoteles para tu próxima aventura.</p>
        </div>
      </section>
      <section className="wrap catalog" aria-labelledby="destinations">
        <div className="section-heading">
          <div><h2 id="destinations">Explora destinos</h2><p>Elige una ciudad para ver sus opciones de viaje.</p></div>
          <label className="search">Buscar destino<input type="search" placeholder="Ciudad o país" value={search} onChange={(event) => setSearch(event.target.value)} /></label>
        </div>
        {filtered.length === 0 && <p role="status">{destinations.length ? 'No encontramos destinos para tu búsqueda.' : 'Por ahora no hay destinos disponibles.'}</p>}
        <div className="grid">
          {filtered.map(({ id, city, country, description, activities, image }) => (
            <article key={id} className="card">
              <img src={image} alt="" width="800" height="460" />
              <div className="card-content">
                <p className="country">{country}</p>
                <h3>{city}</h3>
                <p>{description}</p>
                <Activities items={activities} />
                <Link className="button" to={`/destinos/${id}`} aria-label={`Ver opciones para ${city}`}>Ver opciones</Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
