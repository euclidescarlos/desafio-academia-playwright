export class ContaApi {
  constructor(request) {
    this.request = request;
  }

  async consultar(token) {
    return await this.request.get('/api/banking/account', {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  async consultarSemToken() {
    return await this.request.get('/api/banking/account');
  }
  // novo método de API para realizar depósitos (requisitos técnicos)
  async depositar(token, amount, description) {
    return await this.request.post('/api/banking/deposits', {
      headers: { Authorization: `Bearer ${token}` },
      data: {amount: amount, description: description}
    });
  }
}
