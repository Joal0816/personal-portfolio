# Maintaining the portfolio

All project and certificate content lives in `lib/portfolio-data.ts`.

## Portfolio icons

`public/icon.svg` is the source for the JV chip mark (maroon by day, gold under the lamp). Its colors match the light and dark primary colors in `app/globals.css`; the SVG follows the browser color scheme. Regenerate the PNG variants and legacy SVG alias with `node scripts/generate-favicons.mjs` (requires ImageMagick with its RSVG renderer). The Apple icon has an opaque background; the maskable PWA icon keeps the chip inside the central safe area. When changing the mark, increment the icon query versions in `app/layout.tsx` and the cache version in `public/sw.js`.

## Project dates and selected work

Project dates are evidence dates, not claimed completion dates. Twenty-nine projects are listed: sixteen have a verified repository creation date or a documented showcase date, and thirteen have no date and appear last in either sort direction. Each dated project records its ISO date, label, and source. Repository timestamps were checked through GitHub on October 19, 2026. Agap AI uses the IEEE Sumpai event date already recorded on its certificate; TerraImpact uses the NASA Space Apps Challenge Iligan City event date recorded on its certificate. Thesis — Raspberry Pi Project is an explicit In progress placeholder using `/placeholder.svg`.

Use `featured: true` for the ten Selected work ledger entries; `selectedRank: 1` on MIOW (In progress) puts it first, followed by EduCCTV Academy (`selectedRank: 2`, Live), and each selected entry needs an explicit `status` of `Live` or `In progress` (the ledger Status column never renders `badge` copy). `additionalLinks` lists alias deployed domains and is rendered alongside the primary `demo` link in the ledger, index and modal; SLIDE's `slide.akios.site` primary link and `slide.joalvergs.tech` alias both appear as deployed links. The full index follows `sortProjects` (pinned first, then dated work, undated last), shows six rows until expanded or filtered, and supports secondary shelves such as Research & Academic via `secondaryCategories`. `outcome` holds a concise result supported by the existing project description, feature list, or award record. Do not add unsupported metrics.

O.I.N.K.'s source repository is private; its public demo remains available. TerraImpact's source repository is also private, so only the live dashboard is linked and `sourceNote` explains the omission. Agap AI's former repository returns 404 and its source link is omitted. ARUGA has no public source link in the data (repo omitted). Microplastic detection links to Joseph's public `Joal0816/Mp-Detect` repository; its date provenance still records the original research repository. Generic GitHub profile links are labeled as a developer profile rather than project source code. The street address is not published; phone and both emails remain visible contact routes.

## Contact and telemetry

`POST /api/contact` caps request bodies at 16 KB and validates name, email, subject (single-line, no CR/LF), message and the `channel` enum (`both`, `institutional`, `personal`). Production enforces a distributed Vercel WAF rate limit of 5 POST requests per 10 minutes per IP on `/api/contact` (rule `Contact form rate limit (5 per 10 min)`, fixed window, per-region edge counters). The route also keeps an in-memory limiter of 5 requests per 10 minutes keyed by `x-real-ip` or the rightmost `x-forwarded-for` hop as a local/test and defense-in-depth fallback. It sends mail through Resend only when `RESEND_API_KEY` is set; without the key it returns 503 and sends no external mail. Default recipients are the school address for `institutional`, the personal address for `personal`, and both for `both`; `CONTACT_TO_EMAIL` (comma-separated) overrides them, and `CONTACT_FROM_EMAIL` defaults to `onboarding@resend.dev`. The form UI falls back to mailto plus copy-message when server delivery is unavailable. `tests/e2e/contact-form.spec.ts` stubs both UI paths and `tests/unit/api-routes.spec.ts` covers the route validation, delivery and rate-limit paths.

```sh
npx vercel@latest firewall rules add "Contact form rate limit (5 per 10 min)" \
  --condition '{"type":"path","op":"eq","value":"/api/contact"}' \
  --condition '{"type":"method","op":"eq","value":"POST"}' \
  --action rate_limit --rate-limit-requests 5 --rate-limit-window 600 \
  --rate-limit-keys ip --rate-limit-action rate_limit \
  --description "Distributed per-IP rate limit for POST /api/contact: 5 requests per 10 minutes."
npx vercel@latest firewall publish
```

The Pulse tracker script is self-hosted at `public/p.js`; the browser posts to `/api/track`, which accepts only the sanitized `site: "root"` pageview/event shape (8 KB body cap, 2 KB extra cap, text/length validation, in-route in-memory limiter of 60 requests per minute per IP) and forwards that clean payload to `https://pulse.joalvergs.tech/api/track` with a short timeout. Unknown fields are dropped; the tracker stores its session ID in `sessionStorage` only and sets no cookies, and `@vercel/analytics` is not used. Production `next.config.mjs` sends a CSP (`default-src 'self'`; script/style `'self' 'unsafe-inline'`; img `'self' data: blob:`; connect-src `'self'`; frame/object `'none'`; frame-ancestors `'none'`) plus nosniff, referrer, frame and permissions headers; development omits the CSP.

## Résumé and CV

`public/resume.pdf` and `public/cv.pdf` are the published downloads and include the Thesis and EduCCTV entries. They are synced with `artifacts/resume/resume.{html,pdf,docx}` and `artifacts/cv/cv.{html,pdf,docx}`; DOCX files are generated from the HTML via LibreOffice (MS Word 2007 XML filter), and PDFs are rendered and visually verified. The duplicate `artifacts/resume/VERGARA CV 2026.*` and any duplicate public CV PDF were removed. After changing either document, update the content hashes in `profile.resumeUrl` and `profile.cvUrl`; `check:content` and `check:deployment` verify them.

