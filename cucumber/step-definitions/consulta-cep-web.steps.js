const { Given, When, Then } = require('@cucumber/cucumber');

Given('que estou na pagina inicial do ViaCEP', async function () {
  await this.consultaCepPage.acessarPaginaInicial();
});

When('eu acesso o formulario de preenchimento por CEP', async function () {
  await this.consultaCepPage.acessarFormularioPorCep();
});

When('eu informo o CEP {string}', async function (cep) {
  await this.consultaCepPage.informarCep(cep);
});

When('eu saio do campo CEP', async function () {
  await this.consultaCepPage.sairDoCampoCep();
});

Then('o campo Rua deve conter {string}', async function (valor) {
  await this.consultaCepPage.verificarCampoRua(valor);
});

Then('o campo Bairro deve conter {string}', async function (valor) {
  await this.consultaCepPage.verificarCampoBairro(valor);
});

Then('o campo Cidade deve conter {string}', async function (valor) {
  await this.consultaCepPage.verificarCampoCidade(valor);
});

Then('o campo Estado deve conter {string}', async function (valor) {
  await this.consultaCepPage.verificarCampoEstado(valor);
});

Then('devo ver um alerta com a mensagem {string}', async function (mensagemEsperada) {
  await this.consultaCepPage.verificarAlerta(mensagemEsperada);
});
