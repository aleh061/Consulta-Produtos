import { useEffect, useState } from 'react';
import type { Produto } from './service/ProdutoService.ts';
import {
  listarProdutos,
  cadastrarProduto,
} from './service/ProdutoService.ts';
import './App.css';

function App() {
  const [produtos, setProdutos] = useState<Produto[]>([]);

  const [nome, setNome] = useState('');
  const [preco, setPreco] = useState('');
  const [descricao, setDescricao] = useState('');

  async function carregarProdutos() {
    const dados = await listarProdutos();
    setProdutos(dados);
  }

  // Função para adicionar um novo produto
  async function adicionarProduto() {
    await cadastrarProduto({
      nome,
      preco: Number(preco),
      descricao,
    });

    setNome('');
    setPreco('');
    setDescricao('');

    await carregarProdutos();
  }

  useEffect(() => {
    carregarProdutos();
  }, []);

  // Função para excluir um produto
  async function excluirProduto(nome: string) {
    await fetch(`http://localhost:3000/produtos/${nome}`, {
      method: 'DELETE',
    });

    await carregarProdutos();
  }

  return (
    <main className="app">
      <h1 style={{ textAlign: 'center', fontSize: '3rem' }}>Consulta de Produtos</h1>

      <section className="product-section">
        <h2>Cadastrar produto:</h2>
        <div className="product-form">
          <input
            aria-label="Nome do produto"
            placeholder="Digite o nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
          <input
            aria-label="Preço do produto"
            placeholder="Digite o preço"
            value={preco}
            onChange={(e) => setPreco(e.target.value)}
          />
          <input
            aria-label="Descrição do produto"
            placeholder="Digite a descrição"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
          />
          <button className="button button-primary" onClick={adicionarProduto}>
            Cadastrar
          </button>
          <button
            className="button button-danger"
            onClick={() => excluirProduto(nome)}
          >
            Excluir pelo nome
          </button>
        </div>
      </section>

      <section className="product-section">
        <h2>Produtos cadastrados</h2>
        <div className="table-container">
          <table className="product-table">
            <thead>
              <tr>
                <th scope="col">Nº</th>
                <th scope="col">Nome</th>
                <th scope="col">Preço</th>
                <th scope="col">Descrição</th>
              </tr>
            </thead>
            <tbody>
              {produtos.length === 0 ? (
                <tr>
                  <td className="empty-state" colSpan={5}>
                    Nenhum produto cadastrado.
                  </td>
                </tr>
              ) : (
                produtos.map((produto, index) => (
                  <tr key={produto.id}>
                    <td>{index + 1}</td>
                    <td>{produto.nome}</td>
                    <td>
                      {produto.preco.toLocaleString('pt-BR', {
                        style: 'currency',
                        currency: 'BRL',
                      })}
                    </td>
                    <td>{produto.descricao || '—'}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

export default App;