class AuthApi {
  constructor(request) {
    this.request = request;
    this.baseUrl = 'https://automationexercise.com/api';
  }

  async createAccount(userData) {
    const form = new URLSearchParams();
    for (const [key, value] of Object.entries(userData)) {
      form.append(key, value);
    }

    return await this.request.post(`${this.baseUrl}/createAccount`, {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      data: form.toString()
    });
  }

  async deleteAccount(email, password) {
    const form = new URLSearchParams();
    form.append('email', email);
    form.append('password', password);

    return await this.request.delete(`${this.baseUrl}/deleteAccount`, {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      data: form.toString()
    });
  }

  async verifyLogin(email, password) {
    const form = new URLSearchParams();
    form.append('email', email);
    form.append('password', password);

    return await this.request.post(`${this.baseUrl}/verifyLogin`, {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      data: form.toString()
    });
  }
}

module.exports = AuthApi;