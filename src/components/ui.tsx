import type { ReactNode } from 'react'

export function ExternalLink({
  href,
  children,
  className,
  label,
}: {
  href: string
  children: ReactNode
  className?: string
  label?: string
}) {
  return (
    <a href={href} className={className} aria-label={label} target="_blank" rel="noreferrer">
      {children}
    </a>
  )
}

export function Tags({ values }: { values: readonly string[] }) {
  return (
    <ul className="tags" aria-label="Technologies">
      {values.map(value => (
        <li key={value}>{value}</li>
      ))}
    </ul>
  )
}

