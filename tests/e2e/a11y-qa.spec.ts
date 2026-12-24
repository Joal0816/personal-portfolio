import { test, expect, type Locator, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

/**
 * Accessibility + resilience QA for the portfolio home page:
 * - axe-core WCAG 2.0/2.1 A+AA on home (light/dark), project modal,
 *   certificate dialog, and the open chat companion
 * - prefers-reduced-motion rendering
 * - 200% zoom / 320 CSS px reflow (640x400 viewport)
 * - low-end WebGL fallback for the Pocket bench
 */

const BASE_URL = process.env.PORTFOLIO_BASE_URL || 'http://localhost:3210'
const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '::1', '[::1]'])
try {
  LOCAL_HOSTS.add(new URL(BASE_URL).hostname)
} catch {
  /* Keep the localhost allow-list if PORTFOLIO_BASE_URL is malformed. */
}

const AXE_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']

async function blockExternal(page: Page) {
  await page.route('**/*', async (route) => {
    const requestUrl = route.request().url()
    let parsed: URL
    try {
      parsed = new URL(requestUrl)
    } catch {
      await route.continue()
      return
    }
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      if (!LOCAL_HOSTS.has(parsed.hostname)) {
        await route.abort()
        return
      }
    }
    await route.continue()
  })
}

async function summarizeAxeViolations(page: Page, label: string): Promise<string | null> {
  const results = await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze()
  if (results.violations.length === 0) return null
  const summary = results.violations
    .map((violation) => {
      const nodes = violation.nodes
        .map(
          (node) =>
            `  - ${node.target.join(' ')}${node.failureSummary ? `\n    ${node.failureSummary.replace(/\n/g, '\n    ')}` : ''}`,
        )
        .join('\n')
      return `${violation.id} [${violation.impact ?? 'n/a'}] ${violation.help}\n${nodes}`
    })
    .join('\n')
  return `${label} axe violations:\n${summary}`
}

async function expectNoAxeViolations(page: Page, label: string) {
  const summary = await summarizeAxeViolations(page, label)
  expect(summary, summary ?? '').toBeNull()
}

async function scrollThroughPage(page: Page, step = 500, settleMs = 90) {
  const max = await page.evaluate(
    () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight),
  )
  for (let y = 0; y <= max; y += step) {
    await page.evaluate((top) => window.scrollTo(0, top), y)
    await page.waitForTimeout(settleMs)
  }
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(350)
}

async function waitForHeroEntrance(page: Page) {
  await expect
    .poll(
      () =>
        page.evaluate(() =>
          Array.from(document.querySelectorAll<HTMLElement>('#top [style*="opacity"]')).every(
            (element) => Number.parseFloat(getComputedStyle(element).opacity) >= 0.999,
          ),
        ),
      { message: 'hero entrance animation should settle before scanning' },
    )
    .toBe(true)
}

async function waitForSurfaceOpacity(surface: Locator) {
  await expect
    .poll(() => surface.evaluate((element) => Number.parseFloat(getComputedStyle(element).opacity)), {
      message: 'dialog entrance transition should settle before scanning',
    })
    .toBe(1)
}

async function currentTheme(page: Page): Promise<'light' | 'dark'> {
  return page.evaluate(() => (document.documentElement.classList.contains('dark') ? 'dark' : 'light'))
}

async function ensureTheme(page: Page, theme: 'light' | 'dark') {
  const current = await currentTheme(page)
  if (current === theme) return
  const toggle = page
    .getByRole('button', { name: /Switch to daylight|Switch to lamp/i })
    .filter({ visible: true })
    .first()
  await toggle.scrollIntoViewIfNeeded()
  await toggle.click()
  await expect.poll(() => currentTheme(page)).toBe(theme)
  await page.waitForTimeout(350)
}

test.describe('axe WCAG 2.0/2.1 A+AA', () => {
  test('home page has no violations in dark and light themes', async ({ page }) => {
    await blockExternal(page)
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await waitForHeroEntrance(page)
    await scrollThroughPage(page)

    const failures: string[] = []
    for (const theme of ['dark', 'light'] as const) {
      await ensureTheme(page, theme)
      await expect(page.locator('html')).toHaveClass(new RegExp(`\\b${theme}\\b`))
      const summary = await summarizeAxeViolations(page, `home page (${theme} theme)`)
      if (summary) failures.push(summary)
    }
    expect(failures, failures.join('\n\n')).toEqual([])
  })

  test('project modal dialog has no violations', async ({ page }) => {
    await blockExternal(page)
    await page.goto('/')

    const trigger = page
      .locator('#projects article')
      .first()
      .getByRole('button', { name: /^Open / })
    const title = (await trigger.getAttribute('aria-label'))?.replace(/^Open /, '')
    expect(title).toBeTruthy()

    await trigger.scrollIntoViewIfNeeded()
    await trigger.click()

    const dialog = page.getByRole('dialog', { name: title!, exact: true })
    await expect(dialog).toBeVisible()
    await expect(dialog.getByText('What it does')).toBeVisible()
    await waitForHeroEntrance(page)
    await waitForSurfaceOpacity(dialog)

    await expectNoAxeViolations(page, 'project modal dialog')

    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
  })

  test('certificate dialog has no violations', async ({ page }) => {
    await blockExternal(page)
    await page.goto('/')

    const trigger = page.getByRole('button', { name: /Preview latest certificate:/i })
    await trigger.scrollIntoViewIfNeeded()
    await trigger.click()

    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()
    await expect(dialog.getByRole('img', { name: /certificate scan/i })).toBeVisible()
    await waitForHeroEntrance(page)
    await waitForSurfaceOpacity(dialog)

    await expectNoAxeViolations(page, 'certificate dialog')

    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
  })

  test('open chat companion has no violations', async ({ page }) => {
    await blockExternal(page)
    await page.goto('/')

    const openChat = page.getByRole('button', {
      name: 'Open the chat with Joal and his cats',
    })
    await openChat.scrollIntoViewIfNeeded()
    await openChat.click()

    const dialog = page.getByRole('dialog', {
      name: 'Chat with Joal and his cats',
    })
    await expect(dialog).toBeVisible()

    // Let the greeting finish typing so the scan covers the settled panel.
    await expect(dialog.getByRole('status')).toHaveCount(0, { timeout: 5000 })
    await expect(dialog.getByRole('log')).toBeVisible()
    await waitForHeroEntrance(page)
    await waitForSurfaceOpacity(dialog)

    await expectNoAxeViolations(page, 'chat companion')

    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
  })
})

