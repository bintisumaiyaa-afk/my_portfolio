import Reveal from './Reveal'

export default function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      {eyebrow && <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-accent">{eyebrow}</p>}
      <h2 className="text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-4 leading-relaxed text-muted">{subtitle}</p>}
    </Reveal>
  )
}