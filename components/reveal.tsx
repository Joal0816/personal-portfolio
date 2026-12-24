'use client'

import { motion, useReducedMotion } from 'motion/react'
import { cn } from '@/lib/utils'

type RevealProps = {
  children: React.ReactNode
  /** Delay in ms before the settle starts once in view. */
  delay?: number
  /** Small rotation the element settles out of, like paper landing on a page. */
  tilt?: number
  className?: string
}

/**
 * Paper-settle wrapper driven by Motion: notes land on the desk with a
 * short lift and a slight rotation. Reduced-motion users see content
 * immediately with no transform.
 */
export function Reveal({ children, delay = 0, tilt = 0, className }: RevealProps) {
  const reduce = useReducedMotion()

  if (reduce) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, rotate: tilt }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: '-8% 0px -8% 0px' }}
      transition={{ duration: 0.55, delay: delay / 1000, ease: [0.16, 1, 0.3, 1] }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  )
}
