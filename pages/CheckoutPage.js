class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.proceedToCheckoutBtn = 'a:has-text("Proceed To Checkout")';
    this.placeOrderBtn = 'a:has-text("Place Order")';
  }

  async clickProceedToCheckout() {
    await this.page.locator(this.proceedToCheckoutBtn).click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async clickPlaceOrder() {
    await this.page.locator(this.placeOrderBtn).scrollIntoViewIfNeeded();
    await this.page.locator(this.placeOrderBtn).click();
    await this.page.waitForLoadState('domcontentloaded');
  }
}

module.exports = CheckoutPage;