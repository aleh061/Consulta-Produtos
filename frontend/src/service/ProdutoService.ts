const API = 'http://localhost:3000/produtos';

export interface Produto {
  id: number;
  nome: string;
  preco: number;
  descricao: string;
}

export async function listarProdutos(): Promise<Produto[]> {
  const resposta = await fetch(API);

  if (!resposta.ok) {
    throw new Error('Erro ao buscar produtos');
  }

  return resposta.json();
}

export async function cadastrarProduto(dados: Omit<Produto, 'id'>) {
  const resposta = await fetch(API, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(dados),
  });

  if (!resposta.ok) {
    throw new Error('Erro ao cadastrar produto');
  }

  return resposta.json();
}