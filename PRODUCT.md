# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js 16.3 (App Router) + React 19, Tailwind CSS v4, shadcn/base-ui primitives, motion 15, three.js 0.188 (dynamic import), `sharp` for derived images, PWA (manifest + service worker), self-hosted Pulse telemetry (`public/p.js`, same-origin relay at `/api/track`). Contact form posts to `POST /api/contact` (Resend when `RESEND_API_KEY` is set) and falls back to mailto + copy-message. Package manager is pnpm (`pnpm-lock.yaml`); `package-lock.json` also exists.

## Users

Primary audience (confirmed by user probe): a mixed general audience — recruiters and hiring managers, potential clients, and developer peers — arriving from a résumé, a link, or search. Their job: find out who Joseph Vergara is, see evidence of what he has actually built, judge whether he fits a role or a project, and reach him. They are not all engineers, so the work has to read at a glance to a non-specialist while still holding up to a developer who reads the details.

## Product Purpose

A personal portfolio and showcase for Joseph Alan B. Vergara ("Joal"), an embedded-systems and edge-AI engineer in Iligan City, Philippines. It presents his education, research collaborations, projects, certifications, skills, and contact routes in one page, plus two interactive extras: an AI companion chat and a compact interactive 3D pocket bench. Success means a visitor understands the person and the work quickly, trusts the evidence, and makes contact — or simply enjoys the visit.

## Positioning

The mechanism no neighbouring portfolio can copy: real, running hardware work shown as living evidence — an interactive 3D pocket bench of the boards in the projects, projects backed by real screenshots and published Hackster.io write-ups, and two cats who answer questions in the chat. Warmth and personality are part of the product, not decoration on top of it.

## Operating Context

Single scrolling page with anchor navigation (About, Projects, Certifications, Contact) plus a hero and a hardware/telemetry band. Visited on laptops and phones, in both light and dark themes, sometimes installed as a PWA. Visitors may download `/resume.pdf` or `/cv.pdf`, copy an email address, open a certificate, filter the 29-project list, hover a project for a full-image preview, open a project detail dialog, and chat with the companion. Contact happens through the contact form (server delivery when configured, mailto fallback otherwise), phone, or social profiles; no street address is published.

## Capabilities and Constraints

