import SectionTitle from '../components/SectionTitle'
import Reveal from '../components/Reveal'
import { Cap } from '../components/Icons'

const stats = [
  { label: 'Current status', value: '3rd Year' },
  { label: 'CGPA', value: '3.50 / 4.00' },
]

export default function Education() {
  return (
    <section id="education" className="py-24">
      <div className="container-x">
        <SectionTitle eyebrow="Education" title="Academic background" />

        <Reveal>
          <div className="card card-hover max-w-3xl p-6 sm:p-8">
          <div className="flex items-start gap-5">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-accent-soft text-accent">
              <Cap width={26} height={26} />
            </span>
            <div>
              <h3 className="text-xl font-semibold text-ink">Daffodil International University</h3>
              <p className="mt-1 text-muted">B.Sc. in Software Engineering</p>
            </div>
          </div>

          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            {stats.map((s) => (
              <div key={s.label} className="rounded-xl border border-line bg-subtle px-5 py-4">
                <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-muted">{s.label}</dt>
                <dd className="mt-1 text-2xl font-semibold tracking-tight text-ink">{s.value}</dd>
              </div>
            ))}
          </dl>
          </div>
        </Reveal>
      </div>
    </section>
  )
}