'use client'

import Image from 'next/image'
import { Dialog } from '@base-ui/react/dialog'
import { motion, useReducedMotion } from 'motion/react'
import { Check, X, ExternalLink, GitBranch, Wrench, NotebookText, PackageCheck, Trophy } from 'lucide-react'
import { GithubIcon } from '@/components/brand-icons'
import { HyphenSafe } from '@/components/text-fixes'
import { projectDateLabel, projectDisplay, type Project } from '@/lib/portfolio-data'

type ProjectModalProps = {
  project: Project | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ProjectModal({ project, open, onOpenChange }: ProjectModalProps) {
  const reduce = useReducedMotion()
  const rise = reduce ? {} : { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 } }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-foreground/75 backdrop-blur-[2px] transition-opacity duration-200 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />
        <Dialog.Popup className="fixed left-1/2 top-1/2 z-50 flex max-h-[92dvh] w-[calc(100vw-1.25rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-lg border-2 border-foreground bg-card shadow-[8px_8px_0_0_var(--foreground)] transition-all duration-300 ease-[cubic-bezier(0.22,1.25,0.36,1)] data-[starting-style]:scale-90 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 sm:w-[calc(100vw-2rem)]">
          {project && (
            <>
              {/* Evidence print */}
              <div className="relative h-40 w-full shrink-0 overflow-hidden border-b-2 border-foreground bg-secondary sm:h-56">
                {project.image && project.image !== '/placeholder.svg' ? (
                  <Image
                    src={projectDisplay(project.image)}
                    alt={`${project.title} — project screenshot`}
                    fill
                    sizes="(max-width: 768px) 100vw, 42rem"
                    className="object-cover object-top"
                  />
                ) : (
                  <div aria-hidden="true" className="flex size-full items-center justify-center bg-secondary text-primary">
                    {project.favicon ? (
                      <Image src={project.favicon} alt="" width={96} height={96} className="size-16 object-contain" />
                    ) : (
                      <PackageCheck className="size-14" />
                    )}
                  </div>
                )}

                <span aria-hidden className="tape absolute left-5 top-4 z-10 h-5 w-20 -rotate-3 rounded-[2px]" />

                <Dialog.Close
                  className="nb-card absolute right-3 top-3 z-10 inline-flex size-10 items-center justify-center p-0 text-foreground transition-transform active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
                  aria-label="Close"
                >
                  <X className="size-5" />
                </Dialog.Close>
              </div>

              {/* Title strip */}
              <div className="border-b-2 border-foreground bg-accent px-5 py-4 text-accent-foreground sm:px-7">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="nb-chip bg-card !text-[10px] text-card-foreground">{project.category}</span>
                  {project.badge && (
                    <span className="nb-chip !border-accent-foreground !bg-accent-foreground !text-[10px] !text-accent">
                      {project.badge}
                    </span>
                  )}
                </div>
                <div className="mt-2 flex items-start gap-2.5">
                  {project.favicon && (
                    <span className="relative mt-0.5 inline-flex size-7 shrink-0 items-center justify-center overflow-hidden rounded-[5px] border-2 border-accent-foreground bg-card p-0.5">
                      <Image
                        src={project.favicon}
                        alt=""
                        width={24}
                        height={24}
                        className="size-full object-contain"
                      />
                    </span>
                  )}
                  <Dialog.Title className="font-display text-xl font-extrabold leading-tight tracking-tight sm:text-2xl">
                    {project.title}
                  </Dialog.Title>
                </div>
                <p className="measure mt-1.5 text-xs font-medium text-accent-foreground/85">
                  {projectDateLabel(project)}
                </p>
              </div>

              {/* The note */}
              <motion.div
                key={project.title}
                {...rise}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="flex-1 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6"
              >
                {project.outcome && (
                  <section className="mb-5 rounded-md border-2 border-foreground bg-card p-3.5 shadow-[3px_3px_0_0_var(--foreground)]">
                    <h4 className="flex items-center gap-2 font-display text-sm font-extrabold">
                      <Trophy className="size-4 text-primary" aria-hidden="true" />
                      Result
                    </h4>
                    <p className="mt-1.5 text-[15px] font-medium leading-relaxed">{project.outcome}</p>
                  </section>
                )}

                {project.role && (
                  <p className="text-sm text-muted-foreground">
                    <span className="font-bold text-foreground">My part: </span>
                    {project.role}
                  </p>
                )}

                {project.telemetrySpec && (
                  <dl className="measure mt-4 grid grid-cols-2 gap-x-5 gap-y-3 border-y-2 border-foreground py-4 text-xs sm:grid-cols-3">
                    <div>
                      <dt className="text-muted-foreground">board</dt>
                      <dd className="mt-0.5 font-semibold text-foreground">
                        <HyphenSafe text={project.telemetrySpec.target} />
                      </dd>
                    </div>
                    <div>
                      <dt className="text-muted-foreground">link</dt>
                      <dd className="mt-0.5 font-semibold text-foreground">
                        <HyphenSafe text={project.telemetrySpec.protocol} />
                      </dd>
                    </div>
                    {project.telemetrySpec.latency && (
                      <div>
                        <dt className="text-muted-foreground">timing</dt>
                        <dd className="mt-0.5 font-semibold text-primary">
                          <HyphenSafe text={project.telemetrySpec.latency} />
                        </dd>
                      </div>
                    )}
                    {project.telemetrySpec.clockSpeed && (
                      <div>
                        <dt className="text-muted-foreground">clock</dt>
                        <dd className="mt-0.5 font-semibold text-foreground">
                          <HyphenSafe text={project.telemetrySpec.clockSpeed} />
                        </dd>
                      </div>
                    )}
                    {project.telemetrySpec.memoryFootprint && (
                      <div>
                        <dt className="text-muted-foreground">memory</dt>
                        <dd className="mt-0.5 font-semibold text-foreground">
                          <HyphenSafe text={project.telemetrySpec.memoryFootprint} />
                        </dd>
                      </div>
                    )}
                  </dl>
                )}

                <div className="mt-5">
                  <h4 className="flex items-center gap-2 font-display text-sm font-extrabold">
                    <NotebookText className="size-4 text-primary" aria-hidden="true" />
                    What it does
                  </h4>
                  <Dialog.Description className="mt-2 max-w-[64ch] text-pretty text-[15px] leading-relaxed text-foreground/85">
                    {project.longDescription}
                  </Dialog.Description>
                </div>

                <div className="mt-6">
                  <h4 className="flex items-center gap-2 font-display text-sm font-extrabold">
                    <Check className="size-4 text-primary" aria-hidden="true" />
                    What I built
                  </h4>
                  <ul className="mt-2.5 space-y-2">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-[15px] leading-relaxed">
                        <span
                          aria-hidden
                          className="mt-[0.55rem] size-1.5 shrink-0 rounded-full bg-primary"
                        />
                        <span className="text-pretty">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {project.architectureFlow && (
                  <div className="mt-6">
                    <h4 className="flex items-center gap-2 font-display text-sm font-extrabold">
                      <GitBranch className="size-4 text-primary" aria-hidden="true" />
                      How the data flows
                    </h4>
                    <ol className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-2">
                      {project.architectureFlow.map((step, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <span className="measure rounded-[4px] border-2 border-foreground bg-secondary/70 px-2 py-1 text-[11px] font-semibold text-foreground">
                            {step}
                          </span>
                          {idx < project.architectureFlow!.length - 1 && (
                            <span aria-hidden="true" className="font-bold text-primary">
                              →
                            </span>
                          )}
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                <div className="mt-6">
                  <h4 className="flex items-center gap-2 font-display text-sm font-extrabold">
                    <Wrench className="size-4 text-primary" aria-hidden="true" />
                    Tools &amp; parts
                  </h4>
                  <ul className="mt-2.5 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-[4px] border-[1.5px] border-foreground bg-secondary/70 px-2 py-0.5 text-xs font-semibold text-secondary-foreground"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>

                {project.sourceNote && (
                  <p className="mt-5 border-l-4 border-primary pl-3 text-sm leading-relaxed text-muted-foreground">
                    {project.sourceNote}
                  </p>
                )}

                <div className="sticky bottom-0 -mx-5 mt-6 flex flex-col gap-2.5 border-t-2 border-foreground bg-card/95 px-5 py-4 sm:-mx-7 sm:flex-row sm:flex-wrap sm:px-7">
                  {project.demo && project.demo !== '#' && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nb-btn nb-btn-primary w-full sm:w-auto"
                    >
                      <ExternalLink className="size-4" aria-hidden="true" />
                      {project.demoLabel || 'Open the live build'}
                    </a>
                  )}
                  {project.additionalLinks?.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nb-btn w-full sm:w-auto"
                    >
                      <ExternalLink className="size-4" aria-hidden="true" />
                      {link.label}
                    </a>
                  ))}
                  {project.repo && project.repo !== '#' && (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nb-btn w-full sm:w-auto"
                    >
                      <GithubIcon className="size-4" aria-hidden="true" />
                      {project.repoLabel || 'Source code'}
                    </a>
                  )}
                </div>
              </motion.div>
            </>
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
