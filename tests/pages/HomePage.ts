import { type Page } from '@playwright/test'

export async function logOut(page: Page) {
    await page.getByRole('link', { name: 'Log Out' }).click();
}