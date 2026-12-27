import { type Page } from '@playwright/test'
import { createUser, type User } from '../test-data/UserFactory'

export type RegistrationOptions = Partial<User> & { repeatedPassword?: string}

export async function registerNewUser(
    page: Page,
    overrides: RegistrationOptions = {}
) {
    const user = createUser(overrides);
    await page.getByRole('link', { name: 'Register' }).click();
    await page.locator('[id="customer.firstName"]').fill(user.firstName);
    await page.locator('[id="customer.lastName"]').fill(user.lastName);
    await page.locator('[id="customer.address.street"]').fill(user.address);
    await page.locator('[id="customer.address.city"]').fill(user.city);
    await page.locator('[id="customer.address.state"]').fill(user.state);
    await page.locator('[id="customer.address.zipCode"]').fill(user.zipCode);
    await page.locator('[id="customer.phoneNumber"]').fill(user.phoneNumber);
    await page.locator('[id="customer.ssn"]').fill(user.ssn);
    await page.locator('[id="customer.username"]').fill(user.username);
    await page.locator('[id="customer.password"]').fill(user.password);
    await page.locator('#repeatedPassword').fill(overrides.repeatedPassword ?? user.password);
    await page.getByRole('button', { name: 'Register' }).click();

    return user;
}