## Certificates and preview provenance

The NASA Space Apps Challenge Iligan City 2026 Certificate of Recognition is the latest certificate. Startup Basics 101 remains the latest technopreneurship certificate: its displayed September 24, 2026 date is the event date printed on the certificate, and the document was issued September 25. It appears under Everything and Data & entrepreneurship, while the latest-certificate spotlight follows the newest entry.

Every JPEG under `public/certificates/previews/` is a first-page rasterization of the corresponding local PDF in `certifications`. Small optimised tiles live in `public/projects/thumbs/` (360px wide) and `public/projects/display/` (1100px), plus `public/certificates/thumbs/` (520px) and `public/certificates/display/` (1000px); they derive from project screenshots and certificate previews via `pnpm run generate:thumbs` (Playwright Chromium + canvas), are selected by the `projectThumb`/`projectDisplay` helpers, and are validated by `check:content`. Regenerate them whenever a source image, project list, or certificate entry changes. Next image optimization is enabled (`sharp` is a dependency; `images.unoptimized` was removed). No images were generated or invented. Image certificates use their existing scans. The NASA Space Apps certificate was cropped and rotated from the supplied photograph. Regenerate PDF previews with Poppler installed:

```sh
node --experimental-strip-types scripts/generate-certificate-previews.mjs
```

The viewer displays a mobile-friendly preview and links directly to the original full-resolution PDF or scan. Original files remain the source of truth.

## Local checks

Use Node 24 and the pinned pnpm version in `package.json`. Production builds use the supported webpack builder, verified locally; Turbopack could not bind its worker port in this environment.

```sh
pnpm install --frozen-lockfile
pnpm run generate:thumbs
pnpm run check:content
pnpm run typecheck
pnpm run build
pnpm test
pnpm run check:links
pnpm run check:deployment -- https://your-preview-or-production-url
```

The content check verifies dates, provenance, local assets (including derived thumbs/display images and résumé/CV hashes), duplicates, and navigation anchors. The browser suite currently reports 122 passed and 4 skipped (three viewport-guarded checks plus the existing expected skip); it covers axe WCAG A/AA on home light/dark, dialogs and chat, reduced-motion rendering, 200% zoom reflow, low-end WebGL fallback, project hover previews, sorting, certificate visibility, keyboard focus, contact form paths, themes, project dialogs, and overflow from 360px phones through tablets, with unit coverage for the contact and Pulse proxy routes. Link checks cover `additionalLinks` and write `docs/link-check-results.json`; the last run checked 43 URLs with 0 failed and 3 restricted (Hackster 403, LinkedIn 999), which are expected and should be spot-checked manually — HTTP 401/403/429 and LinkedIn's 999 mean restricted automated access, not proof of a broken link; network failures are recorded as unverified. The deployment smoke check fails on stale HTML, missing key files, or résumé/CV hash mismatches.

Production verification (2026-12-25, `https://www.joalvergs.tech`):
- axe WCAG 2.0/2.1 A+AA: 0 violations on the home page in dark and light themes, project modal, certificate dialog and chat companion.
- Accessibility tree: `main`, `navigation`, `banner` and `contentinfo` landmarks present, 35 headings, 51 links and 76 buttons, with 0 unnamed interactive controls.
- Reduced motion: projects heading has 0 hidden ancestors; 640x400 (200% zoom) reflow showed 0 horizontal overflow and the hero CTA navigated to `#projects`.
- Low-end emulation (360x800, 4x CPU throttle, WebGL disabled): DOM and hero loaded in about 3.1s, Pocket bench fallback stayed usable, 0 page errors.
- Keyboard-only pass: skip link, brand, primary nav, CV, theme toggle and hero CTA are reachable; project dialog opens with Enter and Escape restores focus to its trigger.
- Contact WAF: five `POST /api/contact` requests returned 400 `invalid_email`, and the sixth returned Vercel WAF 429; the distributed rule is live.
- Restricted links spot-checked in Chromium: both Hackster write-ups load with their expected project titles; LinkedIn redirects signed-out visitors to its authwall, which is expected.

GitHub Actions (`.github/workflows/portfolio-checks.yml`):
- `verify` runs on pushes, pull requests, manual dispatches, and the weekly Monday schedule: frozen install, `check:content`, `build`, `typecheck`, and Playwright browser tests.
- `deployment-smoke` runs only on `workflow_dispatch` and checks `https://joalvergs.tech`.
- `external-links` runs on the weekly `schedule` and `workflow_dispatch`, running `node --experimental-strip-types scripts/check-links.mjs` and uploading `docs/link-check-results.json`.

Run the manual trigger after deployment to check the public domain; restricted hosts are spot-checked manually (last check 2026-12-25: both Hackster write-ups load with expected titles in Chromium; LinkedIn redirects signed-out visitors to its authwall).

## Why the certificate was absent from production

The October 16 deployments of commit `9b0d979` failed before the build. Vercel reported `ERR_PNPM_LOCKFILE_CONFIG_MISMATCH`: the workspace override for `hono: 4.12.25` was missing from `pnpm-lock.yaml`. The lockfile now contains that override, pnpm is pinned to `10.34.7`, and frozen lockfile validation passes.

These changes must be deployed before the public domain shows them. A successful local check cannot certify that an older production deployment contains the new content. After publishing, run `check:deployment` against the domain and use `PORTFOLIO_BASE_URL=https://your-deployment pnpm test` to run browser tests against that deployment if needed.
