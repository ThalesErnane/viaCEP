# Dominando Playwright

Projeto de automação com Playwright e Cucumber (BDD), focado em validações do ViaCEP em dois fluxos:

- Web (formulário no site)
- API (consultas HTTP diretas)

## Requisitos

- Node.js 18+
- npm

## Instalação

1. Instalar dependências do projeto:

```bash
npm install
```

2. Instalar browsers do Playwright:

```bash
npx playwright install
```

Opcional, para instalar apenas Chromium:

```bash
npx playwright install chromium
```

## Estrutura principal

```text
cucumber/
	features/
		consulta-cep-web.feature
		consulta-cep-api.feature
	pages/
		consulta-cep.page.js
	step-definitions/
		consulta-cep-web.steps.js
		consulta-cep-api.steps.js
	support/
		hooks.js
		world.js
tests/
	consultaCep.spec.ts
playwright.config.ts
package.json
```

## Execução dos testes

## Playwright Test (spec)

Executa os testes do diretório `tests/`:

```bash
npm run test:pw
```

## Cucumber (todos os cenários)

Headless (padrão):

```bash
npm run test:cucumber
```

Headed (browser visível):

```bash
npm run test:cucumber:headed
```

## Cucumber Web

Todos os cenários Web:

```bash
npm run test:web
```

Apenas smoke Web:

```bash
npm run test:web:smoke
```

Apenas regressão Web:

```bash
npm run test:web:regressao
```

## Cucumber API

Todos os cenários API:

```bash
npm run test:api
```

Apenas smoke API:

```bash
npm run test:api:smoke
```

Apenas regressão API:

```bash
npm run test:api:regressao
```

## Execução via npx (sem scripts)

Se preferir rodar comando completo:

```bash
npx cucumber-js --require cucumber/support/world.js --require cucumber/support/hooks.js --require cucumber/step-definitions/**/*.js cucumber/features/consulta-cep-web.feature
```

```bash
npx cucumber-js --require cucumber/support/world.js --require cucumber/support/hooks.js --require cucumber/step-definitions/**/*.js cucumber/features/consulta-cep-api.feature
```

Com filtro por tags no PowerShell (usar aspas):

```bash
npx cucumber-js --require cucumber/support/world.js --require cucumber/support/hooks.js --require cucumber/step-definitions/**/*.js --tags "@web and @smoke" cucumber/features/consulta-cep-web.feature
```

```bash
npx cucumber-js --require cucumber/support/world.js --require cucumber/support/hooks.js --require cucumber/step-definitions/**/*.js --tags "@smoke" cucumber/features/consulta-cep-api.feature
```

## Relatórios

Após executar testes Playwright, abrir relatório HTML:

```bash
npx playwright show-report
```

## Tags utilizadas

Exemplos de tags usadas no projeto:

- `@web`
- `@api`
- `@smoke`
- `@regressao`
- `@CT01`, `@CT02`, etc.

Exemplo para executar um caso específico:

```bash
npx cucumber-js --require cucumber/support/world.js --require cucumber/support/hooks.js --require cucumber/step-definitions/**/*.js --tags "@CT01" cucumber/features/consulta-cep-api.feature
```

## Problemas comuns

1. `0 scenarios / 0 steps`
- Verifique se o caminho da feature está correto.
- Verifique se a tag usada no `--tags` existe na feature.
- Confirme que os `--require` apontam para `cucumber/support/world.js`, `cucumber/support/hooks.js` e `cucumber/step-definitions/**/*.js`.

2. `Missing script: test:web:smoke`
- Rode `npm run` para listar scripts disponíveis.
- Use os scripts definidos em `package.json`.

3. PowerShell interpretando tags incorretamente
- Use tags entre aspas, por exemplo: `--tags "@smoke"`.
