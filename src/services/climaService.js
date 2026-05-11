function criarErro(statusCode, message) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

function validarCidade(cidade) {
  return /^[\p{L}\s'-]{2,}$/u.test(cidade);
}

async function buscarClima(cidade) {
  if (!validarCidade(cidade)) {
    throw criarErro(400, "Cidade invalida. Use apenas letras, espacos, apostrofo ou hifen.");
  }

  const resposta = await fetch(`https://wttr.in/${encodeURIComponent(cidade)}?format=j1`, {
    headers: {
      "User-Agent": "exer-consumo-api/1.0"
    }
  });

  const contentType = resposta.headers.get("content-type") || "";
  const corpoTexto = await resposta.text();

  if (!resposta.ok) {
    if (corpoTexto.toLowerCase().includes("location not found")) {
      throw criarErro(404, "Cidade nao encontrada.");
    }

    throw criarErro(502, "Falha ao consultar o servico de clima.");
  }

  if (!contentType.includes("text/plain") && !contentType.includes("application/json")) {
    throw criarErro(502, "Resposta inesperada do servico de clima.");
  }

  const dados = JSON.parse(corpoTexto);
  const atual = dados.current_condition && dados.current_condition[0];
  const area = dados.nearest_area && dados.nearest_area[0];

  if (!atual || !area) {
    throw criarErro(502, "Dados incompletos retornados pelo servico de clima.");
  }

  return {
    cidade: area.region && area.region[0] ? area.region[0].value : cidade,
    pais: area.country && area.country[0] ? area.country[0].value : "",
    temperaturaC: Number(atual.temp_C),
    sensacaoTermicaC: Number(atual.FeelsLikeC),
    condicao: atual.weatherDesc && atual.weatherDesc[0] ? atual.weatherDesc[0].value.trim() : "",
    umidade: Number(atual.humidity)
  };
}

module.exports = {
  buscarClima
};
