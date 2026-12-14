import { Locator, Page } from '@playwright/test';

export class ProductPage {
    private readonly page: Page;

    // Locators
    private readonly productHeading: Locator;
    private readonly quantityInput: Locator;
    private readonly addToCartButton: Locator;
    private readonly successAlert: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.productHeading = page.locator('#content h1');
        this.quantityInput = page.locator('#input-quantity');
        this.addToCartButton = page.locator('#button-cart');
        this.successAlert = page.locator('.alert-success');
    }

    /**
     * Verifies the product details page is displayed
     * @param productName - Product name to verify
     * @returns Promise<boolean>
     */
    async isProductDetailsVisible(productName: string): Promise<boolean> {
        return await this.productHeading.getByText(productName, { exact: true }).isVisible();
    }

    /**
     * Adds the product to the cart
     * @param quantity - Quantity to add
     * @returns Promise<void>
     */
    async addToCart(quantity: string): Promise<void> {
        await this.quantityInput.fill(quantity);
        await this.addToCartButton.click();
        await this.successAlert.waitFor({ state: 'visible' });
    }

    /**
     * Verifies the product-added success message
     * @returns Promise<boolean>
     */
    async isSuccessMessageVisible(): Promise<boolean> {
        return await this.successAlert.isVisible();
    }

    /**
     * Opens the shopping cart
     * @returns Promise<void>
     */
    async openCart(): Promise<void> {
        await this.page.locator('#cart').click();
        await this.page.getByRole('link', { name: 'Shopping Cart', exact: true }).click();
    }
}
