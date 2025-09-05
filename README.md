# API de Receitas

Uma API simples para gerenciamento de receitas culinárias desenvolvida com Node.js e Express.

## Funcionalidades

- Listar todas as receitas
- Buscar receitas por ID
- Buscar receitas por categoria
- Buscar receitas por termo (título ou ingredientes)
- Criar novas receitas
- Atualizar receitas existentes
- Excluir receitas

## Instalação

```bash
# Clonar o repositório
git clone <url-do-repositorio>

# Entrar no diretório do projeto
cd receitas-api

# Instalar dependências
npm install

# Iniciar o servidor
npm start
```

O servidor estará rodando em `http://localhost:3000`

## Endpoints da API

### Listar todas as receitas
```
GET /api/receitas
```

### Buscar receita por ID
```
GET /api/receitas/:id
```

### Buscar receitas por categoria
```
GET /api/receitas/categoria/:categoria
```

### Buscar receitas por termo
```
GET /api/receitas/busca?termo=<termo-de-busca>
```

### Criar nova receita
```
POST /api/receitas
```
Corpo da requisição:
```json
{
  "titulo": "Nome da Receita",
  "ingredientes": ["Ingrediente 1", "Ingrediente 2"],
  "modoPreparo": "Instruções de preparo",
  "tempoPreparo": 30,
  "rendimento": 4,
  "categoria": "categoria da receita"
}
```

### Atualizar receita existente
```
PUT /api/receitas/:id
```
Corpo da requisição (apenas os campos que deseja atualizar):
```json
{
  "titulo": "Novo nome da receita",
  "ingredientes": ["Novo ingrediente 1", "Novo ingrediente 2"]
}
```

### Excluir receita
```
DELETE /api/receitas/:id
```

## Estrutura do Projeto

```
├── src/
│   ├── controllers/
│   │   └── receitasController.js
│   ├── models/
│   │   └── receitaModel.js
│   ├── routes/
│   │   └── receitasRoutes.js
│   └── index.js
├── package.json
└── README.md
```

## Tecnologias Utilizadas

- Node.js
- Express.js
- Body-parser
- CORS

## Modelo de Dados

Cada receita possui os seguintes campos:

- **id**: Identificador único da receita
- **titulo**: Nome da receita
- **ingredientes**: Array de strings com os ingredientes
- **modoPreparo**: Instruções de preparo
- **tempoPreparo**: Tempo de preparo em minutos
- **rendimento**: Quantidade de porções
- **categoria**: Categoria da receita (ex: sobremesa, prato principal, etc)