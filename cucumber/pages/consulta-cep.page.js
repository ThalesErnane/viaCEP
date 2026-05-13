const { expect } = require('@playwright/test');

class ConsultaCepPage {
  constructor(page) {
    this.page = page;
  }

  async acessarPaginaInicial() {
    await this.page.goto('https://viacep.com.br/');
    await expect(this.page).toHaveTitle('ViaCEP - Webservice CEP e IBGE gratuito');

    const titulo = this.page.getByRole('heading', { name: 'Exemplo em Javascript' });
    await titulo.scrollIntoViewIfNeeded();
  }

  async acessarFormularioPorCep() {
    await this.page.getByRole('link', { name: 'Preenchimento de endereço via CEP com Javascript' }).click();
  }

  async informarCep(cep) {
    await this.page.getByRole('textbox', { name: 'Cep:' }).fill(cep);
  }

  async sairDoCampoCep() {
    this.lastDialogMessage = null;
    this.page.once('dialog', async dialog => {
      this.lastDialogMessage = dialog.message();
      await dialog.accept();
    });
    await this.page.getByRole('textbox', { name: 'Cep:' }).press('Tab');
  }

  async verificarCampoRua(valor) {
    await expect(this.page.getByRole('textbox', { name: 'Rua:' })).toHaveValue(valor);
  }

  async verificarCampoBairro(valor) {
    await expect(this.page.getByRole('textbox', { name: 'Bairro:' })).toHaveValue(valor);
  }

  async verificarCampoCidade(valor) {
    await expect(this.page.getByRole('textbox', { name: 'Cidade:' })).toHaveValue(valor);
  }

  async verificarCampoEstado(valor) {
    await expect(this.page.getByRole('textbox', { name: 'Estado:' })).toHaveValue(valor);
  }

  async verificarAlerta(mensagemEsperada) {
    await expect.poll(() => this.lastDialogMessage).toBe(mensagemEsperada);
  }
}

module.exports = { ConsultaCepPage };