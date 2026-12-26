const { test, expect } = require('@playwright/test');
const RegistrationPage = require('../../pages/RegistrationPage');

test('TC-UI-01: User Registration with Fixed Email', async ({ page, request }) => {
  const email = 'testuser12309@example.com';
  const password = 'Test@1234';

  // Clean state: delete account if it already exists via API
  await request.delete('https://automationexercise.com/api/deleteAccount', {
    form: { email, password }
  });

  const registrationPage = new RegistrationPage(page);

  await registrationPage.goto();
  await registrationPage.clickSignupLogin();
  await registrationPage.startSignup('Test User', email);
  await registrationPage.fillAccountDetails({
    password: password,
    day: '1',
    month: '1',
    year: '2000',
    firstName: 'Test',
    lastName: 'User',
    address: '123 Test Street',
    country: 'India',
    state: 'Maharashtra',
    city: 'Mumbai',
    zipcode: '400001',
    mobile: '9876543210',
  });
  await registrationPage.createAccount();
  await registrationPage.verifyAccountCreated();

  await expect(page.locator('h2[data-qa="account-created"]')).toContainText('Account Created!');
});