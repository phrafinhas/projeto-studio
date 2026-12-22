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



// Função que edita um serviço existente
async function atualizar(req, res) {
  // Pega o id que veio no endereço, ex.: /servicos/2 → id = "2"
  const { id } = req.params;

  // Pega os novos dados que chegaram no corpo do pedido
  const { nome, descricao, preco, duracao_minutos } = req.body;

  // Mesma validação do cadastro
  if (!nome || preco === undefined || !duracao_minutos) {
    return res
      .status(400)
      .json({ erro: "Nome, preço e duração são obrigatórios" });
  }

  try {
    const [resultado] = await pool.query(
      "UPDATE servicos SET nome = ?, descricao = ?, preco = ?, duracao_minutos = ? WHERE id = ?",
      [nome, descricao, preco, duracao_minutos, id]
    );

    // affectedRows = quantas linhas o banco alterou.
    // Se for 0, não existe serviço com esse id
    if (resultado.affectedRows === 0) {
      // 404 = não encontrado
      return res.status(404).json({ erro: "Serviço não encontrado" });
    }

    res.json({ id: Number(id), nome, descricao, preco, duracao_minutos });
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: "Erro ao atualizar serviço" });
  }
}


// Função que busca um serviço só, pelo id
async function buscarPorId(req, res) {
  // Pega o id que veio no endereço, ex.: /servicos/4 → id = "4"
  const { id } = req.params;

  try {
    const [servicos] = await pool.query(
      "SELECT * FROM servicos WHERE id = ?",
      [id]
    );

    // O banco sempre devolve uma lista. Se ela vier vazia, não existe
    if (servicos.length === 0) {
      return res.status(404).json({ erro: "Serviço não encontrado" });
    }

    // Devolve só o primeiro item, e não a lista
    res.json(servicos[0]);
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: "Erro ao buscar serviço" });
  }
}


// Função que desativa um serviço (exclusão lógica)
async function desativar(req, res) {
  // Pega o id do endereço, ex.: /servicos/4 → id = "4"
  const { id } = req.params;

  try {
    // Não apaga a linha: só marca o serviço como inativo
    const [resultado] = await pool.query(
      "UPDATE servicos SET ativo = FALSE WHERE id = ?",
      [id]
    );

    // Se nenhuma linha mudou, o serviço não existe
    if (resultado.affectedRows === 0) {
      return res.status(404).json({ erro: "Serviço não encontrado" });
    }

    // 204 = deu certo, e não há nada para devolver
    res.status(204).send();
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: "Erro ao desativar serviço" });
  }
}


// Exporta a função para a rota poder usar
module.exports = { listar, criar, atualizar,buscarPorId, desativar };

