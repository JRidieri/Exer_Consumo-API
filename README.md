# Exercício de Consumo de API

Projeto simples em Express para praticar consumo de API externa, tratamento de erro e testes no Thunder Client.

Foram implementados dois endpoints:

- `GET /cep/:cep`
- `GET /clima/:cidade`

## Como rodar

Instale as dependências:

```bash
npm install
```

Depois suba o servidor:

```bash
npm start
```

O projeto roda em `http://localhost:3000`.

## O que foi feito

### Consulta de CEP

O endpoint `GET /cep/:cep` consome o ViaCEP e devolve os dados principais do endereço, além de um campo `enderecoFormatado`.

Cenários tratados:

- CEP válido retorna `200`
- CEP inexistente retorna `404`
- CEP mal formatado retorna `400`

### Consulta de clima

O endpoint `GET /clima/:cidade` consome a API `wttr.in` e devolve um resumo com temperatura, sensação térmica, condição do tempo e umidade.

Cenários tratados:

- cidade válida retorna `200`
- cidade inexistente retorna `404`
- cidade mal formatada retorna `400`

## Observações da API externa

Antes da implementação, os comportamentos das APIs foram testados diretamente:

### ViaCEP

- `01001000` retorna `200` com os dados do endereço
- `00000000` retorna `200` com `{ "erro": "true" }`
- `abc` retorna `400`

### wttr.in

- uma cidade válida retorna `200`
- uma cidade inexistente retorna erro no serviço externo, e isso foi tratado no projeto como `404`

## Thunder Client

Os arquivos para importar estão na pasta `thunder-tests/`:

- `thunder-collection_cep-clima.json`
- `thunder-environment_local.json`

A collection já está com assertions para os endpoints de CEP e clima, cobrindo sucesso e cenários de erro.
