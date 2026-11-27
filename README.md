# Projeto Backend (API) — Node.js + Express

Avaliação de Banco de Dados & Backend.

- **01:** NodeJS — Criando API, métodos POST e rotas
- **02:** Busca por nome — GET com parâmetro

## Como rodar

```
cd backend
npm install
npm start
```

O servidor sobe em `http://localhost:3000`.

## Rotas

| Método | Rota | O que faz |
|---|---|---|
| GET | `/usuarios` | Lista todos os usuários |
| GET | `/usuarios?nome=oliveira` | Busca por nome (ignora maiúsculas e aceita parte do nome) |
| POST | `/usuarios` | Cadastra um usuário enviado no body (JSON) e retorna 201 |

Exemplo de body do POST:

```json
{
  "id": 1,
  "nome": "Seu Nome",
  "ativo": true
}
```
