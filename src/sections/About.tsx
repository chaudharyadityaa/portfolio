import { Database, Rocket, ShieldCheck } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import Reveal from '../components/Reveal.tsx'
import SectionHeading from '../components/SectionHeading.tsx'
import { aboutParagraphs, highlights } from '../data/about.ts'
import type { HighlightIcon } from '../data/about.ts'

const icons: Record<HighlightIcon, LucideIcon> = {
  tests: ShieldCheck,
  shipped: Rocket,
  data: Database,
}

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-20 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <SectionHeading
            index="01"
            eyebrow="About"
            title="Building things that work, then proving it."
          />
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <Reveal className="space-y-5 text-lg leading-relaxed">
            {aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>

          <ul className="grid content-start gap-4">
            {highlights.map((item, index) => {
              const Icon = icons[item.icon]
              return (
                <li key={item.title}>
                  <Reveal delay={index * 0.1} className="glass flex gap-4 rounded-2xl p-5">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-volt/10 text-volt">
                      <Icon size={22} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold">{item.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed">{item.text}</p>
                    </div>
                  </Reveal>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}