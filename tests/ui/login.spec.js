// tests/ui/login.spec.js
const { test, expect } = require('@playwright/test');
const LoginPage = require('../../pages/LoginPage');

test('TC-UI-02: User Login with Fixed Credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.clickSignupLogin();
  await loginPage.login('testuser12309@example.com', 'Test@1234');
  await loginPage.verifyLoggedIn();

  await expect(page.locator('a:has-text("Logged in as")')).toContainText('Logged in as Test User');
});