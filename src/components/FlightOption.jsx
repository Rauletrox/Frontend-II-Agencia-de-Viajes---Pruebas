import { useContext, useState } from 'react'
import { BookingsContext } from '../bookingsContext'
import { formatDate, money } from '../formatters'
import { Availability } from './Availability'

export function FlightOption({ flight }) {
  const [bookings, setBookings] = useContext(BookingsContext)
  const [selecting, setSelecting] = useState(false)
  const [selected, setSelected] = useState([])
  const purchases = bookings[flight.id] ?? []
  const reserved = purchases.flatMap((purchase) => purchase.seats)
  const seats = Array.from({ length: flight.seats }, (_, index) => {
    const row = 12 + Math.floor(index / 4)
    return `${row}${'ABCD'[index % 4]}`
  })
  const available = seats.filter((seat) => !reserved.includes(seat))
  const total = selected.length * flight.price

  function confirm(event) {
    event.preventDefault()
    if (!selected.length || !selected.every((seat) => available.includes(seat))) return
    setBookings((current) => ({
      ...current,
      [flight.id]: [...(current[flight.id] ?? []), { seats: selected, total }],
    }))
    setSelected([])
    setSelecting(false)
  }

  return (
    <article className="option">
      <div className="option-heading"><h3>{flight.airline}</h3><Availability count={available.length} labels={['asiento', 'asientos']} /></div>
      <p>{flight.origin} a {flight.destination}</p>
      <dl><div><dt>Ida</dt><dd>{formatDate(flight.departureDate)}</dd></div><div><dt>Vuelta</dt><dd>{formatDate(flight.returnDate)}</dd></div></dl>
      <p className="price"><strong>{money.format(flight.price)}</strong> por persona, ida y vuelta</p>
      {available.length > 0 && !selecting && (
        <button className="button flight-action" type="button" onClick={() => setSelecting(true)}>Simular compra</button>
      )}
      {selecting && (
        <form className="booking" onSubmit={confirm}>
          <fieldset>
            <legend>Elige un asiento por pasaje</legend>
            <div className="seats">
              {seats.map((seat) => (
                <label className="seat" key={seat}>
                  <input type="checkbox" checked={selected.includes(seat)} disabled={reserved.includes(seat)}
                    aria-label={`Asiento ${seat}${reserved.includes(seat) ? ', ocupado' : ''}`}
                    onChange={(event) => {
                      const checked = event.target.checked
                      setSelected((current) => checked ? [...current, seat] : current.filter((item) => item !== seat))
                    }} />
                  <span>{seat}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <p>La selección se aplica a la ida y la vuelta en esta simulación.</p>
          <p aria-live="polite">{selected.length} {selected.length === 1 ? 'pasaje' : 'pasajes'} · Total <strong>{money.format(total)}</strong></p>
          <div className="booking-actions">
            <button type="submit" className="button" disabled={!selected.length}>Confirmar simulación</button>
            <button type="button" className="cancel" onClick={() => { setSelecting(false); setSelected([]) }}>Cancelar</button>
          </div>
        </form>
      )}
      <div aria-live="polite">
        {purchases.map((purchase) => (
          <p className="receipt" key={purchase.seats.join('-')}>
            <strong>Compra simulada confirmada.</strong> Asientos {purchase.seats.join(', ')} · Total {money.format(purchase.total)}
          </p>
        ))}
      </div>
    </article>
  )
}
