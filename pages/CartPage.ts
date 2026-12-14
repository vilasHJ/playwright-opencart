import { Locator, Page } from '@playwright/test';

export class CartPage {
    private readonly page: Page;

    // Locators
    private readonly cartHeading: Locator;
    private readonly cartTable: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.cartHeading = page.getByRole('heading', { name: 'Shopping Cart', exact: true });
        this.cartTable = page.locator('#content table.table-bordered');
    }

    /**
     * Verifies the shopping cart page is displayed
     * @returns Promise<boolean>
     */
    async isCartPageVisible(): Promise<boolean> {
        return await this.cartHeading.isVisible();
    }

    /**
     * Verifies a product is present in the cart
     * @param productName - Product name to verify
     * @returns Promise<boolean>
     */
    async isProductInCart(productName: string): Promise<boolean> {
        const row = this.cartTable.locator('tbody tr').filter({ hasText: productName });
        return await row.isVisible();
    }

    /**
     * Gets the quantity of a product
     * @param productName - Product name
     * @returns Promise<string>
     */
    async getProductQuantity(productName: string): Promise<string> {
        const row = this.cartTable.locator('tbody tr').filter({ hasText: productName });
        const quantity = await row.locator('input[type="text"]').inputValue();
        return quantity;
    }

    /**
     * Gets the unit price of a product
     * @param productName - Product name
     * @returns Promise<string>
     */
    async getProductPrice(productName: string): Promise<string> {
        const row = this.cartTable.locator('tbody tr').filter({ hasText: productName });
        const price = await row.locator('td').nth(4).textContent();
        return price ? price.trim() : '';
    }

    /**
     * Gets the applicable cart total
     * @returns Promise<string>
     */
    async getCartTotal(): Promise<string> {
        const totalRow = this.page
            .locator('#content table.table-bordered')
            .last()
            .locator('tbody tr')
            .filter({ hasText: 'Total' });
        const total = await totalRow.locator('td').last().textContent();
        return total ? total.trim() : '';
    }
}
