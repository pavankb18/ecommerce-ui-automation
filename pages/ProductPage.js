// pages/ProductPage.js
class ProductPage {
  constructor(page) {
    this.page = page;

    this.productsLink = 'a[href="/products"]';
    this.searchProductInput = '#search_product';
    this.submitSearchButton = '#submit_search';
    this.searchedProductsHeading = 'h2.title.text-center';
    this.productNames = '.features_items .productinfo p';
  }

  async goto() {
    await this.page.goto('/');
  }

  async clickProducts() {
    await this.page.click(this.productsLink);
  }

  async searchProduct(keyword) {
    await this.page.fill(this.searchProductInput, keyword);
    await this.page.click(this.submitSearchButton);
  }

  async verifySearchResultsVisible() {
    await this.page.waitForSelector(this.searchedProductsHeading);
  }
}

module.exports = ProductPage;