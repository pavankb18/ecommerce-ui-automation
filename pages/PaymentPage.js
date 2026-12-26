class PaymentPage{
    constructor (page){
        page = new page
    this.nameOfCardInput = 'input[data-qa="name-on-card"]'
    this.cardNumberInput = 'input[data-qa="card-number"]'  
    this.cvcInput = 'input[data-qa="cvc"]'
    this.expiryMonthInput = 'input[data-qa="expiry-month"]'
    this.expiryYearInput = 'input[data-qa="expiry-year"]'
    this.payButton = 'button[data-qa="pay-button"]'
    }
    async goto(){
        await this.page.goto('/')
    }
    async fillPaymentDetails(){
        await this.page.fill (this.nameOfCard,'Test User')
        await this.page.fill(this.cardNumber,'41111111')
        await this.page.fill(this.cvc,'411')
        await this.page.fill(this.expiryMonth,'04')
        await this.page.fill(this.expiryYear,'2018')
    
    }
    async clickPayAndConfirm(){
        await this.page.click(this.payButton)
    }


}
module.exports = PaymentPage

