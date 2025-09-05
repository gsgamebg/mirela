// Simulando um banco de dados com um array
let receitas = [
  {
    id: 1,
    titulo: 'Bolo de Chocolate',
    ingredientes: [
      '2 xícaras de farinha de trigo',
      '1 xícara de açúcar',
      '1 xícara de chocolate em pó',
      '1 xícara de leite',
      '2 ovos',
      '1 colher de fermento'
    ],
    modoPreparo: 'Misture os ingredientes secos. Adicione os líquidos e misture bem. Asse em forno pré-aquecido por 40 minutos.',
    tempoPreparo: 60, // em minutos
    rendimento: 8, // porções
    categoria: 'sobremesa'
  },
  {
    id: 2,
    titulo: 'Arroz Branco',
    ingredientes: [
      '2 xícaras de arroz',
      '4 xícaras de água',
      '1 dente de alho',
      'Sal a gosto',
      '2 colheres de óleo'
    ],
    modoPreparo: 'Refogue o alho no óleo, adicione o arroz e refogue mais um pouco. Adicione a água e o sal, deixe cozinhar até secar.',
    tempoPreparo: 25, // em minutos
    rendimento: 4, // porções
    categoria: 'acompanhamento'
  }
];

// Funções do modelo
const ReceitaModel = {
  // Obter todas as receitas
  getAll: () => {
    return receitas;
  },

  // Obter receita por ID
  getById: (id) => {
    return receitas.find(receita => receita.id === parseInt(id));
  },

  // Criar nova receita
  create: (novaReceita) => {
    const id = receitas.length > 0 ? Math.max(...receitas.map(r => r.id)) + 1 : 1;
    const receita = { id, ...novaReceita };
    receitas.push(receita);
    return receita;
  },

  // Atualizar receita existente
  update: (id, dadosAtualizados) => {
    const index = receitas.findIndex(receita => receita.id === parseInt(id));
    if (index === -1) return null;
    
    const receitaAtualizada = { ...receitas[index], ...dadosAtualizados };
    receitas[index] = receitaAtualizada;
    return receitaAtualizada;
  },

  // Excluir receita
  delete: (id) => {
    const index = receitas.findIndex(receita => receita.id === parseInt(id));
    if (index === -1) return false;
    
    receitas.splice(index, 1);
    return true;
  },

  // Buscar receitas por categoria
  getByCategoria: (categoria) => {
    return receitas.filter(receita => 
      receita.categoria.toLowerCase() === categoria.toLowerCase()
    );
  },

  // Buscar receitas por termo (no título ou ingredientes)
  search: (termo) => {
    const termoBusca = termo.toLowerCase();
    return receitas.filter(receita => 
      receita.titulo.toLowerCase().includes(termoBusca) || 
      receita.ingredientes.some(ingrediente => 
        ingrediente.toLowerCase().includes(termoBusca)
      )
    );
  }
};

module.exports = ReceitaModel;