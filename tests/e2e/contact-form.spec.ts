import { test, expect } from '@playwright/test'

/**
 * components/contact.tsx — validates client-side, posts to /api/contact, and
 * falls back to a mailto: dispatch when the server route is unavailable or not
 * configured. The init script cancels mailto: navigations so headless Chromium
 * never launches an external mail handler during tests.
 */
test.describe('contact form', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      type NavigateEvent = {
        cancelable: boolean
        destination: { url: string }
        preventDefault: () => void
      }
      const w = window as unknown as {
        navigation?: {
          addEventListener: (type: string, listener: (e: NavigateEvent) => void) => void
        }
      }
      try {
        w.navigation?.addEventListener('navigate', (e) => {
          if (e.cancelable && e.destination.url.startsWith('mailto:')) {
            e.preventDefault()
          }
        })
      } catch {
        // Guard is best effort only; headless Chromium never hands mailto:
        // URLs to an external handler anyway.
      }
    })

    await page.goto('/')
  })

  test('submitting the empty form shows validation errors', async ({ page }) => {
    await page.getByRole('button', { name: 'Send message' }).click()

    await expect(page.getByText('Please add your name.')).toBeVisible()
    await expect(page.getByText('Please add an email I can reply to.')).toBeVisible()
    await expect(page.getByText('Please write a message.')).toBeVisible()
  })

  test('delivers through the server endpoint when configured', async ({ page }) => {
    let posted: Record<string, unknown> | null = null
    await page.route('**/api/contact', async (route) => {
      posted = route.request().postDataJSON() as Record<string, unknown>
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ ok: true }),
      })
    })

    await page.getByLabel('Your name', { exact: true }).fill('Playwright Test')
    await page.getByLabel('Your email', { exact: true }).fill('test@example.com')
    await page.getByRole('textbox', { name: 'Message', exact: true }).fill('Automated test run — please ignore.')
    await page.getByRole('button', { name: 'Send message' }).click()

    const statusBox = page.locator('#contact form').getByRole('status')
    await expect(statusBox).toContainText('Message sent')
    expect(posted).toMatchObject({
      name: 'Playwright Test',
      email: 'test@example.com',
      message: 'Automated test run — please ignore.',
      channel: 'both',
    })
    expect(new URL(page.url()).pathname).toBe('/')
  })

  test('falls back to the mailto dispatch UI when the endpoint is unavailable', async ({ page }) => {
    await page.route('**/api/contact', async (route) => {
      await route.fulfill({
        status: 503,
        contentType: 'application/json',
        body: JSON.stringify({ ok: false, code: 'email_not_configured' }),
      })
    })

    await page.getByLabel('Your name', { exact: true }).fill('Playwright Test')
    await page.getByLabel('Your email', { exact: true }).fill('test@example.com')
    await page.getByRole('textbox', { name: 'Message', exact: true }).fill('Automated fallback run — please ignore.')
    await page.getByRole('button', { name: 'Send message' }).click()

    const statusBox = page.locator('#contact form').getByRole('status')
    await expect(statusBox).toContainText('Your mail app should now be open with this message.')
    await expect(statusBox.getByRole('button', { name: /Copy message/ })).toBeVisible()
    expect(new URL(page.url()).pathname).toBe('/')
  })
})
