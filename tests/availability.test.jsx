import { render, screen } from '@testing-library/react'
import { Availability } from '../src/components/Availability'

test.each([
  [0, 'Agotado'],
  [1, '1 asiento'],
  [2, '2 asientos'],
])('muestra la disponibilidad para %i asientos', (count, label) => {
  render(<Availability count={count} labels={['asiento', 'asientos']} />)
  expect(screen.getByText(label)).toBeVisible()
})

test('usa las etiquetas de habitaciones al mostrar disponibilidad de hoteles', () => {
  const { rerender } = render(<Availability count={1} labels={['habitación', 'habitaciones']} />)
  expect(screen.getByText('1 habitación')).toBeVisible()

  rerender(<Availability count={3} labels={['habitación', 'habitaciones']} />)
  expect(screen.getByText('3 habitaciones')).toBeVisible()
})
