// Traz o pool de conexões com o banco.
// Os dois pontos (..) querem dizer "volta uma pasta": sai de controllers e entra em config
const pool = require("../config/database");

// Função que lista todos os serviços ativos
async function listar(req, res) {
  try {
    // Pede ao banco só os serviços ativos, em ordem alfabética
    const [servicos] = await pool.query(
      "SELECT * FROM servicos WHERE ativo = TRUE ORDER BY nome"
    );
    // Devolve a lista em JSON (status 200 = deu tudo certo)
    res.json(servicos);
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: "Erro ao listar serviços" });
  }
}

// Exporta a função para a rota poder usar
module.exports = { listar };