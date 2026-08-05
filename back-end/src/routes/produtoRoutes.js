const express = require('express');
const router = express.Router();
const ProdutoController = require('../controllers/ProdutoController');
const { carregarMidia, otimizarImagem } = require('../config/multer');

router.get('/', ProdutoController.listar);
router.get('/:id', ProdutoController.buscarPorId);
router.post('/', carregarMidia, otimizarImagem, ProdutoController.cadastrar);
router.put('/:id', ProdutoController.atualizar);
router.delete('/:id', ProdutoController.deletar);

module.exports = router;
