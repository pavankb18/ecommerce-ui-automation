const { test, expect } = require('@playwright/test');
const LoginPage = require('../../pages/LoginPage');
const CartPage = require('../../pages/CartPage');
const CheckoutPage = require('../../pages/CheckoutPage');

test('TC-UI-05: Checkout', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  // 1. Login first
  await loginPage.goto();
  await loginPage.clickSignupLogin();
  await loginPage.login('testuser12309@example.com', 'Test@1234');

  // 2. Add product to cart
  await cartPage.clickProducts();
  await cartPage.searchProduct('Top');
  await cartPage.addFirstProductToCart();
  await cartPage.clickViewCart();

  // 3. Proceed to checkout
  await checkoutPage.clickProceedToCheckout();
  await expect(page.locator('#address_delivery')).toBeVisible();

  // 4. Place order (goes to payment page)
  await checkoutPage.clickPlaceOrder();
});