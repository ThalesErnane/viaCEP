const {
  BeforeAll,
  Before,
  After,
  AfterAll,
  setDefaultTimeout,
} = require('@cucumber/cucumber');
const { chromium } = require('playwright');
const { ConsultaCepPage } = require('../pages/consulta-cep.page');

setDefaultTimeout(60 * 1000);

let browser;

BeforeAll(async function () {
  browser = await chromium.launch({ headless: !process.env.HEADED });
});

Before(async function () {
  this.browser = browser;
  this.context = await browser.newContext();
  this.page = await this.context.newPage();
  this.consultaCepPage = new ConsultaCepPage(this.page);
});

After(async function () {
  await this.page?.close();
  await this.context?.close();
});

AfterAll(async function () {
  await browser?.close();
});
