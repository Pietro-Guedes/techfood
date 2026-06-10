// controllers/imagem.controller.js
const imagemService = require('../services/imagemservice');

class ImagemController {
    async upload(req, res) {
        try {
            if (!req.file) {
                return res.status(400).json({
                    sucesso: false,
                    mensagem: 'Nenhuma imagem enviada',
                });
            }

            const imagem = await imagemService.salvarImagem(req.file);

            return res.status(201).json({
                sucesso: true,
                mensagem: 'Imagem salva com sucesso',
                dados: imagem,
            });
        } catch (error) {
            return res.status(500).json({
                sucesso: false,
                mensagem: error.message,
            });
        }
    }

    async listar(req, res) {
        try {
            const imagens = await imagemService.listarImagens();

            return res.status(200).json({
                sucesso: true,
                dados: imagens,
            });
        } catch (error) {
            return res.status(500).json({
                sucesso: false,
                mensagem: error.message,
            });
        }
    }

    async deletar(req, res) {
        try {
            const { id } = req.params;

            const imagem = await imagemService.deletarImagem(id);

            return res.status(200).json({
                sucesso: true,
                mensagem: 'Imagem deletada com sucesso',
                dados: imagem,
            });
        } catch (error) {
            return res.status(500).json({
                sucesso: false,
                mensagem: error.message,
            });
        }
    }
}

module.exports = new ImagemController();