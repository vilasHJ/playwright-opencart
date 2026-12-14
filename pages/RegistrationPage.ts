import { Locator, Page } from '@playwright/test';

export class RegistrationPage {
    private readonly page: Page;

    // Locators
    private readonly firstNameInput: Locator;
    private readonly lastNameInput: Locator;
    private readonly emailInput: Locator;
    private readonly telephoneInput: Locator;
    private readonly passwordInput: Locator;
    private readonly confirmPasswordInput: Locator;
    private readonly privacyPolicyCheckbox: Locator;
    private readonly continueButton: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.firstNameInput = page.locator('#input-firstname');
        this.lastNameInput = page.locator('#input-lastname');
        this.emailInput = page.locator('#input-email');
        this.telephoneInput = page.locator('#input-telephone');
        this.passwordInput = page.locator('#input-password');
        this.confirmPasswordInput = page.locator('#input-confirm');
        this.privacyPolicyCheckbox = page.locator('input[name="agree"]');
        this.continueButton = page.getByRole('button', { name: 'Continue', exact: true });
    }

    /**
     * Verifies the registration page is displayed
     * @returns Promise<boolean>
     */
    async isRegistrationPageExists(): Promise<boolean> {
        return await this.firstNameInput.isVisible();
    }

    /**
     * Registers a customer
     * @param firstName - Customer first name
     * @param lastName - Customer last name
     * @param email - Customer email
     * @param telephone - Customer telephone
     * @param password - Customer password
     * @returns Promise<void>
     */
    async register(
        firstName: string,
        lastName: string,
        email: string,
        telephone: string,
        password: string
    ): Promise<void> {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.emailInput.fill(email);
        if (await this.telephoneInput.isVisible()) {
            await this.telephoneInput.fill(telephone);
        }
        await this.passwordInput.fill(password);
        if (await this.confirmPasswordInput.isVisible()) {
            await this.confirmPasswordInput.fill(password);
        }
        await this.privacyPolicyCheckbox.check();
        await this.continueButton.click();
    }
}
