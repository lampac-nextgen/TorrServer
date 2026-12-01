import { test, expect } from '../fixtures/mock-test'

test('logs dialog lists server records', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  await page.getByRole('button', { name: 'Logs' }).first().click()
  const dialog = page.locator('.modal__dialog').filter({ has: page.getByRole('heading', { name: 'Logs' }) })
  await expect(dialog.getByText('INFO torr client started')).toBeVisible({ timeout: 20_000 })
  await expect(dialog.getByText('ERROR web boom')).toBeVisible()
})
