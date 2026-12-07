// Carrega as variáveis do arquivo .env para o process.env
require("dotenv").config();

// Usamos a versão "promise" do mysql2, que funciona com async/await
const mysql = require("mysql2/promise");

// Cria um "pool": um grupo de conexões reaproveitáveis com o banco
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true, // se todas estiverem ocupadas, espera na fila
  connectionLimit: 10,      // no máximo 10 conexões ao mesmo tempo
});

// Exporta o pool para outros arquivos poderem usar
module.exports = pool;