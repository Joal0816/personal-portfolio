---
name: Joseph Vergara — Field Notes in Ink & Gold
description: A neo-brutalist lab notebook portfolio: paper ground, heavy ink rules, hard offset shadows, flat maroon and gold accents, taped photo prints, and measured field data.
colors:
  paper-daylight: "#f4efe2"
  paper-lamp: "#100e0b"
  ink-daylight: "#17140f"
  ink-lamp: "#f4efe2"
  card-daylight: "#fbf7ec"
  card-lamp: "#1a1712"
  regalia-maroon: "#8a1c2b"
  lamp-gold: "#f0b43c"
  foil-gold: "#e9b64b"
  focus-blue: "#1d4ed8 / #7dd3fc"
typography:
  display: "Bricolage Grotesque"
  body: "Schibsted Grotesk"
  margin-note: "Caveat"
  measurement: "Spline Sans Mono"
rounded:
  base: "8px"
  small: "calc(base * 0.6)"
  medium: "calc(base * 0.8)"
  large: "calc(base * 1.3)"
---

# Field Notes in Ink & Gold

## Overview
The portfolio is one person's field notebook for recruiters, clients, and developer
peers: paper ground, ink rules, taped evidence, and a clear route through the work.
It rejects the generic dark developer template and the previous Apple-glass / cyber
HUD layers. Visual identity comes from thick ink borders, hard offset shadows, flat
maroon and gold on warm paper, and the real graduation portrait, project screenshots
and certificate scans.

The page order is: Hero (portrait, name, tagline, actions and a compact 3D bench) →
Projects (Selected work ledger first, then a collapsible full index) → About (tabbed
record and skills) → Certifications (latest spotlight and mosaic) → Contact → Footer.

## Colors
Tokens live in `app/globals.css` (`:root`, `.light`, `.dark`) and drive every Tailwind
semantic class (`bg-background`, `bg-card`, `text-foreground`, `text-primary`, etc.).

| Role | Daylight (`:root`/`.light`) | Under the lamp (`.dark`) |
| --- | --- | --- |
| Background | `#f4efe2` | `#100e0b` |
| Foreground (ink) | `#17140f` | `#f4efe2` |
| Card | `#fbf7ec` | `#1a1712` |
| Primary | `#8a1c2b` (white text) | `#f0b43c` (dark text) |
| Accent / gold | `#e9b64b` | `#e9b64b` |
| Secondary | `#e7dfcb` | `#26221b` |
| Muted text | `#57503f` | `#b9ae99` |
| Border / input | ink `#17140f` | cream `#f4efe2` |
| Focus ring | dashed `#1d4ed8` | dashed `#7dd3fc` |

Focus is a dashed blue outline, deliberately distinct from the black ink border and
offset shadow. Selected and pressed states change position, fill, shadow and a visible
mark/word (`✓`), not colour alone.

## Typography
`app/layout.tsx` loads Bricolage Grotesque (display), Schibsted Grotesk (body), Caveat
(marginalia) and Spline Sans Mono (measured figures), wired through `@theme inline` in
`app/globals.css`. Long body copy stays in Schibsted Grotesk; handwriting and mono are
reserved for brief annotations and real technical figures.

## Materials & utilities
Defined once in `app/globals.css`: `.nb-card`, `.nb-card-lg`, `.nb-btn` (variants
`.nb-btn-primary`, `.nb-btn-accent`, `.nb-btn-sm`, pressed `.nb-pressed`), `.nb-chip`
(variants `-accent`, `-primary`, `-muted`), `.nb-shadow*`, `.photo-print`, `.tape`,
`.quadrille`, `.ruled`, `.marginalia`, `.measure`, `.meta`, `.pencil-underline`,
`.index-tab`, `.scroll-strip`, `.thumb-mat`, `.skip-link`. No raw hex colours live in
components except inside real data (board textures, chart accents) and the UI helper
primitives. Do not introduce a second token set or utility layer.

## Interaction
- **Motion (`motion/react`):** hero stagger, shared-layout nav pill, tab indicator,
  spring sheets/dialogs, project/certificate modal transitions, chat panel and message
  pops, reveal-on-scroll. All movement honours `prefers-reduced-motion` (via
  `useReducedMotion` or the global CSS reset). No continuous infinite animation on
  clickable surfaces.
- **Three.js (`components/bench-3d.tsx`):** lazily imported procedural 3D models of the
  boards in the portfolio (Blue Pill STM32F103, RT-Spark Spark-1 STM32F407, ESP32
  DevKit, Arduino Uno, Raspberry Pi 4) with their real colours, headers, chips, ports
  and markings. This "Pocket bench" replaces the long simulator; pointer tilt only,
  static frame under reduced motion, rendering pauses offscreen. There is no full-bench
  dialog and `components/hardware-playground.tsx` is removed.
- **Navigation:** Projects → About → Certifications → Contact; active section pill,
  scroll progress rule, mobile sheet with focus trap and Escape/focus restore.
- **Projects:** Selected work ledger ranks MIOW first (`selectedRank: 1`, status
  In progress), then the remaining featured live builds; the Status column renders only
  Live / In progress chips (`nb-chip-live` / `nb-chip-progress`), never evidence-badge
  copy. Alias domains (`additionalLinks`, e.g. SLIDE's `slide.akios.site` and
  `slide.joalvergs.tech`) render together as deployed links in the ledger, index and
  modal. Hovering a project row or card shows a floating full-image preview
  (desktop fine-pointer hover only, 320–420px wide; selected-work row previews
  sit outside the ledger on the right when the gutter fits a readable preview,
  otherwise at the ledger's right edge; index cards place the preview beside the
  card), and clicking opens the detail
  dialog. The modal uses optimised display images and has no code snippet section. The full
  index collapses to six rows by default and expands on demand or when filtering/search.
  Domain tabs and tag chips filter client-side; pinned projects stay first inside the
  chronological index.
- **Theme:** the first visit follows `prefers-color-scheme`; a stored `theme` value
  overrides it on later visits. The inline `THEME_INIT` script runs before paint.
- **Certifications:** latest spotlight + 2/3/5-column contact sheet of optimised
  thumbnails; collapsible to eight entries until “Show all”. The viewer opens the
  original PDF/scan via an optimised display preview, with a link to the original.
- **Companion:** pocket-notebook chat panel with three characters, grounded replies,
  linkified URLs/emails, per-character sessionStorage threads, clear button and full
  focus/escape handling.

## Accessibility
Semantic landmarks and headings, labelled controls, `aria-pressed` on toggles, proper
tablist/tab/tabpanel for About, `role="log"` for chat, dialogs with accessible names,
focus return after closing the project, certificate, bench and chat surfaces, 44px
mobile targets via `.touch-target-expand`/min-heights, visible focus, reduced motion.

## Do’s and Don’ts
- Do lead with real evidence and keep status labels accurate to `lib/portfolio-data.ts`.
- Do keep hard borders, offset shadows and flat paper/maroon/gold consistent in both themes.
- Do keep interactive elements stable (no constant motion on buttons/links).
- Don’t invent metrics, awards, URLs or hardware validation claims.
- Don’t reintroduce Apple glass, cyber HUD, blur-heavy panels or generic gradient blobs.