- All content is authored in `lib/portfolio-data.ts` (profile, education, experiences, certifications, leadership, skill groups, projects) and `lib/companion-data.ts` (three chat characters and their scripted replies). These files are the product truth; the UI must not invent claims, metrics, customers, or dates.
- Features: hero with the compact interactive 3D Pocket bench (five board models: Blue Pill, RT-Spark Spark-1, ESP32 DevKit, Arduino Uno, Raspberry Pi 4; the Raspberry Pi links to `Thesis — Raspberry Pi Project`), projects with the Selected work ledger (10 entries, `selectedRank: 1` MIOW In progress, `#2` EduCCTV Live; Status column renders only Live / In progress; `additionalLinks` alias links such as SLIDE's `slide.akios.site` and `slide.joalvergs.tech` appear as deployed links in ledger, index and modal) + filtering/search + project modal (optimised display images, specs, architecture flow; no code snippet section) + desktop hover preview (420px full-image floating preview on pointer hover; click opens the modal), certifications with viewer, contact form + direct email cards, footer, navbar with active-section tracking, theme toggle (first visit follows `prefers-color-scheme`, stored `theme` override, SSR defaults to dark until the inline `THEME_INIT` script runs), PWA install prompt, and AI companion (three characters).
- Contact has a server endpoint, `POST /api/contact`: 16 KB body cap, field and channel validation (single-line subject, enum channel), and delivery through Resend when `RESEND_API_KEY` is set. Production applies a distributed Vercel WAF rate limit of 5 POST requests per 10 minutes per IP (`Contact form rate limit (5 per 10 min)`, per-region edge counters), with the route's in-memory 5-per-10-min limiter retained for local/tests and defense in depth. Env: `RESEND_API_KEY`, optional `CONTACT_TO_EMAIL` (comma-separated; overrides recipients), `CONTACT_FROM_EMAIL` (default `onboarding@resend.dev`). Default recipients: `both` sends to school and personal, `institutional` to school, `personal` to personal. Without the key the route returns 503 and no external mail is sent. The UI posts to the route first and falls back to mailto + copy-message when unavailable. `tests/e2e/contact-form.spec.ts` stubs both UI paths and `tests/unit/api-routes.spec.ts` covers the route logic.
- The full hardware simulator dialog and `components/hardware-playground.tsx` were removed; the Pocket bench is the sole bench surface. The 3D bench model has pointer tilt only, a static frame under reduced motion, and pauses offscreen.
- Telemetry: the Pulse script is self-hosted at `public/p.js` and served same-origin; the browser posts to `/api/track`, a same-origin proxy that accepts only the sanitized `site: "root"` pageview/event shape (8 KB / 2 KB extra caps, in-route in-memory limiter of 60 requests/minute/IP) and forwards that clean payload to `https://pulse.joalvergs.tech/api/track`. Pulse stores its session ID in `sessionStorage` only (no cookies). `@vercel/analytics` was removed.
- Production `next.config.mjs` adds a CSP (`default-src 'self'`; script/style `'self' 'unsafe-inline'`; img `'self' data: blob:`; connect-src `'self'`; frame/object `'none'`; frame-ancestors `'none'`) plus nosniff, referrer, frame and permissions headers; development omits CSP.
- Images: `images.unoptimized` was removed, `sharp` was added, and the Next image optimizer is enabled. `pnpm run generate:thumbs` derives `public/projects/thumbs` + `public/projects/display` and `public/certificates/thumbs` + `public/certificates/display`; `projectThumb`/`projectDisplay` helpers select them and `check:content` validates them. Regenerate after replacing a source image.
- Résumé/CV: public `/resume.pdf` and `/cv.pdf` are updated with Thesis and EduCCTV, with synced `artifacts/resume/resume.{html,pdf,docx}` and `artifacts/cv/cv.{html,pdf,docx}` (DOCX generated from HTML via LibreOffice, MS Word 2007 XML filter; PDFs rendered and visually verified). The duplicate `artifacts/resume/VERGARA CV 2026.*` and any duplicate public CV PDF were removed; content-hash query strings live in `profile.resumeUrl`/`profile.cvUrl`.
- Privacy: the street address was removed from the profile and page; phone and both emails remain visible contact routes. TerraImpact's private repository link is omitted and explained with `sourceNote`.
- Purely presentational artifacts of the previous visual world (cyber HUD cursor, cyber sound effects, HUD chrome, scanline/laser effects) are gone.
- Runtime dependencies include `motion`, `three` (plus `@types/three`) and `sharp`; `@vercel/analytics` is no longer used.
- Open decision for the user: nothing blocking. One optional upgrade remains (real photos of the hardware).

## Brand Commitments

- Name and callsign: Joseph Alan B. Vergara, "Joal". Institution: Mindanao State University – Iligan Institute of Technology (MSU-IIT), College of Computer Studies. Location: Iligan City, Philippines.
- Two cats, Rera (orange) and Area (tabby), are part of the voice and must stay visible in the companion.
- The incumbent cyber/terminal identity (cyan-on-near-black, HUD brackets, terminal labels, sound effects) is explicitly **not** a commitment: the user asked for a full replacement. It is treated as anti-reference only.
- No formal brand system was confirmed before this work. The one piece of real identity material on hand is the graduation portrait with MSU-IIT academic regalia in maroon and gold.

## Evidence on Hand

- `public/profile.jpg` — real graduation portrait (toga, maroon and gold sash, MSU-IIT seal, olive studio backdrop). Primary human imagery.
- `public/projects/*` — real project screenshots (28 source files); three entries use `/placeholder.svg` (two with a favicon/placeholder treatment and the Thesis entry, which is an In progress placeholder). Derived `thumbs/` and `display/` images exist for the 26 real screenshots.
- `public/companion/*` — character art for Joal, Rera, Area.
- `public/certificates/TECH|OTHERS/*` — real certificate scans and PDFs (20 certificate entries), with derived `thumbs/` and `display/` images.
- `public/resume.pdf`, `public/cv.pdf` — updated résumé/CV downloads (synced mirrors under `artifacts/resume` and `artifacts/cv`).
- Absences future work must not fabricate: no customer logos, no testimonials, no employer list, no published-paper citations, no photos of the actual hardware benches or the cats in real life (the companion art is stylised), and no metrics beyond the ones already written in `lib/portfolio-data.ts`.

## Product Principles

1. Person first, engineer second — the human leads the page; the technical depth is there for whoever wants it.
2. Evidence over adjectives — every claim on the page points at something real: a screenshot, a certificate, a repo, a write-up.
3. Warm and plain-spoken — jargon-heavy HUD language is warmed into normal, grounded English without losing a single fact.
4. Reachable in seconds — a mixed audience finds name, work, and contact route fast, at any screen size, in either theme.
5. Playfulness is allowed to be itself — the cats, the bench, and the small interactions carry the personality; nothing needs to pretend to be a control room.

## Accessibility & Inclusion

General audience expectations: readable contrast in both themes, keyboard-operable controls with visible focus, reduced-motion support, touch targets of at least 44px on mobile, and semantic landmarks/labels throughout. Visitors are not assumed to be engineers.
