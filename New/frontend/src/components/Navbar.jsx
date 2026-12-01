import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import ThemeToggle from './ThemeToggle'
import { Menu, Close } from './Icons'
import { site } from '../data/site'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)

  // active section highlight
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    links.forEach((l) => {
      const el = document.getElementById(l.href.slice(1))
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Escape দিয়ে mobile menu বন্ধ
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <motion.header
      className={`site-header sticky top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'border-b border-line backdrop-blur-md' : 'border-b border-transparent'
      }`}
      animate={{ boxShadow: scrolled ? '0 8px 24px rgba(28, 25, 23, 0.06)' : '0 0 0 rgba(0, 0, 0, 0)' }}
      transition={{ duration: 0.3 }}
    >
      <nav className="container-x flex h-16 items-center justify-between" aria-label="Main navigation">
        <a href="#top" className="text-lg font-bold tracking-tight text-ink transition hover:text-accent">
          {site.name}
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <motion.a href={l.href} className="nav-link" whileHover={{ y: -1 }} aria-current={active === l.href ? 'true' : undefined}>
                {l.label}
                {active === l.href && <motion.span className="nav-active-underline" layoutId="nav-underline" />}
              </motion.a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            className="icon-btn lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </nav>

      <AnimatePresence initial={false}>
      {open && (
        <motion.ul id="mobile-menu" className="container-x grid gap-1 overflow-hidden pb-4 lg:hidden" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28 }}>
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="nav-link block py-3 text-base"
                aria-current={active === l.href ? 'true' : undefined}
              >
                {l.label}
              </a>
            </li>
          ))}
        </motion.ul>
      )}
      </AnimatePresence>
    </motion.header>
  )
}