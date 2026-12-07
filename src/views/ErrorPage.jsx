import { Link, useRevalidator, useRouteError } from 'react-router-dom'

export function ErrorPage() {
  const error = useRouteError()
  const { revalidate, state } = useRevalidator()
  return (
    <section className="wrap message" aria-live="polite">
      <h1>No pudimos cargar esta página</h1>
      <p>{error instanceof Error && error.message.startsWith('No pudimos') ? error.message : 'Comprueba tu conexión e inténtalo de nuevo.'}</p>
      <button className="button" type="button" disabled={state === 'loading'} onClick={() => revalidate()}>{state === 'loading' ? 'Cargando…' : 'Reintentar'}</button>
      <Link className="back" to="/">Volver a destinos</Link>
    </section>
  )
}
