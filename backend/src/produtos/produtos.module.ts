import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ProdutosService } from './produtos.service.js';
import { ProdutosController } from './produtos.controller.js';
import { Produto } from './produto.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([Produto]),
  ],
  controllers: [ProdutosController],
  providers: [ProdutosService],
})
export class ProdutosModule {}
