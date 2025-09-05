# Exemplos de Requisições para a API de Receitas

Este documento contém exemplos de como utilizar a API de Receitas com ferramentas como cURL, Postman ou Insomnia.

## Listar todas as receitas

```bash
curl -X GET http://localhost:3000/api/receitas
```

## Buscar receita por ID

```bash
curl -X GET http://localhost:3000/api/receitas/1
```

## Buscar receitas por categoria

```bash
curl -X GET http://localhost:3000/api/receitas/categoria/sobremesa
```

## Buscar receitas por termo

```bash
curl -X GET "http://localhost:3000/api/receitas/busca?termo=chocolate"
```

## Criar nova receita

```bash
curl -X POST http://localhost:3000/api/receitas \
  -H "Content-Type: application/json" \
  -d '{
    "titulo": "Pão Caseiro",
    "ingredientes": [
      "500g de farinha de trigo",
      "10g de fermento biológico seco",
      "10g de sal",
      "300ml de água morna",
      "1 colher de sopa de açúcar",
      "2 colheres de sopa de óleo"
    ],
    "modoPreparo": "Misture o fermento com água morna e açúcar. Adicione os demais ingredientes e amasse bem. Deixe descansar por 1 hora. Modele o pão e asse em forno pré-aquecido por 30 minutos.",
    "tempoPreparo": 120,
    "rendimento": 1,
    "categoria": "pães"
  }'
```

## Atualizar receita existente

```bash
curl -X PUT http://localhost:3000/api/receitas/1 \
  -H "Content-Type: application/json" \
  -d '{
    "titulo": "Bolo de Chocolate Especial",
    "tempoPreparo": 70
  }'
```

## Excluir receita

```bash
curl -X DELETE http://localhost:3000/api/receitas/2
```

## Exemplo de Resposta JSON

Ao listar todas as receitas, você receberá uma resposta similar a esta:

```json
[
  {
    "id": 1,
    "titulo": "Bolo de Chocolate",
    "ingredientes": [
      "2 xícaras de farinha de trigo",
      "1 xícara de açúcar",
      "1 xícara de chocolate em pó",
      "1 xícara de leite",
      "2 ovos",
      "1 colher de fermento"
    ],
    "modoPreparo": "Misture os ingredientes secos. Adicione os líquidos e misture bem. Asse em forno pré-aquecido por 40 minutos.",
    "tempoPreparo": 60,
    "rendimento": 8,
    "categoria": "sobremesa"
  },
  {
    "id": 2,
    "titulo": "Arroz Branco",
    "ingredientes": [
      "2 xícaras de arroz",
      "4 xícaras de água",
      "1 dente de alho",
      "Sal a gosto",
      "2 colheres de óleo"
    ],
    "modoPreparo": "Refogue o alho no óleo, adicione o arroz e refogue mais um pouco. Adicione a água e o sal, deixe cozinhar até secar.",
    "tempoPreparo": 25,
    "rendimento": 4,
    "categoria": "acompanhamento"
  }
]
```