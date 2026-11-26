import { useRef } from 'react'
import type { PointerEvent, ReactNode } from 'react'
import { useMediaQuery } from '../hooks/useMediaQuery.ts'

interface TiltProps {
  children: ReactNode
  className?: string
  max?: number
}

export default function Tilt({ children, className = '', max = 7 }: TiltProps) {
  const ref = useRef<HTMLDivElement>(null)
  const hasMouse = useMediaQuery('(hover: hover) and (pointer: fine)')
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const enabled = hasMouse && !reduceMotion

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    const element = ref.current
    if (!element || !enabled) return
    const rect = element.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height
    element.style.setProperty('--rx', `${((0.5 - y) * max * 2).toFixed(2)}deg`)
    element.style.setProperty('--ry', `${((x - 0.5) * max * 2).toFixed(2)}deg`)
    element.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`)
    element.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`)
  }

  const handleLeave = () => {
    const element = ref.current
    if (!element) return
    element.style.setProperty('--rx', '0deg')
    element.style.setProperty('--ry', '0deg')
  }

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`group relative transition-transform duration-200 ease-out will-change-transform [transform:perspective(1000px)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] ${className}`}
    >
      {children}
      {enabled && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(420px circle at var(--gx, 50%) var(--gy, 50%), rgb(255 255 255 / 0.14), transparent 60%)',
          }}
        />
      )}
    </div>
  )
}