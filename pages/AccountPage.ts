import { Locator, Page } from '@playwright/test';

export class AccountPage {
    private readonly page: Page;

    // Locators
    private readonly successHeading: Locator;
    private readonly accountHeading: Locator;
    private readonly myAccountLink: Locator;
    private readonly logoutLink: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.successHeading = page.getByRole('heading', { name: 'Your Account Has Been Created!', exact: true });
        this.accountHeading = page.locator('#content').getByRole('heading', { name: 'My Account', exact: true });
        this.myAccountLink = page.getByRole('link', { name: 'My Account', exact: true }).first();
        this.logoutLink = page.getByRole('link', { name: 'Logout', exact: true });
    }

    /**
     * Verifies registration success
     * @returns Promise<boolean>
     */
    async isRegistrationSuccessVisible(): Promise<boolean> {
        return await this.successHeading.isVisible();
    }

    /**
     * Verifies the account page is displayed
     * @returns Promise<boolean>
     */
    async isAccountPageVisible(): Promise<boolean> {
        return await this.accountHeading.isVisible();
    }

    /**
     * Logs out of the account
     * @returns Promise<void>
     */
    async logout(): Promise<void> {
        await this.myAccountLink.hover();
        await this.logoutLink.click();
    }
}
