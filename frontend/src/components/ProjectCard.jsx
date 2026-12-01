import { useState } from 'react'
import { motion } from 'motion/react'
import LinkButton from './LinkButton'
import { Github, ArrowUpRight } from './Icons'

// screenshot না থাকলে (image: null বা load ব্যর্থ) সুন্দর placeholder দেখায়
export function ProjectImage({ project, eager = false, className = '' }) {
  const [failed, setFailed] = useState(false)
  const initials = project.title
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  if (!project.image || failed) {
    return (
      <div className={`grid place-items-center bg-subtle ${className}`} role="img" aria-label={`${project.title} preview`}>
        <span className="text-5xl font-bold tracking-tight text-muted/50">{initials}</span>
      </div>
    )
  }

  return (
    <img
      src={project.image}
      alt={`${project.title} screenshot`}
      width="800"
      height="450"
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className={`zoom-img object-cover ${className}`}
    />
  )
}

export default function ProjectCard({ project, onOpen }) {
  const { title, description, technologies, liveUrl, githubUrl } = project

  return (
    <motion.article className="group card card-hover flex h-full flex-col overflow-hidden" whileHover={{ y: -6 }} transition={{ duration: 0.3 }}>
      <div className="aspect-video overflow-hidden border-b border-line">
        <ProjectImage project={project} className="h-full w-full" />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold text-ink">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>

        {technologies.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {technologies.map((t) => (
              <li key={t} className="chip">{t}</li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
          <LinkButton href={liveUrl} variant="primary" small icon={ArrowUpRight}>Live Demo</LinkButton>
          <LinkButton href={githubUrl} small icon={Github}>GitHub</LinkButton>
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="ml-auto text-sm font-semibold text-accent underline-offset-4 hover:underline"
            aria-label={`View details of ${title}`}
          >
            Details
          </button>
        </div>
      </div>
    </motion.article>
  )
}