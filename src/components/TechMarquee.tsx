import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const words = [
  'Java',
  'Spring Boot',
  'React',
  'TypeScript',
  'PostgreSQL',
  'Docker',
  'AWS',
  'Kafka',
  'Redis',
  'SQL',
  'Testing',
]

interface RowProps {
  name: 'a' | 'b'
  outline?: boolean
}

function Row({ name, outline = false }: RowProps) {
  return (
    <div data-row={name} className="flex w-max items-center gap-8 whitespace-nowrap">
      {Array.from({ length: 3 }).map((_, copy) =>
        words.map((word) => (
          <span key={`${copy}-${word}`} className="flex items-center gap-8">
            <span
              className="font-display text-6xl font-extrabold uppercase sm:text-8xl"
              style={
                outline
                  ? { color: 'transparent', WebkitTextStroke: '1.5px rgba(180, 187, 208, 0.55)' }
                  : undefined
              }
            >
              {word}
            </span>
            <span className="text-3xl text-volt">✦</span>
          </span>
        )),
      )}
    </div>
  )
}

export default function TechMarquee() {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const range = () => ({
          trigger: root.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.6,
        })
        gsap.fromTo('[data-row="a"]', { xPercent: 0 }, { xPercent: -30, ease: 'none', scrollTrigger: range() })
        gsap.fromTo('[data-row="b"]', { xPercent: -30 }, { xPercent: 0, ease: 'none', scrollTrigger: range() })
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <div ref={root} aria-hidden="true" className="space-y-4 overflow-hidden py-12">
      <Row name="a" />
      <Row name="b" outline />
    </div>
  )
}