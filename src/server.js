require('dotenv').config();
const express = require('express');

const authRoutes = require('./routes/authRoutes');
const usuarioRoutes = require('./routes/usuarioRoutes');

const app = express();

app.use(express.json());

// Rota de verificação simples
app.get('/', (req, res) => {
  res.json({ mensagem: 'API de gerenciamento de usuários no ar 🚀' });
});

app.use('/auth', authRoutes);
app.use('/usuarios', usuarioRoutes);

// Tratamento de rota não encontrada
app.use((req, res) => {
  res.status(404).json({ erro: 'Rota não encontrada.' });
});

// Tratamento de erros genérico
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ erro: 'Erro interno do servidor.' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
