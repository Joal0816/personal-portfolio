import { ArrowUp } from 'lucide-react'
import { profile } from '@/lib/portfolio-data'
import { GithubIcon, LinkedinIcon } from '@/components/brand-icons'

export function Footer() {
  const placeLine = `${profile.role} · ${profile.location.replace(', ', ',\u00A0')}`

  return (
    <footer className="border-t-2 border-foreground bg-cloth text-cloth-foreground">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-12">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <div className="min-w-0">
            <p className="foil-stamp font-display text-4xl font-extrabold leading-none tracking-tight sm:text-5xl">
              {profile.callsign}
            </p>
            <p className="mt-3 text-[15px] font-bold">{profile.fullName}</p>
            <p className="mt-1 text-sm text-cloth-foreground/80">{placeLine}</p>
            <p className="marginalia mt-4 text-xl leading-none !text-[var(--foil)]">
              thanks for reading my field notes.
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 sm:items-end">
            <div className="flex items-center gap-2">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex size-11 items-center justify-center rounded-[4px] border-2 border-cloth-foreground/70 text-cloth-foreground transition-colors hover:border-accent hover:bg-accent hover:text-accent-foreground"
              >
                <GithubIcon className="size-4" />
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex size-11 items-center justify-center rounded-[4px] border-2 border-cloth-foreground/70 text-cloth-foreground transition-colors hover:border-accent hover:bg-accent hover:text-accent-foreground"
              >
                <LinkedinIcon className="size-4" />
              </a>
              <a
                href={profile.socials.email}
                aria-label="Email"
                className="inline-flex size-11 items-center justify-center rounded-[4px] border-2 border-cloth-foreground/70 text-cloth-foreground transition-colors hover:border-accent hover:bg-accent hover:text-accent-foreground"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="size-4">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
              </a>
            </div>

            <a
              href="#top"
              className="inline-flex min-h-11 items-center gap-2 rounded-[4px] border-2 border-cloth-foreground/70 px-3.5 py-2 text-sm font-bold text-cloth-foreground transition-colors hover:border-accent hover:bg-accent hover:text-accent-foreground"
            >
              <span>Back to the first page</span>
              <ArrowUp className="size-4" aria-hidden="true" />
            </a>

            <p className="measure text-xs text-cloth-foreground/65">
              © {new Date().getFullYear()} {profile.fullName}
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
