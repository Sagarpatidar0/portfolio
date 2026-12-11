/** The tools a project is built with, set as one small printed line. */
export function Stack({ items }: { items: string[] }) {
  return (
    <ul className="stack label" aria-label="Built with">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}
