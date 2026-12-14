import { Locator, Page } from '@playwright/test';

export class HomePage {
    private readonly page: Page;

    // Locators
    private readonly myAccountButton: Locator;
    private readonly registerLink: Locator;
    private readonly loginLink: Locator;
    private readonly searchInput: Locator;
    private readonly searchButton: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.myAccountButton = page.getByRole('button', { name: 'My Account', exact: true }).first();
        const topNavigation = page.locator('#top');
        this.registerLink = topNavigation.getByRole('link', { name: 'Register', exact: true });
        this.loginLink = topNavigation.getByRole('link', { name: 'Login', exact: true });
        this.searchInput = page.locator('input[name="search"]').first();
        this.searchButton = page.locator('form[action*="search.redirect"] button[type="submit"]');
    }

    /**
     * Opens the registration page
     * @returns Promise<void>
     */
    async openRegistration(): Promise<void> {
        await this.myAccountButton.click();
        await this.registerLink.click();
    }

    /**
     * Opens the login page
     * @returns Promise<void>
     */
    async openLogin(): Promise<void> {
        await this.myAccountButton.click();
        await this.loginLink.click();
    }

    /**
     * Searches for a product
     * @param productName - Product name to search for
     * @returns Promise<void>
     */
    async searchProduct(productName: string): Promise<void> {
        await this.searchInput.fill(productName);
        await this.searchButton.click();
    }
}
