CREATE DATABASE IF NOT EXISTS projeto_studio;
USE projeto_studio;

CREATE TABLE  IF NOT EXISTS clientes (
  id INT AUTO_INCREMENT PRIMARY KEY,   -- número único, gerado sozinho: 1, 2, 3...
  nome VARCHAR(100) NOT NULL,          -- texto de até 100 letras, obrigatório
  telefone VARCHAR(20) NOT NULL,       -- texto, por causa do +55 e dos parênteses
  email VARCHAR(150) UNIQUE,           -- não pode repetir entre clientes
  criado_em DATETIME DEFAULT CURRENT_TIMESTAMP  -- data do cadastro, preenchida sozinha
);


CREATE TABLE  IF NOT EXISTS servicos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,          -- ex.: "Volume Brasileiro"
  descricao TEXT,                      -- texto longo, opcional
  preco DECIMAL(10,2) NOT NULL,        -- dinheiro: até 10 dígitos, 2 depois da vírgula
  duracao_minutos INT NOT NULL,        -- quanto tempo o procedimento leva
  ativo BOOLEAN DEFAULT TRUE           -- permite "esconder" um serviço sem apagar
);


CREATE TABLE  IF NOT EXISTS agendamentos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  cliente_id INT NOT NULL,             -- aponta para clientes.id
  servico_id INT NOT NULL,             -- aponta para servicos.id
  data_hora DATETIME NOT NULL,         -- dia e horário de início
  status ENUM('pendente', 'confirmado', 'cancelado', 'concluido')
         DEFAULT 'pendente',           -- só aceita esses valores
  observacoes TEXT,
  criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,

  -- Chaves estrangeiras: garantem que o cliente e o serviço existem
  FOREIGN KEY (cliente_id) REFERENCES clientes(id),
  FOREIGN KEY (servico_id) REFERENCES servicos(id)
);