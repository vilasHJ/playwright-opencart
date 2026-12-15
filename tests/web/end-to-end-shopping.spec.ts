import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';
import { Helper } from '../../utils/helper';

test('End-to-end shopping flow @master @sanity @regression @end-to-end @web', async ({
    page,
    homePage,
    registrationPage,
    accountPage,
    loginPage,
    searchPage,
    productPage,
    cartPage
}) => {
    const customer = RandomDataUtil.generateCustomerRegistrationPayload();
    const product = Helper.getProductDetails();
    const pageErrors: Error[] = [];
    page.on('pageerror', error => pageErrors.push(error));

    await test.step('1) Open the application', async () => {
        await expect(page).toHaveURL(/localhost\/opencart\/(?:upload\/)?|tutorialsninja\.com\/demo\//);
    });
    console.log("Validation of URL");

    await test.step('2-3) Register a new customer and verify success', async () => {
        await homePage.openRegistration();
        await expect(await registrationPage.isRegistrationPageExists()).toBeTruthy();
        await registrationPage.register(
            customer.firstName,
            customer.lastName,
            customer.email,
            customer.telephone,
            customer.password
        );

        await expect(
            page.getByRole('heading', { name: 'Your Account Has Been Created!', exact: true })
        ).toBeVisible();
    });

    await test.step('4) Log out', async () => {
        await accountPage.logout();
        await expect(page).toHaveURL(/route=account\/logout/);
    });

    await test.step('5-6) Log in again and verify authentication', async () => {
        await homePage.openLogin();
        await expect(await loginPage.isLoginPageVisible()).toBeTruthy();
        await loginPage.login(customer.email, customer.password);
        await expect(page).toHaveURL(/route=account\/account/);
        await expect(page.locator('#content h1')).toHaveText('My Account');
    });

await test.step('7-8) Search for and open the product', async () => {

    await homePage.searchProduct(product.productName);

    await expect(
        page.getByRole('heading', {
            name: `Search - ${product.productName}`,
            exact: true
        })
    ).toBeVisible();

    const productLocator = page.getByText(
        product.productName, {
            exact: true
        }
    );

    await expect(productLocator).toBeVisible({
        timeout: 10000
    });

    await productLocator.click();

    await expect(
        page.getByRole('heading', {
            name: product.productName,
            exact: true
        })
    ).toBeVisible();

});

    await test.step('9) Add the product to the cart', async () => {
        await expect(await productPage.isProductDetailsVisible(product.productName)).toBeTruthy();
        await productPage.addToCart(product.productQuantity);
        await expect(await productPage.isSuccessMessageVisible()).toBeTruthy();
    });

await test.step('10-14) Open the cart and verify product details', async () => {

    // Open Shopping Cart
    await page.getByRole('link', {
        name: 'Shopping Cart',
        exact: true
    }).first().click();

    // Verify cart page URL
    await expect(page).toHaveURL(/route=checkout\/cart/);

    // Verify Shopping Cart heading
    await expect(
        page.getByRole('heading', {
            name: /Shopping Cart/i
        })
    ).toBeVisible({ timeout: 10000 });

    // Locate the visible product row
    const productRow = page.getByRole('row').filter({
        has: page.getByRole('link', {
            name: product.productName,
            exact: true
        })
    });

    // Verify product is present in the cart
    await expect(productRow).toBeVisible();

    // Verify product name
    await expect(
        productRow.getByRole('link', {
            name: product.productName,
            exact: true
        }).filter({ hasText: product.productName })
    ).toBeVisible();

    // Verify product quantity
    await expect(
        productRow.locator('input[name^="quantity"]')
    ).toHaveValue(product.productQuantity);

    // Verify total price
    await expect(
        productRow.getByRole('cell').last()
    ).toContainText(product.totalPrice);

});
});
