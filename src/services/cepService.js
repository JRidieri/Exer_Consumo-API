function criarErro(statusCode, message) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

function validarCep(cep) {
  return /^\d{8}$/.test(cep);
}

async function buscarCep(cep) {
  if (!validarCep(cep)) {
    throw criarErro(400, "CEP invalido. Informe exatamente 8 digitos numericos.");
  }

  const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
  const contentType = resposta.headers.get("content-type") || "";

  if (!resposta.ok) {
    if (resposta.status === 400) {
      throw criarErro(400, "CEP invalido. ViaCEP rejeitou o formato informado.");
    }

    throw criarErro(502, "Falha ao consultar o servico de CEP.");
  }

  if (!contentType.includes("application/json")) {
    throw criarErro(502, "Resposta inesperada do servico de CEP.");
  }

  const dados = await resposta.json();

  if (dados.erro === true || dados.erro === "true") {
    throw criarErro(404, "CEP nao encontrado.");
  }

  return {
    cep: dados.cep,
    logradouro: dados.logradouro,
    complemento: dados.complemento,
    bairro: dados.bairro,
    cidade: dados.localidade,
    uf: dados.uf,
    estado: dados.estado,
    enderecoFormatado: `${dados.logradouro}, ${dados.bairro}, ${dados.localidade} - ${dados.uf}`
  };
}

module.exports = {
  buscarCep
};
