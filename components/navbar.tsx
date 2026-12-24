'use client'

import { useEffect, useState, useRef } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import { Menu, X, FileDown } from 'lucide-react'
import { navLinks, profile } from '@/lib/portfolio-data'
import { ThemeToggle } from '@/components/theme-toggle'
import { cn } from '@/lib/utils'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [isMounted, setIsMounted] = useState(false)

  const toggleRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const prevOpenRef = useRef(false)

  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 26, mass: 0.4 })

  useEffect(() => {
    setIsMounted(true)
    let ticking = false

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (window.scrollY < 200) setActive('')
          ticking = false
        })
        ticking = true
      }
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!isMounted) return
    const sections = navLinks
      .map((l) => document.getElementById(l.href.replace('#', '')))
      .filter((el): el is HTMLElement => Boolean(el))

    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target?.id) {
          setActive(`#${visible.target.id}`)
        }
      },
      { rootMargin: '-20% 0px -45% 0px', threshold: [0.1, 0.4, 0.7] },
    )

    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [isMounted])

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
      const firstFocusable = panelRef.current?.querySelector<HTMLElement>(
        'a[href], button:not([disabled])',
      )
      firstFocusable?.focus()
    } else {
      document.body.style.overflow = ''
      if (prevOpenRef.current && !open) {
        toggleRef.current?.focus()
      }
    }
    prevOpenRef.current = open
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const media = window.matchMedia('(min-width: 768px)')
    const closeOnDesktop = () => {
      if (media.matches) setOpen(false)
    }
    media.addEventListener('change', closeOnDesktop)
    return () => media.removeEventListener('change', closeOnDesktop)
  }, [])

  function handleMenuKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape') {
      event.preventDefault()
      setOpen(false)
    }
    if (event.key !== 'Tab') return
    const controls = panelRef.current?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled])',
    )
    if (!controls?.length) return
    const first = controls[0]
    const last = controls[controls.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      toggleRef.current?.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      toggleRef.current?.focus()
    }
  }

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 py-3 sm:py-4">
      {/* Reading progress: a gold rule along the top edge */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: isMounted ? progress : 0 }}
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-1 origin-left bg-accent"
      />

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        {/* Brand card */}
        <a
          href="#top"
          className="nb-card pointer-events-auto group flex min-h-11 items-center gap-2.5 px-3 py-1.5 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none"
        >
          <span
            aria-hidden="true"
            className="flex size-8 items-center justify-center rounded-[4px] border-2 border-foreground bg-primary font-display text-sm font-extrabold text-primary-foreground shadow-[2px_2px_0_0_var(--foreground)] transition-transform duration-200 group-hover:-rotate-6"
          >
            JV
          </span>
          <span className="flex flex-col pr-1 leading-none">
            <span className="font-display text-[13px] font-extrabold tracking-tight text-foreground">
              Joseph Vergara
            </span>
            <span className="mt-0.5 text-[10px] font-medium text-muted-foreground">
              Embedded &amp; Edge AI
            </span>
          </span>
        </a>

        {/* Desktop nav rail */}
        <nav
          aria-label="Primary"
          className="nb-card pointer-events-auto hidden items-center gap-1 p-1 md:flex"
        >
          {navLinks.map((link) => {
            const isActive = active === link.href
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={cn(
                  'relative inline-flex min-h-11 items-center rounded-[4px] px-3.5 text-sm font-semibold transition-colors',
                  isActive ? 'text-background' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 -z-0 rounded-[4px] bg-foreground"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            )
          })}
        </nav>

        {/* Right controls */}
        <div className="pointer-events-auto flex items-center gap-2">
          <a
            href={profile.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="nb-btn nb-btn-sm hidden !min-h-11 sm:inline-flex"
          >
            <FileDown className="size-4 text-primary" aria-hidden="true" />
            <span>CV</span>
          </a>

          <ThemeToggle />

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onKeyDown={(event) => {
              if (event.key === 'Escape') setOpen(false)
              if (open && event.key === 'Tab') {
                event.preventDefault()
                const links = panelRef.current?.querySelectorAll<HTMLElement>('a[href], button')
                if (event.shiftKey) links?.[links.length - 1]?.focus()
                else links?.[0]?.focus()
              }
            }}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="nb-card flex size-11 items-center justify-center p-0 text-foreground active:translate-x-0.5 active:translate-y-0.5 active:shadow-none md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile sheet */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            ref={panelRef}
            onKeyDown={handleMenuKeyDown}
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            className="nb-card-lg pointer-events-auto fixed inset-x-4 top-[4.75rem] z-50 p-4 md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-2">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * index, duration: 0.2 }}
                  className={cn(
                    'flex min-h-11 items-center justify-between rounded-[4px] border-2 border-foreground px-4 py-3 text-base font-bold transition-colors',
                    active === link.href
                      ? 'bg-foreground text-background'
                      : 'bg-card text-foreground hover:bg-secondary',
                  )}
                >
                  <span>
                    <span className="measure mr-3 text-xs text-muted-foreground">{link.code}</span>
                    {link.label}
                  </span>
                  <span aria-hidden="true" className="text-primary">
                    →
                  </span>
                </motion.a>
              ))}
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="nb-btn nb-btn-primary mt-2 w-full"
              >
                <FileDown className="size-4" aria-hidden="true" />
                <span>Download Résumé</span>
              </a>
              <a
                href={profile.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="nb-btn w-full"
              >
                <FileDown className="size-4" aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
