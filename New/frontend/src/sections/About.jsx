import SectionTitle from '../components/SectionTitle'
import Reveal from '../components/Reveal'

const facts = [
  { label: 'University', value: 'Daffodil International University' },
  { label: 'Program', value: 'B.Sc. in Software Engineering' },
  { label: 'Current status', value: '3rd Year' },
  { label: 'Focus', value: 'ML Engineering & AI Automation' },
  { label: 'Looking for', value: 'Internship opportunities' },
]

export default function About() {
  return (
    <section id="about" className="py-24">
      <div className="container-x">
        <SectionTitle eyebrow="About" title="A student who builds things" />

        <div className="grid gap-12 lg:grid-cols-5">
          <div className="space-y-5 leading-relaxed text-muted lg:col-span-3">
          <Reveal>
            <p>
              I'm a Software Engineering student at Daffodil International University. The program gave me a
              solid base in programming and software design, and I enjoy turning that into things people can use.
            </p>
          </Reveal>
          <Reveal delay={80}>
            <p>
              I'm most drawn to frontend development, building responsive, accessible interfaces with React and
              Tailwind CSS, and I'm growing into full-stack work with Node.js, Express, MongoDB and MySQL.
            </p>
          </Reveal>
          <Reveal delay={160}>
            <p>
              Learning by building is how I work best. My projects, from SkillBridge to a ferry car loading
              monitoring system, are where I practise turning ideas into working software.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <p>
              My goal is to join a team as a frontend developer intern, learn from experienced engineers and
              contribute to products that real users rely on.
            </p>
          </Reveal>
          </div>

          <Reveal className="lg:col-span-2" delay={120}>
            <dl className="card divide-y divide-line">
            {facts.map((f) => (
              <div key={f.label} className="px-6 py-4">
                <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-muted">{f.label}</dt>
                <dd className="mt-1 font-medium text-ink">{f.value}</dd>
              </div>
            ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}