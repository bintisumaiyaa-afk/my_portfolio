import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ease } from '../lib/motion'

export default function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0.12 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <motion.div
      ref={ref}
      className={`reveal ${shown ? 'in' : ''} ${className}`}
      initial={{ opacity: 0, y: reducedMotion ? 0 : 24 }}
      animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y: reducedMotion ? 0 : 24 }}
      transition={{ duration: reducedMotion ? 0 : 0.7, delay: reducedMotion ? 0 : delay / 1000, ease }}
    >
      {children}
    </motion.div>
  )
}