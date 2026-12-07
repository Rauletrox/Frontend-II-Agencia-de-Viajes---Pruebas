
export function Activities({ items }) {
  return <ul className="tags" aria-label="Actividades populares">{items.map((item) => <li key={item}>{item}</li>)}</ul>
}
