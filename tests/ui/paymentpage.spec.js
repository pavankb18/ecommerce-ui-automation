const {test,expect} = require('@playwright/test')
const LoginPage = require('../../pages/LoginPage')
const CartPage = require('../../pages/CartPage')
const CheckoutPage = require('../../pages/CheckoutPage')
const PaymentPage = require('../../pages/PaymentPage')
test('TC-UI-06: Payment',async({page})=>{
    const loginpage = new LoginPage(page)
    const productpage = new ProductPage(page)
    const cartpage = new CartPage(page)
    const checkoutpage = new CheckoutPage(page)
    const paymentpage = new PaymentPage(page)

    await loginpage.goto()
    await loginpage.clickSignupLogin()
   await  loginpage.fill('testuser12309@example.com', 'Test@1234')

  await cartpage.goto()
  await cartpage.clickProducts()
  await cartpage.searchProduct('Top')
  await cartpage.addFirstProductToCart()
  await cartpage.clickViewCart()

  await checkoutpage.clickProceedToCheckout()
await checkoutpage.clickPlaceOrder()
 
await paymentpage.fillPaymentDetails()
await paymentpage.clickPaymentAndConfirm()

await expect(page.locator('h2[data-qa="order-placed"]')).toContainText('order Placed!')



})