import { graphql, http, HttpResponse } from 'msw'
import { setupServer } from 'msw/node'

export const destinations = [
  {
    id: 'paris', city: 'París', country: 'Francia',
    description: 'Una ciudad para recorrer a pie.',
    activities: ['Visitar museos'], image: '/images/paris.jpg',
  },
  {
    id: 'tokio', city: 'Tokio', country: 'Japón',
    description: 'Tradición y vida urbana.',
    activities: ['Conocer templos'], image: '/images/tokio.jpg',
  },
]

const options = {
  flights: [{
    id: 'paris-flight', airline: 'Aerolínea de prueba', origin: 'Santiago',
    destination: 'París', departureDate: '2027-04-05', returnDate: '2027-04-12',
    price: 450000, seats: 2,
  }],
  hotels: [{
    id: 'paris-hotel', name: 'Hotel de prueba', checkIn: '2027-04-05',
    checkOut: '2027-04-12', nightlyPrice: 85000, rooms: 1,
  }],
}

export const catalogUrl = '/api/destinations'
export const tripApi = graphql.link('/graphql')

export const server = setupServer(
  http.get(catalogUrl, () => HttpResponse.json(destinations)),
  tripApi.query('TripOptions', ({ variables }) => {
    const { destinationId } = variables
    const tripOptions = destinationId === 'paris' ? options
      : destinationId === 'tokio' ? { flights: [], hotels: [] } : null
    return HttpResponse.json({ data: { tripOptions } })
  }),
)
