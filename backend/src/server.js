// Importa a biblioteca Express, que instalamos com o npm
const express = require("express");

// Cria a aplicação: é ela que vai receber os pedidos e mandar respostas
const app = express();

// Porta onde o servidor vai "morar" (o número do apartamento)
const PORT = 3000;

// Cria uma ROTA: quando alguém fizer um pedido GET no endereço "/"
// (a página principal), esta função é executada.
// req = request (o pedido que chegou)
// res = response (a resposta que vamos mandar de volta)
app.get("/", (req, res) => {
  // Responde com um JSON
  res.json({ mensagem: "API do Projeto Studio funcionando!" });
});

// Liga o servidor: ocupa a porta e fica escutando os pedidos.
// A função de dentro roda uma vez, quando o servidor acabar de ligar.
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});