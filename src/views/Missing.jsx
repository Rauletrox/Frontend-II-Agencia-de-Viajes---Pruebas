import { Link } from 'react-router-dom'

export function Missing() {
  return <section className="wrap message"><h1>Página no encontrada</h1><p>Vuelve al catálogo para elegir un destino disponible.</p><Link className="button" to="/">Ver destinos</Link></section>
}
