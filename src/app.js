const express = require("express");
const { buscarCep } = require("./services/cepService");
const { buscarClima } = require("./services/climaService");

const app = express();

app.use(express.json());

app.get("/cep/:cep", async (req, res) => {
  try {
    const resultado = await buscarCep(req.params.cep);
    res.status(200).json(resultado);
  } catch (error) {
    res.status(error.statusCode || 500).json({
      erro: error.message || "Erro interno no servidor."
    });
  }
});

app.get("/clima/:cidade", async (req, res) => {
  try {
    const resultado = await buscarClima(req.params.cidade);
    res.status(200).json(resultado);
  } catch (error) {
    res.status(error.statusCode || 500).json({
      erro: error.message || "Erro interno no servidor."
    });
  }
});

app.use((req, res) => {
  res.status(404).json({ erro: "Rota nao encontrada." });
});

module.exports = app;
