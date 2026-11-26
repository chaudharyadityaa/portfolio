import type { PointerEvent, ReactNode } from 'react'

interface SpotlightCardProps {
  children: ReactNode
  className?: string
}

export default function SpotlightCard({ children, className = '' }: SpotlightCardProps) {
  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const target = event.currentTarget
    const rect = target.getBoundingClientRect()
    target.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
    target.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
  }

  return (
    <div
      onPointerMove={handlePointerMove}
      className={`spotlight glass pop-card rounded-2xl p-6 ${className}`}
    >
      <span className="pop-sheen" aria-hidden="true" />
      {children}
    </div>
  )
}