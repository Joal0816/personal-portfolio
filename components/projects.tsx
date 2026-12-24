'use client'

import { useMemo, useState, useEffect, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import { motion, useReducedMotion } from 'motion/react'
import {
  ArrowUpRight,
  ExternalLink,
  Search,
  X,
  Cpu,
  PackageCheck,
  NotebookText,
} from 'lucide-react'
import { GithubIcon } from '@/components/brand-icons'
import { Reveal } from '@/components/reveal'
import { ProjectModal } from '@/components/project-modal'
import {
  projects,
  sortProjects,
  projectDateLabel,
  projectCategories,
  projectPrimaryLink,
  projectThumb,
  projectDisplay,
  type Project,
  type ProjectCategory,
} from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'

type Filter = 'All' | ProjectCategory

function ProjectTitleLink({
  project,
  className,
  onOpen,
  children,
}: {
  project: Project
  className: string
  onOpen: () => void
  children: ReactNode
}) {
  const primaryLink = projectPrimaryLink(project)
  if (!primaryLink) {
    return <button type="button" onClick={onOpen} className={className}>{children}</button>
  }
  return (
    <a href={primaryLink.href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}<span className="sr-only"> — {primaryLink.label}</span>
    </a>
  )
}

function hostOf(url?: string): string {
  if (!url || url === '#') return ''
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return ''
  }
}

