// routes/imagem.routes.js
const router = require('express').Router();
const { carregarMidia, otimizarImagem } = require('../config/multer');
const imagemController = require('../controllers/imagemControllers');

router.post('/upload', carregarMidia, otimizarImagem, imagemController.upload);
router.get('/', imagemController.listar);
router.delete('/:id', imagemController.deletar);

module.exports = router;