import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import SectionTitle from '../components/SectionTitle'
import Reveal from '../components/Reveal'
import { Check } from '../components/Icons'
import { site, socials } from '../data/site'

// production-এ VITE_API_URL না থাকলে form কাজ করবে না, তখন সুন্দর বার্তা দেখায়
const API_URL = import.meta.env.VITE_API_URL ?? (import.meta.env.DEV ? 'http://localhost:5000' : '')

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!emailOk(v.email.trim())) e.email = 'Please enter a valid email address.'
  if (v.message.trim().length < 10) e.message = 'Message should be at least 10 characters.'
  return e
}

const fieldCls = (err) =>
  `mt-1.5 w-full rounded-xl border bg-surface px-4 py-3 text-ink placeholder:text-muted/60 transition focus:border-accent focus:shadow-[0_0_0_4px_var(--accent-soft)] ${
    err ? 'border-red-500' : 'border-line hover:border-muted'
  }`

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '', website: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: 'idle', text: '' })
  const formRef = useRef(null)

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length) {
      formRef.current?.querySelector(`[name="${Object.keys(found)[0]}"]`)?.focus()
      return
    }

    if (!API_URL) {
      setStatus({ type: 'error', text: 'The contact service is not configured yet. Please email me directly.' })
      return
    }

    setStatus({ type: 'loading', text: 'Sending…' })
    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'Something went wrong. Please try again.')
      setForm({ name: '', email: '', message: '', website: '' })
      setStatus({ type: 'success', text: "Thanks! Your message has been sent. I'll get back to you soon." })
    } catch (err) {
      const offline = err instanceof TypeError
      setStatus({
        type: 'error',
        text: offline ? 'Could not reach the server. Please check your connection or email me directly.' : err.message,
      })
    }
  }

  return (
    <section id="contact" className="bg-subtle py-24">
      <div className="container-x">
        <SectionTitle
          eyebrow="Contact"
          title="Let's talk"
          subtitle="I'm open to internship and entry-level opportunities. Send a message and I'll reply soon."
        />

        <div className="grid gap-8 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="card h-full p-6 sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight text-ink">Get in touch</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Prefer a direct message? Reach me on any of these.
              </p>
              {socials.length > 0 ? (
                <ul className="mt-6 space-y-3">
                  {socials.map(({ label, href, icon: Icon }) => (
                    <li key={label}>
                      <a
                        href={href}
                        className="group flex items-center gap-3 rounded-xl border border-line px-4 py-3 text-sm font-medium text-ink transition hover:border-accent hover:text-accent"
                        {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      >
                        <Icon width={18} height={18} />
                        <span className="min-w-0 break-all">{label === 'Email' ? site.email : label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-6 text-sm text-muted">Use the form to send me a message.</p>
              )}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-3" delay={100}>
            <form ref={formRef} onSubmit={onSubmit} noValidate className="card space-y-5 p-6 sm:p-8">
              {/* honeypot: মানুষ দেখবে না, bot পূরণ করবে */}
              <div className="hidden" aria-hidden="true">
                <label>
                  Website
                  <input name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={onChange} />
                </label>
              </div>

              <div>
                <label htmlFor="c-name" className="text-sm font-semibold text-ink">Name</label>
                <input
                  id="c-name" name="name" autoComplete="name" maxLength={100}
                  value={form.name} onChange={onChange}
                  className={fieldCls(errors.name)}
                  aria-invalid={!!errors.name} aria-describedby={errors.name ? 'c-name-err' : undefined}
                />
                {errors.name && <p id="c-name-err" className="mt-1.5 text-sm text-red-600">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="c-email" className="text-sm font-semibold text-ink">Email</label>
                <input
                  id="c-email" type="email" name="email" autoComplete="email"
                  value={form.email} onChange={onChange}
                  className={fieldCls(errors.email)}
                  aria-invalid={!!errors.email} aria-describedby={errors.email ? 'c-email-err' : undefined}
                />
                {errors.email && <p id="c-email-err" className="mt-1.5 text-sm text-red-600">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="c-message" className="text-sm font-semibold text-ink">Message</label>
                <textarea
                  id="c-message" name="message" rows={5} maxLength={3000}
                  value={form.message} onChange={onChange}
                  className={fieldCls(errors.message)}
                  aria-invalid={!!errors.message} aria-describedby={errors.message ? 'c-message-err' : undefined}
                />
                {errors.message && <p id="c-message-err" className="mt-1.5 text-sm text-red-600">{errors.message}</p>}
              </div>

              <motion.button type="submit" disabled={status.type === 'loading'} className="btn btn-primary" whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                {status.type === 'loading' ? 'Sending…' : 'Send message'}
              </motion.button>

              <AnimatePresence mode="wait">
              <motion.p
                key={`${status.type}-${status.text}`}
                role="status"
                aria-live="polite"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className={`flex items-start gap-2 text-sm ${
                  status.type === 'error' ? 'text-red-600' : status.type === 'success' ? 'text-green-600' : 'text-muted'
                }`}
              >
                {status.type === 'success' && <motion.span initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }}><Check width={18} height={18} className="mt-0.5 shrink-0" /></motion.span>}
                {status.text}
              </motion.p>
              </AnimatePresence>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}