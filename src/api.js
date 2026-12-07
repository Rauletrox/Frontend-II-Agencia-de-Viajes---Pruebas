export async function listDestinations(signal) {
  const response = await fetch('/api/destinations', { signal })
  if (!response.ok) throw new Error('No pudimos cargar los destinos.')
  return response.json()
}

export async function getTripOptions(destinationId, signal) {
  const response = await fetch('/graphql', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal,
    body: JSON.stringify({
      query: `
        query TripOptions($destinationId: ID!) {
          tripOptions(destinationId: $destinationId) {
            flights { id airline origin destination departureDate returnDate price seats }
            hotels { id name checkIn checkOut nightlyPrice rooms }
          }
        }
      `,
      variables: { destinationId },
    }),
  })

  if (!response.ok) throw new Error('No pudimos cargar las opciones de viaje.')
  const { data, errors } = await response.json()
  if (errors?.length || !data) throw new Error('No pudimos cargar las opciones de viaje.')
  return data.tripOptions
}
