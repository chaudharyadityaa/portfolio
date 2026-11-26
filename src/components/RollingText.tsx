import type { CSSProperties } from 'react'

interface RollingTextProps {
  text: string
  className?: string
}

/** Two stacked copies of the label. Put the `roll-host` class on the parent link or button. */
export default function RollingText({ text, className = '' }: RollingTextProps) {
  const chars = Array.from(text)
  const renderRow = (rowClass: string) => (
    <span className={`roll-row ${rowClass}`} aria-hidden="true">
      {chars.map((char, i) => (
        <span key={i} className="roll-ch" style={{ '--i': i } as CSSProperties}>
          {char === ' ' ? '\u00a0' : char}
        </span>
      ))}
    </span>
  )

  return (
    <span className={`roll ${className}`}>
      <span className="sr-only">{text}</span>
      {renderRow('roll-a')}
      {renderRow('roll-b')}
    </span>
  )
}