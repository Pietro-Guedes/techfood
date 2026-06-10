const multer = require('multer');
const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
    const extensoesPermitidas = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (extensoesPermitidas.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error('Tipo de arquivo inválido. Envie apenas imagens (JPEG, PNG ou WebP).'), false);
    }
};

const upload = multer({
    storage,
    fileFilter,
    limits: { fileSize: 16 * 1024 * 1024 }
});

const otimizarImagem = async (req, res, next) => {
    if (!req.file) return next();

    try {
        const pastaDestino = path.resolve(__dirname, '..', '..', 'uploads');

        fs.mkdirSync(pastaDestino, { recursive: true });

        const nomeArquivo = `${Date.now()}-${Math.round(Math.random() * 1E9)}.webp`;
        const caminhoCompleto = path.join(pastaDestino, nomeArquivo);

        await sharp(req.file.buffer)
            .resize(800, 800, { fit: 'inside', withoutEnlargement: true })
            .webp({ quality: 80 })
            .toFile(caminhoCompleto);

        req.file.filename = nomeArquivo;

        next();
    } catch (error) {
        return res.status(500).json({
            sucesso: false,
            mensagem: 'Falha ao processar e otimizar a imagem.',
            erro: error.message
        });
    }
};

module.exports = {
    carregarMidia: upload.single('imagem'),
    otimizarImagem
};