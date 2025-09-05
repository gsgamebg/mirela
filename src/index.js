const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const receitasRoutes = require('./routes/receitasRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Rotas
app.use('/api/receitas', receitasRoutes);

// Rota raiz
app.get('/', (req, res) => {
  res.json({ message: 'Bem-vindo à API de Receitas!' });
});

// Iniciar o servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});