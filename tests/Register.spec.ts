import { test, expect } from '@playwright/test'
import * as registrationPage from './pages/RegistrationPage'
import * as loginPage from './pages/LoginPage'
import * as homePage from './pages/HomePage'


test.describe('Registration tests', () => {


    test('Register new user with valid data', async ({ page }) => {
        await page.goto('/');

        const loginData = await test.step('Register user with valid data', async () => {
            const data = await registrationPage.registerNewUser(page);
            await test.info().attach('Login Data', {body: JSON.stringify(data)});
            return data;
        });
        await test.step('Log out as registered user and log in with created user', async () => {
            await homePage.logOut(page);
            await loginPage.logIn(page, loginData.username, loginData.password);
        });
        await test.step('Check that user account total is displayed after login', async () => {
            const totalAmountCell = page.getByRole('cell', { name: 'Total' });
            await expect(totalAmountCell).toBeVisible()
        });
    });
    test('Registration with existing username fails', async ({ page }) => {
        await page.goto('/');

        const existingUsername = await test.step('Register a new user', async () => {
             return (await registrationPage.registerNewUser(page)).username;
        })
        await test.step('Log out', async () => {
            await homePage.logOut(page);
        })
        await test.step('Register with previously registered username', async () => {
            await registrationPage.registerNewUser(page, { username: existingUsername });
            await test.info().attach('Existing Username', {body: existingUsername});
        })
        await test.step('Check error message that username already exists appears', async () => {
            await expect(page.getByRole('cell', { name: 'This username already exists.' })).toBeVisible();
        })

    });
    test('Registration with missing first name fails', async ({ page }) => {
        await page.goto('/');

        await test.step('Register with missing first Name', async () => {
            await registrationPage.registerNewUser(page, { firstName: '' });
        })
        await test.step('Check error message that First name is required.', async () => {
            await expect(page.getByRole('cell', { name: 'First name is required.' })).toBeVisible();
        })

    });
})