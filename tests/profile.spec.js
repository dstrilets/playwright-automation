import { test, expect } from '@playwright/test';
import { ProfilePage } from '../pages/profilePage.js';

test.use({
    storageState: 'playwright/.auth/user.json'
});

test.describe('Profile network tests', () => {

    test('Should display mocked user profile data', async ({ page }) => {
        const profilePage = new ProfilePage(page);

        const name = 'Anna';
        const lastName = 'Smith';

        await profilePage.mockProfile(name, lastName);
        await profilePage.open();

        await expect(profilePage.profileName)
            .toHaveText(`${name} ${lastName}`);
    });

});