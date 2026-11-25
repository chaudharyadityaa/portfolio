import { Award, Briefcase, GraduationCap } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import Reveal from '../components/Reveal.tsx'
import SectionHeading from '../components/SectionHeading.tsx'
import { timeline } from '../data/about.ts'
import type { TimelineKind } from '../data/about.ts'

const icons: Record<TimelineKind, LucideIcon> = {
  work: Briefcase,
  education: GraduationCap,
  certification: Award,
}

const kindLabel: Record<TimelineKind, string> = {
  work: 'Experience',
  education: 'Education',
  certification: 'Certification',
}

export default function Experience() {
  return (
    <section id="experience" className="relative scroll-mt-20 py-24">
      <div className="mx-auto max-w-4xl px-5">
        <Reveal>
          <SectionHeading
            index="02"
            eyebrow="Experience"
            title="Where I've worked and learned."
            description="My internship, degree and certifications, newest first."
          />
        </Reveal>

        <ol className="relative mt-12 ml-5 space-y-8 border-l border-white/10 pl-8">
          {timeline.map((entry) => {
            const Icon = icons[entry.kind]
            return (
              <li key={`${entry.title}-${entry.period}`} className="relative">
                <span className="absolute top-1 -left-[3.25rem] grid size-10 place-items-center rounded-full border border-white/10 bg-ink-900 text-volt">
                  <Icon size={18} aria-hidden="true" />
                </span>

                <Reveal className="glass rounded-2xl p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-xs text-aqua">{entry.period}</p>
                    <span className="rounded-full border border-white/10 px-3 py-0.5 font-mono text-[11px] tracking-wider text-mist-500 uppercase">
                      {kindLabel[entry.kind]}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-semibold">{entry.title}</h3>
                  <p className="text-mist-300">
                    {entry.organization}
                    {entry.location ? ` · ${entry.location}` : ''}
                  </p>

                  {entry.summary && <p className="mt-3 leading-relaxed">{entry.summary}</p>}

                  {entry.bullets && (
                    <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-volt">
                      {entry.bullets.map((bullet) => (
                        <li key={bullet} className="leading-relaxed">
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}

                  {entry.tags && (
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {entry.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full bg-white/5 px-3 py-1 font-mono text-xs text-mist-300"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  )}
                </Reveal>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}