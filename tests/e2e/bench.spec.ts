import { test, expect } from '@playwright/test'

/**
 * The Pocket bench section rendered inside the hero (id="telemetry").
 * It is the interactive 3D board model; the full simulator dialog was removed.
 */
test.describe('the pocket bench section', () => {
  test('renders the bench section', async ({ page }) => {
    await page.goto('/')

    await expect(page.getByRole('heading', { name: /Pocket bench/ })).toBeVisible()
  })
})
