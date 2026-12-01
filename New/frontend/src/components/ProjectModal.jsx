import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { ProjectImage } from './ProjectCard'
import LinkButton from './LinkButton'
import { Github, ArrowUpRight, Close } from './Icons'

export default function ProjectModal({ project, onClose }) {
  const panelRef = useRef(null)
  const closeRef = useRef(null)

  useEffect(() => {
    const opener = document.activeElement
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (e) => {
      if (e.key === 'Escape') return onClose()
      if (e.key !== 'Tab') return
      // focus modal-এর ভেতরেই আটকে রাখে
      const items = panelRef.current?.querySelectorAll('a[href], button:not([disabled])')
      if (!items?.length) return
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)

    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      opener?.focus?.()
    }
  }, [onClose])

  const { title, details, description, technologies, highlights = [], liveUrl, githubUrl } = project

  return (
    <motion.div
      className="modal-backdrop fixed inset-0 z-[70] grid place-items-center bg-black/55 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="modal-panel card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto"
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        <button ref={closeRef} type="button" onClick={onClose} className="icon-btn absolute right-3 top-3 z-10" aria-label="Close details">
          <Close />
        </button>

        <div className="aspect-video overflow-hidden rounded-t-[1.1rem] border-b border-line">
          <ProjectImage project={project} eager className="h-full w-full" />
        </div>

        <div className="p-6 sm:p-8">
          <h3 id="project-modal-title" className="text-2xl font-semibold tracking-tight text-ink">{title}</h3>
          <p className="mt-3 leading-relaxed text-muted">{details || description}</p>

          {highlights.length > 0 && (
            <ul className="mt-5 list-disc space-y-1.5 pl-5 text-sm text-ink">
              {highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          )}

          {technologies.length > 0 && (
            <>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-muted">Technologies</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {technologies.map((t) => (
                  <li key={t} className="chip">{t}</li>
                ))}
              </ul>
            </>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            <LinkButton href={liveUrl} variant="primary" icon={ArrowUpRight}>Live Demo</LinkButton>
            <LinkButton href={githubUrl} icon={Github}>GitHub</LinkButton>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}