import { getTripOptions, listDestinations } from './api'
import { Layout } from './components/Layout'
import { Destinations } from './views/Destinations'
import { ErrorPage } from './views/ErrorPage'
import { Missing } from './views/Missing'
import { Trip } from './views/Trip'

export const routes = [{
  Component: Layout,
  HydrateFallback: () => <p className="wrap message" role="status">Cargando destinos…</p>,
  children: [
    {
      id: 'catalog',
      loader: ({ request }) => listDestinations(request.signal),
      ErrorBoundary: ErrorPage,
      children: [
        { index: true, Component: Destinations },
        {
          path: 'destinos/:destinationId',
          loader: async ({ params, request }) => ({ destinationId: params.destinationId, options: await getTripOptions(params.destinationId, request.signal) }),
          Component: Trip,
          ErrorBoundary: ErrorPage,
        },
      ],
    },
    { path: '*', Component: Missing },
  ],
}]
