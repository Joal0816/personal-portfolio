import { test, expect, type Locator, type Page } from '@playwright/test'

/**
 * components/projects.tsx: hovering a Selected work ledger row or an index
 * card opens the aria-hidden hover preview (desktop only), and moving the
 * pointer away dismisses it.
 */

const BASE_URL = process.env.PORTFOLIO_BASE_URL || 'http://localhost:3210'
const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '::1', '[::1]'])
try {
  LOCAL_HOSTS.add(new URL(BASE_URL).hostname)
} catch {
  /* Keep the localhost allow-list if PORTFOLIO_BASE_URL is malformed. */
}

async function blockExternal(page: Page) {
  await page.route('**/*', async (route) => {
    let parsed: URL
    try {
      parsed = new URL(route.request().url())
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

async function scrollToCenterAndHover(page: Page, target: Locator) {
  await target.scrollIntoViewIfNeeded()
  await target.evaluate((element) => element.scrollIntoView({ block: 'center', inline: 'center' }))
  await target.hover()
}

test.describe('project hover previews', () => {
  test('selected work row and expanded index card show and hide the preview', async ({
    page,
  }, testInfo) => {
    test.skip(
      testInfo.project.name !== 'desktop',
      'hover preview requires a fine pointer and md+ viewport',
    )

    await blockExternal(page)
    await page.goto('/')

    const preview = page.getByTestId('project-hover-preview')
    await expect(preview).toBeHidden()

    // Selected work ledger row: preview anchors to the right edge of the row.
    const ledgerRow = page.locator('#projects article').first()
    await scrollToCenterAndHover(page, ledgerRow)
    await expect(preview).toBeVisible()
    await expect(preview.locator('img, svg').first()).toBeVisible()
    const rowBox = await ledgerRow.boundingBox()
    const previewBox = await preview.boundingBox()
    expect(rowBox).not.toBeNull()
    expect(previewBox).not.toBeNull()
    expect(previewBox!.x).toBeGreaterThan(rowBox!.x + rowBox!.width / 2)
    expect(previewBox!.x + previewBox!.width).toBeGreaterThanOrEqual(
      rowBox!.x + rowBox!.width - 24,
    )

    await page.mouse.move(2, 2)
    await expect(preview).toBeHidden()

    // Expand the full index and hover a project index card.
    const showAll = page.getByRole('button', { name: /Show all \d+ projects/ })
    await showAll.scrollIntoViewIfNeeded()
    await showAll.click()
    await expect(showAll).toBeHidden()

    const indexCard = page
      .getByRole('list', { name: 'All projects' })
      .getByRole('listitem')
      .first()
    await scrollToCenterAndHover(page, indexCard)
    await expect(preview).toBeVisible()
    await expect(preview.locator('img, svg').first()).toBeVisible()

    await page.mouse.move(2, 2)
    await expect(preview).toBeHidden()
  })

  test('wide desktop places the ledger preview outside the table on the right', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'wide placement uses the desktop project')
    await page.setViewportSize({ width: 1920, height: 1080 })
    await blockExternal(page)
    await page.goto('/')

    const preview = page.getByTestId('project-hover-preview')
    const ledgerRow = page.locator('#projects article').first()
    await scrollToCenterAndHover(page, ledgerRow)
    await expect(preview).toBeVisible()

    const rowBox = await ledgerRow.boundingBox()
    const previewBox = await preview.boundingBox()
    expect(rowBox).not.toBeNull()
    expect(previewBox).not.toBeNull()
    expect(previewBox!.x).toBeGreaterThanOrEqual(rowBox!.x + rowBox!.width + 8)
    expect(previewBox!.x + previewBox!.width).toBeLessThanOrEqual(1920 - 8)
    expect(previewBox!.width).toBeGreaterThanOrEqual(320)
  })
})
