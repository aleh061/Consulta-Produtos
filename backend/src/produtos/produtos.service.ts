import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Produto } from './produto.entity.js';

@Injectable()
export class ProdutosService {

  constructor(
    @InjectRepository(Produto)
    private produtoRepository: Repository<Produto>,
  ) {}

  // Cadastrar produto
  async criar(dados: Partial<Produto>) {
    const produto = this.produtoRepository.create(dados);

    return await this.produtoRepository.save(produto);
  }

  // Listar produtos
  async listar() {
    return await this.produtoRepository.find();
  }

  // Buscar produto pelo ID
  async buscarPorId(id: number) {
    return await this.produtoRepository.findOneBy({ id });
  }

  // Excluir produto
  async excluir(nome: string) {
    return await this.produtoRepository.delete({ nome });
  }
}
