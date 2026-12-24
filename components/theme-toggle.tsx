'use client'

import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { Lamp, Sun } from 'lucide-react'

export function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    let stored: 'light' | 'dark' | null = null
    try {
      const saved = localStorage.getItem('theme')
      if (saved === 'light' || saved === 'dark') stored = saved
    } catch {
      /* Storage may be unavailable. */
    }
    const system: 'light' | 'dark' =
      window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light'
    const resolved = stored ?? system
    setTheme(resolved)
    document.documentElement.classList.remove('light', 'dark')
    document.documentElement.classList.add(resolved)
  }, [])

  function toggle() {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    const root = document.documentElement
    root.classList.remove('light', 'dark')
    root.classList.add(next)
    try {
      localStorage.setItem('theme', next)
    } catch {
      /* Keep the toggle usable without storage. */
    }
  }

  if (!mounted) {
    return (
      <div className="nb-card size-11" aria-hidden="true" />
    )
  }

  const label =
    theme === 'dark'
      ? 'Switch to daylight page (light mode)'
      : 'Switch to lamp light (dark mode)'

  return (
    <motion.button
      type="button"
      onClick={toggle}
      whileTap={{ scale: 0.9, rotate: -8 }}
      whileHover={{ y: -2 }}
      aria-label={label}
      title={theme === 'dark' ? 'Daylight page' : 'Under the lamp'}
      className="nb-card relative flex size-11 items-center justify-center overflow-hidden p-0 text-foreground"
    >
      <motion.span
        key={theme}
        initial={{ rotate: -120, opacity: 0, scale: 0.6 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 420, damping: 22 }}
        className="inline-flex"
      >
        {theme === 'dark' ? (
          <Sun className="size-[18px] text-accent" aria-hidden="true" />
        ) : (
          <Lamp className="size-[18px] text-primary" aria-hidden="true" />
        )}
      </motion.span>
    </motion.button>
  )
}
