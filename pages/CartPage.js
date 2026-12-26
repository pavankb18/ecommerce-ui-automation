class CartPage {
  constructor(page) {
    this.page = page;

    this.productsLink = 'a[href="/products"]';
    this.searchInput = '#search_product';
    this.searchButton = '#submit_search';
    this.firstProductAddBtn = '.features_items .productinfo .add-to-cart';
    this.viewCartLink = 'u:has-text("View Cart")';
    this.removeItemButton = '.cart_quantity_delete';
  }

  async goto() {
    await this.page.goto('/');
  }

  async clickProducts() {
    await this.page.click(this.productsLink);
    await this.page.waitForSelector(this.searchInput);
  }

  async searchProduct(keyword) {
    await this.page.fill(this.searchInput, keyword);
    await this.page.click(this.searchButton);
  }

  async addFirstProductToCart() {
    await this.page.waitForSelector('.features_items .productinfo');
    await this.page.locator(this.firstProductAddBtn).first().click();
    // Wait for the confirmation popup and click View Cart
    await this.page.waitForSelector('.modal-content');
  }

  async clickViewCart() {
    await this.page.click(this.viewCartLink);
    await this.page.waitForSelector('#cart_info_table');
  }

  async clickRemoveItem() {
    await this.page.click(this.removeItemButton);
  }
}

module.exports = CartPage;