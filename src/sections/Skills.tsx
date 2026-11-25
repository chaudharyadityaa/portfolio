import {
  Cloud,
  Code,
  Database,
  FlaskConical,
  LayoutDashboard,
  Network,
  Server,
  ShieldCheck,
  Wrench,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import Reveal from '../components/Reveal.tsx'
import SectionHeading from '../components/SectionHeading.tsx'
import SpotlightCard from '../components/SpotlightCard.tsx'
import { skillGroups } from '../data/skills.ts'
import type { SkillIcon } from '../data/skills.ts'

const icons: Record<SkillIcon, LucideIcon> = {
  languages: Code,
  backend: Server,
  architecture: Network,
  frontend: LayoutDashboard,
  data: Database,
  security: ShieldCheck,
  testing: FlaskConical,
  cloud: Cloud,
  tools: Wrench,
}

export default function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-20 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <SectionHeading
            index="03"
            eyebrow="Skills"
            title="The toolkit behind what I ship."
            description="Grouped by what I use each tool for."
          />
        </Reveal>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = icons[group.icon]
            return (
              <li key={group.title}>
                <Reveal delay={(index % 3) * 0.08} className="h-full">
                  <SpotlightCard className="h-full">
                    <div className="flex items-center gap-3">
                      <span className="grid size-10 place-items-center rounded-xl bg-volt/10 text-volt">
                        <Icon size={20} aria-hidden="true" />
                      </span>
                      <h3 className="text-lg font-semibold">{group.title}</h3>
                    </div>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-mist-300 transition-colors hover:border-volt/50 hover:text-volt"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </SpotlightCard>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}