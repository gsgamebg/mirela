const express = require('express');
const router = express.Router();
const ReceitasController = require('../controllers/receitasController');

// Rota para obter todas as receitas
router.get('/', ReceitasController.getAllReceitas);

// Rota para buscar receitas por termo
router.get('/busca', ReceitasController.searchReceitas);

// Rota para obter receitas por categoria
router.get('/categoria/:categoria', ReceitasController.getReceitasByCategoria);

// Rota para obter receita por ID
router.get('/:id', ReceitasController.getReceitaById);

// Rota para criar nova receita
router.post('/', ReceitasController.createReceita);

// Rota para atualizar receita existente
router.put('/:id', ReceitasController.updateReceita);

// Rota para excluir receita
router.delete('/:id', ReceitasController.deleteReceita);

module.exports = router;