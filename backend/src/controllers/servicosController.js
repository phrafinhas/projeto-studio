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

// Função que cadastra um serviço novo
async function criar(req, res) {
  // Pega os dados que chegaram no corpo do pedido (o JSON)
  const { nome, descricao, preco, duracao_minutos } = req.body;

  // Validação: nunca confie nos dados que chegam de fora
  if (!nome || preco === undefined || !duracao_minutos) {
    // 400 = o pedido veio errado (erro de quem pediu)
    return res
      .status(400)
      .json({ erro: "Nome, preço e duração são obrigatórios" });
  }

  try {
    // Os ? são lugares reservados: o mysql2 encaixa os valores com segurança
    const [resultado] = await pool.query(
      "INSERT INTO servicos (nome, descricao, preco, duracao_minutos) VALUES (?, ?, ?, ?)",
      [nome, descricao, preco, duracao_minutos]
    );

    // 201 = criado com sucesso. Devolve o id que o banco gerou
    res.status(201).json({ id: resultado.insertId, nome, preco, duracao_minutos });
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: "Erro ao cadastrar serviço" });
  }
}



// Exporta a função para a rota poder usar
module.exports = { listar, criar };

