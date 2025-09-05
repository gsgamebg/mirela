const ReceitaModel = require('../models/receitaModel');

const ReceitasController = {
  // Obter todas as receitas
  getAllReceitas: (req, res) => {
    try {
      const receitas = ReceitaModel.getAll();
      res.status(200).json(receitas);
    } catch (error) {
      res.status(500).json({ message: 'Erro ao buscar receitas', error: error.message });
    }
  },

  // Obter receita por ID
  getReceitaById: (req, res) => {
    try {
      const { id } = req.params;
      const receita = ReceitaModel.getById(id);
      
      if (!receita) {
        return res.status(404).json({ message: 'Receita não encontrada' });
      }
      
      res.status(200).json(receita);
    } catch (error) {
      res.status(500).json({ message: 'Erro ao buscar receita', error: error.message });
    }
  },

  // Criar nova receita
  createReceita: (req, res) => {
    try {
      const { titulo, ingredientes, modoPreparo, tempoPreparo, rendimento, categoria } = req.body;
      
      // Validação básica
      if (!titulo || !ingredientes || !modoPreparo) {
        return res.status(400).json({ 
          message: 'Dados incompletos. Título, ingredientes e modo de preparo são obrigatórios.' 
        });
      }
      
      const novaReceita = ReceitaModel.create({
        titulo,
        ingredientes,
        modoPreparo,
        tempoPreparo,
        rendimento,
        categoria
      });
      
      res.status(201).json(novaReceita);
    } catch (error) {
      res.status(500).json({ message: 'Erro ao criar receita', error: error.message });
    }
  },

  // Atualizar receita existente
  updateReceita: (req, res) => {
    try {
      const { id } = req.params;
      const dadosAtualizados = req.body;
      
      const receitaAtualizada = ReceitaModel.update(id, dadosAtualizados);
      
      if (!receitaAtualizada) {
        return res.status(404).json({ message: 'Receita não encontrada' });
      }
      
      res.status(200).json(receitaAtualizada);
    } catch (error) {
      res.status(500).json({ message: 'Erro ao atualizar receita', error: error.message });
    }
  },

  // Excluir receita
  deleteReceita: (req, res) => {
    try {
      const { id } = req.params;
      const resultado = ReceitaModel.delete(id);
      
      if (!resultado) {
        return res.status(404).json({ message: 'Receita não encontrada' });
      }
      
      res.status(200).json({ message: 'Receita excluída com sucesso' });
    } catch (error) {
      res.status(500).json({ message: 'Erro ao excluir receita', error: error.message });
    }
  },

  // Buscar receitas por categoria
  getReceitasByCategoria: (req, res) => {
    try {
      const { categoria } = req.params;
      const receitas = ReceitaModel.getByCategoria(categoria);
      
      res.status(200).json(receitas);
    } catch (error) {
      res.status(500).json({ message: 'Erro ao buscar receitas por categoria', error: error.message });
    }
  },

  // Buscar receitas por termo
  searchReceitas: (req, res) => {
    try {
      const { termo } = req.query;
      
      if (!termo) {
        return res.status(400).json({ message: 'Termo de busca não fornecido' });
      }
      
      const receitas = ReceitaModel.search(termo);
      res.status(200).json(receitas);
    } catch (error) {
      res.status(500).json({ message: 'Erro ao buscar receitas', error: error.message });
    }
  }
};

module.exports = ReceitasController;