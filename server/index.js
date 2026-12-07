import express from 'express'
import { buildSchema, graphql } from 'graphql'
import { fileURLToPath } from 'node:url'
import { destinations, tripOptions } from './data.js'

const schema = buildSchema(`
  type Flight {
    id: ID!
    airline: String!
    origin: String!
    destination: String!
    departureDate: String!
    returnDate: String!
    price: Int!
    seats: Int!
  }

  type Hotel {
    id: ID!
    name: String!
    checkIn: String!
    checkOut: String!
    nightlyPrice: Int!
    rooms: Int!
  }

  type TripOptions {
    flights: [Flight!]!
    hotels: [Hotel!]!
  }

  type Query {
    tripOptions(destinationId: ID!): TripOptions
  }
`)

const app = express()
app.get('/api/destinations', (_request, response) => response.json(destinations))
app.post('/graphql', express.json(), async (request, response) => {
  const { query, variables, operationName } = request.body ?? {}
  if (typeof query !== 'string' || !query.trim()) {
    return response.status(400).json({ errors: [{ message: 'Envía una consulta GraphQL.' }] })
  }

  const result = await graphql({
    schema,
    source: query,
    variableValues: variables,
    operationName,
    rootValue: { tripOptions: ({ destinationId }) => tripOptions.get(destinationId) ?? null },
  })
  response.json(result)
})

app.use(['/api', '/graphql'], (_request, response) => {
  response.status(404).json({ error: 'Ruta de API no encontrada.' })
})

const development = process.argv.includes('--dev')
const port = Number(process.env.PORT || 5173)
if (development) {
  const { createServer } = await import('vite')
  const vite = await createServer({ server: { middlewareMode: true } })
  app.use(vite.middlewares)
} else {
  const dist = fileURLToPath(new URL('../dist/', import.meta.url))
  app.use(express.static(dist))
  app.get('/{*path}', (_request, response) => response.sendFile('index.html', { root: dist }))
}

app.listen(port, '127.0.0.1', () => console.log(`Rumbo disponible en http://127.0.0.1:${port}`))
