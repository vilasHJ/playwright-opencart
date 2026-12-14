import { Locator, Page } from '@playwright/test';

export class SearchPage {
    private readonly page: Page;

    // Locators
    private readonly searchHeading: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.searchHeading = page.getByRole('heading', { name: 'Search', exact: true });
    }

    /**
     * Verifies search results are displayed
     * @returns Promise<boolean>
     */
    async isSearchPageVisible(): Promise<boolean> {
        return await this.searchHeading.isVisible();
    }

    /**
     * Opens a product from the search results
     * @param productName - Product name to open
     * @returns Promise<void>
     */
    async openProduct(productName: string): Promise<void> {
        await this.page
            .locator('.product-layout')
            .filter({ hasText: productName })
            .getByRole('link', { name: productName, exact: true })
            .click();
    }

    /**
     * Verifies a product appears in the search results
     * @param productName - Product name to verify
     * @returns Promise<boolean>
     */
    async isProductVisible(productName: string): Promise<boolean> {
        return await this.page
            .locator('.product-layout')
            .filter({ hasText: productName })
            .isVisible();
    }
}
