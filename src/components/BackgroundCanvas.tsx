import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { useMediaQuery } from '../hooks/useMediaQuery.ts'
import { useEffectsEnabled } from '../lib/effects.ts'

const BackgroundScene = lazy(() => import('./BackgroundScene.tsx'))

export default function BackgroundCanvas() {
  const enabled = useEffectsEnabled()
  const isWide = useMediaQuery('(min-width: 768px)')
  const [heroDominant, setHeroDominant] = useState(true)
  const fade = useRef<HTMLDivElement>(null)
  const active = enabled && isWide

  useEffect(() => {
    if (!active) return
    const hero = document.getElementById('home')
    if (!hero) return

    const observer = new IntersectionObserver(
      ([entry]) => setHeroDominant(entry.intersectionRatio >= 0.8),
      { threshold: [0, 0.8, 1] },
    )
    observer.observe(hero)
    return () => observer.disconnect()
  }, [active])

  if (!active) return null

  return (
    <div
      ref={fade}
      aria-hidden="true"
      style={heroDominant ? { opacity: 0 } : undefined}
      className="pointer-events-none fixed inset-0 -z-10"
    >
      <Suspense fallback={null}>
        <BackgroundScene fadeRef={fade} paused={heroDominant} />
      </Suspense>
    </div>
  )
}