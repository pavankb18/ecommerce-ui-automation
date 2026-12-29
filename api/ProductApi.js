class ProductApi {
  constructor(request) {
    this.request = request;
    this.baseUrl = 'https://automationexercise.com/api';
  }

  async getProductsList() {
    return await this.request.get(`${this.baseUrl}/productsList`);
  }

  async searchProduct(keyword) {
    const form = new URLSearchParams();
    form.append('search_product', keyword);

    return await this.request.post(`${this.baseUrl}/searchProduct`, {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      data: form.toString()
    });
  }
}

module.exports = ProductApi;