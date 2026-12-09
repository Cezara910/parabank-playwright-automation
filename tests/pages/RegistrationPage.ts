import { type Page } from '@playwright/test'
import { faker } from '@faker-js/faker'

type RegistrationData = {
    firstName: string;
    lastName: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    phoneNumber: string;
    ssn: string;
    username: string;
    password: string;
}

export async function registerNewUser(
    page: Page,
    overrides: Partial<RegistrationData> = {}
) {
    const firstName = overrides.firstName ?? faker.person.firstName();
    const lastName = overrides.lastName ?? faker.person.lastName();
    const address = overrides.address ?? faker.location.streetAddress();
    const city = overrides.city ?? faker.location.city();
    const state = overrides.state ?? faker.location.state();
    const zipCode = overrides.zipCode ?? faker.location.zipCode();
    const phoneNumber = overrides.phoneNumber ?? faker.phone.number();
    const ssn = overrides.ssn ?? `${faker.string.numeric(3)}-${faker.string.numeric(2)}-${faker.string.numeric(4)}`;
    const username = overrides.username ?? `${faker.internet.username()}_${Date.now()}`;
    const password = overrides.password ?? faker.internet.password();

    await page.getByRole('link', { name: 'Register' }).click();
    await page.locator('[id="customer.firstName"]').fill(firstName);
    await page.locator('[id="customer.lastName"]').fill(lastName);
    await page.locator('[id="customer.address.street"]').fill(address);
    await page.locator('[id="customer.address.city"]').fill(city);
    await page.locator('[id="customer.address.state"]').fill(state);
    await page.locator('[id="customer.address.zipCode"]').fill(zipCode);
    await page.locator('[id="customer.phoneNumber"]').fill(phoneNumber);
    await page.locator('[id="customer.ssn"]').fill(ssn);
    await page.locator('[id="customer.username"]').fill(username);
    await page.locator('[id="customer.password"]').fill(password);
    await page.locator('#repeatedPassword').fill(password);
    await page.getByRole('button', { name: 'Register' }).click();

    return {
        username,
        password,
    }
}
