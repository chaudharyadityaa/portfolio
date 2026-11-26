import { Fragment, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP, ScrollTrigger)

interface SectionHeadingProps {
  index: string
  eyebrow: string
  title: string
  description?: string
}

export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  const root = useRef<HTMLDivElement>(null)
  const words = title.split(' ')

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-word]', {
          yPercent: 115,
          duration: 0.9,
          ease: 'power4.out',
          stagger: 0.07,
          scrollTrigger: { trigger: root.current, start: 'top 88%', once: true },
        })
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <div ref={root} className="max-w-2xl">
      <p className="font-mono text-xs tracking-widest text-aqua uppercase">
        {index} — {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
        <span className="sr-only">{title}</span>
        <span aria-hidden="true">
          {words.map((word, position) => (
            <Fragment key={`${word}-${position}`}>
              <span className="inline-block overflow-hidden pb-1 align-bottom">
                <span data-word className="inline-block">
                  {word}
                </span>
              </span>
              {position < words.length - 1 ? ' ' : null}
            </Fragment>
          ))}
        </span>
      </h2>
      {description && <p className="mt-4 text-lg">{description}</p>}
    </div>
  )
}