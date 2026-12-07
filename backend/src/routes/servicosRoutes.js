const express = require("express");

// O Router é um "mini-app" só para agrupar as rotas de serviços
const router = express.Router();

// Traz as funções do controller
const servicosController = require("../controllers/servicosController");

// GET em /servicos → executa a função listar
router.get("/", servicosController.listar);

// POST em /servicos → executa a função criar
router.post("/", servicosController.criar);

// Exporta o router para o server.js usar
module.exports = router;