export function Projects() {
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest')
  const [filter, setFilter] = useState<Filter>('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedTag, setSelectedTag] = useState<string | null>(null)
  const [selected, setSelected] = useState<Project | null>(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [showAll, setShowAll] = useState(false)
  const [hovered, setHovered] = useState<{
    project: Project
    left: number
    top: number
    width: number
  } | null>(null)
  const reduceMotion = useReducedMotion()
  const triggerRef = useRef<HTMLElement | null>(null)

  const fullPlaceholder = 'Search by title, tool, or chip (STM32, FreeRTOS, YOLO…)'
  const [searchPlaceholder, setSearchPlaceholder] = useState(fullPlaceholder)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 640px)')
    const apply = () => setSearchPlaceholder(mq.matches ? 'Search projects…' : fullPlaceholder)
    apply()
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [fullPlaceholder])

  const filters: Filter[] = ['All', ...projectCategories]

  const popularTags = [
    'FreeRTOS',
    'STM32',
    'ESP32',
    'YOLOv8',
    'OpenCV',
    'MediaPipe',
    'I2C',
    'TinyML',
    'Next.js',
  ]

  const selectedWork = useMemo(
    () =>
      projects
        .filter((project) => project.featured)
        .sort((a, b) => (a.selectedRank ?? 99) - (b.selectedRank ?? 99)),
    [],
  )

  const visible = useMemo(() => {
    return sortProjects(projects.filter((p) => {
      const matchesCategory =
        filter === 'All' ||
        p.category === filter ||
        (p.secondaryCategories?.includes(filter) ?? false)
      const matchesTag =
        !selectedTag || p.tags.some((t) => t.toLowerCase().includes(selectedTag.toLowerCase()))

      const q = searchQuery.trim().toLowerCase()
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q)) ||
        (p.telemetrySpec?.target && p.telemetrySpec.target.toLowerCase().includes(q)) ||
        (p.telemetrySpec?.protocol && p.telemetrySpec.protocol.toLowerCase().includes(q))

      return matchesCategory && matchesTag && matchesSearch
    }), sortOrder)
  }, [filter, selectedTag, searchQuery, sortOrder])

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: projects.length }
    for (const p of projects) {
      map[p.category] = (map[p.category] || 0) + 1
      for (const extra of p.secondaryCategories ?? []) {
        map[extra] = (map[extra] || 0) + 1
      }
    }
    return map
  }, [])

  const searching = searchQuery.trim().length > 0 || selectedTag !== null || filter !== 'All'
  const expanded = showAll || searching
  const listed = expanded ? visible : visible.slice(0, 6)

  function openProject(project: Project) {
    setHovered(null)
    if (document.activeElement instanceof HTMLElement) triggerRef.current = document.activeElement
    setSelected(project)
    setModalOpen(true)
  }

  function handleModalOpenChange(open: boolean) {
    setModalOpen(open)
    if (!open) {
      requestAnimationFrame(() => triggerRef.current?.focus())
    }
  }

  function showHoverPreview(project: Project, element: HTMLElement) {
    if (typeof window === 'undefined') return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const rect = element.getBoundingClientRect()
    const width = 420
    const height = 310
    const gap = 16
    const minOutsideWidth = 320
    let left: number
    let previewWidth = width
    if (element.dataset.previewSide === 'right') {
      const outsideRight = rect.right + gap
      const availableRight = window.innerWidth - 12 - outsideRight
      if (availableRight >= minOutsideWidth) {
        left = outsideRight
        previewWidth = Math.min(width, availableRight)
      } else {
        left = Math.max(12, Math.min(window.innerWidth - width - 12, rect.right - width))
      }
    } else {
      left = rect.right + gap
      if (left + width > window.innerWidth - 12) left = rect.left - width - gap
      if (left < 12) {
        left = Math.max(12, Math.min(window.innerWidth - width - 12, rect.left + rect.width / 2 - width / 2))
      }
    }
    const minTop = Math.min(88, Math.max(12, window.innerHeight - height - 12))
    const top = Math.max(
      minTop,
      Math.min(window.innerHeight - height - 12, rect.top + rect.height / 2 - height / 2),
    )
    setHovered({ project, left, top, width: previewWidth })
  }

  return (
    <section id="projects" className="relative border-t-2 border-foreground py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="meta">01 / SELECTED WORK</p>
              <h2 className="mt-1 max-w-2xl font-display text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl">
                Built, shipped, and documented.
              </h2>
              <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                Firmware, tiny AI models, hardware rigs, and the web apps that make
                them useful. Every entry points to evidence — a live build, a
                repository, or a write-up — and states its current status.
              </p>
            </div>
            <p className="meta" role="status" aria-live="polite">
              showing {listed.length} of {projects.length} · pinned first ·{' '}
              {sortOrder === 'newest' ? 'Newest first' : 'Oldest first'}
            </p>
          </div>
        </Reveal>

        {/* Selected work ledger */}
        <Reveal delay={60} tilt={-0.25}>
          <div className="mt-8 overflow-hidden rounded-lg border-2 border-foreground bg-card shadow-[6px_6px_0_0_var(--foreground)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-foreground bg-accent px-4 py-3 text-accent-foreground">
              <div>
                <h3 className="font-display text-xl font-extrabold tracking-tight">Selected work</h3>
                <p className="mt-0.5 text-xs font-semibold text-accent-foreground/80">
                  Start with the live systems and documented builds. Tap any row for the full note.
                </p>
              </div>
              <span className="nb-chip bg-card text-card-foreground">
                {selectedWork.length} picks
              </span>
            </div>

            <div className="hidden grid-cols-[2rem_minmax(0,1.05fr)_minmax(0,1.45fr)_minmax(0,0.9fr)_minmax(0,1.05fr)_2.75rem] gap-3 border-b-2 border-foreground bg-secondary px-3.5 py-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-secondary-foreground md:grid">
              <span>#</span>
              <span>Project</span>
              <span>What it is</span>
              <span>Status</span>
              <span>Deployed</span>
              <span aria-hidden="true" />
            </div>

            <div className="divide-y-2 divide-foreground/75">
              {selectedWork.map((project, index) => {
                const host = hostOf(project.demo)
                return (
                  <article
                    key={project.title}
                    data-preview-side="right"
                    onPointerEnter={(event) => showHoverPreview(project, event.currentTarget)}
                    onPointerLeave={() => setHovered(null)}
                    className="group grid grid-cols-[minmax(0,1fr)_2.75rem] gap-x-3 gap-y-1 px-3.5 py-2.5 transition-colors hover:bg-accent/25 md:grid-cols-[2rem_minmax(0,1.05fr)_minmax(0,1.45fr)_minmax(0,0.9fr)_minmax(0,1.05fr)_2.75rem] md:items-center"
                  >
                    <span className="measure hidden text-xs font-bold text-muted-foreground md:block">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <div className="min-w-0">
                      <h4 className="font-display text-[15px] font-extrabold leading-snug sm:text-base">
                        <button
                          type="button"
                          onClick={() => openProject(project)}
                          className="text-left underline-offset-4 transition-colors hover:text-primary group-hover:underline"
                        >
                          {project.title}
                        </button>
                      </h4>
                      <span
                        className={cn(
                          'nb-chip mt-1 w-fit !text-[10px] md:!hidden',
                          project.status === 'Live' ? 'nb-chip-live' : 'nb-chip-progress',
                        )}
                      >
                        {project.status ?? 'In progress'}
                      </span>
                    </div>

                    <p className="hidden min-w-0 text-sm leading-snug text-foreground/80 md:line-clamp-2 md:block">
                      {project.description}
                    </p>

                    <div className="hidden min-w-0 md:block">
                      <span
                        className={cn(
                          'nb-chip',
                          project.status === 'Live' ? 'nb-chip-live' : 'nb-chip-progress',
                        )}
                      >
                        {project.status ?? 'In progress'}
                      </span>
                    </div>

                    <div className="col-start-1 row-start-2 min-w-0 md:col-start-5 md:row-start-1">
                      {host ? (
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="measure inline-flex max-w-full items-center gap-1.5 text-xs font-bold text-primary underline decoration-2 underline-offset-2 transition-colors hover:text-foreground"
                          >
                            <span className="truncate">{host}</span>
                            <ExternalLink className="size-3 shrink-0" aria-hidden="true" />
                            <span className="sr-only">
                              {' '}— {project.demoLabel || 'Open live'}: {project.title}
                            </span>
                          </a>
                          {project.additionalLinks?.map((link) => (
                            <a
                              key={link.href}
                              href={link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="measure inline-flex max-w-full items-center gap-1.5 text-xs font-bold text-primary underline decoration-2 underline-offset-2 transition-colors hover:text-foreground"
                            >
                              <span className="truncate">{hostOf(link.href) || link.label}</span>
                              <ExternalLink className="size-3 shrink-0" aria-hidden="true" />
                              <span className="sr-only">
                                {' '}— {link.label}: {project.title}
                              </span>
                            </a>
                          ))}
                        </div>
                      ) : (
                        <span className="measure text-xs text-muted-foreground">
                          {project.repo ? 'source only' : 'not public yet'}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => openProject(project)}
                      aria-label={`Open ${project.title}`}
                      title="Open the full note"
                      className="nb-btn nb-btn-sm col-start-2 row-start-1 !h-11 !w-11 shrink-0 !min-h-11 !p-0 md:col-start-6"
                    >
                      <NotebookText className="size-4" aria-hidden="true" />
                    </button>
                  </article>
                )
              })}
            </div>
          </div>
        </Reveal>

        {/* Controls for the full index */}
        <Reveal delay={80}>
          <div className="mt-10">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h3 className="font-display text-2xl font-extrabold tracking-tight">The full index</h3>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  Filter by domain, search the notebooks, or click a card for specs, code, and how it flows.
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-center">
              <div className="relative min-w-0 flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                <input
                  type="search"
                  aria-label="Search projects"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={searchPlaceholder}
                  className="min-h-[46px] w-full rounded-md border-2 border-foreground bg-card py-2.5 pl-10 pr-10 text-sm text-foreground shadow-[2px_2px_0_0_var(--foreground)] outline-none transition-shadow focus:shadow-[4px_4px_0_0_var(--foreground)]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2 top-1/2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded text-muted-foreground hover:text-foreground"
                  >
                    <X className="size-4" />
                  </button>
                )}
              </div>

              <label className="flex shrink-0 items-center gap-2 text-sm font-bold">
                <span>Sort by</span>
                <select
                  aria-describedby="project-sort-help"
                  value={sortOrder}
                  onChange={(event) => setSortOrder(event.target.value as 'newest' | 'oldest')}
                  className="min-h-11 cursor-pointer rounded-md border-2 border-foreground bg-card px-3 text-sm font-semibold text-foreground shadow-[2px_2px_0_0_var(--foreground)]"
                >
                  <option value="newest">Newest first</option>
                  <option value="oldest">Oldest first</option>
                </select>
                <span id="project-sort-help" className="sr-only">
                  Pinned projects stay at the top; this selects the order of dated projects.
                </span>
              </label>
            </div>

            {/* Domain tabs */}
            <div
              className="scroll-strip mt-4 flex border-b-2 border-foreground"
              role="group"
              aria-label="Filter projects by domain"
            >
              {filters.map((f) => {
                const isActive = filter === f
                return (
                  <button
                    key={f}
                    type="button"
                    aria-pressed={isActive}
                    data-active={isActive}
                    onClick={() => setFilter(f)}
                    className={cn(
                      'index-tab flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap border-r-2 border-foreground px-3.5 py-2.5 text-sm transition-colors last:border-r-0',
                      isActive
                        ? 'bg-foreground font-bold text-background'
                        : 'font-semibold text-foreground/75 hover:bg-secondary hover:text-foreground',
                    )}
                  >
                    <span>{f === 'All' ? 'Everything' : f}</span>
                    <span className="measure text-[10px]">{counts[f] || 0}</span>
                    {isActive && <span aria-hidden="true">✓</span>}
                  </button>
                )
              })}
            </div>

            {/* Quick tags */}
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="marginalia text-lg leading-none">by tag:</span>
              {popularTags.map((tag) => {
                const isSelected = selectedTag?.toLowerCase() === tag.toLowerCase()
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setSelectedTag(isSelected ? null : tag)}
                    aria-pressed={isSelected}
                    className={cn('nb-btn nb-btn-sm !min-h-11', isSelected && 'nb-pressed')}
                  >
                    {tag}
                    {isSelected && <span aria-hidden="true">✓</span>}
                  </button>
                )
              })}
              {selectedTag && (
                <button
                  type="button"
                  onClick={() => setSelectedTag(null)}
                  className="pencil-underline ml-1 inline-flex min-h-11 items-center text-xs font-bold text-primary"
                  data-active="true"
                >
                  clear tag
                </button>
              )}
            </div>
          </div>
        </Reveal>

        {/* Full index — compact, dense rows */}
        {visible.length > 0 && (
          <>
          <ul className="mt-5 grid gap-2 md:grid-cols-2" aria-label="All projects">
            {listed.map((project) => {
              const primaryLink = projectPrimaryLink(project)
              return (
                <li
                  key={project.title}
                  data-project-date={project.date || ''}
                  data-project-pinned={project.pinned ? 'true' : 'false'}
                  onPointerEnter={(event) => showHoverPreview(project, event.currentTarget)}
                  onPointerLeave={() => setHovered(null)}
                  className="nb-card group grid grid-cols-[3.75rem_minmax(0,1fr)] items-start gap-2.5 p-2 transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_var(--foreground)]"
                >
                  <button
                    type="button"
                    onClick={() => openProject(project)}
                    aria-label={`Open ${project.title}`}
                    className="thumb-mat mt-0.5 block aspect-[4/3] w-full"
                  >
                    {project.image && project.image !== '/placeholder.svg' ? (
                      <Image
                        src={projectThumb(project.image)}
                        alt=""
                        width={112}
                        height={84}
                        sizes="60px"
                        className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <span className="flex size-full items-center justify-center bg-secondary text-primary">
                        {project.favicon ? (
                          <Image src={project.favicon} alt="" width={32} height={32} className="size-8 object-contain" />
                        ) : (
                          <PackageCheck className="size-5" aria-hidden="true" />
                        )}
                      </span>
                    )}
                  </button>

                  <div className="min-w-0">
                    <div className="flex items-start justify-between gap-1.5">
                      <h3 className="min-w-0 font-display text-[14px] font-extrabold leading-[1.15]">
                        <ProjectTitleLink
                          project={project}
                          onOpen={() => openProject(project)}
                          className="text-left underline-offset-4 transition-colors hover:text-primary hover:underline"
                        >
                          {project.title}
                        </ProjectTitleLink>
                      </h3>
                      <button
                        type="button"
                        onClick={() => openProject(project)}
                        aria-label={`Read note: ${project.title}`}
                        className="nb-btn nb-btn-sm shrink-0 !min-h-9 !w-9 !p-0"
                      >
                        <NotebookText className="size-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-1 flex flex-wrap items-center gap-1.5">
                      <span className="nb-chip !px-1.5 !py-0 !text-[9.5px]">{project.badge || project.category}</span>
                      <span className="measure hidden text-[9.5px] text-muted-foreground sm:inline">{project.category}</span>
                    </div>

                    <p className="mt-1 line-clamp-1 text-[11.5px] leading-snug text-foreground/75">
                      {project.description}
                    </p>

                    <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[10px] text-muted-foreground">
                      <span data-project-date-label>{projectDateLabel(project)}</span>
                      {project.demo && project.demo !== '#' && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-bold text-primary underline-offset-2 hover:underline"
                        >
                          <ExternalLink className="size-2.5" aria-hidden="true" />
                          {project.demoLabel || 'Live'}
                        </a>
                      )}
                      {project.additionalLinks?.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-bold text-primary underline-offset-2 hover:underline"
                        >
                          <ExternalLink className="size-2.5" aria-hidden="true" />
                          {link.label}
                        </a>
                      ))}
                      {project.repo && project.repo !== '#' && project.repo !== 'https://github.com/Joal0816' && (
                        <a
                          href={project.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-bold text-foreground underline-offset-2 hover:underline"
                        >
                          <GithubIcon className="size-2.5" aria-hidden="true" />
                          Source
                        </a>
                      )}
                      {!primaryLink && <span>Note only</span>}
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>

          {visible.length > 6 && !searching && (
            <div className="mt-5 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAll((value) => !value)}
                aria-expanded={showAll}
                className="nb-btn nb-btn-accent"
              >
                {showAll ? 'Show fewer projects' : `Show all ${visible.length} projects`}
                <span aria-hidden="true">{showAll ? '↑' : '↓'}</span>
              </button>
            </div>
          )}
          </>
        )}

        {visible.length === 0 && (
          <div className="mt-8 rounded-md border-2 border-dashed border-foreground bg-card p-10 text-center">
            <Cpu className="mx-auto size-7 text-muted-foreground" aria-hidden="true" />
            <p className="mt-3 text-base font-extrabold">Nothing in this drawer yet.</p>
            <p className="mt-1.5 text-sm text-muted-foreground">
              No project matches that search. Try another word, or clear the filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter('All')
                setSelectedTag(null)
                setSearchQuery('')
              }}
              className="nb-btn nb-btn-accent mt-5"
            >
              Reset everything
            </button>
          </div>
        )}
      </div>

      <ProjectModal project={selected} open={modalOpen} onOpenChange={handleModalOpenChange} />

      {hovered && typeof document !== 'undefined'
        ? createPortal(
            <motion.div
              key={`${hovered.project.title}-${hovered.left}-${hovered.top}`}
              data-testid="project-hover-preview"
              aria-hidden="true"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.94, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              style={{ left: hovered.left, top: hovered.top, width: hovered.width }}
              className="pointer-events-none fixed z-[45] hidden max-w-[calc(100vw-2rem)] md:block"
            >
              <div className="nb-card-lg overflow-hidden bg-card">
                <div className="relative flex aspect-[420/230] w-full items-center justify-center overflow-hidden border-b-2 border-foreground bg-secondary/55">
                  {hovered.project.image !== '/placeholder.svg' ? (
                    <Image
                      src={projectDisplay(hovered.project.image)}
                      alt=""
                      fill
                      sizes="420px"
                      loading="eager"
                      className="object-contain p-2"
                    />
                  ) : hovered.project.favicon ? (
                    <Image
                      src={hovered.project.favicon}
                      alt=""
                      width={96}
                      height={96}
                      className="size-24 object-contain"
                    />
                  ) : (
                    <PackageCheck className="size-12 text-primary" aria-hidden="true" />
                  )}
                  <span className="nb-chip nb-chip-accent absolute left-2 top-2 !text-[10px]">
                    Full preview · click for note
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 px-3 py-2">
                  <p className="truncate font-display text-xs font-extrabold">{hovered.project.title}</p>
                  <span
                    className={cn(
                      'nb-chip shrink-0 !text-[10px]',
                      hovered.project.status === 'Live' ? 'nb-chip-live' : 'nb-chip-progress',
                    )}
                  >
                    {hovered.project.status ?? 'In progress'}
                  </span>
                </div>
              </div>
            </motion.div>,
            document.body,
          )
        : null}
    </section>
  )
}
