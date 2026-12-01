import useTheme from '../hooks/useTheme'
import { Sun, Moon } from './Icons'
import { AnimatePresence, motion } from 'motion/react'

export default function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const dark = theme === 'dark'

  return (
    <motion.button
      type="button"
      onClick={toggle}
      className="icon-btn"
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={dark}
      whileTap={{ rotate: 20, scale: 0.9 }}
      whileHover={{ y: -2 }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={dark ? 'sun' : 'moon'} initial={{ opacity: 0, rotate: -90, scale: 0.6 }} animate={{ opacity: 1, rotate: 0, scale: 1 }} exit={{ opacity: 0, rotate: 90, scale: 0.6 }} transition={{ duration: 0.2 }}>
          {dark ? <Sun /> : <Moon />}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  )
}