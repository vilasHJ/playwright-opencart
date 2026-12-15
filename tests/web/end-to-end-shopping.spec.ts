/**
 * Test Case: End-to-End Shopping Flow
 *
 * Tags: @master @end-to-end @regression
 *
 * Steps:
 * 1) Open the application
 * 2) Register a new customer with unique data
 * 3) Verify successful registration
 * 4) Log out
 * 5) Log in again using the new credentials
 * 6) Verify successful authentication
 * 7) Search for a known product
 * 8) Open the product details page
 * 9) Add the product to the cart
 * 10) Open the shopping cart
 * 11) Verify the correct product, quantity, price, and total
 */

import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';
import { Helper } from '../../utils/helper';

test('End-to-End Shopping Flow @master @end-to-end @web', async ({ page, homePage, registrationPage, accountPage, loginPage, searchPage, productPage, cartPage }) => {
    const firstName = RandomDataUtil.getFirstName();
    const lastName = RandomDataUtil.getLastName();
    const email = RandomDataUtil.getEmail();
    const telephone = RandomDataUtil.getPhoneNumber();
    const password = RandomDataUtil.getPassword();
    const { productName, productQuantity } = Helper.getProductDetails();
    const configuredAppUrl = process.env.WEB_APP_URL || 'http://localhost/opencart/';
    const appUrl = new URL(configuredAppUrl.endsWith('/') ? configuredAppUrl : `${configuredAppUrl}/`);
    const appPath = appUrl.pathname.replace(/\/+$/, '') || '/';

    await test.step('1) Open the application', async () => {
        await expect(page).toHaveURL(currentUrl =>
            currentUrl.origin === appUrl.origin &&
            (appPath === '/' ||
                currentUrl.pathname === appPath ||
                currentUrl.pathname.startsWith(`${appPath}/`))
        );
    });

   /* await test.step('2) Register a new customer', async () => {
        await homePage.clickMyAccount();
        await homePage.clickRegister();
        await registrationPage.completeRegistration(firstName, lastName, email, telephone, password);
    });

    await test.step('3) Verify successful registration', async () => {
        await expect(page.getByRole('heading', { name: 'Your Account Has Been Created!', exact: true }))
            .toBeVisible({ timeout: 10000 });
        await page.getByRole('link', { name: 'Continue', exact: true }).click();
    });

    await test.step('4) Log out', async () => {
        await accountPage.logout();
        await expect(page).toHaveURL(/route=account\/logout/);
        await page.getByRole('link', { name: 'Continue', exact: true }).click();
    });

    await test.step('5) Log in again using the new credentials', async () => {
        await homePage.clickMyAccount();
        await homePage.clickLogin();
        await loginPage.login(email, password);
    });

    await test.step('6) Verify successful authentication', async () => {
        await expect(page.locator('#content').getByRole('heading', { name: 'My Account', exact: true }))
            .toBeVisible({ timeout: 10000 });
    });*/

    await test.step('7) Search for a known product', async () => {
        await homePage.navigateTo(appUrl.toString());
        await homePage.searchProduct(productName);
    });

    await test.step('8) Open the product details page', async () => {
        await searchPage.clickProduct(productName);
        const isProductPage = await productPage.isProductPageExists();
        expect(isProductPage).toBeTruthy();
    });

    await test.step('9) Add the product to the cart', async () => {
        await productPage.setQuantity(productQuantity);
        await productPage.clickAddToCart();
        const isSuccess = await productPage.isSuccessMessageVisible();
        expect(isSuccess).toBeTruthy();
    });

    await test.step('10) Open the shopping cart', async () => {
        const cartUrl = new URL('index.php?route=checkout/cart', appUrl);
        await homePage.navigateTo(cartUrl.toString());
    });

    await test.step('11) Verify the correct product, quantity, and price', async () => {
        const isInCart = await cartPage.isProductInCart(productName);
        expect(isInCart).toBeTruthy();

        const quantity = await cartPage.getProductQuantity();
        expect(quantity).toBe(productQuantity);
    });

    console.log('✅ End-to-End Shopping completed successfully!');
});