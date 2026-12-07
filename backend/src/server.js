// Carrega as variáveis do .env
require("dotenv").config();

const express = require("express");
// Importa o pool de conexões que criamos no database.js
const pool = require("./config/database");

const app = express();
// Usa a porta do .env; se não existir, usa 3000
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.json({ mensagem: "API do Projeto Studio funcionando!" });
});

// Rota de teste: pergunta ao banco quantas tabelas existem
app.get("/teste-banco", async (req, res) => {
  try {
    const [linhas] = await pool.query("SHOW TABLES");
    res.json({ conectado: true, tabelas: linhas });
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ conectado: false, erro: erro.message });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});