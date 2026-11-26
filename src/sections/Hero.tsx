import { lazy, Suspense, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react'
import { profile, stats } from '../data/profile.ts'
import { useMediaQuery } from '../hooks/useMediaQuery.ts'
import { INTRO_DURATION, playIntro } from '../lib/intro.ts'
import { heroScroll } from '../lib/scrollState.ts'

const HeroScene = lazy(() => import('../components/HeroScene.tsx'))

gsap.registerPlugin(useGSAP, ScrollTrigger)

export default function Hero() {
  const root = useRef<HTMLElement>(null)
  const isLarge = useMediaQuery('(min-width: 1024px)')
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-hero]', {
          y: 28,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.1,
          // Wait for the loading intro's curtain to start lifting.
          delay: playIntro ? INTRO_DURATION - 0.4 : 0,
        })

        const scrollRange = () => ({
          trigger: root.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        })

        // The text drifts up and fades. Only opacity changes on the 3D wrapper:
        // scaling or moving it would resize the canvas and push the scene sideways.
        gsap.to('[data-scrub="content"]', {
          y: -90,
          opacity: 0.15,
          ease: 'none',
          scrollTrigger: scrollRange(),
        })
        gsap.to('[data-scrub="scene"]', {
          opacity: 0.2,
          ease: 'none',
          scrollTrigger: scrollRange(),
        })

        // The 3D scene reads this value every frame to zoom, spin and drift.
        ScrollTrigger.create({
          ...scrollRange(),
          onUpdate: (self) => {
            heroScroll.progress = self.progress
          },
        })

        return () => {
          heroScroll.progress = 0
        }
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section
      id="home"
      ref={root}
      className="relative isolate flex min-h-screen items-center overflow-hidden pt-24 pb-16"
    >
      <div aria-hidden="true" className="grid-bg absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="absolute -top-24 -left-24 -z-10 size-[28rem] animate-drift rounded-full bg-iris/25 blur-3xl motion-reduce:animate-none"
      />
      <div
        aria-hidden="true"
        className="absolute right-0 bottom-0 -z-10 size-[26rem] animate-drift rounded-full bg-volt/10 blur-3xl [animation-delay:-8s] motion-reduce:animate-none"
      />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 lg:grid-cols-[1.15fr_1fr]">
        <div data-scrub="content">
          <p
            data-hero
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-xs text-mist-300"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-volt opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-volt" />
            </span>
            {profile.availability}
          </p>

          <h1
            data-hero
            className="mt-6 text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-6xl lg:text-7xl"
          >
            Secure, tested web apps,{' '}
            <span className="text-gradient">from database to browser.</span>
          </h1>

          <p data-hero className="mt-6 max-w-2xl text-lg leading-relaxed">
            {profile.intro}
          </p>

          <p data-hero className="mt-4 flex items-center gap-2 font-mono text-xs text-mist-500">
            <MapPin size={14} aria-hidden="true" />
            {profile.location}
          </p>

          <div data-hero className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-volt px-6 py-3 font-semibold text-ink-950 transition-transform hover:scale-105"
            >
              See my projects <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-mist-100 transition-colors hover:border-volt/50"
            >
              Get in touch
            </a>
          </div>

          <div data-hero className="mt-6 flex gap-6 text-sm">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-mist-300 transition-colors hover:text-volt"
            >
              GitHub <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-mist-300 transition-colors hover:text-volt"
            >
              LinkedIn <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>

          <dl
            data-hero
            className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-white/10 pt-6"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse">
                <dt className="mt-1 text-xs text-mist-500">{stat.label}</dt>
                <dd className="font-display text-3xl font-bold text-mist-100">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {isLarge && (
          <div data-scrub="scene">
            <div data-hero aria-hidden="true" className="relative h-[34rem]">
              <Suspense fallback={null}>
                <HeroScene animate={!reduceMotion} />
              </Suspense>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}