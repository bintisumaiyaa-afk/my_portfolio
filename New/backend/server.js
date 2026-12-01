import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import rateLimit from 'express-rate-limit'
import nodemailer from 'nodemailer'

const app = express()
const PORT = process.env.PORT || 5000

// Render/Railway/Vercel-এর মতো proxy-র পেছনে সঠিক IP পেতে
app.set('trust proxy', 1)

const allowedOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean)

app.use(cors({ origin: allowedOrigins, methods: ['GET', 'POST'] }))
app.use(express.json({ limit: '10kb' }))

// এক IP থেকে ১৫ মিনিটে সর্বোচ্চ ৫টি message
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many messages. Please try again later.' },
})

const mailConfigured = Boolean(
  process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS && process.env.MAIL_TO,
)

const transporter = mailConfigured
  ? nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 465),
      secure: Number(process.env.SMTP_PORT || 465) === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    })
  : null

const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
const clean = (v) => String(v ?? '').trim()
// email header injection এড়াতে newline বাদ
const singleLine = (v) => v.replace(/[\r\n]+/g, ' ')

app.get('/api/health', (_req, res) => res.json({ ok: true, mailConfigured }))

app.post('/api/contact', contactLimiter, async (req, res) => {
  // honeypot: bot হলে চুপচাপ সফল দেখাই, কিছু পাঠাই না
  if (clean(req.body.website)) return res.json({ ok: true })

  const name = singleLine(clean(req.body.name))
  const email = clean(req.body.email)
  const message = clean(req.body.message)

  if (name.length < 2) return res.status(400).json({ error: 'Please enter your name.' })
  if (!isEmail(email)) return res.status(400).json({ error: 'Please enter a valid email address.' })
  if (message.length < 10) return res.status(400).json({ error: 'Message should be at least 10 characters.' })
  if (name.length > 100 || message.length > 3000) {
    return res.status(400).json({ error: 'Your message is too long.' })
  }

  if (!transporter) {
    console.error('Mail is not configured. Set SMTP_* and MAIL_TO in .env')
    return res.status(503).json({ error: 'The contact service is not available right now. Please email me directly.' })
  }

  try {
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
      to: process.env.MAIL_TO,
      replyTo: email,
      subject: `New portfolio message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    })
    res.json({ ok: true })
  } catch (err) {
    console.error('Mail error:', err.message)
    res.status(500).json({ error: 'Could not send the message. Please email me directly.' })
  }
})

app.use((_req, res) => res.status(404).json({ error: 'Not found' }))

// malformed JSON ইত্যাদি
// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid request.' })
  console.error(err)
  res.status(500).json({ error: 'Server error.' })
})

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`)
  if (!mailConfigured) console.warn('Warning: SMTP is not configured; /api/contact will return 503.')
})