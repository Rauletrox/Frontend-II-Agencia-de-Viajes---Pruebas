export const destinations = [
  {
    id: 'paris',
    city: 'París',
    country: 'Francia',
    description: 'Arte, cafés y paseos a orillas del Sena.',
    activities: ['Torre Eiffel', 'Museo del Louvre', 'Paseo por el Sena'],
    image: '/images/paris.jpg',
  },
  {
    id: 'tokio',
    city: 'Tokio',
    country: 'Japón',
    description: 'Templos tranquilos y avenidas llenas de luces.',
    activities: ['Cruce de Shibuya', 'Templo Sensō-ji', 'Mercado de Tsukiji'],
    image: '/images/tokio.jpg',
  },
  {
    id: 'roma',
    city: 'Roma',
    country: 'Italia',
    description: 'Ruinas antiguas, plazas y sobremesas sin prisa.',
    activities: ['Coliseo', 'Fontana di Trevi', 'Barrio de Trastevere'],
    image: '/images/roma.jpg',
  },
]

const options = [
  {
    id: 'paris', airport: 'CDG', dates: ['2027-04-08', '2027-04-15'],
    flights: [['Air France', 819000, 8], ['LATAM', 762000, 0]],
    hotels: [['Hôtel Jardin du Marais', 112000, 4], ['Maison Montmartre', 89000, 2]],
  },
  {
    id: 'tokio', airport: 'HND', dates: ['2027-05-12', '2027-05-19'],
    flights: [['Japan Airlines', 1259000, 6], ['ANA', 1329000, 3]],
    hotels: [['Asakusa Riverside', 98000, 0], ['Shibuya Garden Hotel', 126000, 5]],
  },
  {
    id: 'roma', airport: 'FCO', dates: ['2027-06-03', '2027-06-10'],
    flights: [['Iberia', 799000, 4], ['ITA Airways', 885000, 7]],
    hotels: [['Casa Trastevere', 82000, 3], ['Hotel Piazza Navona', 119000, 0]],
  },
]

export const tripOptions = new Map(options.map(({ id, airport, dates, flights, hotels }) => [
  id,
  {
    flights: flights.map(([airline, price, seats], index) => ({
      id: `${id}-flight-${index + 1}`, airline, price, seats,
      origin: 'SCL', destination: airport, departureDate: dates[0], returnDate: dates[1],
    })),
    hotels: hotels.map(([name, nightlyPrice, rooms], index) => ({
      id: `${id}-hotel-${index + 1}`, name, nightlyPrice, rooms,
      checkIn: dates[0], checkOut: dates[1],
    })),
  },
]))
