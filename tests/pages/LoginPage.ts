import { type Page } from '@playwright/test'

export async function logIn(page: Page, username: string, password: string) {
    await page.locator('input[name="username"]').click();
    await page.locator('input[name="username"]').fill(username);
    await page.locator('input[name="password"]').click();
    await page.locator('input[name="password"]').fill(password);
    await page.getByRole('button', { name: 'Log In' }).click();
}