# Consulta de Produtos

Projeto Full Stack desenvolvido para cadastrar, consultar e gerenciar produtos, utilizando React no frontend, NestJS no backend e SQLite como banco de dados.

## Tecnologias utilizadas

### Frontend
- **React:** biblioteca para construção da interface.
- **TypeScript:** linguagem utilizada no desenvolvimento.
- **Vite:** ferramenta para criação e execução do frontend.

### Backend
- **NestJS:** framework para desenvolvimento da API.
- **TypeScript:** linguagem utilizada no backend.
- **TypeORM:** ORM responsável pela comunicação com o banco de dados.
- **SQLite:** banco de dados relacional armazenado em um arquivo local.

## Estrutura de pastas

```text
consulta-produtos/
│
├── backend/
│   ├── src/
│   │   ├── produtos/
│   │   │   ├── produto.entity.ts
│   │   │   ├── produtos.controller.ts
│   │   │   ├── produtos.service.ts
│   │   │   └── produtos.module.ts
│   │   │
│   │   ├── app.module.ts
│   │   └── main.ts
│   │
│   ├── database.sqlite
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── services/
│   │   │   └── ProdutoService.ts
│   │   ├── App.tsx
│   │   └── main.tsx
│   │
│   └── package.json
│
└── README.md
```

## Funcionalidades

- Cadastro de produtos.
- Consulta de produtos cadastrados.
- Busca de produto pelo ID através da API.
- Exclusão de produtos.
- Armazenamento de informações no banco SQLite.

## Rotas da API

| Método HTTP | Rota | Descrição |
|---|---|---|
| POST | `/produtos` | Cadastrar produto |
| GET | `/produtos` | Listar produtos |
| GET | `/produtos/:id` | Buscar produto por ID |
| DELETE | `/produtos/:nome` | Excluir produto |

## Como executar o projeto

### 1. Clonar o repositório

```bash
git clone URL_DO_REPOSITORIO
```

### 2. Executar o Backend

Acesse a pasta:

```bash
cd backend
```

Instale as dependências:

```bash
npm install
```

Inicie o servidor:

```bash
npm run start:dev
```

O backend estará disponível em:

```text
http://localhost:3000
```

### 3. Executar o Frontend

Abra outro terminal e acesse:

```bash
cd frontend
```

Instale as dependências:

```bash
npm install
```

Inicie a aplicação:

```bash
npm run dev
```

O frontend estará disponível normalmente em:

```text
http://localhost:5173
```

## Banco de dados

O projeto utiliza SQLite, um banco de dados relacional que dispensa a necessidade de um servidor separado.

Os dados são armazenados localmente no arquivo:

```text
backend/database.sqlite
```

A integração entre o NestJS e o SQLite é realizada através do TypeORM.

## Objetivo do projeto

Praticar o desenvolvimento Full Stack, integração entre frontend e backend, criação de APIs REST, operações CRUD e utilização de banco de dados SQLite.

---

**Tecnologias principais:** React | TypeScript | NestJS | TypeORM | SQLite
```
