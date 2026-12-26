class PaymentPage {
  constructor(page) {
    this.page = page;

    this.nameOnCard = '#name_on_card';
    this.cardNumber = '#card_number';
    this.cvc = '#cvc';
    this.expiryMonth = '#card_exp_month';
    this.expiryYear = '#card_exp_year';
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