test.describe('reduced motion, reflow, and fallbacks', () => {
  test('reduced motion renders the home page and reveals content immediately', async ({
    browser,
  }) => {
    const context = await browser.newContext({
      baseURL: BASE_URL,
      reducedMotion: 'reduce',
    })
    const page = await context.newPage()
    const pageErrors: string[] = []
    page.on('pageerror', (error) => pageErrors.push(error.message))

    try {
      await blockExternal(page)
      await page.goto('/')

      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
      await expect(page.getByRole('heading', { name: 'Pocket bench' })).toBeVisible()

      // Reveal wrappers are disabled under reduced motion, so below-the-fold
      // section headings are already at full opacity before scrolling.
      const hiddenAncestors = await page.evaluate(() => {
        const heading = document.querySelector('#projects h2')
        if (!heading) return ['missing #projects h2']
        const problems: string[] = []
        let node: Element | null = heading
        while (node && node.id !== 'projects') {
          const style = getComputedStyle(node)
          if (style.opacity !== '1' || style.visibility === 'hidden' || style.display === 'none') {
            problems.push(
              `${node.tagName.toLowerCase()}.${node.className} opacity=${style.opacity} visibility=${style.visibility} display=${style.display}`,
            )
          }
          node = node.parentElement
        }
        return problems
      })
      expect(hiddenAncestors, 'reveal content should not be hidden under reduced motion').toEqual([])
      await expect(
        page.locator('#projects').getByRole('heading', { name: /Built, shipped, and documented/ }),
      ).toBeVisible()

      expect(pageErrors, 'uncaught page errors under reduced motion').toEqual([])
    } finally {
      await context.close()
    }
  })

  test('200% zoom (640x400 reflow) has no horizontal overflow and CTA stays usable', async ({
    page,
  }) => {
    await blockExternal(page)
    await page.setViewportSize({ width: 640, height: 400 })
    await page.goto('/')

    const h1 = page.getByRole('heading', { level: 1 })
    await expect(h1).toBeVisible()

    const overflowProblems = await page.evaluate(async () => {
      const problems: string[] = []
      const step = 250
      const waitFrame = () => {
        const { promise, resolve } = Promise.withResolvers<void>()
        setTimeout(resolve, 40)
        return promise
      }
      const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
      for (let y = 0; ; y += step) {
        const top = Math.min(y, maxScroll())
        window.scrollTo(0, top)
        await waitFrame()
        const doc = document.documentElement
        const scrollY = Math.round(window.scrollY)
        if (doc.scrollWidth > doc.clientWidth) {
          problems.push(
            `documentElement scrollWidth ${doc.scrollWidth} > clientWidth ${doc.clientWidth} at scrollY=${scrollY}`,
          )
        }
        if (document.body.scrollWidth > doc.clientWidth) {
          problems.push(
            `body scrollWidth ${document.body.scrollWidth} > clientWidth ${doc.clientWidth} at scrollY=${scrollY}`,
          )
        }
        if (y >= maxScroll()) break
      }
      window.scrollTo(0, 0)
      return problems
    })
    expect(overflowProblems, 'horizontal overflow at 640x400').toEqual([])

    await expect(h1).toBeVisible()

    const cta = page.getByRole('link', { name: /Explore selected work/i })
    await cta.scrollIntoViewIfNeeded()
    await expect(cta).toBeVisible()
    await cta.click()
    await expect(page).toHaveURL(/#projects$/)
    await expect(page.locator('#projects').getByRole('heading', { name: /Built, shipped, and documented/ })).toBeVisible()
  })

  test('WebGL fallback keeps the Pocket bench section usable', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'WebGL fallback is exercised on the desktop project')

    await blockExternal(page)
    await page.addInitScript(() => {
      const originalGetContext = HTMLCanvasElement.prototype.getContext
      HTMLCanvasElement.prototype.getContext = function (
        this: HTMLCanvasElement,
        contextId: string,
        ...args: unknown[]
      ) {
        if (contextId === 'webgl' || contextId === 'webgl2' || contextId === 'experimental-webgl') {
          return null
        }
        return (
          originalGetContext as unknown as (
            this: HTMLCanvasElement,
            id: string,
            ...rest: unknown[]
          ) => RenderingContext | null
        ).call(this, contextId, ...args)
      } as typeof HTMLCanvasElement.prototype.getContext
    })

    const pageErrors: string[] = []
    page.on('pageerror', (error) => pageErrors.push(error.message))

    await page.goto('/')

    const bench = page.locator('#telemetry')
    await expect(bench.getByRole('heading', { name: 'Pocket bench' })).toBeVisible()
    await expect(bench.locator('.lucide-cpu')).toBeVisible()
    await expect(bench.getByRole('img', { name: /Interactive 3D model/ })).toHaveCount(0)
    expect(pageErrors, 'uncaught page errors when WebGL is unavailable').toEqual([])
  })
})
