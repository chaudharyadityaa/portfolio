import { ArrowUpRight, Code, Download, Link2, Mail, MapPin } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import ContactForm from '../components/ContactForm.tsx'
import CopyButton from '../components/CopyButton.tsx'
import Reveal from '../components/Reveal.tsx'
import SectionHeading from '../components/SectionHeading.tsx'
import { profile } from '../data/profile.ts'

interface Channel {
  label: string
  value: string
  icon: LucideIcon
  href?: string
  external?: boolean
  copy?: boolean
}

const channels: Channel[] = [
  { label: 'Email', value: profile.email, icon: Mail, href: `mailto:${profile.email}`, copy: true },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/adityachaudhary01',
    icon: Link2,
    href: profile.linkedin,
    external: true,
  },
  {
    label: 'GitHub',
    value: 'github.com/chaudharyadityaa',
    icon: Code,
    href: profile.github,
    external: true,
  },
  { label: 'Location', value: profile.location, icon: MapPin },
]

const rowClass = 'glass flex items-center gap-4 rounded-2xl p-4'

export default function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-20 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <SectionHeading
            index="05"
            eyebrow="Contact"
            title="Let's build something together."
            description="Open to software developer, full-stack and data analyst roles. The form and email both reach me directly."
          />
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <Reveal className="space-y-6">
            <ul className="space-y-4">
              {channels.map((channel) => {
                const Icon = channel.icon
                const content = (
                  <>
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-volt/10 text-volt">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-mono text-xs text-mist-500">{channel.label}</span>
                      <span className="block break-words text-mist-100">{channel.value}</span>
                    </span>
                    {channel.external && (
                      <ArrowUpRight size={18} aria-hidden="true" className="shrink-0 text-mist-500" />
                    )}
                  </>
                )

                if (channel.copy && channel.href) {
                  return (
                    <li key={channel.label}>
                      <div className={`${rowClass} transition-colors hover:border-volt/50`}>
                        <a href={channel.href} className="flex min-w-0 flex-1 items-center gap-4">
                          {content}
                        </a>
                        <CopyButton value={channel.value} label={channel.label.toLowerCase()} />
                      </div>
                    </li>
                  )
                }

                return (
                  <li key={channel.label}>
                    {channel.href ? (
                      <a
                        href={channel.href}
                        {...(channel.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                        className={`${rowClass} transition-colors hover:border-volt/50`}
                      >
                        {content}
                      </a>
                    ) : (
                      <div className={rowClass}>{content}</div>
                    )}
                  </li>
                )
              })}
            </ul>

            <a
              href="/Aditya_Chaudhary_Resume.pdf"
              download="Aditya_Chaudhary_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-volt/50 px-6 py-3 font-semibold text-volt transition-colors hover:bg-volt hover:text-ink-950"
            >
              <Download size={18} aria-hidden="true" />
              Download CV
            </a>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="glass relative rounded-2xl p-6 sm:p-8">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}