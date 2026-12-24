# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js 16.3 (App Router) + React 19, Tailwind CSS v4, shadcn/base-ui primitives, motion 15, three.js 0.188 (dynamic import), PWA (manifest + service worker), Pulse telemetry script (`https://pulse.joalvergs.tech/p.js`). Contact form dispatches through the visitor's own mail client (mailto). Package manager is pnpm (`pnpm-lock.yaml`); `package-lock.json` also exists.

## Users

Primary audience (confirmed by user probe): a mixed general audience — recruiters and hiring managers, potential clients, and developer peers — arriving from a résumé, a link, or search. Their job: find out who Joseph Vergara is, see evidence of what he has actually built, judge whether he fits a role or a project, and reach him. They are not all engineers, so the work has to read at a glance to a non-specialist while still holding up to a developer who reads the details.

## Product Purpose

A personal portfolio and showcase for Joseph Alan B. Vergara ("Joal"), an embedded-systems and edge-AI engineer in Iligan City, Philippines. It presents his education, research collaborations, projects, certifications, skills, and contact routes in one page, plus two interactive extras: an AI companion chat and a compact interactive 3D pocket bench. Success means a visitor understands the person and the work quickly, trusts the evidence, and makes contact — or simply enjoys the visit.

## Positioning

The mechanism no neighbouring portfolio can copy: real, running hardware work shown as living evidence — a hands-on microcontroller bench (CLI, pinout, protocol analyzer, edge-AI benchmark, live telemetry), projects backed by real screenshots and published Hackster.io write-ups, and two cats who answer questions in the chat. Warmth and personality are part of the product, not decoration on top of it.

## Operating Context

Single scrolling page with anchor navigation (About, Projects, Certifications, Contact) plus a hero and a hardware/telemetry band. Visited on laptops and phones, in both light and dark themes, sometimes installed as a PWA. Visitors may download a résumé PDF, copy an email address, open a certificate, filter a project list, open a project detail dialog, and chat with the companion. Contact happens through the visitor's mail client, phone, or social profiles.

## Capabilities and Constraints

- All content is authored in `lib/portfolio-data.ts` (profile, education, experiences, certifications, leadership, skill groups, projects) and `lib/companion-data.ts` (three chat characters and their scripted replies). These files are the product truth; the UI must not invent claims, metrics, customers, or dates.
- Features: hero with the compact interactive 3D Pocket bench (five board models), projects with Selected work ledger (Live / In progress status, alias deployed links) + filtering/search + project modal (specs, architecture flow; the code snippet section was removed on request), certifications with viewer, contact form + direct email cards, footer, navbar with active-section tracking, theme toggle with genuine light and dark themes (first visit follows prefers-color-scheme), PWA install prompt, and AI companion (three characters).
- There is no server contact endpoint; the legacy `/api/contact` route was removed. Contact uses mailto dispatch with copy-message fallback.
- The full hardware simulator dialog and `components/hardware-playground.tsx` were removed on request; the Pocket bench is the sole bench surface.
- Purely presentational artifacts of the previous visual world (cyber HUD cursor, cyber sound effects, HUD chrome, scanline/laser effects) are being replaced and may be removed.
- New runtime dependencies are limited to `motion` and `three` (plus `@types/three`), added at the user's request for animation and the 3D bench. Résumé PDFs live at `/resume.pdf` and `/cv.pdf`.
- Open decision for the user: nothing blocking. Two optional upgrades exist (real photos of the hardware, and wiring the contact form to Resend) and are noted under Evidence.

## Brand Commitments

- Name and callsign: Joseph Alan B. Vergara, "Joal". Institution: Mindanao State University – Iligan Institute of Technology (MSU-IIT), College of Computer Studies. Location: Iligan City, Philippines.
- Two cats, Rera (orange) and Area (tabby), are part of the voice and must stay visible in the companion.
- The incumbent cyber/terminal identity (cyan-on-near-black, HUD brackets, terminal labels, sound effects) is explicitly **not** a commitment: the user asked for a full replacement. It is treated as anti-reference only.
- No formal brand system was confirmed before this work. The one piece of real identity material on hand is the graduation portrait with MSU-IIT academic regalia in maroon and gold.

## Evidence on Hand

- `public/profile.jpg` — real graduation portrait (toga, maroon and gold sash, MSU-IIT seal, olive studio backdrop). Primary human imagery.
- `public/projects/*` — real project screenshots (26 files; two entries use a placeholder/favicon treatment).
- `public/companion/*` — character art for Joal, Rera, Area.
- `public/certificates/TECH|OTHERS/*` — real certificate scans and PDFs (20 certificate entries).
- `public/resume.pdf`, `public/cv.pdf` — résumé downloads (artifacts mirrors under `artifacts/resume` and `artifacts/cv`).
- Absences future work must not fabricate: no customer logos, no testimonials, no employer list, no published-paper citations, no photos of the actual hardware benches or the cats in real life (the companion art is stylised), and no metrics beyond the ones already written in `lib/portfolio-data.ts`.

## Product Principles

1. Person first, engineer second — the human leads the page; the technical depth is there for whoever wants it.
2. Evidence over adjectives — every claim on the page points at something real: a screenshot, a certificate, a repo, a write-up.
3. Warm and plain-spoken — jargon-heavy HUD language is warmed into normal, grounded English without losing a single fact.
4. Reachable in seconds — a mixed audience finds name, work, and contact route fast, at any screen size, in either theme.
5. Playfulness is allowed to be itself — the cats, the bench, and the small interactions carry the personality; nothing needs to pretend to be a control room.

## Accessibility & Inclusion

General audience expectations: readable contrast in both themes, keyboard-operable controls with visible focus, reduced-motion support, touch targets of at least 44px on mobile, and semantic landmarks/labels throughout. Visitors are not assumed to be engineers.
