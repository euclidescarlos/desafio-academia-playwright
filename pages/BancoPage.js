export class BancoPage {
    constructor(page) {
        this.page = page;
        this.valorDeposito = page.getByLabel('Valor do depósito')
        this.botaoAddSaldo = page.getByRole('button', {name: 'Adicionar saldo'})
        this.mensagemAddSaldo = page.getByTestId('banking-feedback')
    }

    async depositar(valor) {
    await this.valorDeposito.fill(String(valor))
    await this.botaoAddSaldo.click()
    }
}