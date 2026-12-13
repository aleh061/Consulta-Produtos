import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Body,
  ParseIntPipe,
} from '@nestjs/common';

import { ProdutosService } from './produtos.service.js';

@Controller('produtos')
export class ProdutosController {

  constructor(
    private produtosService: ProdutosService,
  ) {}

  @Post()
  criar(@Body() dados: any) {
    return this.produtosService.criar(dados);
  }

  @Get()
  listar() {
    return this.produtosService.listar();
  }

  @Get(':id')
  buscarPorId(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.produtosService.buscarPorId(id);
  }

  @Delete(':nome')
  excluir(
    @Param('nome') nome: string,
  ) {
    return this.produtosService.excluir(nome);
  }
}