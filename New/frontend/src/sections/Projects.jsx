import { useState } from 'react'
import { AnimatePresence } from 'motion/react'
import SectionTitle from '../components/SectionTitle'
import ProjectCard from '../components/ProjectCard'
import ProjectModal from '../components/ProjectModal'
import Reveal from '../components/Reveal'
import { projects } from '../data/projects'

export default function Projects() {
  const [selected, setSelected] = useState(null)

  return (
    <section id="projects" className="py-24">
      <div className="container-x">
        <SectionTitle eyebrow="Projects" title="Featured work" subtitle="A selection of projects I have designed and built." />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 3) * 100} className="h-full">
            <ProjectCard project={p} onOpen={setSelected} />
          </Reveal>
        ))}
        </div>

        <AnimatePresence>{selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}</AnimatePresence>
      </div>
    </section>
  )
}