import { ArrowUpRight, Check } from 'lucide-react'
import MicroservicesArt from './MicroservicesArt.tsx'
import Reveal from './Reveal.tsx'
import Tilt from './Tilt.tsx'
import type { Project } from '../data/projects.ts'

interface ProjectCardProps {
  project: Project
  flip: boolean
}

export default function ProjectCard({ project, flip }: ProjectCardProps) {
  const { cover } = project

  return (
    <Reveal>
      <article className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div className={flip ? 'lg:order-2' : ''}>
          <Tilt className="glass overflow-hidden rounded-2xl shadow-2xl shadow-black/40">
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
              <span aria-hidden="true" className="size-2.5 rounded-full bg-[#ff5f57]" />
              <span aria-hidden="true" className="size-2.5 rounded-full bg-[#febc2e]" />
              <span aria-hidden="true" className="size-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-3 truncate font-mono text-xs text-mist-500">
                {project.frameLabel}
              </span>
            </div>
            {cover.type === 'image' ? (
              <img
                src={cover.src}
                alt={cover.alt}
                width={1600}
                height={900}
                loading="lazy"
                className="aspect-video w-full object-cover object-top"
              />
            ) : (
              <MicroservicesArt />
            )}
          </Tilt>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-3">
            <p className="font-mono text-xs text-aqua">{project.period}</p>
            <span className="rounded-full border border-volt/40 bg-volt/10 px-3 py-0.5 font-mono text-[11px] tracking-wider text-volt uppercase">
              {project.status}
            </span>
          </div>

          <h3 className="mt-3 text-3xl font-bold sm:text-4xl">{project.name}</h3>
          <p className="mt-1 text-lg text-mist-100">{project.tagline}</p>
          <p className="mt-4 leading-relaxed">{project.description}</p>

          <ul className="mt-5 space-y-3">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-3 text-sm leading-relaxed">
                <Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-volt" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          <ul className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-full bg-white/5 px-3 py-1 font-mono text-xs text-mist-300"
              >
                {tech}
              </li>
            ))}
          </ul>

          {(project.liveUrl || project.repoUrl) && (
            <div className="mt-7 flex flex-wrap gap-4">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-volt px-5 py-2.5 text-sm font-semibold text-ink-950 transition-transform hover:scale-105"
                >
                  Live demo <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-mist-100 transition-colors hover:border-volt/50"
                >
                  Source code <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </div>
      </article>
    </Reveal>
  )
}