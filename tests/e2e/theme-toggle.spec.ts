import { test, expect } from '@playwright/test'

/**
 * components/theme-toggle.tsx: the page resolves its first-visit theme from
 * prefers-color-scheme (or a stored choice), and clicking swaps the
 * `dark` / `light` class on <html> and persists the choice.
 */
test.describe('theme toggle', () => {
  test('toggles the light/dark state on <html> and renders in both states', async ({
    page,
  }) => {
    await page.goto('/')

    const toggle = page
      .getByRole('button', { name: /Switch to daylight|Switch to lamp/i })
      .filter({ visible: true })
      .first()
    await expect(toggle).toBeVisible()

    const htmlClass = () => page.evaluate(() => document.documentElement.className)
    const initialClass = await htmlClass()
    expect(initialClass.match(/\b(light|dark)\b/)?.[1]).toBeTruthy()
    const isDark = /\bdark\b/.test(initialClass)

    await toggle.click()
    await expect.poll(htmlClass).toMatch(isDark ? /\blight\b/ : /\bdark\b/)
    expect(await htmlClass()).not.toMatch(isDark ? /\bdark\b/ : /\blight\b/)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

    await toggle.click()
    await expect.poll(htmlClass).toMatch(isDark ? /\bdark\b/ : /\blight\b/)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  })

  test('first visit follows prefers-color-scheme when nothing is stored', async ({
    browser,
  }) => {
    const baseURL = process.env.PORTFOLIO_BASE_URL || 'http://localhost:3210'
    for (const scheme of ['light', 'dark'] as const) {
      const context = await browser.newContext({ colorScheme: scheme, baseURL })
      const page = await context.newPage()
      await page.goto('/')
      await expect
        .poll(() =>
          page.evaluate(
            (expected) => document.documentElement.classList.contains(expected),
            scheme,
          ),
        )
        .toBe(true)
      await context.close()
    }
  })
})
