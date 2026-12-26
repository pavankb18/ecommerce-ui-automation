const { test, expect } = require('@playwright/test');
const LoginPage = require('../../pages/LoginPage');
const CartPage = require('../../pages/CartPage');
const CheckoutPage = require('../../pages/CheckoutPage');
const PaymentPage = require('../../pages/PaymentPage');

test('TC-UI-06: Payment', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);
  const paymentPage = new PaymentPage(page);

  // 1. Login
  await loginPage.goto();
  await loginPage.clickSignupLogin();
  await loginPage.login('testuser12309@example.com', 'Test@1234');

  // 2. Search & Add to Cart
  await cartPage.clickProducts();
  await cartPage.searchProduct('Top');
  await cartPage.addFirstProductToCart();
  await cartPage.clickViewCart();

  // 3. Checkout & Place Order
  await checkoutPage.clickProceedToCheckout();
  await checkoutPage.clickPlaceOrder();

  // 4. Payment
  await paymentPage.fillPaymentDetails();
  await paymentPage.clickPayAndConfirm();

  // 5. Verify Order Placed
  await expect(page.locator('h2[data-qa="order-placed"]')).toContainText('Order Placed!');
});