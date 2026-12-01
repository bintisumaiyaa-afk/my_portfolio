import { useState } from 'react'
import { motion } from 'motion/react'
import LinkButton from '../components/LinkButton'
import { Download } from '../components/Icons'
import { site, socials } from '../data/site'
import { ease } from '../lib/motion'

export default function Hero() {
  const [imgFailed, setImgFailed] = useState(false)
  const showImage = site.profileImage && !imgFailed

  return (
    <section id="top" className="relative">
      <div className="hero-glow pointer-events-none absolute inset-x-0 top-0 h-[560px]" aria-hidden="true" />

      <div className="container-x relative grid items-center gap-14 pb-24 pt-16 lg:grid-cols-[1.15fr_0.85fr] lg:pb-32 lg:pt-24">
        <div>
          <motion.p
            className="card inline-flex items-center gap-2.5 px-4 py-2 text-sm font-medium text-ink"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease }}
            style={{ boxShadow: 'none' }}
          >
            <span className="live-dot h-2 w-2 rounded-full bg-green-500" aria-hidden="true" />
            Available for internships & opportunities
          </motion.p>

          <motion.h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-6xl lg:text-7xl" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1, ease }}>
            {site.name}
          </motion.h1>

          <motion.p className="mt-4 text-lg font-medium text-accent sm:text-xl" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2, ease }}>
            {site.title}
          </motion.p>

          <motion.p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3, ease }}>
            I'm a 3rd-year Software Engineering student focused on deep learning and AI automation. I'm looking
            for an opportunity to grow as an ML engineer, apply my skills to real-world problems, and build useful AI-powered solutions.
          </motion.p>

          <motion.div className="mt-8 flex flex-wrap items-center gap-3" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.4, ease }}>
            <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }}><LinkButton href="#projects" variant="primary">View Projects</LinkButton></motion.div>
            <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }}><LinkButton href={site.cv} download icon={Download}>Download CV</LinkButton></motion.div>
            <div className="ml-1 flex items-center gap-2">
              {socials
                .filter((s) => s.label !== 'Email')
                .map(({ label, href, icon: Icon }) => (
                  <a key={label} href={href} className="icon-btn" aria-label={label} target="_blank" rel="noopener noreferrer">
                    <Icon />
                  </a>
                ))}
            </div>
          </motion.div>
        </div>

        {/* profile frame */}
        <motion.div className="hero-profile relative mx-auto w-60 sm:w-72 lg:w-80" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1, y: [0, -7, 0] }} transition={{ duration: 0.8, delay: 0.25, ease, y: { duration: 5, repeat: Infinity, ease: 'easeInOut' } }}>
          <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] border border-line" aria-hidden="true" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line bg-subtle shadow-[var(--shadow-hover)]">
            {showImage ? (
              <img
                src={site.profileImage}
                alt={`Portrait of ${site.name}`}
                width="640"
                height="800"
                fetchPriority="high"
                decoding="async"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="grid h-full place-items-center" role="img" aria-label={`${site.name} initials`}>
                <span className="text-7xl font-bold tracking-tight text-muted/50">SB</span>
              </div>
            )}
          </div>
          <div className="card absolute -bottom-4 -left-4 px-4 py-2.5 text-xs font-semibold text-ink">
            Sumaiya Binti (ML Engineer)
          </div>
        </motion.div>
      </div>
    </section>
  )
}