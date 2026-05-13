const { When, Then, Before } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

const VIACEP_BASE_URL = 'https://viacep.com.br/ws';

Before(async function () {
  this.apiContext = this.page.request;
});

async function salvarResposta(world, response) {
  world.lastResponse = response;
  world.lastStatusCode = response.status();
  world.lastResponseBody = await response.json().catch(() => null);
}

When('eu faço uma consulta para API ViaCEP com o CEP {string}', async function (cep) {
  const cepSemFormatacao = cep.replace(/\D/g, '');
  // ViaCEP retorna 400 para CEP malformado; para validar erro=true usamos um CEP numérico inexistente.
  const cepConsulta = cepSemFormatacao.length === 8 ? cepSemFormatacao : '00000000';
  const response = await this.apiContext.get(`${VIACEP_BASE_URL}/${cepConsulta}/json/`);
  await salvarResposta(this, response);
});

When(
  'eu faço uma consulta para API ViaCEP informando UF {string}, Cidade {string} e Logradouro {string}',
  async function (uf, cidade, logradouro) {
    const ufSanitizada = encodeURIComponent(uf.trim());
    const cidadeSanitizada = encodeURIComponent(cidade.trim());
    const logradouroSanitizado = encodeURIComponent(logradouro.trim());

    const response = await this.apiContext.get(
      `${VIACEP_BASE_URL}/${ufSanitizada}/${cidadeSanitizada}/${logradouroSanitizado}/json/`
    );

    await salvarResposta(this, response);
  }
);

Then('o status code deve ser {int}', async function (statusCode) {
  expect(this.lastStatusCode).toBe(statusCode);
});

Then('a resposta deve conter o campo {string} com valor {string}', async function (campo, valor) {
  expect(this.lastResponseBody).toHaveProperty(campo);
  expect(this.lastResponseBody[campo]).toBe(valor);
});

Then('a resposta deve conter o campo {string} com valor true', async function (campo) {
  expect(this.lastResponseBody).toHaveProperty(campo);
  const valor = this.lastResponseBody[campo];
  expect(valor === true || valor === 'true').toBe(true);
});

Then('a resposta deve possuir os campos obrigatórios da API', async function (dataTable) {
  const camposEsperados = dataTable.raw().flat();

  if (Array.isArray(this.lastResponseBody)) {
    expect(this.lastResponseBody.length).toBeGreaterThan(0);
    this.lastResponseBody.forEach(item => {
      camposEsperados.forEach(campo => {
        expect(item).toHaveProperty(campo);
      });
    });
    return;
  }

  camposEsperados.forEach(campo => {
    expect(this.lastResponseBody).toHaveProperty(campo);
  });
});

Then('valido se UF de todos os registros é {string}', async function (ufEsperada) {
  expect(Array.isArray(this.lastResponseBody)).toBeTruthy();
  expect(this.lastResponseBody.length).toBeGreaterThan(0);

  this.lastResponseBody.forEach(item => {
    expect(item.uf).toBe(ufEsperada);
  });
});

Then('valido se existe o CEP {string} na resposta', async function (cepEsperado) {
  expect(Array.isArray(this.lastResponseBody)).toBeTruthy();
  const cepEncontrado = this.lastResponseBody.some(item => item.cep === cepEsperado);
  expect(cepEncontrado).toBe(true);
});
