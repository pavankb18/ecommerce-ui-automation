const { test, expect } = require('@playwright/test');
const AuthApi = require('../../api/AuthApi');

const apiEmail = 'testapi@example.com';
const apiPassword = 'Test@1234';

test('TC-API-01: Create Account', async ({ request }) => {
  const authApi = new AuthApi(request);

  await authApi.deleteAccount(apiEmail, apiPassword);

  const response = await authApi.createAccount({
    name: 'Test User',
    email: apiEmail,
    password: apiPassword,
    title: 'Mr',
    birth_date: '1',
    birth_month: '1',
    birth_year: '2000',
    firstname: 'Test',
    lastname: 'User',
    company: 'TestCompany',
    address1: '123 Test Street',
    address2: 'Apt 1',
    country: 'India',
    zipcode: '400001',
    state: 'Maharashtra',
    city: 'Mumbai',
    mobile_number: '9876543210'
  });

  const body = await response.json();

  expect(response.status()).toBe(200);
  expect(body.responseCode).toBe(201);
  expect(body.message).toBe('User created!');
});

test('TC-API-02: Verify Login with Valid Credentials', async ({ request }) => {
  const authApi = new AuthApi(request);

  const response = await authApi.verifyLogin(apiEmail, apiPassword);
  const body = await response.json();

  expect(response.status()).toBe(200);
  expect(body.responseCode).toBe(200);
  expect(body.message).toBe('User exists!');
});

test('TC-API-03: Verify Login with Invalid Password', async ({ request }) => {
  const authApi = new AuthApi(request);

  const response = await authApi.verifyLogin(apiEmail, 'WrongPassword123');
  const body = await response.json();

  expect(response.status()).toBe(200);
  expect(body.responseCode).toBe(404);
  expect(body.message).toBe('User not found!');
});

test('TC-API-06: Delete Account', async ({ request }) => {
  const authApi = new AuthApi(request);

  const response = await authApi.deleteAccount(apiEmail, apiPassword);
  const body = await response.json();

  expect(response.status()).toBe(200);
  expect(body.responseCode).toBe(200);
  expect(body.message).toBe('Account deleted!');
});