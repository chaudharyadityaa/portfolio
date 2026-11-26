import { ArrowUpRight, Code, Download, Link2, Mail, MapPin } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import ContactForm from '../components/ContactForm.tsx'
import ContactMarquee from '../components/ContactMarquee.tsx'
import CopyButton from '../components/CopyButton.tsx'
import Reveal from '../components/Reveal.tsx'
import SectionHeading from '../components/SectionHeading.tsx'
import SpotlightCard from '../components/SpotlightCard.tsx'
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
      </div>

      <ContactMarquee />

      <div className="mx-auto max-w-6xl px-5">
        <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <Reveal className="space-y-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-volt/40 bg-volt/10 px-4 py-1.5 font-mono text-xs text-volt">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-volt opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-volt" />
              </span>
              Available for new opportunities
            </p>

            <ul className="space-y-4">
              {channels.map((channel) => {
                const Icon = channel.icon
                const linkClass =
                  'flex min-w-0 flex-1 items-center gap-4 after:absolute after:inset-0 after:content-[""]'
                const body = (
                  <>
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-volt/10 text-volt transition-all duration-500 group-hover:rotate-[360deg] group-hover:bg-volt group-hover:text-ink-950">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-mono text-xs text-mist-500">{channel.label}</span>
                      <span className="block font-display text-lg font-bold break-words text-mist-100">
                        {channel.value}
                      </span>
                    </span>
                    {channel.external && (
                      <ArrowUpRight
                        size={20}
                        aria-hidden="true"
                        className="shrink-0 text-mist-500 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-volt"
                      />
                    )}
                  </>
                )

                return (
                  <li key={channel.label}>
                    <SpotlightCard padding="p-4" className="pop-card-sm group">
                      {channel.href ? (
                        <div className="flex items-center gap-4">
                          <a
                            href={channel.href}
                            {...(channel.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                            className={linkClass}
                          >
                            {body}
                          </a>
                          {channel.copy && (
                            <span className="relative z-10">
                              <CopyButton value={channel.value} label={channel.label.toLowerCase()} />
                            </span>
                          )}
                        </div>
                      ) : (
                        <div className="flex items-center gap-4">{body}</div>
                      )}
                    </SpotlightCard>
                  </li>
                )
              })}
            </ul>

            <a
              href="/Aditya_Chaudhary_Resume.pdf"
              download="Aditya_Chaudhary_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-volt/50 px-6 py-3 font-display font-extrabold tracking-wide text-volt uppercase transition-colors hover:bg-volt hover:text-ink-950"
            >
              <Download size={18} aria-hidden="true" />
              Download CV
            </a>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="glass glow-border relative rounded-2xl p-6 sm:p-8">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}