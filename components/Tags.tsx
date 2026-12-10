export function Tags({ items, label }: { items: string[]; label: string }) {
  return (
    <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={label}>
      {items.map((t) => (
        <li
          key={t}
          className="bg-gold-400/10 text-gold-300 rounded-full px-2.5 py-1 text-xs leading-none font-medium"
        >
          {t}
        </li>
      ))}
    </ul>
  )
}
