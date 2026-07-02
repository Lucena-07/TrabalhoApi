const express = require('express');
const usuarioController = require('../controllers/usuarioController');
const autenticar = require('../middlewares/auth');
const permitir = require('../middlewares/permissao');

const router = express.Router();

// Todas as rotas de usuário exigem estar autenticado
router.use(autenticar);

// GET /usuarios          -> Admin e Ler podem listar
router.get('/', permitir('Ler'), usuarioController.listar);

// GET /usuarios/:id      -> Admin e Ler podem buscar por id
router.get('/:id', permitir('Ler'), usuarioController.buscarPorId);

// POST /usuarios         -> Admin e Escrever podem criar
router.post('/', permitir('Escrever'), usuarioController.criar);

// PUT /usuarios/:id      -> Admin e Editar podem editar
router.put('/:id', permitir('Editar'), usuarioController.atualizar);

// DELETE /usuarios/:id   -> apenas Admin pode remover
router.delete('/:id', permitir(), usuarioController.remover);

module.exports = router;
