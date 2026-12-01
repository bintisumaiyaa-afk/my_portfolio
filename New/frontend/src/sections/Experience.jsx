import SectionTitle from '../components/SectionTitle'
import Reveal from '../components/Reveal'
import { motion } from 'motion/react'
import { Code, Book } from '../components/Icons'
import { activities } from '../data/activities'

const icons = { code: Code, book: Book }

export default function Experience() {
  return (
    <section id="experience" className="bg-subtle py-24">
      <div className="container-x">
        <SectionTitle eyebrow="Experience" title="Experience & activities" subtitle="Hands-on work and technical activities." />

        <ol className="relative max-w-3xl space-y-6 pl-8">
          <motion.span className="absolute left-0 top-0 h-full w-px origin-top bg-line" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }} aria-hidden="true" />
          {activities.map((a, i) => {
            const Icon = icons[a.icon] || Code
            return (
              <li key={a.title} className="relative">
                <span className="absolute -left-[3.2rem] top-5 grid h-9 w-9 place-items-center rounded-full border border-line bg-surface text-accent">
                  <Icon width={16} height={16} />
                </span>
                <Reveal delay={i * 100}>
                  <div className="card card-hover p-6">
                    <span className="chip">{a.type}</span>
                    <h3 className="mt-3 text-lg font-semibold text-ink">{a.title}</h3>
                    {a.period && <p className="mt-1 text-sm font-medium text-accent">{a.period}</p>}
                    <p className="mt-2 text-sm leading-relaxed text-muted">{a.description}</p>
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}