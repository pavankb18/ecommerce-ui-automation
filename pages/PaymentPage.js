class PaymentPage {
  constructor(page) {
    this.page = page;

    this.nameOnCard = 'input[data-qa="name-on-card"]';
    this.cardNumber = 'input[data-qa="card-number"]';
    this.cvc = 'input[data-qa="cvc"]';
    this.expiryMonth = 'input[data-qa="expiry-month"]';
    this.expiryYear = 'input[data-qa="expiry-year"]';
    this.payButton = 'button[data-qa="pay-button"]';
  }

  async fillPaymentDetails() {
    await this.page.waitForSelector(this.nameOnCard);
    await this.page.fill(this.nameOnCard, 'Test User');
    await this.page.fill(this.cardNumber, '4111111111111111');
    await this.page.fill(this.cvc, '123');
    await this.page.fill(this.expiryMonth, '12');
    await this.page.fill(this.expiryYear, '2028');
  }

  async clickPayAndConfirm() {
    await this.page.click(this.payButton);
  }
}

module.exports = PaymentPage;