// services/imagem.service.js
const imagemRepository = require('../repositories/imagemRepository');

class ImagemService {
    async salvarImagem(file) {
        const url = `/uploads/${file.filename}`;

        const result = await imagemRepository.criar({
            nome: file.filename,
            url,
            tamanho: file.size,
        });

        return {
            id: result.insertId,
            nome: file.filename,
            url,
        };
    }

    async listarImagens() {
        return await imagemRepository.listarTodas();
    }

    async deletarImagem(id) {
        const imagem = await imagemRepository.buscarPorId(id);

        if (!imagem) {
            throw new Error('Imagem não encontrada');
        }

        await imagemRepository.deletar(id);

        return imagem;
    }
}

module.exports = new ImagemService();