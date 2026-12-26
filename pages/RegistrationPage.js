// pages/RegistrationPage.js
class RegistrationPage {
  constructor(page) {
    this.page = page;

    // Locators
    this.signupLoginLink = 'a[href="/login"]';
    this.signupNameInput = 'input[data-qa="signup-name"]';
    this.signupEmailInput = 'input[data-qa="signup-email"]';
    this.signupButton = 'button[data-qa="signup-button"]';

    this.titleMrRadio = '#id_gender1';
    this.passwordInput = '#password';
    this.daysSelect = '#days';
    this.monthsSelect = '#months';
    this.yearsSelect = '#years';

    this.firstNameInput = '#first_name';
    this.lastNameInput = '#last_name';
    this.addressInput = '#address1';
    this.countrySelect = '#country';
    this.stateInput = '#state';
    this.cityInput = '#city';
    this.zipcodeInput = '#zipcode';
    this.mobileInput = '#mobile_number';

    this.createAccountButton = 'button[data-qa="create-account"]';
    this.accountCreatedHeader = 'h2[data-qa="account-created"]';
  }

  async goto() {
    await this.page.goto('/');
  }

  async clickSignupLogin() {
    await this.page.click(this.signupLoginLink);
  }

  async startSignup(name, email) {
    await this.page.fill(this.signupNameInput, name);
    await this.page.fill(this.signupEmailInput, email);
    await this.page.click(this.signupButton);
  }

  async fillAccountDetails(details) {
    await this.page.check(this.titleMrRadio);
    await this.page.fill(this.passwordInput, details.password);
    await this.page.selectOption(this.daysSelect, details.day);
    await this.page.selectOption(this.monthsSelect, details.month);
    await this.page.selectOption(this.yearsSelect, details.year);
    await this.page.fill(this.firstNameInput, details.firstName);
    await this.page.fill(this.lastNameInput, details.lastName);
    await this.page.fill(this.addressInput, details.address);
    await this.page.selectOption(this.countrySelect, details.country);
    await this.page.fill(this.stateInput, details.state);
    await this.page.fill(this.cityInput, details.city);
    await this.page.fill(this.zipcodeInput, details.zipcode);
    await this.page.fill(this.mobileInput, details.mobile);
  }

  async createAccount() {
    await this.page.click(this.createAccountButton);
  }

  async verifyAccountCreated() {
    await this.page.waitForSelector(this.accountCreatedHeader);
  }
}

module.exports = RegistrationPage;