import { test as setup, expect } from '@playwright/test';
import fs from 'node:fs';

const authFile = 'playwright/.auth/user.json';

setup('Authenticate user', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('button', {
        name: 'Sign In',
        exact: true
    }).click();

    await page.locator('#signinEmail').fill(process.env.USER_EMAIL);
    await page.locator('#signinPassword').fill(process.env.USER_PASSWORD);

    await page.getByRole('button', {
        name: 'Login',
        exact: true
    }).click();

    await expect(page).toHaveURL(/\/panel\/garage/);

    fs.mkdirSync('playwright/.auth', { recursive: true });

    await page.context().storageState({ path: authFile });
});