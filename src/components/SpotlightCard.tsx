import type { PointerEvent, ReactNode } from 'react'

interface SpotlightCardProps {
  children: ReactNode
  className?: string
  padding?: string
}

export default function SpotlightCard({
  children,
  className = '',
  padding = 'p-6',
}: SpotlightCardProps) {
  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const target = event.currentTarget
    const rect = target.getBoundingClientRect()
    target.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
    target.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
  }

  return (
    <div
      onPointerMove={handlePointerMove}
      className={`spotlight glass pop-card rounded-2xl ${padding} ${className}`}
    >
      <span className="pop-sheen" aria-hidden="true" />
      {children}
    </div>
  )
}