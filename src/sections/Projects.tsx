import ProjectCard from '../components/ProjectCard.tsx'
import Reveal from '../components/Reveal.tsx'
import SectionHeading from '../components/SectionHeading.tsx'
import { projects } from '../data/projects.ts'

export default function Projects() {
  return (
    <section id="projects" className="relative scroll-mt-20 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <SectionHeading
            index="04"
            eyebrow="Projects"
            title="Things I've built and shipped."
            description="Live demos run on free hosting, so the first load can take a moment."
          />
        </Reveal>

        <div className="mt-14 space-y-20 lg:space-y-28">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} flip={index % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  )
}