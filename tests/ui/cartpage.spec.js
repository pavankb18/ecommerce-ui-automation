const { test, expect } = require('@playwright/test');
const CartPage = require('../../pages/CartPage');

test('TC-UI-04: Cart Operations', async ({ page }) => {
  const cartPage = new CartPage(page);

  await cartPage.goto();
  await cartPage.clickProducts();
  await cartPage.searchProduct('Top');
  await cartPage.addFirstProductToCart();
  await cartPage.clickViewCart();

  await expect(page.locator('#cart_info_table tbody tr')).toHaveCount(1);

  await cartPage.clickRemoveItem();

  await expect(page.locator('#empty_cart')).toBeVisible();
});