const express = require("express");

// O Router é um "mini-app" só para agrupar as rotas de serviços
const router = express.Router();

// Traz as funções do controller
const servicosController = require("../controllers/servicosController");

// GET em /servicos → executa a função listar
router.get("/", servicosController.listar);

// POST em /servicos → executa a função criar
router.post("/", servicosController.criar);


// PUT em /servicos/:id → executa a função atualizar
router.put("/:id", servicosController.atualizar);


// GET em /servicos/:id → executa a função buscarPorId
router.get("/:id", servicosController.buscarPorId);


// DELETE em /servicos/:id → executa a função desativar
router.delete("/:id", servicosController.desativar);


// Exporta o router para o server.js usar


module.exports = router;