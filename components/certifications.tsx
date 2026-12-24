'use client'

import { useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import { Dialog } from '@base-ui/react/dialog'
import { ExternalLink, X } from 'lucide-react'
import { certifications } from '@/lib/portfolio-data'
import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'

type TrackFilter = 'ALL' | 'TECH' | 'ACADEMIC' | 'BUSINESS_DATA'
const tracks: { id: TrackFilter; label: string; categories?: string[] }[] = [
  { id: 'ALL', label: 'Everything' },
  { id: 'TECH', label: 'Tech & embedded', categories: ['Hackathon & AI', 'Edge AI & Professional', 'Quantum Computing', 'Smart Agriculture & IoT', 'Innovation Award', 'RTOS & Embedded', 'Professional Dev', 'Open Source'] },
  { id: 'ACADEMIC', label: 'Academic & honors', categories: ['Academic Honors', 'Academic Merit', 'Academic Records', 'Research Colloquium'] },
  { id: 'BUSINESS_DATA', label: 'Data & entrepreneurship', categories: ['Technopreneurship', 'Data & Analytics'] },
]

export function Certifications() {
  const [selected, setSelected] = useState<(typeof certifications)[number] | null>(null)
  const [activeTrack, setActiveTrack] = useState<TrackFilter>('ALL')
  const [showAll, setShowAll] = useState(false)
  const triggerRef = useRef<HTMLElement | null>(null)
  const filteredCerts = useMemo(() => {
    const categories = tracks.find((track) => track.id === activeTrack)?.categories
    return categories ? certifications.filter((cert) => categories.includes(cert.category)) : certifications
  }, [activeTrack])
  const latest = certifications[0]
  const mosaicCerts = activeTrack === 'ALL'
    ? filteredCerts.filter((cert) => cert.name !== latest.name)
    : filteredCerts
  const listedCerts = showAll || activeTrack !== 'ALL' ? mosaicCerts : mosaicCerts.slice(0, 8)

  function openCertificate(cert: (typeof certifications)[number]) {
    if (document.activeElement instanceof HTMLElement) triggerRef.current = document.activeElement
    setSelected(cert)
  }

  function handleDialogOpenChange(open: boolean) {
    if (!open) {
      setSelected(null)
      requestAnimationFrame(() => triggerRef.current?.focus())
    }
  }

  return (
    <section id="certifications" className="relative border-t-2 border-foreground py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="meta">03 / CERTIFICATES &amp; RECORD</p>
              <h2 className="mt-1 max-w-2xl font-display text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl">
                Certificates &amp; the record.
              </h2>
              <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                Real scans and PDFs from hackathons, workshops, and academic
                recognition. Pick a shelf track or open any certificate full-size.
              </p>
            </div>
            <p className="meta" aria-live="polite">
              {filteredCerts.length} of {certifications.length} entries
            </p>
          </div>
        </Reveal>

        {/* Latest spotlight — a taped-in print */}
        <Reveal delay={50} tilt={0.3}>
          <div className="nb-card-lg mt-7 grid items-center gap-3.5 p-3 sm:grid-cols-[10rem_1fr] sm:gap-5 sm:p-3.5">
            <button
              type="button"
              onClick={() => openCertificate(latest)}
              aria-label={`Preview latest certificate: ${latest.name}`}
              className="thumb-mat group relative block w-full overflow-hidden rounded-[3px] bg-secondary"
            >
              <Image
                src={latest.thumb}
                alt={`${latest.name} certificate`}
                width={520}
                height={368}
                sizes="(max-width: 640px) 90vw, 160px"
                className="aspect-[1.414/1] w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </button>
            <div className="min-w-0">
              <p className="meta">LATEST ON THE SHELF</p>
              <h3 className="mt-1 font-display text-lg font-extrabold leading-tight sm:text-xl">
                Latest certificate: {latest.name}
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">
                {latest.issuer} · {latest.date}
              </p>
              <button
                type="button"
                onClick={() => openCertificate(latest)}
                className="nb-btn nb-btn-accent nb-btn-sm mt-2.5 !min-h-11"
              >
                <span>View certificate</span>
                <ExternalLink aria-hidden="true" className="size-4" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Track filter */}
        <div className="scroll-strip mt-6 flex gap-2 pb-2" role="group" aria-label="Filter certificates by track">
          {tracks.map((track) => {
            const isActive = activeTrack === track.id
            return (
              <button
                key={track.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveTrack(track.id)}
                className={cn('nb-btn nb-btn-sm shrink-0 !min-h-11', isActive && 'nb-pressed')}
              >
                {track.label}
                {isActive && <span aria-hidden="true">✓</span>}
              </button>
            )
          })}
        </div>

        {/* Compact certificate contact sheet */}
        <ul className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
          {listedCerts.map((cert) => (
            <li key={cert.name}>
              <button
                type="button"
                onClick={() => openCertificate(cert)}
                className="nb-card group flex w-full flex-col overflow-hidden p-0 text-left transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_0_var(--foreground)]"
              >
                <span className="relative block w-full overflow-hidden border-b-2 border-foreground bg-secondary/60">
                  <Image
                    src={cert.thumb}
                    alt=""
                    width={320}
                    height={226}
                    sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 220px"
                    className="aspect-[1.414/1] w-full object-contain transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </span>
                <span className="flex min-w-0 flex-col p-2">
                  <span className="meta !text-[9.5px]">{cert.date}</span>
                  <span className="mt-0.5 line-clamp-2 font-display text-[12px] font-extrabold leading-tight group-hover:text-primary">
                    {cert.name}
                  </span>
                  <span className="mt-0.5 line-clamp-1 text-[10px] text-muted-foreground">{cert.issuer}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        {mosaicCerts.length > 8 && activeTrack === 'ALL' && (
          <div className="mt-5 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((value) => !value)}
              aria-expanded={showAll}
              className="nb-btn nb-btn-accent"
            >
              {showAll ? 'Show fewer certificates' : `Show all ${mosaicCerts.length} certificates`}
              <span aria-hidden="true">{showAll ? '↑' : '↓'}</span>
            </button>
          </div>
        )}
      </div>

      <Dialog.Root open={Boolean(selected)} onOpenChange={handleDialogOpenChange}>
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 z-50 bg-foreground/75 backdrop-blur-[2px] transition-opacity duration-200 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />
          <Dialog.Popup className="fixed left-1/2 top-1/2 z-50 flex max-h-[92dvh] w-[calc(100vw-1.25rem)] max-w-4xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-lg border-2 border-foreground bg-background shadow-[8px_8px_0_0_var(--foreground)] transition-all duration-300 ease-[cubic-bezier(0.22,1.25,0.36,1)] data-[starting-style]:scale-90 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0">
            {selected && (
              <>
                <div className="flex items-start justify-between gap-3 border-b-2 border-foreground bg-accent px-4 py-3.5 text-accent-foreground sm:px-6">
                  <div className="min-w-0">
                    <Dialog.Title className="font-display text-base font-extrabold leading-snug sm:text-lg">
                      {selected.name}
                    </Dialog.Title>
                    <Dialog.Description className="mt-1 text-sm font-medium text-accent-foreground/85">
                      {selected.issuer} · {selected.date}
                    </Dialog.Description>
                  </div>
                  <Dialog.Close
                    aria-label="Close certificate viewer"
                    className="nb-card inline-flex size-11 shrink-0 items-center justify-center p-0 text-foreground active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
                  >
                    <X className="size-5" />
                  </Dialog.Close>
                </div>
                <div className="overflow-y-auto p-4 sm:p-6">
                  <a
                    href={selected.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nb-btn nb-btn-primary mb-4"
                  >
                    <ExternalLink className="size-4" aria-hidden="true" />
                    {selected.image.endsWith('.pdf') ? 'Open the full PDF' : 'Open original image'}
                  </a>
                  <Image
                    src={selected.display}
                    alt={`${selected.name} certificate scan`}
                    width={900}
                    height={650}
                    sizes="(max-width: 768px) 95vw, 850px"
                    className="h-auto w-full rounded-md border-2 border-foreground bg-card object-contain"
                  />
                  {selected.image.endsWith('.pdf') && (
                    <p className="mt-3 text-sm text-muted-foreground">
                      Preview of the first page. Open the PDF for the full-resolution document and any additional pages.
                    </p>
                  )}
                </div>
              </>
            )}
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  )
}
