
export function Availability({ count, labels }) {
  const status = count ? `${count} ${labels[count === 1 ? 0 : 1]}` : 'Agotado'
  return <span className={`availability ${count ? 'available' : 'sold-out'}`}>{status}</span>
}
