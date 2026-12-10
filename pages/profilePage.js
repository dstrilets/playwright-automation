export class ProfilePage {
    constructor(page) {
        this.page = page;
        this.profileName = page.locator('.profile_name');
    }

    async open() {
        await this.page.goto('/panel/profile');
    }

    async mockProfile(name, lastName) {
        await this.page.route('**/api/users/profile', async (route) => {
            const response = await route.fetch();
            const body = await response.json();

            body.data.name = name;
            body.data.lastName = lastName;

            await route.fulfill({
                response,
                json: body
            });
        });
    }
}