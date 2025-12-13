# 🖥️ Backend CRUD com Node.js e Express

Este projeto consiste em um backend desenvolvido em Node.js com Express, responsável por fornecer uma API REST que realiza operações de CRUD (Criar, Ler, Atualizar e Deletar) sobre uma entidade.

O sistema permite o gerenciamento dos dados por meio de requisições HTTP.

# 🛠 Tecnologias Utilizadas

- Node.js

- Express

- JavaScript

- CORS

# ▶️ Como executar o projeto

Acesse a pasta do backend:

```bash
cd backend
```
Instale as dependências:

```bash
npm install
```
Inicie o servidor:

```bash
node server.js
```
O servidor será iniciado em:

``` arduino
http://localhost:3000
```


| Operação    | Método | Rota              | Status de Sucesso                   |
|-------------|------------|-------------------|-------------------------------------|
| **Criar**        | POST       | /api/livros        | Cria um novo registro                |
| **Ler Todos**    | GET        | /api/livros        |Retorna todos os registros           |
| **Ler por ID**   | GET        | /api/livros/{id}   | Retorna um registro específico         |
| **Atualizar**    | PUT        | /api/livros/{id}   | Atualiza um registro            |
| **Excluir**      | DELETE     | /api/livros/{id}   | Remove um registro    |
