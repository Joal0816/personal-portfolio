'use client'

import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { GraduationCap, Briefcase, Trophy } from 'lucide-react'
import { profile, skillGroups, education, experiences, leadership } from '@/lib/portfolio-data'
import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'

type RecordTab = 'school' | 'work' | 'campus'

const recordTabs: Array<{ id: RecordTab; label: string; note: string; icon: typeof GraduationCap }> = [
  { id: 'school', label: 'School', note: 'MSU-IIT · 4th year', icon: GraduationCap },
  { id: 'work', label: 'Project work', note: 'MIOW LMS', icon: Briefcase },
  { id: 'campus', label: 'Around campus', note: 'CCS council · Esports', icon: Trophy },
]

export function About() {
  const [tab, setTab] = useState<RecordTab>('school')
  const reduce = useReducedMotion()

  function onTabKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    event.preventDefault()
    const index = recordTabs.findIndex((item) => item.id === tab)
    const nextIndex = event.key === 'ArrowRight'
      ? (index + 1) % recordTabs.length
      : (index - 1 + recordTabs.length) % recordTabs.length
    const next = recordTabs[nextIndex]
    setTab(next.id)
    document.getElementById(`about-tab-${next.id}`)?.focus()
  }

  const activePanel = {
    school: (
      <ul className="grid gap-4 sm:grid-cols-2">
        {education.map((edu) => (
          <li key={edu.degree} className="rounded-md border-2 border-foreground/80 bg-card p-3.5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
              <h4 className="font-display text-[15px] font-extrabold leading-snug">{edu.degree}</h4>
              <span className="measure text-[11px] text-muted-foreground">{edu.period}</span>
            </div>
            {edu.major && <p className="mt-0.5 text-sm font-bold text-primary">{edu.major}</p>}
            <p className="mt-0.5 text-sm text-muted-foreground">{edu.school}</p>
            {edu.gpa && (
              <p className="measure mt-2 inline-block rounded-[3px] border-[1.5px] border-foreground bg-secondary px-2 py-0.5 text-[11px] font-semibold text-secondary-foreground">
                {edu.gpa}
              </p>
            )}
            {edu.description && (
              <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{edu.description}</p>
            )}
            {edu.highlights?.map((h) => (
              <p key={h} className="mt-1.5 flex gap-2 text-[13px] leading-relaxed text-foreground/85">
                <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                {h}
              </p>
            ))}
          </li>
        ))}
      </ul>
    ),
    work: (
      <ul className="grid gap-4">
        {experiences.map((exp) => (
          <li key={exp.role} className="rounded-md border-2 border-foreground/80 bg-card p-3.5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
              <h4 className="font-display text-[15px] font-extrabold leading-snug">{exp.role}</h4>
              <span className="measure text-[11px] text-muted-foreground">{exp.period}</span>
            </div>
            <p className="mt-0.5 flex flex-wrap items-center gap-1.5 text-sm font-bold text-primary">
              {exp.organization}
              {exp.status && <span className="nb-chip nb-chip-muted !text-[10px]">{exp.status}</span>}
            </p>
            <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{exp.description}</p>
            {exp.tags && (
              <ul className="mt-2.5 flex flex-wrap gap-1.5">
                {exp.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-[3px] border-[1.5px] border-foreground bg-secondary px-1.5 py-0.5 text-[10px] font-semibold text-secondary-foreground"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    ),
    campus: (
      <ul className="grid gap-4 sm:grid-cols-2">
        {leadership.map((item) => (
          <li key={item.role} className="rounded-md border-2 border-foreground/80 bg-card p-3.5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
              <h4 className="font-display text-[15px] font-extrabold leading-snug">{item.role}</h4>
              <span className="measure text-[11px] text-muted-foreground">{item.period}</span>
            </div>
            <p className="mt-0.5 text-sm font-bold text-primary">{item.organization}</p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">{item.description}</p>
          </li>
        ))}
      </ul>
    ),
  }[tab]

  return (
    <section id="about" className="relative border-t-2 border-foreground py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="meta">02 / ABOUT</p>
          <h2 className="mt-1 max-w-3xl font-display text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl">
            I like making small, stubborn computers do useful things.
          </h2>
        </Reveal>

        <Reveal delay={60} tilt={-0.2}>
          <div className="mt-5 grid max-w-5xl gap-4 text-base leading-relaxed text-foreground/85 sm:grid-cols-2 sm:text-[17px]">
            <p>{profile.bio}</p>
            <p>
              My project work ranges from learning and chat applications to computer
              vision, embedded firmware, and sensor dashboards. Some projects are
              live; others are academic pilots, sample dashboards, or simulations
              awaiting hardware validation. Each project is labeled with its current
              status.
            </p>
          </div>
        </Reveal>

        {/* The record — tabbed so the page stays short */}
        <Reveal delay={90} tilt={0.2}>
          <div className="nb-card-lg mt-8 overflow-hidden">
            <div
              role="tablist"
              aria-label="About the record"
              onKeyDown={onTabKeyDown}
              className="flex flex-col border-b-2 border-foreground bg-secondary sm:flex-row"
            >
              {recordTabs.map((item) => {
                const Icon = item.icon
                const selected = tab === item.id
                return (
                  <button
                    key={item.id}
                    id={`about-tab-${item.id}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls={`about-panel-${item.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setTab(item.id)}
                    className={cn(
                      'relative flex min-h-12 flex-1 items-center gap-2.5 px-4 py-3 text-left transition-colors sm:border-r-2 sm:border-foreground sm:last:border-r-0',
                      selected
                        ? 'bg-card text-foreground'
                        : 'text-muted-foreground hover:bg-card/50 hover:text-foreground',
                    )}
                  >
                    {selected && (
                      <motion.span
                        layoutId={reduce ? undefined : 'about-tab-marker'}
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-1 bg-primary"
                      />
                    )}
                    <span className={cn('flex size-8 shrink-0 items-center justify-center rounded-[4px] border-2 border-foreground', selected ? 'bg-primary text-primary-foreground' : 'bg-card')}>
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-extrabold leading-tight">{item.label}</span>
                      <span className="measure block text-[10px] text-muted-foreground">{item.note}</span>
                    </span>
                  </button>
                )
              })}
            </div>

            <div
              id={`about-panel-${tab}`}
              role="tabpanel"
              aria-labelledby={`about-tab-${tab}`}
              className="relative min-h-[13rem] p-3.5 sm:p-4"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={tab}
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 1 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                >
                  {activePanel}
                </motion.div>
              </AnimatePresence>
            </div>

            <p className="marginalia border-t-2 border-foreground bg-card px-4 py-2 text-right text-lg leading-none">
              building things, mostly on a desk.
            </p>
          </div>
        </Reveal>

        {/* Skills — a parts shelf */}
        <Reveal delay={120} tilt={-0.2}>
          <div className="mt-8 rounded-lg border-2 border-foreground bg-card p-4 shadow-[4px_4px_0_0_var(--foreground)] sm:p-5">
            <div className="flex flex-wrap items-end justify-between gap-2 border-b-2 border-foreground pb-3">
              <h3 className="font-display text-xl font-extrabold tracking-tight">What I work with</h3>
              <p className="marginalia text-xl leading-none">the toolkit, sorted by shelf</p>
            </div>

            <div className="mt-4 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
              {skillGroups.map((group) => (
                <div key={group.category}>
                  <div className="flex items-baseline justify-between gap-3">
                    <h4 className="font-display text-sm font-extrabold">{group.category}</h4>
                    <span className="measure shrink-0 text-[10px] text-muted-foreground">{group.tag}</span>
                  </div>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-[4px] border-[1.5px] border-foreground bg-secondary/70 px-2 py-0.5 text-xs font-semibold leading-snug text-secondary-foreground"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
