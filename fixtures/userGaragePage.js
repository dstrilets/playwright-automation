import { test as base, expect } from '@playwright/test';
import { GaragePage } from '../pages/garagePage.js';

export const test = base.extend({
    userGaragePage: async ({ browser, baseURL, httpCredentials }, use) => {
        const context = await browser.newContext({
            baseURL,
            httpCredentials,
            storageState: 'playwright/.auth/user.json'
        });

        const page = await context.newPage();
        const garagePage = new GaragePage(page);

        try {
            await garagePage.open();
            await use(garagePage);
        } finally {
            await context.close();
        }
    }
});

export { expect };