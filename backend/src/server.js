// Carrega as variáveis do .env
require("dotenv").config();

const express = require("express");
// Importa o pool de conexões que criamos no database.js
const pool = require("./config/database");
const servicosRoutes = require("./routes/servicosRoutes");

const app = express();
// Usa a porta do .env; se não existir, usa 3000
const PORT = process.env.PORT || 3000;
// Permite o servidor ler JSON que chega no corpo dos pedidos
app.use(express.json());

// Tudo que começar com /servicos vai para o arquivo de rotas de serviços
app.use("/servicos", servicosRoutes);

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