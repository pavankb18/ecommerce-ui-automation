// pages/LoginPage.js
class LoginPage {
  constructor(page) {
    this.page = page;

    this.signupLoginLink = 'a[href="/login"]';
    this.loginEmailInput = 'input[data-qa="login-email"]';
    this.loginPasswordInput = 'input[data-qa="login-password"]';
    this.loginButton = 'button[data-qa="login-button"]';
   this.loggedInText = 'li a:has-text("Logged in as")';
  }

  async goto() {
    await this.page.goto('/');
  }

  async clickSignupLogin() {
    await this.page.click(this.signupLoginLink);
  }

  async login(email, password) {
    await this.page.fill(this.loginEmailInput, email);
    await this.page.fill(this.loginPasswordInput, password);
    await this.page.click(this.loginButton);
  }

  async verifyLoggedIn() {
    await this.page.waitForSelector(this.loggedInText);
  }
}

module.exports = LoginPage;