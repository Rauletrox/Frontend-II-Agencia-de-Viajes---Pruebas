import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { http, HttpResponse } from 'msw'
import { routes } from '../src/routes'
import { catalogUrl, server, tripApi } from './server'

function renderRoute(path = '/') {
  const user = userEvent.setup()
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  render(<RouterProvider router={router} />)
  return user
}

test('busca destinos por ciudad o país sin distinguir mayúsculas ni tildes', async () => {
  const user = renderRoute()
  expect(await screen.findByRole('heading', { name: 'París' })).toBeVisible()
  expect(screen.getByText('Visitar museos')).toBeVisible()
  const search = screen.getByRole('searchbox', { name: 'Buscar destino' })

  await user.type(search, '  PARIS  ')
  expect(screen.getByRole('heading', { name: 'París' })).toBeVisible()
  expect(screen.queryByRole('heading', { name: 'Tokio' })).toBeNull()

  await user.clear(search)
  await user.type(search, 'japon')
  expect(screen.getByRole('heading', { name: 'Tokio' })).toBeVisible()

  await user.clear(search)
  await user.type(search, 'Londres')
  expect(screen.getByRole('status')).toHaveTextContent('No encontramos destinos para tu búsqueda.')
})

test('navega a la ficha y confirma una compra simulada con los asientos seleccionados', async () => {
  const user = renderRoute()
  await user.click(await screen.findByRole('link', { name: 'Ver opciones para París' }))
  expect(await screen.findByRole('heading', { name: 'París', level: 1 })).toBeVisible()
  expect(screen.getByRole('heading', { name: 'Aerolínea de prueba' })).toBeVisible()
  expect(screen.getByRole('heading', { name: 'Hotel de prueba' })).toBeVisible()
  expect(screen.getByText('1 habitación')).toBeVisible()

  await user.click(screen.getByRole('button', { name: 'Simular compra' }))
  const confirm = screen.getByRole('button', { name: 'Confirmar simulación' })
  expect(confirm).toBeDisabled()

  await user.click(screen.getByRole('checkbox', { name: 'Asiento 12A' }))
  await user.click(screen.getByRole('checkbox', { name: 'Asiento 12B' }))
  expect(screen.getByText('$900.000')).toBeVisible()
  await user.click(screen.getByRole('checkbox', { name: 'Asiento 12B' }))
  await user.click(confirm)

  expect(screen.getByText(/Asientos 12A · Total \$450\.000/)).toBeVisible()
  expect(screen.getByText('1 asiento')).toBeVisible()
  await user.click(screen.getByRole('button', { name: 'Simular compra' }))
  expect(screen.getByRole('checkbox', { name: 'Asiento 12A, ocupado' })).toBeDisabled()

  await user.click(screen.getByRole('checkbox', { name: 'Asiento 12B' }))
  await user.click(screen.getByRole('button', { name: 'Cancelar' }))
  await user.click(screen.getByRole('button', { name: 'Simular compra' }))
  expect(screen.getByRole('checkbox', { name: 'Asiento 12B' })).not.toBeChecked()
})

test('muestra el catálogo vacío cuando REST devuelve una lista vacía', async () => {
  server.use(http.get(catalogUrl, () => HttpResponse.json([])))
  renderRoute()
  expect(await screen.findByText('Por ahora no hay destinos disponibles.')).toBeVisible()
})

test('se recupera de un fallo temporal del catálogo al reintentar', async () => {
  server.use(http.get(catalogUrl, () => new HttpResponse(null, { status: 503 }), { once: true }))
  const user = renderRoute()
  expect(await screen.findByText('No pudimos cargar los destinos.')).toBeVisible()
  await user.click(screen.getByRole('button', { name: 'Reintentar' }))
  expect(await screen.findByRole('heading', { name: 'París' })).toBeVisible()
})

test('muestra el error de GraphQL aunque la respuesta HTTP sea exitosa', async () => {
  server.use(tripApi.query('TripOptions', () => HttpResponse.json({
    errors: [{ message: 'Servicio temporalmente no disponible' }],
  })))
  renderRoute('/destinos/paris')
  expect(await screen.findByText('No pudimos cargar las opciones de viaje.')).toBeVisible()
})

test('muestra un destino sin vuelos ni hoteles', async () => {
  renderRoute('/destinos/tokio')
  expect(await screen.findByText('No hay vuelos para este destino.')).toBeVisible()
  expect(screen.getByText('No hay hoteles para este destino.')).toBeVisible()
})

test('muestra una página de destino inexistente', async () => {
  renderRoute('/destinos/inexistente')
  expect(await screen.findByRole('heading', { name: 'Página no encontrada' })).toBeVisible()
})
