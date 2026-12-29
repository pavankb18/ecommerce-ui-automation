const { test, expect } = require('@playwright/test');
const ProductApi = require('../../api/ProductApi');

test('TC-API-04: Get Product List', async ({ request }) => {
  const productApi = new ProductApi(request);
  const response = await productApi.getProductsList();
  const body = await response.json();

  expect(response.status()).toBe(200);
  expect(body.responseCode).toBe(200);
  expect(Array.isArray(body.products)).toBe(true);
  expect(body.products.length).toBeGreaterThan(0);
});

test('TC-API-05: Search Product', async ({ request }) => {
  const productApi = new ProductApi(request);
  const response = await productApi.searchProduct('Top');
  const body = await response.json();

  expect(response.status()).toBe(200);
  expect(body.responseCode).toBe(200);
  expect(Array.isArray(body.products)).toBe(true);
  expect(body.products.length).toBeGreaterThan(0);
  expect(body.products[0].name).toContain('Top');
});