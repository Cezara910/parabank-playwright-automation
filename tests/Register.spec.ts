import { test, expect } from '@playwright/test'
import { faker } from '@faker-js/faker'
import * as registrationPage from './pages/RegistrationPage'
import * as loginPage from './pages/LoginPage'
import * as homePage from './pages/HomePage'
import { createUser, type User } from './test-data/UserFactory'

type NegativeCase = {
    title: string,
    override: registrationPage.RegistrationOptions,
    errorMessage: string;
    knownBug?: string;
}
const negativeCases: NegativeCase[] = [
    {
        title: 'Registration with missing first name fails with error message',
        override: { firstName: '' },
        errorMessage: 'First name is required.'
    },
    {
        title: 'Registration with missing last name fails with error message',
        override: { lastName: '' },
        errorMessage: 'Last name is required.'
    },
    {
        title: 'Registration with incorrect repeated password fails with error message',
        override: { repeatedPassword: 'wrongPassword' },
        errorMessage: 'Passwords did not match'
    },
    {
        title: 'Registration with username with more than 20 characters fails with error message',
        override: { username: faker.string.uuid() },
        errorMessage: 'Username should be 20 characters max.',
        knownBug: 'Parabank displays username already exists error for username with more than 20 characters that does not exist.'
    }


]

test.describe('Registration tests', () => {
    // Run tests in order, because parallel runs cause issue at user registration (Limitation discovered while testing Parabank)
    test.describe.configure({ mode: 'default' })
    test('Register new user with valid data', async ({ page }) => {
        await page.goto('');

        const loginData = await test.step('Register user with valid data', async () => {
            const data = await registrationPage.registerNewUser(page);
            await test.info().attach('Login Data', { body: JSON.stringify(data) });
            return data;
        });
        await test.step('Log out as registered user and log in with created user', async () => {
            await homePage.logOut(page);
            await loginPage.logIn(page, loginData.username, loginData.password);
        });
        await test.step('Check that user account total is displayed after login', async () => {
            await expect(page.getByRole('table').getByRole('columnheader', { name: 'Balance' })).toBeVisible();
            const tableHeadings = await page.getByRole('table').locator('thead').locator('th').allTextContents();
            const balanceHeadingIndex = tableHeadings.findIndex((tableHeading) => tableHeading.includes('Balance'));
            if (balanceHeadingIndex !== -1) {
                const totalAmountRow = page.getByRole('table').locator('tbody').locator('tr').last();
                const totalAmountCell = totalAmountRow.locator('td').nth(balanceHeadingIndex);
                await expect(totalAmountCell).toContainText(/\$\d/)
            }
            else throw new Error('Balance cell was not found!');
        });
    });
    test('Registration with existing username fails', async ({ page }) => {
        await page.goto('');

        const existingUsername = await test.step('Register a new user', async () => {
            return (await registrationPage.registerNewUser(page)).username;
        })
        await test.step('Log out', async () => {
            await homePage.logOut(page);
        })
        await test.step('Register with previously registered username', async () => {
            await registrationPage.registerNewUser(page, { username: existingUsername });
            await test.info().attach('Existing Username', { body: existingUsername });
        })
        await test.step('Check error message that username already exists appears', async () => {
            await expect(page.getByRole('cell', { name: 'This username already exists.' })).toBeVisible();
        })

    });

    for (const negativeCase of negativeCases) {
        test(negativeCase.title, async ({ page }) => {
            test.fail(!!negativeCase.knownBug, negativeCase.knownBug)

            await page.goto('');

            await test.step(`Register with user ${JSON.stringify(negativeCase.override)}`, async () => {
                await registrationPage.registerNewUser(page, negativeCase.override);
            })
            await test.step(`Check error message is equal to ${negativeCase.errorMessage}`, async () => {
                await expect(page.getByRole('cell', { name: negativeCase.errorMessage })).toBeVisible();
            })
        })
    }
})