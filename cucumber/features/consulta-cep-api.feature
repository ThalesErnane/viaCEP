Feature: Consulta de CEP via API ViaCEP
  Como usuario da API de CEP
  Quero consultar endereços por CEP
  E validar os dados retornados

  @CT01 @api @smoke @regressao
  Scenario: Consultar viaCEP com CEP válido
    When eu faço uma consulta para API ViaCEP com o CEP "02288065"
    And o status code deve ser 200
    And a resposta deve conter o campo "cep" com valor "02288-065"
    And a resposta deve conter o campo "logradouro" com valor "Rua dos Sabiás da Cantareira"
    And a resposta deve conter o campo "bairro" com valor "Vila Ayrosa"
    And a resposta deve conter o campo "localidade" com valor "São Paulo"
    And a resposta deve conter o campo "uf" com valor "SP"

  @CT02 @api @smoke @regressao
  Scenario: Consultar viaCEP com CEP inválido
    When eu faço uma consulta para API ViaCEP com o CEP "00000-ttt"
    Then o status code deve ser 200
    And a resposta deve conter o campo "erro" com valor true

  @CT03 @api @smoke @regressao
  Scenario: Consultar viaCEP com UF, Cidade e Logradouro Completo válido
    When eu faço uma consulta para API ViaCEP informando UF "SP", Cidade "São Paulo" e Logradouro "Sabias da Cantareira"
    Then o status code deve ser 200
    And a resposta deve possuir os campos obrigatórios da API
      | cep        |
      | logradouro |
      | bairro     |
      | localidade |
      | uf         |
      | estado     |
      | regiao     |
      | ibge       |
      | ddd        |

  @CT04 @api @smoke @regressao
  Scenario: Consultar viaCEP com UF, Cidade e Logradouro, Informando Logradouro Parcial válido
    When eu faço uma consulta para API ViaCEP informando UF "SP", Cidade "São Paulo" e Logradouro "Sabias"
    Then o status code deve ser 200
    And a resposta deve possuir os campos obrigatórios da API
      | cep        |
      | logradouro |
      | bairro     |
      | localidade |
      | uf         |
      | estado     |
      | regiao     |
      | ibge       |
      | ddd        |
    And valido se UF de todos os registros é "SP"
    And valido se existe o CEP "02288-065" na resposta

  @CT05 @api @smoke @regressao
  Scenario: Consultar viaCEP com UF, Cidade e Logradouro, Informando Logradouro Parcial válido
    When eu faço uma consulta para API ViaCEP informando UF "SP", Cidade "São Paulo" e Logradouro "Sabias+Cantareira"
    Then o status code deve ser 200
    And a resposta deve possuir os campos obrigatórios da API
      | cep        |
      | logradouro |
      | bairro     |
      | localidade |
      | uf         |
      | estado     |
      | regiao     |
      | ibge       |
      | ddd        |
    And valido se UF de todos os registros é "SP"
    And valido se existe o CEP "02288-065" na resposta

  @CT06 @api @smoke @regressao
  Scenario: Consultar viaCEP com UF, Cidade e Logradouro, Informando Logradouro Parcial válido
    When eu faço uma consulta para API ViaCEP informando UF "SP", Cidade "São Paulo" e Logradouro "Sab"
    Then o status code deve ser 200
    And a resposta deve possuir os campos obrigatórios da API
      | cep        |
      | logradouro |
      | bairro     |
      | localidade |
      | uf         |
      | estado     |
      | regiao     |
      | ibge       |
      | ddd        |
    And valido se UF de todos os registros é "SP"
