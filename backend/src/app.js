// Importa o Express (framework que ajuda a criar o servidor e as rotas)
import express from 'express';

// Cria o app, que representa o nosso servidor
const app = express();

// Ativa o leitor de JSON: deixa entrar JSON pelo body das requisições
app.use(express.json());

// Simula um banco de dados: tudo que for criado no POST fica salvo aqui
let usuarios = [];

// ROTA GET (Read) - saída de dados
// Busca geral: GET /usuarios
// Busca por nome (parâmetro): GET /usuarios?nome=vander
app.get('/usuarios', (req, res) => {
  // Extrai o nome que chegou pelo parâmetro (query)
  const nomeBusca = req.query.nome;

  // Se veio um nome, faz a busca por nome
  if (nomeBusca) {
    const nomes = usuarios.filter((item) => {
      // toLowerCase: maiúscula ou minúscula não importa
      // includes: acha também por parte do nome (ex.: sobrenome)
      return item.nome.toLowerCase().includes(nomeBusca.toLowerCase());
    });

    // Desafio da aula: avisar quando não encontrar
    if (nomes.length === 0) {
      return res.status(404).json({ mensagem: 'Nome não encontrado' });
    }

    // 200 = OK, achei. Retorna o array com tudo que encontrou
    return res.status(200).json(nomes);
  }

  // Sem nome: retorna todos os usuários cadastrados
  res.status(200).json([...usuarios]);
});

// ROTA POST (Create) - entrada de dados pelo body
app.post('/usuarios', (req, res) => {
  // Mostra no console o que chegou do body (para o desenvolvedor)
  console.log(req.body);

  // Adiciona o novo usuário no array
  usuarios.push(req.body);

  // 201 = criado com sucesso
  res.status(201).json({ mensagem: 'Cliente cadastrado', usuarios });
});

// Liga o servidor na porta 3000
app.listen(3000, () => {
  console.log('Servidor rodando');
});
