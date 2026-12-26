class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.proceedToCheckoutBtn = 'a:has-text("Proceed To Checkout")';
    this.placeOrderBtn = 'a:has-text("Place Order")';
  }

  async clickProceedToCheckout() {
    await this.page.waitForSelector(this.proceedToCheckoutBtn);
    await this.page.click(this.proceedToCheckoutBtn);
  }

  async clickPlaceOrder() {
    await this.page.waitForSelector(this.placeOrderBtn);
    await this.page.click(this.placeOrderBtn);
  }
}

module.exports = CheckoutPage;