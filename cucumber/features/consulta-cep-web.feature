Feature: Consulta de CEP no ViaCEP
  Como usuario do formulario de consulta
  Quero preencher o CEP e validar os retornos

  @CT01 @web @smoke @regressao 
  Scenario: Consultar um CEP valido
    Given que estou na pagina inicial do ViaCEP
    When eu acesso o formulario de preenchimento por CEP
    And eu informo o CEP "02288065"
    And eu saio do campo CEP
    Then o campo Rua deve conter "Rua dos Sabiás da Cantareira"
    And o campo Bairro deve conter "Vila Ayrosa"
    And o campo Cidade deve conter "São Paulo"
    And o campo Estado deve conter "SP"

  @CT02 @web @smoke @regressao
  Scenario: Informar CEP invalido
    Given que estou na pagina inicial do ViaCEP
    When eu acesso o formulario de preenchimento por CEP
    And eu informo o CEP "00000-ttt"
    And eu saio do campo CEP
    Then devo ver um alerta com a mensagem "Formato de CEP inválido."

  @CT03 @web @smoke @regressao
  Scenario: Informar CEP nao encontrado
    Given que estou na pagina inicial do ViaCEP
    When eu acesso o formulario de preenchimento por CEP
    And eu informo o CEP "00000-000"
    And eu saio do campo CEP
    Then devo ver um alerta com a mensagem "CEP não encontrado."
