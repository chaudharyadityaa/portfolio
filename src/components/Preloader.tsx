import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { markIntroSeen, playIntro } from '../lib/intro.ts'

gsap.registerPlugin(useGSAP)

export default function Preloader() {
  const [done, setDone] = useState(!playIntro)
  const root = useRef<HTMLDivElement>(null)
  const count = useRef<HTMLSpanElement>(null)
  const bar = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (done) return
      const html = document.documentElement
      html.style.overflow = 'hidden'

      const counter = { value: 0 }
      const timeline = gsap.timeline({
        onComplete: () => {
          html.style.overflow = ''
          markIntroSeen()
          setDone(true)
        },
      })

      timeline
        .to(
          counter,
          {
            value: 100,
            duration: 1,
            ease: 'power2.inOut',
            onUpdate: () => {
              if (count.current) count.current.textContent = String(Math.round(counter.value))
            },
          },
          0,
        )
        .fromTo(bar.current, { scaleX: 0 }, { scaleX: 1, duration: 1, ease: 'power2.inOut' }, 0)
        .to('[data-intro-content]', { opacity: 0, y: -20, duration: 0.3, ease: 'power2.in' }, 1.2)
        .to(root.current, { yPercent: -100, duration: 0.8, ease: 'power4.inOut' }, 1.2)

      return () => {
        html.style.overflow = ''
      }
    },
    { scope: root, dependencies: [done] },
  )

  if (done) return null

  return (
    <div
      ref={root}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[100] grid place-items-center border-b-2 border-volt bg-ink-950"
    >
      <div data-intro-content className="w-64 text-center">
        <p className="font-mono text-2xl font-semibold text-mist-100">
          <span className="text-volt">&lt;</span>AC<span className="text-volt">/&gt;</span>
        </p>
        <p className="mt-6 font-display text-6xl font-extrabold text-mist-100">
          <span ref={count}>0</span>
          <span className="text-volt">%</span>
        </p>
        <div className="mt-6 h-0.5 w-full overflow-hidden rounded bg-white/10">
          <div ref={bar} className="h-full origin-left bg-linear-to-r from-volt via-aqua to-iris" />
        </div>
        <p className="mt-4 font-mono text-xs tracking-widest text-mist-500 uppercase">
          Loading portfolio
        </p>
      </div>
    </div>
  )
}