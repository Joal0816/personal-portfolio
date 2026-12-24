import { test, expect } from '@playwright/test'

/**
 * components/projects.tsx + components/project-modal.tsx (Base UI Dialog).
 * The first selected-work row's note button opens the modal; Escape closes it
 * and focus returns to the trigger.
 */
test.describe('project modal', () => {
  test('opens from a project row and Escape closes it', async ({ page }) => {
    await page.goto('/')

    const featured = page.locator('#projects article').first()
    const trigger = featured.getByRole('button', { name: /^Open / })
    const triggerLabel = await trigger.getAttribute('aria-label')
    const title = triggerLabel?.replace(/^Open /, '')
    expect(title).toBeTruthy()
    await trigger.click()

    const dialog = page.getByRole('dialog', { name: title!, exact: true })
    await expect(dialog).toBeVisible()
    await expect(dialog.getByText('What it does')).toBeVisible()

    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
    await expect(trigger).toBeFocused()
  })
})
