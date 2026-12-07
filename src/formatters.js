export const money = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' })
const date = new Intl.DateTimeFormat('es-CL', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
})
export const formatDate = (value) => date.format(new Date(value))
