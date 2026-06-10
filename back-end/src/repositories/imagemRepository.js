
const pool = require('../config/database');

class ImagemRepository {
    async criar(dados) {
        const [result] = await pool.execute(
            'INSERT INTO imagens (nome, url, tamanho) VALUES (?, ?, ?)',
            [dados.nome, dados.url, dados.tamanho]
        );
        return result;
    }

    async buscarPorId(id) {
        const [rows] = await pool.execute(
            'SELECT * FROM imagens WHERE id = ?',
            [id]
        );
        return rows[0];
    }

    async listarTodas() {
        const [rows] = await pool.execute('SELECT * FROM imagens');
        return rows;
    }

    async deletar(id) {
        const [result] = await pool.execute(
            'DELETE FROM imagens WHERE id = ?',
            [id]
        );
        return result;
    }
}

module.exports = new ImagemRepository();