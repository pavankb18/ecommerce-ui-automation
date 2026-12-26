// tests/ui/productSearch.spec.js
const { test, expect } = require('@playwright/test');
const ProductPage = require('../../pages/ProductPage');

test('TC-UI-03: Product Search by Keyword', async ({ page }) => {
  const productPage = new ProductPage(page);

  await productPage.goto();
  await productPage.clickProducts();
  await productPage.searchProduct('Top');
  await productPage.verifySearchResultsVisible();

  await expect(page.locator('h2.title.text-center')).toContainText('Searched Products');
  await expect(page.locator('.features_items .productinfo p').first()).toContainText('Top');
});