import { Locator, Page } from '@playwright/test';

export class LoginPage {
    private readonly page: Page;

    // Locators
    private readonly emailInput: Locator;
    private readonly passwordInput: Locator;
    private readonly loginButton: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.emailInput = page.locator('#input-email');
        this.passwordInput = page.locator('#input-password');
        this.loginButton = page.getByRole('button', { name: 'Login', exact: true });
    }

    /**
     * Logs in using the provided credentials
     * @param email - Customer email
     * @param password - Customer password
     * @returns Promise<void>
     */
    async login(email: string, password: string): Promise<void> {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    /**
     * Verifies the login page is displayed
     * @returns Promise<boolean>
     */
    async isLoginPageVisible(): Promise<boolean> {
        return await this.emailInput.isVisible();
    }
}
